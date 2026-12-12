/**
 * Curated fashion catalog used for multimodal image-text embedding matching.
 * Each item's `embeddingText` is embedded into the unified vector space via Gemini `gemini-embedding-2`.
 */

export const CATALOG_ITEMS = [
  // ================= TOPS =================
  {
    id: 'top-white-oxford',
    name: 'Crisp White Oxford Button-Down',
    brand: 'Atelier Nord',
    category: 'tops',
    price: 98,
    colors: ['White'],
    swatchHex: ['#F8F9FA', '#E2E8F0'],
    styleTags: ['smart-casual', 'classic', 'tailored', 'minimalist'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    silhouette: 'shirt',
    embeddingText:
      'Crisp white 100% cotton Oxford button-down shirt, tailored regular fit, button-down collar, timeless smart-casual menswear and womenswear staple, clean minimalist aesthetic, pairs with blazers, chinos, and denim.'
  },
  {
    id: 'top-charcoal-merino',
    name: 'Charcoal Fine-Knit Merino Turtleneck',
    brand: 'Knit & Loom',
    category: 'tops',
    price: 135,
    colors: ['Charcoal', 'Dark Gray'],
    swatchHex: ['#334155', '#1E293B'],
    styleTags: ['minimalist', 'formal', 'smart-casual', 'tailored'],
    seasons: ['fall', 'winter'],
    silhouette: 'sweater',
    embeddingText:
      'Charcoal gray fine-gauge merino wool turtleneck sweater, slim tailored layering piece, sleek architectural minimalism, cold-weather smart-casual and evening wear, pairs under wool coats and blazers.'
  },
  {
    id: 'top-breton-tee',
    name: 'Ivory & Navy Breton Striped Tee',
    brand: 'Maison Côte',
    category: 'tops',
    price: 64,
    colors: ['Ivory', 'Navy'],
    swatchHex: ['#FAF7F2', '#1E3A5F'],
    styleTags: ['casual', 'classic', 'coastal', 'relaxed'],
    seasons: ['spring', 'summer', 'fall'],
    silhouette: 'tee',
    embeddingText:
      'Heavyweight organic cotton ivory and navy horizontal Breton striped long-sleeve t-shirt, relaxed Parisian coastal casual style, effortless weekend layering under denim or utility jackets.'
  },
  {
    id: 'top-sage-linen',
    name: 'Sage Green Linen Camp-Collar Shirt',
    brand: 'Solstice Studio',
    category: 'tops',
    price: 88,
    colors: ['Sage Green'],
    swatchHex: ['#84A98C', '#52796F'],
    styleTags: ['casual', 'relaxed', 'resort', 'earthy'],
    seasons: ['spring', 'summer'],
    silhouette: 'shirt',
    embeddingText:
      'Muted sage green breathable European linen camp-collar short-sleeve shirt, relaxed boxy drape, earthy warm-weather casual and resort aesthetic, pairs with ecru pants, chinos, and leather sandals.'
  },
  {
    id: 'top-black-heavy-tee',
    name: 'Washed Black Boxy Heavyweight Tee',
    brand: 'Form & Void',
    category: 'tops',
    price: 52,
    colors: ['Black'],
    swatchHex: ['#18181B', '#27272A'],
    styleTags: ['streetwear', 'casual', 'minimalist', 'edgy'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    silhouette: 'tee',
    embeddingText:
      'Washed black 280gsm heavyweight cotton boxy crewneck t-shirt, dropped shoulder streetwear silhouette, urban minimalist foundation for leather moto jackets, bombers, and cargo pants.'
  },
  {
    id: 'top-oatmeal-cardigan',
    name: 'Oatmeal Ribbed Wool Cardigan',
    brand: 'Hearth & Thread',
    category: 'tops',
    price: 148,
    colors: ['Oatmeal', 'Beige'],
    swatchHex: ['#E6DEC8', '#C8B99E'],
    styleTags: ['casual', 'cozy', 'earthy', 'smart-casual'],
    seasons: ['fall', 'winter', 'spring'],
    silhouette: 'sweater',
    embeddingText:
      'Warm oatmeal beige ribbed lambswool button-front cardigan, horn buttons, textured heritage knitwear, cozy tonal layering for autumn and winter smart-casual outfits.'
  },

  // ================= BOTTOMS =================
  {
    id: 'bot-stone-chinos',
    name: 'Stone Tailored Pleated Chinos',
    brand: 'Atelier Nord',
    category: 'bottoms',
    price: 118,
    colors: ['Stone', 'Beige'],
    swatchHex: ['#D6CFC2', '#B8AF9E'],
    styleTags: ['smart-casual', 'classic', 'tailored'],
    seasons: ['spring', 'summer', 'fall'],
    silhouette: 'trousers',
    embeddingText:
      'Stone beige brushed cotton twill tailored chinos with subtle single pleat, tapered leg, versatile smart-casual trousers that pair effortlessly with navy blazers, white shirts, and leather loafers.'
  },
  {
    id: 'bot-indigo-selvedge',
    name: 'Dark Indigo Raw Selvedge Jeans',
    brand: 'Osaka Loom',
    category: 'bottoms',
    price: 165,
    colors: ['Dark Indigo', 'Navy'],
    swatchHex: ['#1E293B', '#0F172A'],
    styleTags: ['casual', 'classic', 'americana', 'smart-casual'],
    seasons: ['fall', 'winter', 'spring'],
    silhouette: 'jeans',
    embeddingText:
      'Deep dark indigo 13oz Japanese raw selvedge denim jeans, straight-tapered cut, clean unwashed finish, classic heritage Americana and smart-casual staple for boots, sneakers, and jackets.'
  },
  {
    id: 'bot-charcoal-wool',
    name: 'Charcoal Flannel Tailored Trousers',
    brand: 'Savile Modern',
    category: 'bottoms',
    price: 175,
    colors: ['Charcoal', 'Gray'],
    swatchHex: ['#374151', '#1F2937'],
    styleTags: ['formal', 'tailored', 'minimalist', 'smart-casual'],
    seasons: ['fall', 'winter'],
    silhouette: 'trousers',
    embeddingText:
      'Charcoal gray Italian wool flannel tailored dress trousers, crisp center crease, relaxed-tapered drape, refined formal and office wear pairing with coats, turtlenecks, and derby shoes.'
  },
  {
    id: 'bot-ecru-carpenter',
    name: 'Ecru Wide-Leg Cotton Twill Pants',
    brand: 'Solstice Studio',
    category: 'bottoms',
    price: 110,
    colors: ['Ecru', 'Off-White'],
    swatchHex: ['#F3EFE6', '#DED7C8'],
    styleTags: ['streetwear', 'casual', 'relaxed', 'minimalist'],
    seasons: ['spring', 'summer', 'fall'],
    silhouette: 'trousers',
    embeddingText:
      'Natural ecru off-white heavyweight cotton canvas wide-leg relaxed trousers, contemporary workwear-inspired silhouette, bright neutral base for earth tones, olive jackets, and minimalist sneakers.'
  },
  {
    id: 'bot-olive-cargo',
    name: 'Olive Ripstop Utility Cargo Pants',
    brand: 'Fieldcraft',
    category: 'bottoms',
    price: 128,
    colors: ['Olive', 'Green'],
    swatchHex: ['#4B5338', '#363D27'],
    styleTags: ['streetwear', 'casual', 'utilitarian', 'edgy'],
    seasons: ['spring', 'fall', 'winter'],
    silhouette: 'cargo',
    embeddingText:
      'Muted olive green cotton ripstop utility cargo trousers, articulated knees and streamlined bellow pockets, modern urban streetwear and rugged outdoor aesthetic.'
  },
  {
    id: 'bot-black-pleated',
    name: 'Black Wide-Leg Pleated Trousers',
    brand: 'Form & Void',
    category: 'bottoms',
    price: 142,
    colors: ['Black'],
    swatchHex: ['#111827', '#030712'],
    styleTags: ['minimalist', 'formal', 'streetwear', 'edgy'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    silhouette: 'trousers',
    embeddingText:
      'Jet black fluid drape double-pleated wide-leg trousers, sleek architectural monochrome tailoring, pairs with cropped leather jackets, fitted knits, and chunky leather derbies.'
  },

  // ================= OUTERWEAR =================
  {
    id: 'out-navy-blazer',
    name: 'Navy Unstructured Linen-Wool Blazer',
    brand: 'Atelier Nord',
    category: 'outerwear',
    price: 265,
    colors: ['Navy'],
    swatchHex: ['#1E3A5F', '#152842'],
    styleTags: ['smart-casual', 'classic', 'tailored', 'formal'],
    seasons: ['spring', 'summer', 'fall'],
    silhouette: 'blazer',
    embeddingText:
      'Midnight navy unstructured hopsack linen-wool two-button blazer, soft natural shoulders and patch pockets, refined smart-casual tailoring over Oxford shirts, tees, and stone chinos.'
  },
  {
    id: 'out-camel-coat',
    name: 'Camel Hair Tailored Overcoat',
    brand: 'Savile Modern',
    category: 'outerwear',
    price: 380,
    colors: ['Camel', 'Tan'],
    swatchHex: ['#C19A6B', '#A0784C'],
    styleTags: ['formal', 'minimalist', 'classic', 'tailored'],
    seasons: ['fall', 'winter'],
    silhouette: 'coat',
    embeddingText:
      'Warm camel tan double-faced wool-cashmere tailored overcoat, notched lapels, timeless cold-weather luxury outerwear that elevates charcoal turtlenecks, black trousers, and suede boots.'
  },
  {
    id: 'out-denim-jacket',
    name: 'Vintage Wash Selvedge Trucker Jacket',
    brand: 'Osaka Loom',
    category: 'outerwear',
    price: 195,
    colors: ['Medium Blue', 'Indigo'],
    swatchHex: ['#4A6FA5', '#2F4D7A'],
    styleTags: ['casual', 'americana', 'classic'],
    seasons: ['spring', 'fall'],
    silhouette: 'jacket',
    embeddingText:
      'Classic medium-wash vintage indigo denim trucker jacket, copper rivets and structured collar, effortless casual layering over striped tees, hoodies, or chinos.'
  },
  {
    id: 'out-espresso-bomber',
    name: 'Espresso Suede Harrington Bomber',
    brand: 'Knit & Loom',
    category: 'outerwear',
    price: 320,
    colors: ['Espresso', 'Dark Brown'],
    swatchHex: ['#4A3228', '#332018'],
    styleTags: ['smart-casual', 'minimalist', 'earthy'],
    seasons: ['fall', 'spring'],
    silhouette: 'jacket',
    embeddingText:
      'Rich espresso dark brown supple goat suede bomber jacket with ribbed cuffs and two-way zip, elevated smart-casual texture pairing with ecru trousers, white shirts, and indigo denim.'
  },
  {
    id: 'out-olive-field',
    name: 'Olive Waxed Cotton Field Jacket',
    brand: 'Fieldcraft',
    category: 'outerwear',
    price: 240,
    colors: ['Olive', 'Green'],
    swatchHex: ['#4F5D3B', '#384329'],
    styleTags: ['casual', 'utilitarian', 'earthy'],
    seasons: ['fall', 'winter', 'spring'],
    silhouette: 'jacket',
    embeddingText:
      'Heritage olive green waxed cotton four-pocket field jacket with corduroy collar, weather-resistant utilitarian outerwear ideal with raw selvedge jeans, oatmeal knits, and Chelsea boots.'
  },
  {
    id: 'out-black-moto',
    name: 'Black Pebbled Leather Moto Jacket',
    brand: 'Form & Void',
    category: 'outerwear',
    price: 410,
    colors: ['Black'],
    swatchHex: ['#18181B', '#09090B'],
    styleTags: ['streetwear', 'edgy', 'minimalist'],
    seasons: ['fall', 'winter', 'spring'],
    silhouette: 'jacket',
    embeddingText:
      'Matte black full-grain pebbled leather minimalist moto jacket, brushed silver hardware, sleek cropped fit for edgy streetwear and monochrome evening styling.'
  },

  // ================= FOOTWEAR =================
  {
    id: 'foot-cognac-loafers',
    name: 'Cognac Burnished Leather Penny Loafers',
    brand: 'Calzatura',
    category: 'footwear',
    price: 215,
    colors: ['Cognac', 'Brown'],
    swatchHex: ['#8B4513', '#6B3410'],
    styleTags: ['smart-casual', 'classic', 'formal', 'tailored'],
    seasons: ['spring', 'summer', 'fall'],
    silhouette: 'loafer',
    embeddingText:
      'Hand-burnished cognac brown full-grain calfskin penny loafers with Goodyear welt leather sole, refined smart-casual and tailored footwear for navy blazers, chinos, and Oxford shirts.'
  },
  {
    id: 'foot-white-sneakers',
    name: 'Minimalist White Calfskin Court Sneakers',
    brand: 'Atelier Nord',
    category: 'footwear',
    price: 160,
    colors: ['White'],
    swatchHex: ['#FFFFFF', '#E5E7EB'],
    styleTags: ['casual', 'minimalist', 'smart-casual', 'streetwear'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    silhouette: 'sneaker',
    embeddingText:
      'Clean low-profile minimalist white Italian calfskin leather court sneakers with tonal rubber cupsole, ultra-versatile everyday footwear for denim, relaxed trousers, and casual tailoring.'
  },
  {
    id: 'foot-espresso-chelsea',
    name: 'Espresso Suede Chelsea Boots',
    brand: 'Calzatura',
    category: 'footwear',
    price: 245,
    colors: ['Espresso', 'Brown'],
    swatchHex: ['#4E3629', '#36241B'],
    styleTags: ['smart-casual', 'classic', 'earthy', 'minimalist'],
    seasons: ['fall', 'winter', 'spring'],
    silhouette: 'boot',
    embeddingText:
      'Water-repellent espresso dark brown suede Chelsea boots with sleek almond toe and crepe-rubber sole, refined autumn-winter footwear pairing with coats, flannel trousers, and selvedge jeans.'
  },
  {
    id: 'foot-black-derbies',
    name: 'Black Lug-Sole Leather Derby Shoes',
    brand: 'Form & Void',
    category: 'footwear',
    price: 230,
    colors: ['Black'],
    swatchHex: ['#111827', '#000000'],
    styleTags: ['streetwear', 'minimalist', 'formal', 'edgy'],
    seasons: ['fall', 'winter', 'spring'],
    silhouette: 'loafer',
    embeddingText:
      'Polished black box-calfskin derby shoes on a modern architectural lugged Vibram sole, bold contemporary footwear bridging formal tailoring and edgy streetwear.'
  },
  {
    id: 'foot-sand-suede-runners',
    name: 'Sand & Cream Retro Suede Trainers',
    brand: 'Solstice Studio',
    category: 'footwear',
    price: 145,
    colors: ['Sand', 'Cream'],
    swatchHex: ['#D8C8B4', '#F3EDE2'],
    styleTags: ['casual', 'streetwear', 'relaxed', 'earthy'],
    seasons: ['spring', 'summer', 'fall'],
    silhouette: 'sneaker',
    embeddingText:
      'Warm sand beige and cream suede-and-mesh retro low-top trainers with gum outsole, effortless off-duty streetwear and earthy casual styling.'
  },

  // ================= ACCESSORIES =================
  {
    id: 'acc-tan-belt',
    name: 'Bridle Tan Leather Dress Belt',
    brand: 'Calzatura',
    category: 'accessories',
    price: 75,
    colors: ['Tan', 'Cognac'],
    swatchHex: ['#9C5A25', '#734017'],
    styleTags: ['smart-casual', 'classic', 'formal', 'tailored'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    silhouette: 'belt',
    embeddingText:
      'Vegetable-tanned bridle cognac brown leather belt with brushed brass buckle, classic finishing touch matching brown loafers and tailored chinos.'
  },
  {
    id: 'acc-tortoise-sunglasses',
    name: 'Warm Tortoiseshell Acetate Sunglasses',
    brand: 'Maison Côte',
    category: 'accessories',
    price: 140,
    colors: ['Tortoiseshell', 'Brown'],
    swatchHex: ['#6F4E37', '#3E2723'],
    styleTags: ['classic', 'casual', 'smart-casual', 'coastal'],
    seasons: ['spring', 'summer', 'fall'],
    silhouette: 'sunglasses',
    embeddingText:
      'Handcrafted warm amber tortoiseshell Italian acetate keyhole-bridge sunglasses with olive-tinted lenses, timeless sunny-day refinement for linen shirts and blazers.'
  },
  {
    id: 'acc-silver-watch',
    name: 'Brushed Steel Minimalist Field Watch',
    brand: 'Atelier Nord',
    category: 'accessories',
    price: 210,
    colors: ['Silver', 'Black'],
    swatchHex: ['#94A3B8', '#475569'],
    styleTags: ['minimalist', 'smart-casual', 'classic', 'casual'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    silhouette: 'watch',
    embeddingText:
      '38mm brushed stainless steel minimalist watch with matte black dial and sapphire crystal, understated everyday timepiece for both tailored and casual outfits.'
  },
  {
    id: 'acc-olive-tote',
    name: 'Olive Heavy Canvas & Leather Tote',
    brand: 'Fieldcraft',
    category: 'accessories',
    price: 125,
    colors: ['Olive', 'Brown'],
    swatchHex: ['#556B2F', '#6B4226'],
    styleTags: ['casual', 'utilitarian', 'earthy', 'streetwear'],
    seasons: ['spring', 'summer', 'fall', 'winter'],
    silhouette: 'bag',
    embeddingText:
      'Waxed olive canvas everyday carryall tote bag with saddle-leather handles, functional heritage-casual accessory for work, market runs, and weekend travel.'
  },
  {
    id: 'acc-charcoal-scarf',
    name: 'Charcoal & Heather Cashmere Scarf',
    brand: 'Knit & Loom',
    category: 'accessories',
    price: 115,
    colors: ['Charcoal', 'Gray'],
    swatchHex: ['#4B5563', '#9CA3AF'],
    styleTags: ['minimalist', 'formal', 'classic', 'cozy'],
    seasons: ['fall', 'winter'],
    silhouette: 'scarf',
    embeddingText:
      'Soft brushed Scottish cashmere scarf in heathered charcoal gray, refined cold-weather layering accent for wool overcoats, leather jackets, and tailored winter outfits.'
  }
];
