# Atelier Match — Fashion Outfit Matcher

An all-in-one **Fashion Outfit Matcher** built with **Node.js (Express)**, **HTML/CSS/JS**, and the **Google Gemini API** (`gemini-embedding-2` + `gemini-2.5-flash`).

## How It Works
1. **Multimodal Image-Text Embeddings (`gemini-embedding-2`)**:
   - Your uploaded garment photo is embedded directly into Gemini's unified 3,072-dimensional image-text vector space (like CLIP, with zero training from scratch).
   - Catalog items are embedded into the same vector space and cached in `data/catalog-embeddings.json`.
2. **Garment Understanding (`gemini-2.5-flash`)**:
   - Extracts garment category, color palette, fabric, formality, styling tips, and complementary queries for the remaining outfit slots.
3. **Cosine Similarity Ranking**:
   - Ranks complementary catalog items by combining stylist query similarity (`70%`) and direct image-to-item embedding similarity (`30%`), plus optional occasion filtering.

## Setup & Run

1. **Install dependencies** (once):
   ```bash
   npm install
   ```
2. **Configure your Gemini API Key**:
   ```bash
   cp .env.example .env
   # Edit .env and set GEMINI_API_KEY=your_key
   ```
   *(Or enter your key directly in the app UI via **Set Gemini Key**.)*
3. **Start the app**:
   ```bash
   npm start
   ```
   Open `http://localhost:3001` in your browser.
