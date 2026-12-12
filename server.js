import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { GoogleGenAI } from '@google/genai';
import { CATALOG_ITEMS } from './data/catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_PATH = process.env.VERCEL
  ? '/tmp/catalog-embeddings.json'
  : path.join(__dirname, 'data', 'catalog-embeddings.json');
let memoryEmbeddingCache = null;

const EMBEDDING_MODEL = 'gemini-embedding-2';
const VISION_MODEL = 'gemini-4-hydrogen';
const CATEGORIES = ['tops', 'bottoms', 'outerwear', 'footwear', 'accessories'];

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Unsupported image format. Please upload JPEG, PNG, or WebP.'));
  }
});

// ================= VECTOR & GEMINI HELPERS =================

function cosineSimilarity(a, b) {
  if (!a || !b || a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

function hashText(text) {
  return crypto.createHash('sha256').update(text).digest('hex').slice(0, 16);
}

async function readEmbeddingCache() {
  if (memoryEmbeddingCache) return memoryEmbeddingCache;
  try {
    memoryEmbeddingCache = JSON.parse(await fs.readFile(CACHE_PATH, 'utf8'));
    return memoryEmbeddingCache;
  } catch {
    return {};
  }
}

async function writeEmbeddingCache(cache) {
  memoryEmbeddingCache = cache;
  try {
    await fs.writeFile(CACHE_PATH, JSON.stringify(cache), 'utf8');
  } catch {
    // Ignore write failures on read-only serverless filesystems
  }
}

function extractVector(response) {
  const vec = response?.embeddings?.[0]?.values ?? response?.embedding?.values;
  if (!Array.isArray(vec) || vec.length === 0) {
    throw new Error('Gemini embedContent did not return an embedding vector.');
  }
  return vec;
}

async function embedWithGemini(ai, contents) {
  const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents
  });
  return extractVector(response);
}

async function ensureCatalogEmbeddings(ai) {
  const cache = await readEmbeddingCache();
  let updated = false;

  const missing = CATALOG_ITEMS.filter((item) => {
    const entry = cache[item.id];
    return !entry || entry.hash !== hashText(item.embeddingText) || !Array.isArray(entry.vector);
  });

  if (missing.length > 0) {
    const batchSize = 5;
    for (let i = 0; i < missing.length; i += batchSize) {
      const batch = missing.slice(i, i + batchSize);
      const vectors = await Promise.all(batch.map((item) => embedWithGemini(ai, item.embeddingText)));
      batch.forEach((item, idx) => {
        cache[item.id] = {
          hash: hashText(item.embeddingText),
          model: EMBEDDING_MODEL,
          vector: vectors[idx]
        };
      });
      updated = true;
    }
    if (updated) await writeEmbeddingCache(cache);
  }

  return cache;
}

async function analyzeGarmentWithGemini(ai, base64Image, mimeType, occasion = 'all') {
  const occasionHint =
    occasion && occasion !== 'all'
      ? `The user wants an outfit tailored for a "${occasion}" occasion.`
      : 'Recommend versatile, cohesive outfit pairings that fit the garment naturally.';

  const prompt = `You are a senior fashion stylist and visual merchandiser.
Analyze the uploaded garment photo and return a strict JSON object (no markdown fences) with this exact structure:
{
  "detectedItem": {
    "name": "short descriptive name of the garment in the photo",
    "category": "one of: tops | bottoms | outerwear | footwear | accessories",
    "primaryColor": "main color name",
    "secondaryColors": ["optional accent colors"],
    "fabric": "likely material or texture (e.g. cotton twill, wool, denim, linen, leather)",
    "styleAesthetic": "e.g. smart-casual, minimalist, streetwear, classic, formal, earthy",
    "formality": 3,
    "summary": "1-2 sentence description of the piece's cut, vibe, and versatility"
  },
  "complementaryQueries": {
    "tops": "rich descriptive search query for a matching top (fabric, color, fit, vibe)",
    "bottoms": "rich descriptive search query for matching trousers/jeans/skirt",
    "outerwear": "rich descriptive search query for matching jacket/blazer/coat",
    "footwear": "rich descriptive search query for matching shoes/boots/sneakers",
    "accessories": "rich descriptive search query for a matching belt/bag/watch/scarf/sunglasses"
  },
  "pairingReasons": {
    "tops": "short 1-sentence reason why this top style pairs with the uploaded garment",
    "bottoms": "short 1-sentence reason why this bottom style pairs with the uploaded garment",
    "outerwear": "short 1-sentence reason why this outerwear style pairs with the uploaded garment",
    "footwear": "short 1-sentence reason why this footwear style pairs with the uploaded garment",
    "accessories": "short 1-sentence reason why this accessory style pairs with the uploaded garment"
  },
  "stylingTips": [
    "concise actionable styling tip 1",
    "concise actionable styling tip 2",
    "concise actionable styling tip 3"
  ]
}

${occasionHint}
Be specific about color harmony, texture contrast, and silhouette balance.`;

  const response = await ai.models.generateContent({
    model: VISION_MODEL,
    contents: [{ inlineData: { data: base64Image, mimeType } }, prompt],
    config: { responseMimeType: 'application/json', temperature: 0.3 }
  });

  const text = response.text?.trim() || '{}';
  try {
    return JSON.parse(text);
  } catch {
    return JSON.parse(text.replace(/^```json\s*/i, '').replace(/```$/, '').trim());
  }
}

function resolveApiKey(req) {
  const headerKey = req.headers['x-gemini-api-key'];
  if (typeof headerKey === 'string' && headerKey.trim().length > 0) return headerKey.trim();
  return process.env.GEMINI_API_KEY?.trim() || '';
}

// ================= API ROUTES =================

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    hasServerKey: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here'),
    models: { embedding: EMBEDDING_MODEL, vision: VISION_MODEL },
    catalogCount: CATALOG_ITEMS.length
  });
});

app.get('/api/catalog', (_req, res) => {
  res.json({ count: CATALOG_ITEMS.length, items: CATALOG_ITEMS });
});

app.post('/api/match', upload.single('garment'), async (req, res) => {
  try {
    const apiKey = resolveApiKey(req);
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return res.status(401).json({
        error: 'Gemini API key is required. Set GEMINI_API_KEY in .env or enter your key in the app settings.'
      });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload a garment image file.' });
    }

    const occasion = typeof req.body?.occasion === 'string' ? req.body.occasion : 'all';
    const ai = new GoogleGenAI({ apiKey });
    const base64Image = req.file.buffer.toString('base64');

    const [uploadedImageVector, analysis, catalogCache] = await Promise.all([
      embedWithGemini(ai, [{ inlineData: { data: base64Image, mimeType: req.file.mimetype } }]),
      analyzeGarmentWithGemini(ai, base64Image, req.file.mimetype, occasion),
      ensureCatalogEmbeddings(ai)
    ]);

    const detectedCategory = CATEGORIES.includes(analysis?.detectedItem?.category)
      ? analysis.detectedItem.category
      : 'outerwear';
    const targetCategories = CATEGORIES.filter((cat) => cat !== detectedCategory);

    const queryEmbeddings = {};
    await Promise.all(
      targetCategories.map(async (cat) => {
        const q = analysis?.complementaryQueries?.[cat];
        if (q) queryEmbeddings[cat] = await embedWithGemini(ai, q);
      })
    );

    const recommendationsByCategory = {};
    const topOutfit = {};

    for (const cat of targetCategories) {
      const queryVec = queryEmbeddings[cat];
      const items = CATALOG_ITEMS.filter((item) => item.category === cat);

      const scored = items.map((item) => {
        const itemVec = catalogCache[item.id]?.vector;
        const imageSimilarity = cosineSimilarity(uploadedImageVector, itemVec);
        const querySimilarity = queryVec ? cosineSimilarity(queryVec, itemVec) : imageSimilarity;
        let combinedScore = queryVec ? 0.7 * querySimilarity + 0.3 * imageSimilarity : imageSimilarity;

        if (occasion && occasion !== 'all' && item.styleTags.includes(occasion)) {
          combinedScore += 0.04;
        }

        return {
          ...item,
          scores: {
            combined: Number(combinedScore.toFixed(4)),
            querySimilarity: Number(querySimilarity.toFixed(4)),
            imageSimilarity: Number(imageSimilarity.toFixed(4)),
            matchPercent: Math.min(99, Math.max(55, Math.round(combinedScore * 100 + 22)))
          },
          pairingReason:
            analysis?.pairingReasons?.[cat] || `Complements your ${analysis?.detectedItem?.name || 'garment'}.`
        };
      });

      scored.sort((a, b) => b.scores.combined - a.scores.combined);
      recommendationsByCategory[cat] = scored;
      if (scored.length > 0) topOutfit[cat] = scored[0];
    }

    res.json({
      models: {
        embedding: EMBEDDING_MODEL,
        vision: VISION_MODEL,
        vectorDimensions: uploadedImageVector.length
      },
      occasion,
      detectedItem: analysis.detectedItem,
      complementaryQueries: analysis.complementaryQueries,
      stylingTips: analysis.stylingTips || [],
      topOutfit,
      recommendationsByCategory
    });
  } catch (err) {
    console.error('Match error:', err);
    res.status(err?.status || 500).json({ error: err?.message || 'Failed to match outfit using Gemini API.' });
  }
});

app.post('/api/search-text', async (req, res) => {
  try {
    const apiKey = resolveApiKey(req);
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return res.status(401).json({
        error: 'Gemini API key is required. Set GEMINI_API_KEY in .env or enter your key in the app settings.'
      });
    }

    const { query, category } = req.body || {};
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Search query is required.' });
    }

    const ai = new GoogleGenAI({ apiKey });
    const [queryVec, catalogCache] = await Promise.all([
      embedWithGemini(ai, query.trim()),
      ensureCatalogEmbeddings(ai)
    ]);

    const candidates =
      category && category !== 'all' ? CATALOG_ITEMS.filter((i) => i.category === category) : CATALOG_ITEMS;

    const results = candidates
      .map((item) => {
        const sim = cosineSimilarity(queryVec, catalogCache[item.id]?.vector);
        return {
          ...item,
          scores: {
            combined: Number(sim.toFixed(4)),
            matchPercent: Math.min(99, Math.max(50, Math.round(sim * 100 + 22)))
          }
        };
      })
      .sort((a, b) => b.scores.combined - a.scores.combined);

    res.json({ model: EMBEDDING_MODEL, vectorDimensions: queryVec.length, results });
  } catch (err) {
    console.error('Search error:', err);
    res.status(500).json({ error: err?.message || 'Failed to search catalog.' });
  }
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || 'Bad request' });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Atelier Match running at http://localhost:${PORT}`);
  });
}

export default app;
