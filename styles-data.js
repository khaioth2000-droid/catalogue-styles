window.STYLE_CATALOG = {
  "total": 100,
  "categoriesCount": 20,
  "categories": [
    {
      "id": "creators",
      "nameFr": "Créateurs & marques perso",
      "nameEn": "Creators & personal brands",
      "order": 1,
      "count": 7
    },
    {
      "id": "ecommerce",
      "nameFr": "E-commerce & produits",
      "nameEn": "E-commerce & products",
      "order": 2,
      "count": 8
    },
    {
      "id": "real-estate",
      "nameFr": "Immobilier & cartes",
      "nameEn": "Real estate & maps",
      "order": 3,
      "count": 6
    },
    {
      "id": "sports",
      "nameFr": "Football & sports",
      "nameEn": "Football & sports",
      "order": 4,
      "count": 7
    },
    {
      "id": "documentary",
      "nameFr": "Documentaire & récits",
      "nameEn": "Documentary & storytelling",
      "order": 5,
      "count": 7
    },
    {
      "id": "education",
      "nameFr": "Éducation & pédagogie",
      "nameEn": "Education & explainers",
      "order": 6,
      "count": 8
    },
    {
      "id": "tech",
      "nameFr": "Tech, SaaS & IA",
      "nameEn": "Tech, SaaS & AI",
      "order": 7,
      "count": 6
    },
    {
      "id": "finance",
      "nameFr": "Finance & données",
      "nameEn": "Finance & money",
      "order": 8,
      "count": 5
    },
    {
      "id": "food",
      "nameFr": "Food & restaurants",
      "nameEn": "Food & restaurants",
      "order": 9,
      "count": 3
    },
    {
      "id": "fitness",
      "nameFr": "Fitness, santé & bien-être",
      "nameEn": "Fitness, health & wellness",
      "order": 10,
      "count": 4
    },
    {
      "id": "travel",
      "nameFr": "Voyage & hôtellerie",
      "nameEn": "Travel & hospitality",
      "order": 11,
      "count": 3
    },
    {
      "id": "events",
      "nameFr": "Musique, événements & mariage",
      "nameEn": "Music, events & weddings",
      "order": 12,
      "count": 5
    },
    {
      "id": "news",
      "nameFr": "Actualités & médias",
      "nameEn": "News & commentary",
      "order": 13,
      "count": 3
    },
    {
      "id": "business",
      "nameFr": "Business, B2B & local",
      "nameEn": "Business, B2B & local",
      "order": 14,
      "count": 4
    },
    {
      "id": "gaming",
      "nameFr": "Gaming & esports",
      "nameEn": "Gaming & esports",
      "order": 15,
      "count": 3
    },
    {
      "id": "kids",
      "nameFr": "Enfants & animation",
      "nameEn": "Kids & animation",
      "order": 16,
      "count": 4
    },
    {
      "id": "fashion",
      "nameFr": "Mode & beauté",
      "nameEn": "Fashion & beauty",
      "order": 17,
      "count": 3
    },
    {
      "id": "automotive",
      "nameFr": "Automobile",
      "nameEn": "Automotive",
      "order": 18,
      "count": 2
    },
    {
      "id": "art-direction",
      "nameFr": "Direction artistique & design",
      "nameEn": "Art direction & design looks",
      "order": 19,
      "count": 10
    },
    {
      "id": "nonprofit",
      "nameFr": "Associations & causes",
      "nameEn": "Nonprofit & causes",
      "order": 20,
      "count": 2
    }
  ],
  "styles": [
    {
      "slug": "cinematic-quote",
      "name": "Cinematic Quote",
      "category": "creators",
      "categoryEn": "Creators & personal brands",
      "categoryFr": "Créateurs & marques perso",
      "categoryOrder": 1,
      "look": "Footage inside a widescreen band between black bars, a slow push, a large serif quote set in the lower bar line by line, and a warm light leak drifting across at each new line.",
      "engine": "hyperframes (remotion for long footage)",
      "bestFor": "quotes, mottos, short reflections, book lines, motivational openers",
      "effort": "low",
      "essence": [
        "In one sentence: one sentence worth remembering, framed like the last shot of a film.",
        "Three adjectives: weighty, warm, slow.",
        "Signature move: the letterbox close : a full-frame shot is squeezed by two black bars into a widescreen band in the first second, and the quote's first line is already waiting in the lower bar."
      ],
      "useFor": "quotes the user wrote or can source, book passages, founder mottos, anniversary lines, openers for longer essays.",
      "avoidFor": "lists, tips, prices, any content that needs more than ~25 words on screen.",
      "palette": [
        {
          "token": "background",
          "hex": "#070707",
          "job": "letterbox bars and end titles"
        },
        {
          "token": "ink",
          "hex": "#F3EEE4",
          "job": "quote text"
        },
        {
          "token": "accent",
          "hex": "#F2B46D",
          "job": "warm amber: light leaks, quote marks, the attribution hairline"
        },
        {
          "token": "support",
          "hex": "#8E8679",
          "job": "attribution text, chapter label"
        },
        {
          "token": "leak-edge",
          "hex": "#C4562E",
          "job": "the deep outer edge of light leaks only, never on type"
        }
      ],
      "typography": [
        "Display / quote: Playfair Display (OFL) 400 and italic, 72–96 px, line-height 1.15, max 4 lines and ~22 characters per line.",
        "Attribution: Jost (OFL) 500, 26–30 px, uppercase, tracking 0.3 em.",
        "Chapter label: Jost 400, 24 px, uppercase, tracking 0.4 em, in the top bar."
      ],
      "preview": "previews/cinematic-quote.gif"
    },
    {
      "slug": "creator-reels-dark",
      "name": "Creator Reels Dark",
      "category": "creators",
      "categoryEn": "Creators & personal brands",
      "categoryFr": "Créateurs & marques perso",
      "categoryOrder": 1,
      "look": "Charcoal stage, one lime accent, a bold sans headline with a single italic-serif word, and the presenter's head breaking out of a rounded card at the bottom.",
      "engine": "remotion (edit) + hyperframes (scenes)",
      "bestFor": "talking-head explainers about tools, AI, software, creator tips",
      "effort": "medium",
      "essence": [
        "In one sentence: a confident, fast, personal explainer where the person and the thing they talk about share the screen.",
        "Three adjectives: sharp, warm, quick.",
        "Signature move: the split frame : motion graphics on top, the presenter in a rounded card below, the head popping out over the card's top edge."
      ],
      "useFor": "tool news, how-tos, \"I tried X\", opinion with proof, creator education.",
      "avoidFor": "brand accounts without a face (use `agency-info-brand`), solemn topics (the lime accent is too playful).",
      "palette": [
        {
          "token": "background",
          "hex": "#0E0F11",
          "job": "charcoal field, softly lit from the top (`#2A2C30` light spot)"
        },
        {
          "token": "paper",
          "hex": "#E9EBEE",
          "job": "the light variant for tool tours and bright UIs"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "headlines and captions on dark"
        },
        {
          "token": "ink-dark",
          "hex": "#16171A",
          "job": "headlines on the light variant"
        },
        {
          "token": "accent",
          "hex": "#C8F53A",
          "job": "the active caption word, the italic accent word, card glow, progress bars"
        },
        {
          "token": "muted",
          "hex": "#9EA3AD",
          "job": "sublines, labels"
        }
      ],
      "typography": [
        "Display: Inter (OFL) 800, 96–130 px, sentence case, tracking −0.035 em.",
        "Accent word: Instrument Serif Italic (OFL) 400 at the same size, in lime.",
        "Captions: Inter 700–800, 50–64 px, 2–4 words per chunk."
      ],
      "preview": "previews/creator-reels-dark.gif"
    },
    {
      "slug": "kinetic-captions",
      "name": "Kinetic Captions",
      "category": "creators",
      "categoryEn": "Creators & personal brands",
      "categoryFr": "Créateurs & marques perso",
      "categoryOrder": 1,
      "look": "The words are the picture: big, voice-synced type that lands word by word on a quiet field, with one accent colour marking the word you should remember.",
      "engine": "hyperframes (or canvas)",
      "bestFor": "voice-led shorts without footage, quotes, hot takes, story hooks",
      "effort": "low",
      "essence": [
        "In one sentence: reading and listening become the same act.",
        "Three adjectives: punchy, rhythmic, legible.",
        "Signature move: each new phrase slams in on the syllable it is spoken, and the key word flips to the accent colour (or the italic serif) exactly on its stress."
      ],
      "useFor": "hooks, opinion pieces, quotes, lists said aloud, any voiceover with no visuals.",
      "avoidFor": "anything that needs to show a product or place : use it for the hook only, then cut to real footage.",
      "palette": [
        {
          "token": "background",
          "hex": "#0E0F11",
          "job": "dark, softly lit field with grain (light variant #F2F0EA)"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "words already spoken"
        },
        {
          "token": "accent",
          "hex": "#C8F53A",
          "job": "the stressed word; swap for the brand accent"
        }
      ],
      "typography": [
        "Display: Inter (OFL) 800–900, 110–170 px for 1–3 words, tracking −0.04 em; or Archivo / Bricolage Grotesque (OFL) for a different voice.",
        "Accent: Instrument Serif Italic (OFL) or the same family in the accent colour.",
        "Max 3 lines on screen, max ~14 characters per line at 130 px."
      ],
      "preview": "previews/kinetic-captions.gif"
    },
    {
      "slug": "minimal-journal",
      "name": "Minimal Journal",
      "category": "creators",
      "categoryEn": "Creators & personal brands",
      "categoryFr": "Créateurs & marques perso",
      "categoryOrder": 1,
      "look": "A beige page, thin serif lines appearing one at a time, small mounted photographs and long dissolves : like reading someone's diary while they read it aloud.",
      "engine": "hyperframes",
      "bestFor": "calm personal stories, reflections, letters, year-in-review, slow essays",
      "effort": "low",
      "essence": [
        "In one sentence: quiet, readable, spacious storytelling where the words and a few photographs carry everything.",
        "Three adjectives: calm, honest, spacious.",
        "Signature move: a single italic word at the end of a paragraph receives a hand-ruled terracotta underline drawn slowly from left to right."
      ],
      "useFor": "personal essays, lessons learned, letters to a younger self, gratitude posts, memorials, monthly reflections.",
      "avoidFor": "promotions, fast tips, anything with prices or deadlines; videos with no voice-over and long text (it becomes a slideshow).",
      "palette": [
        {
          "token": "background",
          "hex": "#EEE5D3",
          "job": "warm beige paper"
        },
        {
          "token": "ink",
          "hex": "#2F2A25",
          "job": "all text"
        },
        {
          "token": "accent",
          "hex": "#A65A3A",
          "job": "terracotta: the underline, the date line, one word per page"
        },
        {
          "token": "support",
          "hex": "#8C8173",
          "job": "secondary lines, photo captions, page numbers"
        },
        {
          "token": "rule",
          "hex": "#CDBFA8",
          "job": "hairline rules and photo borders"
        }
      ],
      "typography": [
        "Display: Cormorant Garamond (OFL) 300 / 400 italic, 84–104 px, sentence case, tracking 0.",
        "Body / captions: Source Serif 4 (OFL) 400, 44–50 px, line-height 1.45, max 34 characters per line.",
        "Labels: DM Mono (OFL) 400, 24 px, uppercase, tracking 0.2 em (dates, places, page numbers)."
      ],
      "preview": "previews/minimal-journal.gif"
    },
    {
      "slug": "podcast-clip-studio",
      "name": "Podcast Clip Studio",
      "category": "creators",
      "categoryEn": "Creators & personal brands",
      "categoryFr": "Créateurs & marques perso",
      "categoryOrder": 1,
      "look": "A vertical cut of a long conversation: the speaker in a framed window, a coral ring on whoever is talking, a waveform bar with a playhead, and the best line set as a large italic pull-quote.",
      "engine": "remotion (edit) + hyperframes (graphics)",
      "bestFor": "podcast and interview clips, panel highlights, live-stream cut-downs",
      "effort": "medium",
      "essence": [
        "In one sentence: one complete thought from a conversation, packaged so a viewer with the sound off still knows who is speaking and what the point is.",
        "Three adjectives: attentive, clear, conversational.",
        "Signature move: the pull-quote card : the strongest sentence fills the frame in italic serif, its key words underlined in coral as they are spoken."
      ],
      "useFor": "30–90 s podcast clips, interview answers, two-person debates, conference panel moments.",
      "avoidFor": "scripted voice-overs with no recorded conversation (use `kinetic-captions`), music content.",
      "palette": [
        {
          "token": "background",
          "hex": "#10151C",
          "job": "deep ink-blue studio field around the windows"
        },
        {
          "token": "panel",
          "hex": "#1A2230",
          "job": "window frames, waveform track, lower-third plates"
        },
        {
          "token": "ink",
          "hex": "#F2F4F7",
          "job": "captions, quotes, names"
        },
        {
          "token": "accent",
          "hex": "#FF6B4A",
          "job": "active-speaker ring, playhead, quote marks, underlines"
        },
        {
          "token": "support",
          "hex": "#8FB8DE",
          "job": "second speaker's ring and name tick"
        },
        {
          "token": "muted",
          "hex": "#7E8A9C",
          "job": "titles under names, timestamps, episode labels"
        }
      ],
      "typography": [
        "Display: Manrope (OFL) 800, 78–96 px, sentence case, tracking −0.02 em (episode titles, chapter hooks).",
        "Pull-quotes: Newsreader (OFL) italic 500, 64–80 px, line-height 1.18, max 5 lines.",
        "Captions: Manrope 700, 52–58 px, 2–3 words per chunk."
      ],
      "preview": "previews/podcast-clip-studio.gif"
    },
    {
      "slug": "talking-head-pop",
      "name": "Talking Head Pop",
      "category": "creators",
      "categoryEn": "Creators & personal brands",
      "categoryFr": "Créateurs & marques perso",
      "categoryOrder": 1,
      "look": "Full-frame phone footage of one person talking, a punch-in on every cut, chunky captions on white plates with the key word on a highlighter-yellow plate, and emphasis beats where the speaker is cut out in front of a giant word.",
      "engine": "remotion (edit) + hyperframes (cards)",
      "bestFor": "opinion and advice shorts, coaching tips, story-time, reactions",
      "effort": "medium",
      "essence": [
        "In one sentence: a person talking straight to camera, edited so tightly that every sentence feels like a new shot.",
        "Three adjectives: direct, bouncy, bright.",
        "Signature move: the word-behind-head beat : the footage drops away, the cut-out speaker stands on a flat field and one huge word slams in behind them."
      ],
      "useFor": "creators who are the content : advice, hot takes, story-time, \"3 mistakes\", replies to comments.",
      "avoidFor": "tool tours that need the screen most of the time (use `creator-reels-dark` or `screencast-zoom`), calm or grief topics.",
      "palette": [
        {
          "token": "background",
          "hex": "#F1ECE2",
          "job": "warm paper field behind cut-out beats; footage otherwise"
        },
        {
          "token": "ink",
          "hex": "#0D0E10",
          "job": "caption text, the giant word"
        },
        {
          "token": "plate",
          "hex": "#FFFFFF",
          "job": "caption plates, pop card fill"
        },
        {
          "token": "accent",
          "hex": "#FFD84D",
          "job": "highlighter-yellow plate behind the stressed word (text stays ink), progress bar"
        },
        {
          "token": "support",
          "hex": "#FF5A1F",
          "job": "orange sticker arrows and circled objects only"
        }
      ],
      "typography": [
        "Captions: Montserrat (OFL) 900, 64–76 px, sentence case, tracking −0.01 em, 1–3 words per plate.",
        "Giant word: Archivo Black (OFL), 300–420 px, uppercase, tracking −0.02 em, max 7 letters.",
        "Labels: Work Sans (OFL) 600, 30 px, sentence case (sticker notes, source lines)."
      ],
      "preview": "previews/talking-head-pop.gif"
    },
    {
      "slug": "vlog-film-diary",
      "name": "Vlog Film Diary",
      "category": "creators",
      "categoryEn": "Creators & personal brands",
      "categoryFr": "Créateurs & marques perso",
      "categoryOrder": 1,
      "look": "A day told in warm, slightly faded footage: an orange LED date stamp in the corner, handwritten time-of-day notes, and moments that freeze into bordered snapshots with a shutter click.",
      "engine": "remotion (edit) + hyperframes (overlays)",
      "bestFor": "daily vlogs, travel days, \"a day in my life\", weekly recaps",
      "effort": "medium",
      "essence": [
        "In one sentence: the viewer flips through someone's day as if it had been shot on a pocket film camera and annotated by hand that evening.",
        "Three adjectives: warm, intimate, unhurried-but-moving.",
        "Signature move: the snapshot freeze : a moving shot stops on a white flash, shrinks into a bordered print and tilts −3° while the date stamp glows in the corner."
      ],
      "useFor": "day-in-the-life, travel days, studio or kitchen routines, behind-the-scenes, monthly recaps.",
      "avoidFor": "product launches and tutorials that need crisp neutral colour; news or anything time-critical where a nostalgic grade reads as staged.",
      "palette": [
        {
          "token": "background",
          "hex": "#1C1611",
          "job": "warm near-black for title cards and the lifted blacks of the grade"
        },
        {
          "token": "paper",
          "hex": "#F4E9D8",
          "job": "cream note cards and snapshot borders"
        },
        {
          "token": "ink",
          "hex": "#FFF3E0",
          "job": "captions on footage"
        },
        {
          "token": "accent",
          "hex": "#FF8A1F",
          "job": "the LED date stamp and the one circled word in a note"
        },
        {
          "token": "support",
          "hex": "#C7A27C",
          "job": "muted tan for secondary labels, tape strips, chapter numbers"
        }
      ],
      "typography": [
        "Display / notes: Caveat (OFL) 600, 84–110 px, sentence case, tracking 0; reads as a pen note, never as a headline.",
        "Date stamp: VT323 (OFL) 400, 54 px, digits spaced 0.08 em, `#FF8A1F` with a 6 px outer glow at 60 %.",
        "Captions: Nunito Sans (OFL) 700, 50–56 px, 3–5 words per chunk, 2 px soft shadow `rgba(28,22,17,.55)`."
      ],
      "preview": "previews/vlog-film-diary.gif"
    },
    {
      "slug": "beauty-glow",
      "name": "Beauty Glow",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "A soft blush field, a glossy specular highlight gliding across bottles and skin close-ups, falling droplets that ripple, and ingredient names in a high-contrast serif on thin rosewood leader lines.",
      "engine": "hyperframes (remotion for routine footage)",
      "bestFor": "skincare and cosmetics, routines, ingredient explainers, salon services",
      "effort": "medium",
      "essence": [
        "In one sentence: skin-close, soft-lit and dewy, with every ingredient named plainly where it sits.",
        "Three adjectives: soft, dewy, informed.",
        "Signature move: drop and ripple : a single droplet falls onto the texture swatch, a thin ring spreads out and the ingredient name appears at the ring's edge."
      ],
      "useFor": "skincare and makeup products, routines, \"what's in it\" ingredient breakdowns, salon and spa services.",
      "avoidFor": "medical treatments and claims, men's grooming in a rugged tone, anything needing hard numbers fast.",
      "palette": [
        {
          "token": "background",
          "hex": "#F3DDD3",
          "job": "blush field, lit to #FAEDE7 at the top-left"
        },
        {
          "token": "ink",
          "hex": "#3A2626",
          "job": "titles, ingredient names"
        },
        {
          "token": "accent",
          "hex": "#C2476A",
          "job": "rosewood: callout dots, the active ingredient, step numbers"
        },
        {
          "token": "support",
          "hex": "#FFF7F3",
          "job": "highlight bloom, cards, droplet sheen"
        },
        {
          "token": "muted",
          "hex": "#B89B8E",
          "job": "secondary text, leader lines"
        }
      ],
      "typography": [
        "Display: DM Serif Display (OFL) 400, 86–110 px, sentence case, tracking −0.01 em.",
        "Body / captions: Figtree (OFL) 500, 42–48 px, 3–5 words per chunk.",
        "Labels: Figtree 600, 26 px, uppercase, tracking 0.16 em (ingredient %, step numbers, skin type)."
      ],
      "preview": "previews/beauty-glow.gif"
    },
    {
      "slug": "before-after-split",
      "name": "Before / After Split",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "One frame divided by a slider: \"before\" on the left under a grey tag, \"after\" on the right under a mint tag, a round handle scrubbing between them and arrows naming exactly what changed.",
      "engine": "hyperframes (remotion for timelapse footage)",
      "bestFor": "renovations, cleaning, detailing, design makeovers, photo edits, product results",
      "effort": "medium",
      "essence": [
        "In one sentence: the viewer judges the change with their own eyes, because both states share the same frame and the same angle.",
        "Three adjectives: fair, satisfying, exact.",
        "Signature move: the slider scrub : the divider sweeps in, pauses, then scrubs back and forth twice as if a finger were dragging it."
      ],
      "useFor": "renovations, cleaning and detailing, garden and room makeovers, photo or video editing, haircuts, repairs, UI redesigns.",
      "avoidFor": "health, weight-loss or medical results (regulated, easy to mislead), states shot from different angles or lights.",
      "palette": [
        {
          "token": "background",
          "hex": "#15171A",
          "job": "dark field around the comparison"
        },
        {
          "token": "ink",
          "hex": "#F4F5F6",
          "job": "titles, captions"
        },
        {
          "token": "accent",
          "hex": "#3DDC97",
          "job": "\"after\" tag, divider handle, arrows, callout circles"
        },
        {
          "token": "support",
          "hex": "#9AA0A6",
          "job": "\"before\" tag, dates, units"
        },
        {
          "token": "plate",
          "hex": "#2A2D31",
          "job": "label plates, handle ring"
        }
      ],
      "typography": [
        "Display: Barlow Condensed (OFL) 700, 110–140 px, uppercase, tracking 0.01 em.",
        "Tags: Barlow Condensed 600, 34 px, uppercase, tracking 0.12 em, on #2A2D31 plates.",
        "Body / captions: Barlow (OFL) 500, 44 px, sentence case."
      ],
      "preview": "previews/before-after-split.gif"
    },
    {
      "slug": "catalog-grid",
      "name": "Catalog Grid",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "A gallery wall of white product tiles on a warm-grey field; the camera glides across it, dives into one tile until it fills the screen, and a red-orange price tag swings in on a string.",
      "engine": "hyperframes",
      "bestFor": "collection launches, shop tours, \"5 picks under X\", new arrivals, gift guides",
      "effort": "medium",
      "essence": [
        "In one sentence: a whole collection at a glance, then one item at a time, in one continuous camera move like walking along a shop wall.",
        "Three adjectives: orderly, browsable, crisp.",
        "Signature move: the gallery dive : the wall zooms 3.4× into one tile while the others dim, and the tag swings in from above and settles."
      ],
      "useFor": "fashion and home collections, bookshops, menus of products, marketplace sellers, gift guides with 5–8 items.",
      "avoidFor": "a single hero product (use `product-hero-turntable`), services, items without clean photos.",
      "palette": [
        {
          "token": "background",
          "hex": "#EDEDE8",
          "job": "warm-grey wall between tiles"
        },
        {
          "token": "tile",
          "hex": "#FFFFFF",
          "job": "product tiles, size chips"
        },
        {
          "token": "ink",
          "hex": "#111214",
          "job": "product names, titles"
        },
        {
          "token": "accent",
          "hex": "#F2471C",
          "job": "price tags, the selected tile's 4 px outline, \"new\" dot"
        },
        {
          "token": "support",
          "hex": "#8D8F93",
          "job": "category labels, sold-out text, meta"
        }
      ],
      "typography": [
        "Display: Schibsted Grotesk (OFL) 800, 84–100 px, sentence case, tracking −0.025 em.",
        "Body: Schibsted Grotesk 500, 40 px (product names, 2 lines max).",
        "Prices: Roboto Mono (Apache-2.0) 500, 48–64 px, tabular, white on the accent tag."
      ],
      "preview": "previews/catalog-grid.gif"
    },
    {
      "slug": "flash-sale",
      "name": "Flash Sale",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "Saturated red field, yellow starburst cards, condensed numbers the height of the screen, an old price slashed on the beat and the new one slamming in with a 3-frame shake.",
      "engine": "hyperframes",
      "bestFor": "time-limited sales, discount codes, seasonal promos, launch-day offers",
      "effort": "low",
      "essence": [
        "In one sentence: a loud, clear, honest offer : what, how much off, until when, how to get it : in under 15 seconds.",
        "Three adjectives: loud, urgent, legible.",
        "Signature move: the price slash : a diagonal yellow bar cuts the old price on a downbeat, the old price sinks to half opacity and the new price lands at 2.2× and settles."
      ],
      "useFor": "sales events, promo codes, bundle offers, last-day reminders, store openings with a discount.",
      "avoidFor": "premium or luxury brands, healthcare, finance products, anything where pressure tactics are inappropriate.",
      "palette": [
        {
          "token": "background",
          "hex": "#E8112D",
          "job": "sale red, centre lit to #F2283F"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "headlines, product names"
        },
        {
          "token": "accent",
          "hex": "#FFDD00",
          "job": "starbursts, new price, countdown digits, the slash"
        },
        {
          "token": "deep",
          "hex": "#5A0610",
          "job": "card shadows, struck-through old price"
        },
        {
          "token": "support",
          "hex": "#1A0A0C",
          "job": "text on yellow cards, code box border"
        }
      ],
      "typography": [
        "Display: Anton (OFL) 400, 160–260 px for numbers, 110–140 px for words, uppercase, tracking 0.",
        "Body: Archivo (OFL) 700, 44–52 px, sentence case (terms line, product names).",
        "Labels: Archivo 800, 30 px, uppercase, tracking 0.06 em (ENDS SUNDAY, CODE)."
      ],
      "preview": "previews/flash-sale.gif"
    },
    {
      "slug": "luxury-product",
      "name": "Luxury Product",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "A product rising out of black into a warm pool of light, a narrow gold light sweep gliding across its surface, a high-contrast serif name over a bronze-gold hairline, and nothing moving faster than it needs to.",
      "engine": "hyperframes + three.js (remotion for macro footage)",
      "bestFor": "jewellery, watches, fragrance, leather goods, fine spirits, premium launches",
      "effort": "medium",
      "essence": [
        "In one sentence: restraint and light : the product is revealed slowly, the way a jeweller lifts a cloth.",
        "Three adjectives: hushed, precise, warm.",
        "Signature move: the light sweep : a 120 px soft band of warm light crosses the product at 25° over two seconds, masked to the object so the background stays black."
      ],
      "useFor": "premium products with surfaces that reward light (metal, glass, leather, stone), limited editions, atelier stories.",
      "avoidFor": "discounts and promos (use `flash-sale`), busy multi-product grids, playful brands.",
      "palette": [
        {
          "token": "background",
          "hex": "#0A0908",
          "job": "warm black"
        },
        {
          "token": "ink",
          "hex": "#EFE7D8",
          "job": "ivory names and lines"
        },
        {
          "token": "accent",
          "hex": "#C9A15A",
          "job": "warm gold: hairlines, the sweep's tint, one italic word"
        },
        {
          "token": "support",
          "hex": "#6E655A",
          "job": "taupe secondary text, edition numbers"
        },
        {
          "token": "plinth",
          "hex": "#17140F",
          "job": "velvet or stone base, the light pool's edge"
        }
      ],
      "typography": [
        "Display: Bodoni Moda (OFL) 400 and italic, 90–120 px, title case, tracking 0.01 em; optical size high for thin hairlines.",
        "Labels: Josefin Sans (OFL) 400, 24–28 px, uppercase, tracking 0.35 em.",
        "Body / captions: Josefin Sans 400, 38–42 px, sentence case, max 2 lines (no captions on the product)."
      ],
      "preview": "previews/luxury-product.gif"
    },
    {
      "slug": "product-hero-turntable",
      "name": "Product Hero Turntable",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "One product turning slowly on a white plinth in a cool-grey studio cove, soft contact shadow, thin leader lines snapping to features with teal dots and monospace specs.",
      "engine": "hyperframes + three.js",
      "bestFor": "product launches, feature tours, spec explainers, store listings",
      "effort": "medium",
      "essence": [
        "In one sentence: the product is the only thing on stage, and every feature gets its own angle and a label you can read.",
        "Three adjectives: precise, clean, tactile.",
        "Signature move: the turntable stop : the product eases to a three-quarter angle and three callouts snap on 0.12 s apart."
      ],
      "useFor": "hardware, cosmetics packaging, bottles, shoes, bags, tools, anything with a shape worth turning.",
      "avoidFor": "services and software (no object), food (use warm photo-led styles), products without a 3D model or turntable photos.",
      "palette": [
        {
          "token": "background",
          "hex": "#DADDE1",
          "job": "cool studio cove, lit to #EEF0F2 in the centre, #C3C7CD at the edges"
        },
        {
          "token": "pedestal",
          "hex": "#F7F8F9",
          "job": "white plinth and label cards"
        },
        {
          "token": "ink",
          "hex": "#15181C",
          "job": "titles, spec values"
        },
        {
          "token": "accent",
          "hex": "#00A8B5",
          "job": "callout dots, the end of leader lines, the active spec"
        },
        {
          "token": "support",
          "hex": "#6B7480",
          "job": "units, secondary labels, leader lines"
        }
      ],
      "typography": [
        "Display: Space Grotesk (OFL) 700, 88–110 px, sentence case, tracking −0.03 em.",
        "Body: Space Grotesk 500, 40–44 px.",
        "Specs and labels: Space Mono (OFL) 400, 26–30 px, uppercase, tracking 0.08 em, tabular digits; units in support grey at 80 % size."
      ],
      "preview": "previews/product-hero-turntable.gif"
    },
    {
      "slug": "ugc-testimonial",
      "name": "UGC Testimonial",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "Real customers' phone clips framed as rounded review cards: their first name and city, the stars they actually gave, and the key phrase of their sentence swept with a marker highlight as they say it.",
      "engine": "remotion (edit) + hyperframes (cards)",
      "bestFor": "customer reviews, social proof ads, service testimonials, app reviews",
      "effort": "medium",
      "essence": [
        "In one sentence: real people, in their own words and their own light, with just enough design to make them readable and credible.",
        "Three adjectives: genuine, warm, specific.",
        "Signature move: the highlight sweep : a translucent amber marker stroke slides behind the key phrase in the review card at the exact moment the customer says it."
      ],
      "useFor": "product and service reviews, app store reviews read aloud, client testimonials for local businesses, course feedback.",
      "avoidFor": "anything where the reviews are not real or not cleared : never script actors as customers without saying so.",
      "palette": [
        {
          "token": "background",
          "hex": "#F5F1EB",
          "job": "warm off-white field around the clips"
        },
        {
          "token": "card",
          "hex": "#FFFFFF",
          "job": "review cards, name plates"
        },
        {
          "token": "ink",
          "hex": "#1D1B19",
          "job": "quotes, names"
        },
        {
          "token": "accent",
          "hex": "#F6A700",
          "job": "stars and the marker highlight (45 % opacity behind text)"
        },
        {
          "token": "support",
          "hex": "#6F6A63",
          "job": "meta text: city, date, platform"
        },
        {
          "token": "verified",
          "hex": "#2E7D5B",
          "job": "the verified-purchase tick, only when the platform confirms it"
        }
      ],
      "typography": [
        "Display: DM Sans (OFL) 700, 72–88 px, sentence case, tracking −0.02 em (opening line, rating summary).",
        "Quotes: DM Sans 500, 52–60 px, line-height 1.25, max 3 lines per card.",
        "Captions on clips: DM Sans 700, 50 px, 3–5 words per chunk, white with a 30 % dark plate."
      ],
      "preview": "previews/ugc-testimonial.gif"
    },
    {
      "slug": "unboxing-pop",
      "name": "Unboxing Pop",
      "category": "ecommerce",
      "categoryEn": "E-commerce & products",
      "categoryFr": "E-commerce & produits",
      "categoryOrder": 2,
      "look": "Top-down on kraft cardboard: flaps fold open one after another, items rise out with a squash, and die-cut pink stickers slap on with an overshoot to name what came in the box.",
      "engine": "hyperframes (+ three.js for the box)",
      "bestFor": "unboxings, subscription boxes, order reveals, \"what's in the kit\"",
      "effort": "medium",
      "essence": [
        "In one sentence: the joy of opening a parcel, paced so each item gets its own little reveal and its own label.",
        "Three adjectives: playful, tactile, generous.",
        "Signature move: the sticker slap : a label lands at 1.6× size, overshoots and settles at a slight angle with a hard little shadow."
      ],
      "useFor": "small brands showing an order, subscription boxes, starter kits, gift sets, merch drops.",
      "avoidFor": "luxury products (use `luxury-product`), serious or medical products, anything without physical packaging.",
      "palette": [
        {
          "token": "background",
          "hex": "#CDA77C",
          "job": "kraft cardboard surface"
        },
        {
          "token": "sticker",
          "hex": "#FFFDF7",
          "job": "sticker bodies, die-cut edges, cards"
        },
        {
          "token": "ink",
          "hex": "#1E1A16",
          "job": "text on stickers and titles"
        },
        {
          "token": "accent",
          "hex": "#FF3E8A",
          "job": "hot pink stickers, tape, the \"new\" label"
        },
        {
          "token": "support",
          "hex": "#FFD23F",
          "job": "secondary yellow stickers (counts, sizes)"
        },
        {
          "token": "shade",
          "hex": "#8A6F52",
          "job": "box interior, shadows on kraft"
        }
      ],
      "typography": [
        "Display: Rubik (OFL) 900, 96–120 px, sentence case, tracking −0.02 em, set on stickers rather than floating.",
        "Sticker labels: Rubik 700, 40–52 px, max 3 words.",
        "Captions: Rubik 600, 54 px, 2–4 words per chunk, ink on a sticker-white plate."
      ],
      "preview": "previews/unboxing-pop.gif"
    },
    {
      "slug": "floorplan-draw-on",
      "name": "Floorplan Draw-On",
      "category": "real-estate",
      "categoryEn": "Real estate & maps",
      "categoryFr": "Immobilier & cartes",
      "categoryOrder": 3,
      "look": "An architect's presentation plan on warm drafting vellum: walls trace and fill solid graphite, door swings arc open, and rooms take an ochre highlighter one by one with their name and area.",
      "engine": "hyperframes (layered SVG); hyperframes + three.js for plan-to-volume",
      "bestFor": "layouts of flats and houses, off-plan sales, renovation before/after, furniture fit",
      "effort": "medium",
      "essence": [
        "In one sentence: understand how a home is laid out in twenty seconds, room by room in walking order.",
        "Three adjectives: legible, architectural, calm.",
        "Signature move: walls trace as outlines and then fill graphite in one sweep (poché); the active room floods with translucent ochre while its label and area stamp in."
      ],
      "useFor": "listing layouts, off-plan apartments, renovations (removed walls dashed), \"does a sofa fit\", room-by-room explainers.",
      "avoidFor": "machine or product anatomy (use `blueprint-schematic`), lifestyle-led premium homes (use `luxury-estate`), plans the user has no right to publish.",
      "palette": [
        {
          "token": "background",
          "hex": "#F0ECE3",
          "job": "warm drafting vellum"
        },
        {
          "token": "poché",
          "hex": "#2B2926",
          "job": "graphite wall fill"
        },
        {
          "token": "ink",
          "hex": "#3A3733",
          "job": "room labels, titles, dimension text"
        },
        {
          "token": "line-fine",
          "hex": "#8C867C",
          "job": "furniture, fixtures, dimension lines (1.5 px)"
        },
        {
          "token": "accent",
          "hex": "#E8A317",
          "job": "ochre highlighter: active room fill at 32 %, active dimension"
        },
        {
          "token": "support",
          "hex": "#7C9AA6",
          "job": "glazing lines and outdoor areas (balcony, terrace hatch)"
        }
      ],
      "typography": [
        "Display: Archivo (OFL) variable, 700, width 87.5, 92–112 px, uppercase, tracking 0.02 em.",
        "Body / captions: Archivo 600, width 100, 50–56 px, sentence case.",
        "Labels: room names Archivo 600 40–46 px uppercase, tracking 0.06 em; areas and dimensions Overpass Mono (OFL) 500 34 px (\"14.6 m²\") and 26 px along dimension lines."
      ],
      "preview": "previews/floorplan-draw-on.gif"
    },
    {
      "slug": "listing-tour-cards",
      "name": "Listing Tour Cards",
      "category": "real-estate",
      "categoryEn": "Real estate & maps",
      "categoryFr": "Immobilier & cartes",
      "categoryOrder": 3,
      "look": "Bright daylight walkthrough footage with slow pans, and crisp white fact cards with a teal edge tab that slide up for price, rooms and area.",
      "engine": "hyperframes (cards) + remotion (optional, footage-heavy edits)",
      "bestFor": "sale and rental listings, agent reels, open-house invites",
      "effort": "medium",
      "essence": [
        "In one sentence: \"could I live here?\" answered in thirty seconds with real rooms and real numbers.",
        "Three adjectives: bright, honest, organised.",
        "Signature move: the fact card: a white card with a 10 px teal tab rises from the bottom while the footage keeps moving, its rows landing one after another."
      ],
      "useFor": "single listings, rentals, open-house invites, \"what this budget buys here\" with real listings, agent introductions.",
      "avoidFor": "top-segment homes where restraint sells (use `luxury-estate`), area price analysis (use `market-stats`), listings without footage or photos of the actual property.",
      "palette": [
        {
          "token": "background",
          "hex": "#FFFDF9",
          "job": "card paper; flat fallback field when no footage is on screen"
        },
        {
          "token": "ink",
          "hex": "#1B2430",
          "job": "card text, price, address"
        },
        {
          "token": "accent",
          "hex": "#0E7C74",
          "job": "deep teal: card edge tab, price figure, active room dot"
        },
        {
          "token": "support",
          "hex": "#E6E1D8",
          "job": "card dividers, inactive chips and dots"
        },
        {
          "token": "muted",
          "hex": "#5F6B78",
          "job": "labels (\"BEDROOMS\", \"LIVING AREA\")"
        }
      ],
      "typography": [
        "Display: Plus Jakarta Sans (OFL) 800, 84–104 px, sentence case, tracking −0.02 em (address, headline).",
        "Price: Plus Jakarta Sans 800, 96 px, tabular figures; currency and period at 56 px in muted.",
        "Body / captions: Plus Jakarta Sans 600, 50–56 px."
      ],
      "preview": "previews/listing-tour-cards.gif"
    },
    {
      "slug": "luxury-estate",
      "name": "Luxury Estate",
      "category": "real-estate",
      "categoryEn": "Real estate & maps",
      "categoryFr": "Immobilier & cartes",
      "categoryOrder": 3,
      "look": "Slow drone and gimbal moves through a high-end home, thin spaced-capital serif titles, a champagne hairline frame and long dissolves: quiet confidence, no shouting about price.",
      "engine": "remotion (footage edit) + hyperframes (titles)",
      "bestFor": "premium listings, architect-designed homes, villas and hotels for sale, developer launch films",
      "effort": "high",
      "essence": [
        "In one sentence: the house carries the film; the graphics behave like an engraved invitation.",
        "Three adjectives: unhurried, refined, spacious.",
        "Signature move: a 1 px champagne hairline frame, inset 56 px, draws in from the four corners while a spaced-capital title fades up letter by letter over a slow drone push."
      ],
      "useFor": "premium properties, villa and hotel listings, developer brand films, architects' portfolios.",
      "avoidFor": "budget rentals, data-heavy updates, fast trend reels (the pace is deliberately slow), projects without high-quality footage (graphics cannot carry this look alone).",
      "palette": [
        {
          "token": "background",
          "hex": "#13100D",
          "job": "umber-black title cards and dips"
        },
        {
          "token": "ink",
          "hex": "#F2EDE3",
          "job": "warm ivory titles and facts"
        },
        {
          "token": "accent",
          "hex": "#CBB089",
          "job": "champagne: hairline frame, dividers, one key word"
        },
        {
          "token": "support",
          "hex": "#7A6F62",
          "job": "taupe secondary text, credits, agent line"
        }
      ],
      "typography": [
        "Display: Cormorant Garamond (OFL) 300–400, 72–96 px, uppercase, tracking 0.24 em.",
        "Body / captions: Jost (OFL) 300, 34–40 px, sentence case, tracking 0.02 em; sentence-level captions, 2 lines max.",
        "Labels: Jost 400, 24–26 px, uppercase, tracking 0.32 em (\"6 BEDROOMS · 820 M²\")."
      ],
      "preview": "previews/luxury-estate.gif"
    },
    {
      "slug": "map-flyover-pins",
      "name": "Map Flyover Pins",
      "category": "real-estate",
      "categoryEn": "Real estate & maps",
      "categoryFr": "Immobilier & cartes",
      "categoryOrder": 3,
      "look": "A dark, desaturated street map tilts and glides between places: a coral route line draws itself, pins drop with a bounce and distance chips type on beside them.",
      "engine": "hyperframes (SVG or vector-tile map); hyperframes + three.js for the 3D arrival",
      "bestFor": "property location, \"how far is it from…\", commutes, branch openings, short itineraries",
      "effort": "medium",
      "essence": [
        "In one sentence: geography is the story; the viewer always knows where they are and how far it is.",
        "Three adjectives: oriented, gliding, factual.",
        "Signature move: the route line draws in coral on a muted map while the camera follows its head at a 35° tilt, ending in a pin drop with a distance chip."
      ],
      "useFor": "listing location reels, commute comparisons, \"3 places within 10 minutes of this flat\", office or shop openings, delivery areas, trips with up to 5 stops.",
      "avoidFor": "amenity inventories around one home (use `neighborhood-guide`), multi-day travel diaries with transport icons (use `route-journey`), intercontinental routes (start from `templates/globe-arcs-3d`).",
      "palette": [
        {
          "token": "background",
          "hex": "#0E1C22",
          "job": "land and the field outside the map, deep teal slate"
        },
        {
          "token": "water",
          "hex": "#08131A",
          "job": "rivers, sea, lakes"
        },
        {
          "token": "roads",
          "hex": "#2C4048",
          "job": "minor roads; major roads #3E5660"
        },
        {
          "token": "ink",
          "hex": "#EDF3F0",
          "job": "titles, chips, active place names"
        },
        {
          "token": "accent",
          "hex": "#FF6A3D",
          "job": "route line, active pin, distance chip edge"
        },
        {
          "token": "support",
          "hex": "#7FA3A6",
          "job": "muted place labels, inactive pins"
        }
      ],
      "typography": [
        "Display: Manrope (OFL) 800, 88–110 px, sentence case, tracking −0.02 em.",
        "Body / captions: Manrope 700, 52–60 px, 2–5 words per chunk.",
        "Labels: DM Mono (OFL) 500, 28–32 px, uppercase, tracking 0.12 em (\"2.4 KM · 6 MIN\"); place names on the map in Manrope 600 30 px with a 6 px halo in the land colour."
      ],
      "preview": "previews/map-flyover-pins.gif"
    },
    {
      "slug": "market-stats",
      "name": "Market Stats",
      "category": "real-estate",
      "categoryEn": "Real estate & maps",
      "categoryFr": "Immobilier & cartes",
      "categoryOrder": 3,
      "look": "A crisp property research note on cool paper: price-per-m² columns rise, districts line up as sorted bars, and one raspberry district with a trend arrow carries the story.",
      "engine": "hyperframes (SVG charts); hyperframes + three.js for one hero chart",
      "bestFor": "housing market updates, rent vs buy, district comparisons, agency market reports",
      "effort": "medium",
      "essence": [
        "In one sentence: a dated, sourced market finding that a buyer or seller can repeat at dinner.",
        "Three adjectives: precise, sober, local.",
        "Signature move: the district ladder: grey bars grow, re-sort by value, and the subject district turns raspberry with a ▲/▼ arrow and its year-on-year change."
      ],
      "useFor": "quarterly updates, \"what one budget buys in five districts\", rent-to-price ratios, new-build vs resale, gross yields.",
      "avoidFor": "a single listing (use `listing-tour-cards`), non-property data (use `data-story`), forecasts dressed as facts.",
      "palette": [
        {
          "token": "background",
          "hex": "#F2F3EF",
          "job": "cool report paper"
        },
        {
          "token": "ink",
          "hex": "#14202B",
          "job": "titles, values, labels"
        },
        {
          "token": "neutral",
          "hex": "#A3ADB5",
          "job": "all non-highlighted bars and lines"
        },
        {
          "token": "axis",
          "hex": "#C9CFD3",
          "job": "baseline and tick marks only"
        },
        {
          "token": "accent",
          "hex": "#C9184A",
          "job": "raspberry: the subject district, its arrow and value"
        },
        {
          "token": "support",
          "hex": "#2E6F95",
          "job": "steel blue: one second series (e.g. rent next to price)"
        }
      ],
      "typography": [
        "Display: Libre Franklin (OFL) 800, 80–96 px, sentence case, tracking −0.02 em, written as the finding (\"Kadıköy rose fastest\").",
        "Values: Libre Franklin 700, tabular figures, 64–120 px; units at 60 % size in neutral.",
        "Body / captions and axis labels: Libre Franklin 500, 28–30 px (axis), 48–54 px (captions)."
      ],
      "preview": "previews/market-stats.gif"
    },
    {
      "slug": "neighborhood-guide",
      "name": "Neighborhood Guide",
      "category": "real-estate",
      "categoryEn": "Real estate & maps",
      "categoryFr": "Immobilier & cartes",
      "categoryOrder": 3,
      "look": "A friendly daylight street map centred on one home: walking-time rings breathe outward and amenity badges pop in category by category: cafés, schools, parks, transit.",
      "engine": "hyperframes (SVG map); hyperframes + three.js for the tilted intro",
      "bestFor": "area guides, relocation, \"what's within 10 minutes\", local business area promos",
      "effort": "medium",
      "essence": [
        "In one sentence: what daily life looks like around this address, measured in minutes on foot.",
        "Three adjectives: friendly, practical, local.",
        "Signature move: three cobalt rings (5 / 10 / 15 min) bloom from the home pin, then one category of round icon badges pops in nearest-first with a count chip (\"6 cafés · ≤ 5 min\")."
      ],
      "useFor": "neighbourhood guides, relocation reels, the \"around the corner\" segment of a listing, school-run and commute explainers, local shop area guides.",
      "avoidFor": "point-to-point routes (use `map-flyover-pins`), price analysis (use `market-stats`), safety or crime claims (only with official sourced data; otherwise leave them out).",
      "palette": [
        {
          "token": "background",
          "hex": "#F1EEE5",
          "job": "land, warm map paper"
        },
        {
          "token": "water",
          "hex": "#BFD6E2",
          "job": "rivers, sea, lakes"
        },
        {
          "token": "parks",
          "hex": "#D5E3C8",
          "job": "parks and green space (content, low saturation)"
        },
        {
          "token": "ink",
          "hex": "#23302A",
          "job": "titles, labels, inactive badge icons"
        },
        {
          "token": "accent",
          "hex": "#2B54D6",
          "job": "cobalt: home pin, walking rings, active category"
        },
        {
          "token": "support",
          "hex": "#8B8579",
          "job": "minor labels, past categories"
        }
      ],
      "typography": [
        "Display: Bricolage Grotesque (OFL) 800, 90–110 px, sentence case, tracking −0.03 em.",
        "Body / captions: Atkinson Hyperlegible (OFL) 700, 50–56 px.",
        "Labels: Atkinson Hyperlegible 700, 28–30 px with a 5 px paper halo on the map; count chips Bricolage Grotesque 700 34 px."
      ],
      "preview": "previews/neighborhood-guide.gif"
    },
    {
      "slug": "athlete-hype-reel",
      "name": "Athlete Hype Reel",
      "category": "sports",
      "categoryEn": "Football & sports",
      "categoryFr": "Football & sports",
      "categoryOrder": 4,
      "look": "Fast highlights of one athlete: on the decisive frame the action freezes, the frame turns to a crushed-black duotone, the athlete is lifted out, a huge wide name slams in behind them and electric-blue stat chips snap on.",
      "engine": "remotion (footage cut) + hyperframes (slams and chips)",
      "bestFor": "individual highlight reels, recruiting and scouting tapes, signing posts, season recaps, any sport",
      "effort": "high",
      "essence": [
        "In one sentence: one person, their best moments, cut so the music feels like it was made for them.",
        "Three adjectives: explosive, personal, rhythmic.",
        "Signature move: the freeze slam: a speed ramp into a freeze, the frame goes duotone, the cut-out athlete steps forward and the name sits sandwiched between background and body."
      ],
      "useFor": "recruiting tapes, end-of-season reels, signing or birthday posts for an athlete, combine and showcase clips, individual sports (tennis, athletics, combat, skate).",
      "avoidFor": "team tactics (use `tactics-board`), news (use `transfer-breaking`), injury or sensitive stories.",
      "palette": [
        {
          "token": "background",
          "hex": "#08090B",
          "job": "crushed black, dark end of the freeze duotone"
        },
        {
          "token": "duotone-light",
          "hex": "#DCE3EC",
          "job": "cool white, light end of the freeze duotone"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "name, numbers"
        },
        {
          "token": "accent",
          "hex": "#2D7BFF",
          "job": "electric blue: stat chips' edge, name underline, cut-out rim light (8 px, 40 %)"
        },
        {
          "token": "support",
          "hex": "#3A3F47",
          "job": "chip fill, secondary text plates"
        }
      ],
      "typography": [
        "Display: Unbounded (OFL) 900, 160–260 px, uppercase, tracking −0.03 em, skewed −8° by transform; surname huge, first name 64 px above.",
        "Body / captions: Exo 2 (OFL) 600 italic, 48–54 px, used sparingly (most reels are music-led).",
        "Labels: chips in Exo 2 700 italic, 40–48 px uppercase; numbers Exo 2 800 tabular; small labels Exo 2 600 26 px, tracking 0.14 em."
      ],
      "preview": "previews/athlete-hype-reel.gif"
    },
    {
      "slug": "fixture-countdown",
      "name": "Fixture Countdown",
      "category": "sports",
      "categoryEn": "Football & sports",
      "categoryFr": "Football & sports",
      "categoryOrder": 4,
      "look": "A printed matchday-programme feel on warm paper: split-flap tiles clatter to the next opponent and date, a giant days-to-go number ticks down, and the group table slides rows into their new order.",
      "engine": "hyperframes",
      "bestFor": "next-match posts, season and month schedules, tournament group stages, ticket reminders, local league updates",
      "effort": "low",
      "essence": [
        "In one sentence: anticipation you can read at a glance: who, when, how many days.",
        "Three adjectives: tactile, orderly, expectant.",
        "Signature move: a row of dark split-flap tiles flips through a few letters each, left to right, and settles on the opponent's name."
      ],
      "useFor": "next-fixture announcements, month and season schedules, group-stage tables, days-to-go series, kickoff reminders for amateur and youth leagues.",
      "avoidFor": "live scores and lineups (use `matchday-graphics`), transfer news (use `transfer-breaking`), urgent breaking stories (the flaps read as calm).",
      "palette": [
        {
          "token": "background",
          "hex": "#F4F1EA",
          "job": "warm programme paper"
        },
        {
          "token": "ink",
          "hex": "#111827",
          "job": "titles, table text"
        },
        {
          "token": "tile",
          "hex": "#1B1F27",
          "job": "split-flap tiles; characters in #F4F1EA"
        },
        {
          "token": "accent",
          "hex": "#0F8A3C",
          "job": "pitch green: days number, \"NEXT\" marker, qualification bars"
        },
        {
          "token": "support",
          "hex": "#C8C2B5",
          "job": "hairline dividers, inactive rows"
        },
        {
          "token": "muted",
          "hex": "#6B6558",
          "job": "venue, competition, dates in lists"
        }
      ],
      "typography": [
        "Display: Oswald (OFL) 600, 110–180 px, uppercase, tracking 0.01 em.",
        "Flap characters: Oswald 500, 120 px, one character per 92×150 px tile; days number Oswald 700, 360–420 px, accent.",
        "Body / captions and tables: Hanken Grotesk (OFL) 600, 36–40 px in tables (tabular-nums), 48–54 px for captions."
      ],
      "preview": "previews/fixture-countdown.gif"
    },
    {
      "slug": "matchday-graphics",
      "name": "Matchday Graphics",
      "category": "sports",
      "categoryEn": "Football & sports",
      "categoryFr": "Football & sports",
      "categoryOrder": 4,
      "look": "A night-match broadcast package: navy field under floodlight haze, slanted score panels in the two kit colours, lineups that slide in by line, and an amber kickoff countdown.",
      "engine": "hyperframes (graphics) + remotion (optional, footage-heavy edits)",
      "bestFor": "match previews, lineups, live-score and full-time posts for clubs, fan and sports-media accounts",
      "effort": "medium",
      "essence": [
        "In one sentence: it should feel as if the stadium lights have just come on.",
        "Three adjectives: electric, ordered, big-occasion.",
        "Signature move: two team blocks slide in from opposite sides and meet at a 12° slanted divider; the score digits drop in and a soft floodlight beam sweeps across the panel once."
      ],
      "useFor": "matchday announcements, kickoff countdowns, starting XIs, half-time and full-time scores, key-stat posts, any sport with two sides.",
      "avoidFor": "tactical explanation (use `tactics-board`), one player's story (use `athlete-hype-reel`), long-range schedules (use `fixture-countdown`).",
      "palette": [
        {
          "token": "background",
          "hex": "#0A1022",
          "job": "night navy, floodlight pools of #1B2A4A from the top"
        },
        {
          "token": "panel",
          "hex": "#121B33",
          "job": "glass score and lineup panels, 1 px white 12 % border"
        },
        {
          "token": "ink",
          "hex": "#F4F6FB",
          "job": "names, digits, headlines"
        },
        {
          "token": "accent",
          "hex": "#FFA41B",
          "job": "floodlight amber: countdown, live dot, goal minute, key stat"
        },
        {
          "token": "support",
          "hex": "#8C97B2",
          "job": "competition, venue, matchday labels"
        }
      ],
      "typography": [
        "Display: Big Shoulders Display (OFL) 900, 120–220 px, uppercase, tracking 0.01 em (team names, \"FULL TIME\").",
        "Score digits: Big Shoulders Display 900, 300–360 px, tabular.",
        "Body / captions: Barlow (OFL) 600, 44–52 px; lineup names Barlow 600 40 px with shirt numbers in Big Shoulders Display 800."
      ],
      "preview": "previews/matchday-graphics.gif"
    },
    {
      "slug": "player-stat-card",
      "name": "Player Stat Card",
      "category": "sports",
      "categoryEn": "Football & sports",
      "categoryFr": "Football & sports",
      "categoryOrder": 4,
      "look": "A tall collectible card with a cut-out player breaking its top edge, a silver foil border that catches one moving light, a mint radar that unfolds and ratings that count up digit by digit.",
      "engine": "hyperframes + three.js (card tilt) or hyperframes (flat)",
      "bestFor": "player profiles, scouting summaries, season reviews, head-to-heads, academy player cards",
      "effort": "medium",
      "essence": [
        "In one sentence: one player's strengths in a single object you would want to keep.",
        "Three adjectives: collectible, data-backed, crisp.",
        "Signature move: the card rises face-down, flips with a ±12° tilt, a specular band crosses the foil border once, and a hexagon radar unfolds from the centre in mint."
      ],
      "useFor": "player profiles, scouting notes, end-of-season cards, \"who is better\" comparisons, amateur or academy cards made with consent.",
      "avoidFor": "team results (use `matchday-graphics`), fast highlight edits (use `athlete-hype-reel`), any ranking of minors that could embarrass them.",
      "palette": [
        {
          "token": "background",
          "hex": "#121418",
          "job": "graphite field with a #1E2228 light pool behind the card"
        },
        {
          "token": "card",
          "hex": "#1A1D22",
          "job": "matte card face; foil border sweeps #D9DEE4 → #8E969F → #D9DEE4"
        },
        {
          "token": "ink",
          "hex": "#F1F4F6",
          "job": "name, values, labels"
        },
        {
          "token": "accent",
          "hex": "#43E0A0",
          "job": "mint: radar fill (30 %) and edge, the top value, active chip"
        },
        {
          "token": "support",
          "hex": "#59616C",
          "job": "radar web, muted labels, comparison polygon"
        }
      ],
      "typography": [
        "Display: Anybody (OFL) 900, width 130–150 %, 96–130 px, uppercase, tracking −0.01 em (surname); first name 44 px above it.",
        "Rating: Anybody 900, width 75 %, 220 px, tabular.",
        "Body / captions: Anybody 600, width 100 %, 46–52 px."
      ],
      "preview": "previews/player-stat-card.gif"
    },
    {
      "slug": "tactics-board",
      "name": "Tactics Board",
      "category": "sports",
      "categoryEn": "Football & sports",
      "categoryFr": "Football & sports",
      "categoryOrder": 4,
      "look": "A tilted matte-green pitch where flat player tokens shift into shape, pass arrows draw ball by ball, and cyan pressing zones bloom over the space that matters.",
      "engine": "hyperframes (SVG board) or hyperframes + three.js (tilted pitch)",
      "bestFor": "tactical analysis, coaching sessions, formation explainers, \"how this goal was built\"",
      "effort": "medium",
      "essence": [
        "In one sentence: make one tactical idea visible, then prove it with the real clip.",
        "Three adjectives: analytical, clear, patient.",
        "Signature move: the pressing trap: cream tokens converge on the ball carrier while a translucent cyan polygon closes around him and the passing lanes go dashed."
      ],
      "useFor": "tactical breakdowns, coaching drills, formation changes, set pieces, academy video sessions.",
      "avoidFor": "match results and lineups (use `matchday-graphics`), drawing over real footage (use `telestrator-replay`), single-player profiles (use `player-stat-card`).",
      "palette": [
        {
          "token": "background",
          "hex": "#18221F",
          "job": "slate surround, softly vignetted"
        },
        {
          "token": "pitch",
          "hex": "#1F5A3B",
          "job": "matte turf, mow bands of #22633F (pitch content, 9 bands)"
        },
        {
          "token": "ink",
          "hex": "#E7EFE9",
          "job": "pitch markings at 70 %, titles, labels"
        },
        {
          "token": "team-focus",
          "hex": "#F3EFE4",
          "job": "cream tokens of the team being analysed, numbers in #18221F"
        },
        {
          "token": "team-other",
          "hex": "#6E7B76",
          "job": "grey opponent tokens, white numbers"
        },
        {
          "token": "accent",
          "hex": "#2EE6FF",
          "job": "cyan: pressing zones (18 % fill, 3 px edge), key pass, highlight ring"
        }
      ],
      "typography": [
        "Display: Saira Condensed (OFL) 700, 96–120 px, uppercase, tracking 0.02 em (phase titles).",
        "Body / captions: Saira (OFL) 500, 46–52 px.",
        "Labels: Saira Condensed 600, 28 px, uppercase, tracking 0.12 em (\"4-3-3\", \"34'\", \"PHASE 2/3\"); token numbers Saira 700 30 px."
      ],
      "preview": "previews/tactics-board.gif"
    },
    {
      "slug": "telestrator-replay",
      "name": "Telestrator Replay",
      "category": "sports",
      "categoryEn": "Football & sports",
      "categoryFr": "Football & sports",
      "categoryOrder": 4,
      "look": "Real match footage slows and freezes, everything dims except one player, and bright yellow pen strokes are drawn over the play (rings, arrows, distance lines) that stay pinned to the pitch when the replay rolls on.",
      "engine": "hyperframes (overlays) + remotion (optional, footage-heavy edits)",
      "bestFor": "analysis on real footage, refereeing decisions, coaching feedback on amateur and academy video",
      "effort": "high",
      "essence": [
        "In one sentence: stop the play at the exact frame and point at what everyone missed.",
        "Three adjectives: forensic, direct, live-feeling.",
        "Signature move: freeze and spotlight: the clip ramps to a stop, the frame outside an elliptical spotlight drops to 45 % brightness, and a yellow ring draws itself round the player's feet in the pitch's perspective."
      ],
      "useFor": "tactical moments on real footage, offside and foul explainers, coach feedback on a team's own matches, individual technique corrections.",
      "avoidFor": "recreated play without footage (use `tactics-board`), hype edits (use `athlete-hype-reel`), footage the user has no licence for.",
      "palette": [
        {
          "token": "accent",
          "hex": "#FFE11A",
          "job": "telestrator yellow: primary strokes, rings, the key arrow"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "secondary strokes (other options), label text"
        },
        {
          "token": "panel",
          "hex": "#0F1113",
          "job": "label plates at 85 %"
        },
        {
          "token": "support",
          "hex": "#FF5A36",
          "job": "red-orange: the wrong option or the error, never more than one stroke"
        }
      ],
      "typography": [
        "Display: Teko (OFL) 600, 110–150 px, uppercase, tracking 0.02 em (\"THE MISTAKE\", \"WATCH NUMBER 6\").",
        "Body / captions: Atkinson Hyperlegible (OFL) 700, 46–52 px.",
        "Labels: Teko 500, 34–40 px, uppercase, on panel plates (\"4.2 M\", \"0.6 S\"); match minute and timecode Atkinson Hyperlegible 700 26 px, tabular."
      ],
      "preview": "previews/telestrator-replay.gif"
    },
    {
      "slug": "transfer-breaking",
      "name": "Transfer Breaking",
      "category": "sports",
      "categoryEn": "Football & sports",
      "categoryFr": "Football & sports",
      "categoryOrder": 4,
      "look": "A hard red breaking bar tears across the frame, the screen splits diagonally into two club-colour fields, a fee odometer rolls up, and a five-step meter shows how confirmed the story really is.",
      "engine": "hyperframes",
      "bestFor": "transfer news, contract renewals, signing announcements, rumour round-ups for sports media and fan accounts",
      "effort": "low",
      "essence": [
        "In one sentence: urgent news delivered fast, with its certainty shown openly.",
        "Three adjectives: urgent, punchy, accountable.",
        "Signature move: the confirmation meter: five segments (Rumour · Talks · Agreed · Medical · Official) fill in yellow up to the current stage, with the source named beside it."
      ],
      "useFor": "transfer and contract news, official signings, weekly rumour round-ups, coach appointments.",
      "avoidFor": "match results (use `matchday-graphics`), player analysis (use `player-stat-card`), stories nobody credible has reported.",
      "palette": [
        {
          "token": "background",
          "hex": "#101115",
          "job": "newsroom near-black, hard top light pool of #1C1E25"
        },
        {
          "token": "ink",
          "hex": "#F6F6F4",
          "job": "headlines, names, fee digits"
        },
        {
          "token": "accent",
          "hex": "#FF2443",
          "job": "breaking red: bar, \"BREAKING\" tag, live dot"
        },
        {
          "token": "support",
          "hex": "#FFCF33",
          "job": "confirmation-meter fill and the current-stage label only"
        },
        {
          "token": "muted",
          "hex": "#9A9CA3",
          "job": "sources, dates, secondary text"
        }
      ],
      "typography": [
        "Display: Kanit (OFL) 800 italic, 110–170 px, uppercase, tracking −0.01 em, line height 0.95.",
        "Fee digits: Kanit 800 upright, 200–260 px, tabular, each digit in its own column for the odometer.",
        "Body / captions: Public Sans (OFL) 600, 46–54 px."
      ],
      "preview": "previews/transfer-breaking.gif"
    },
    {
      "slug": "archival-newsreel",
      "name": "Archival Newsreel",
      "category": "documentary",
      "categoryEn": "Documentary & storytelling",
      "categoryFr": "Documentaire & récits",
      "categoryOrder": 5,
      "look": "Black-and-white film stock, gate weave and dust, bold slab-serif title cards, and an announcer's cadence : history told like a cinema bulletin.",
      "engine": "canvas (film effects) + hyperframes (title cards)",
      "bestFor": "\"how it started\", anniversaries, history of a technology or company",
      "effort": "medium",
      "essence": [
        "In one sentence: the past reported as breaking news.",
        "Three adjectives: authoritative, grainy, rhythmic.",
        "Signature move: a full-frame title card that thumps in, holds, and cuts to footage with a flicker."
      ],
      "useFor": "timelines, \"the first time…\", origin stories, museum-style explainers using public-domain archive material.",
      "avoidFor": "modern product UI (cut out of the style for real screenshots), upbeat lifestyle content.",
      "palette": [
        {
          "token": "black",
          "hex": "#0B0B0A",
          "job": "crushed shadows, card backgrounds"
        },
        {
          "token": "silver",
          "hex": "#D8D4C8",
          "job": "highlights, title text (warm, never pure white)"
        },
        {
          "token": "mid",
          "hex": "#7D7A72",
          "job": "mid-tones of the footage"
        },
        {
          "token": "accent",
          "hex": "#B8352B",
          "job": "one stamp of red for dates or \"FIRST\" stamps (optional)"
        }
      ],
      "typography": [
        "Title cards: Alfa Slab One or Roboto Slab (OFL) 120–180 px, uppercase, tracking 0.02 em, centred.",
        "Sub-cards and dates: Oswald (OFL) 500, 56 px, uppercase, tracking 0.1 em.",
        "Captions: Oswald 500 48 px in silver on a black bar."
      ],
      "preview": "previews/archival-newsreel.gif"
    },
    {
      "slug": "cosmos-scale",
      "name": "Cosmos Scale",
      "category": "documentary",
      "categoryEn": "Documentary & storytelling",
      "categoryFr": "Documentaire & récits",
      "categoryOrder": 5,
      "look": "Black space with honest proportions: planets and stars at true relative size, a camera that pulls back one order of magnitude at a time, and amber counters that roll out kilometres and light-time.",
      "engine": "hyperframes + three.js (canvas starfield)",
      "bestFor": "astronomy, space missions, \"how big is…\", distance and light-time explainers",
      "effort": "high",
      "essence": [
        "In one sentence: feel the size of things through exact comparison, not adjectives.",
        "Three adjectives: vast, exact, calm.",
        "Signature move: the camera pulls back ten times every 2.5 s while the counter in the corner rolls and the scale bar relabels itself."
      ],
      "useFor": "planet and star comparisons, distances, missions, light-travel time, explaining a real telescope image.",
      "avoidFor": "astrology, science fiction, topics that need people on screen.",
      "palette": [
        {
          "token": "background",
          "hex": "#03050A",
          "job": "deep space; light only near a star"
        },
        {
          "token": "ink",
          "hex": "#E4EAF4",
          "job": "titles and labels"
        },
        {
          "token": "accent",
          "hex": "#FFB867",
          "job": "sunlit amber: counters, scale bar, the \"you are here\" marker"
        },
        {
          "token": "support",
          "hex": "#6E86A8",
          "job": "orbit paths, secondary labels, leader lines"
        },
        {
          "token": "dim",
          "hex": "#2A3446",
          "job": "inactive orbits, far labels"
        }
      ],
      "typography": [
        "Display: Space Grotesk (OFL) 300 at 120–150 px, sentence case, tracking −0.02 em; 700 for one emphasised word.",
        "Counters: Space Mono (OFL) 700, 88–110 px, tabular, locale thousands separators; unit at 40 px in support.",
        "Labels: Space Grotesk 500, 30 px, uppercase, tracking 0.14 em, attached by 1 px leader lines."
      ],
      "preview": "previews/cosmos-scale.gif"
    },
    {
      "slug": "history-map-campaign",
      "name": "History Map Campaign",
      "category": "documentary",
      "categoryEn": "Documentary & storytelling",
      "categoryFr": "Documentaire & récits",
      "categoryOrder": 5,
      "look": "An engraved map on aged paper where two inks advance and retreat: tapered arrows sweep along routes, borders redraw, and a dated caption ticks forward with every move.",
      "engine": "hyperframes (SVG map) + three.js for globe openers",
      "bestFor": "campaigns and battles, empires, migrations, border changes, trade routes",
      "effort": "high",
      "essence": [
        "In one sentence: history moving across real geography, one dated step at a time.",
        "Three adjectives: grave, legible, sweeping.",
        "Signature move: a thick madder arrow sweeps along a route, its head landing as the date in the caption rolls to the new day."
      ],
      "useFor": "military campaigns, the rise and fall of states, explorers' routes, treaties and partitions, historic trade networks.",
      "avoidFor": "conflicts still in progress (fronts change daily and the look implies settled fact), stories without geography.",
      "palette": [
        {
          "token": "background",
          "hex": "#D9C9A0",
          "job": "aged map paper, darkening to #BFA97A at the edges"
        },
        {
          "token": "ink",
          "hex": "#3B2B1B",
          "job": "iron-gall sepia: coastlines, rivers, labels, captions"
        },
        {
          "token": "accent",
          "hex": "#A3261E",
          "job": "madder: the force or border moving now"
        },
        {
          "token": "support",
          "hex": "#2E4A6B",
          "job": "indigo: the opposing force or the old border"
        },
        {
          "token": "sea",
          "hex": "#B9BFA8",
          "job": "faded wash for water"
        }
      ],
      "typography": [
        "Display: Cormorant SC (OFL) 700, 100–130 px, small caps, tracking 0.06 em : chapter names and region names.",
        "Body / captions: EB Garamond (OFL) 500, 50 px, sentence case; lining figures for dates.",
        "Labels: EB Garamond italic 34 px for rivers and seas (water in italic, the cartographic convention); Cormorant SC 600 30 px tracked 0.2 em for countries."
      ],
      "preview": "previews/history-map-campaign.gif"
    },
    {
      "slug": "interview-doc",
      "name": "Interview Doc",
      "category": "documentary",
      "categoryEn": "Documentary & storytelling",
      "categoryFr": "Documentaire & récits",
      "categoryOrder": 5,
      "look": "Quiet documentary interview: a person framed off-centre, name supers that slide out from behind a thin amber rule, slow pushes on b-roll, and serif chapter cards on black.",
      "engine": "remotion (footage edit) + hyperframes (supers, chapter cards)",
      "bestFor": "founder stories, oral histories, expert interviews, customer stories, mini-docs",
      "effort": "medium",
      "essence": [
        "In one sentence: someone tells their story and the edit stays out of the way.",
        "Three adjectives: honest, unhurried, intimate.",
        "Signature move: the name super : an amber 4 px rule extends to 420 px and the name and role rise from behind it."
      ],
      "useFor": "interviews, profiles, community portraits, behind-the-scenes, case studies told by the people involved.",
      "avoidFor": "voice-only scripts without footage of the speaker, fast hype edits, list-style tips.",
      "palette": [
        {
          "token": "background",
          "hex": "#101211",
          "job": "off-black for chapter cards and pillar areas"
        },
        {
          "token": "ink",
          "hex": "#EEEAE2",
          "job": "warm white for supers, titles, subtitles"
        },
        {
          "token": "accent",
          "hex": "#E3A63C",
          "job": "amber: the super rule, chapter number, progress dot"
        },
        {
          "token": "support",
          "hex": "#8D918C",
          "job": "roles, dates, locations"
        }
      ],
      "typography": [
        "Chapter cards: Source Serif 4 (OFL) 600, 96–120 px, sentence case, tracking −0.01 em; chapter number above in Public Sans 600, 30 px, tracked 0.2 em.",
        "Supers: Public Sans (OFL) 600, 50 px for the name; 400, 36 px for the role; 30 px muted for place and year.",
        "Subtitles: Public Sans 600, 46 px, two lines max, 38 characters per line, soft 2 px shadow : full verbatim subtitles, not word-pop captions."
      ],
      "preview": "previews/interview-doc.gif"
    },
    {
      "slug": "nature-field-notes",
      "name": "Nature Field Notes",
      "category": "documentary",
      "categoryEn": "Documentary & storytelling",
      "categoryFr": "Documentaire & récits",
      "categoryOrder": 5,
      "look": "A naturalist's notebook: an ink sketch of the animal draws itself and real footage fades in beneath until they match, with specimen tags on string, scale bars and coordinates in the margin.",
      "engine": "canvas (sketch strokes) + hyperframes (plates, labels)",
      "bestFor": "wildlife and plant profiles, ecology, trails and parks, citizen science",
      "effort": "medium",
      "essence": [
        "In one sentence: patient observation, written down by hand and checked against the real thing.",
        "Three adjectives: curious, quiet, precise.",
        "Signature move: sketch to life : the drawn outline lies over the first frame of real footage, the footage plays, and the ink lifts away."
      ],
      "useFor": "species profiles, migration and seasonal behaviour, park and trail guides, conservation updates, research summaries for a general audience.",
      "avoidFor": "product and tech content, urban topics, anything without real photos or footage of the subject.",
      "palette": [
        {
          "token": "background",
          "hex": "#E6DFC8",
          "job": "notebook paper, warm, unevenly lit"
        },
        {
          "token": "ink",
          "hex": "#2F3B2A",
          "job": "olive-black ink: sketches, handwriting, labels"
        },
        {
          "token": "accent",
          "hex": "#F2661C",
          "job": "survey-tape orange: the subject's tag, the one coordinate pair, scale bars"
        },
        {
          "token": "support",
          "hex": "#7C8B6A",
          "job": "lichen grey-green: secondary notes, pencil construction lines"
        },
        {
          "token": "tag",
          "hex": "#F7F2E2",
          "job": "specimen-tag card stock"
        }
      ],
      "typography": [
        "Display: Fraunces (OFL) italic 600, 96–120 px, optical size 72, sentence case : the common name.",
        "Scientific name: Fraunces italic 400, 44 px, always italic, genus capitalised, species lower case.",
        "Notes: Shadows Into Light Two (OFL) 46–56 px in ink, six words per note at most."
      ],
      "preview": "previews/nature-field-notes.gif"
    },
    {
      "slug": "timeline-chronicle",
      "name": "Timeline Chronicle",
      "category": "documentary",
      "categoryEn": "Documentary & storytelling",
      "categoryFr": "Documentaire & récits",
      "categoryOrder": 5,
      "look": "A museum wall painted deep green: one horizontal line runs through the frame, big serif years roll past like an odometer, and mounted photo cards hang from the line on thin wires.",
      "engine": "hyperframes",
      "bestFor": "company and product histories, biographies, \"how X changed\", anniversaries",
      "effort": "medium",
      "essence": [
        "In one sentence: time as a walk along an exhibition wall, one dated exhibit at a stop.",
        "Three adjectives: orderly, warm, informative.",
        "Signature move: the camera dollies right, the next year rolls into place digit by digit, and a mounted photo drops onto its wire and settles."
      ],
      "useFor": "milestones, version histories, careers, \"a decade in a minute\", origin-to-today stories.",
      "avoidFor": "arguments that are not chronological, stories whose dates are uncertain, data-heavy comparisons (use `data-story`).",
      "palette": [
        {
          "token": "background",
          "hex": "#17302F",
          "job": "gallery-green wall, spotlight pool #234542 behind the current card"
        },
        {
          "token": "ink",
          "hex": "#F3EEE3",
          "job": "years, titles"
        },
        {
          "token": "accent",
          "hex": "#FF8C61",
          "job": "coral: the current year marker and the progress fill on the line"
        },
        {
          "token": "mount",
          "hex": "#FBF8F1",
          "job": "photo mounts and label plates"
        },
        {
          "token": "support",
          "hex": "#8FA6A1",
          "job": "past markers, future ticks, muted captions"
        }
      ],
      "typography": [
        "Years: DM Serif Display (OFL) 400, 220–280 px, lining figures, tracking −0.02 em.",
        "Titles: Work Sans (OFL) 700, 64 px, sentence case.",
        "Label plates: Work Sans 400, 34 px in ink-dark #1E2523 on mount; credit line Work Sans 500, 24 px, uppercase, tracked 0.12 em."
      ],
      "preview": "previews/timeline-chronicle.gif"
    },
    {
      "slug": "true-crime-board",
      "name": "True Crime Board",
      "category": "documentary",
      "categoryEn": "Documentary & storytelling",
      "categoryFr": "Documentaire & récits",
      "categoryOrder": 5,
      "look": "A dim corkboard under one desk lamp: case photos pinned at slight angles, red string pulled between them, typewritten dates, and black redaction bars that lift one line at a time.",
      "engine": "hyperframes",
      "bestFor": "case recaps, fraud and scam stories, historical mysteries, court-case explainers",
      "effort": "medium",
      "essence": [
        "In one sentence: the viewer stands at the investigator's wall and watches each connection being made.",
        "Three adjectives: tense, methodical, tactile.",
        "Signature move: a red string pulls taut from one pinned photo to the next, and the camera travels along it."
      ],
      "useFor": "documented criminal cases, frauds, cold cases with public records, investigative-journalism recaps, \"how they were caught\".",
      "avoidFor": "light or comic topics, trials still running where the layout would imply guilt, stories whose only source is a rumour thread.",
      "palette": [
        {
          "token": "background",
          "hex": "#1F1915",
          "job": "dark cork field; warm lamp pool #3A3128 from top-left"
        },
        {
          "token": "paper",
          "hex": "#E8DFC8",
          "job": "manila folders, index cards, photo borders, light text on the board"
        },
        {
          "token": "ink",
          "hex": "#191714",
          "job": "typewritten text on paper"
        },
        {
          "token": "accent",
          "hex": "#C1121F",
          "job": "red string, circled names, one stamp per scene"
        },
        {
          "token": "support",
          "hex": "#8C7F6A",
          "job": "pin heads, muted labels, faded notes"
        }
      ],
      "typography": [
        "Display: Anton (OFL) 400, 120–160 px, uppercase, tracking 0.01 em : case titles and chapter words.",
        "Typewriter: Special Elite (Apache-2.0) 44–56 px for dates, file numbers and card notes; keep its rough edges.",
        "Captions: Archivo Narrow (OFL) 700, 52 px, sentence case, on a paper strip."
      ],
      "preview": "previews/true-crime-board.gif"
    },
    {
      "slug": "blueprint-schematic",
      "name": "Blueprint Schematic",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "White technical line work on deep cyanotype blue: parts drawn stroke by stroke, dimension lines, callouts and exploded views : how a thing is built.",
      "engine": "hyperframes (SVG stroke drawing) or canvas",
      "bestFor": "how-it-works, engineering, architecture, product anatomy",
      "effort": "medium",
      "essence": [
        "In one sentence: the hidden structure of something, drawn as if by an engineer while you watch.",
        "Three adjectives: precise, calm, revealing.",
        "Signature move: an outline draws itself, then explodes into labelled parts along clean axes."
      ],
      "useFor": "hardware, software architecture, building processes, \"anatomy of…\".",
      "avoidFor": "emotional stories, lifestyle content.",
      "palette": [
        {
          "token": "field",
          "hex": "#10345C",
          "job": "cyanotype blue, softly lit from the centre (#1A4A7C)"
        },
        {
          "token": "line",
          "hex": "#EAF2FF",
          "job": "primary strokes and text"
        },
        {
          "token": "accent",
          "hex": "#FFD24A",
          "job": "the part being discussed, highlights"
        }
      ],
      "typography": [
        "Labels: IBM Plex Mono (OFL) 500, 34–40 px, uppercase, tracking 0.08 em.",
        "Titles: IBM Plex Sans Condensed (OFL) 700, 96 px, uppercase.",
        "Title block: a small bordered box in the lower right with project name, \"SCALE\", \"REV\" : as decoration."
      ],
      "preview": "previews/blueprint-schematic.gif"
    },
    {
      "slug": "chalkboard-lesson",
      "name": "Chalkboard Lesson",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "A worn green classroom board in a wooden frame: chalk handwriting writes itself with a little dust, yellow chalk underlines the answer, and a felt eraser wipes the board between ideas.",
      "engine": "canvas",
      "bestFor": "school lessons, grammar rules, worked examples, mnemonics, teacher accounts",
      "effort": "medium",
      "essence": [
        "In one sentence: the teacher at the board, writing the key word as they say it.",
        "Three adjectives: patient, tactile, familiar.",
        "Signature move: the eraser wipe : a felt eraser sweeps in arcs and leaves a cloudy smear that slowly settles."
      ],
      "useFor": "classroom topics, step-by-step solutions, spelling and grammar rules, history dates, back-to-school series.",
      "avoidFor": "brand promos, glossy tech, anything needing photo realism; long derivations full of symbols (use `math-explainer`).",
      "palette": [
        {
          "token": "background",
          "hex": "#2E4A3B",
          "job": "worn green board, lighter smudges #3A5747"
        },
        {
          "token": "ink",
          "hex": "#EEEDE3",
          "job": "white chalk: all writing"
        },
        {
          "token": "accent",
          "hex": "#F6DB6F",
          "job": "yellow chalk: underlines, circles, the answer"
        },
        {
          "token": "support",
          "hex": "#F3A6A0",
          "job": "pink chalk: corrections, a second idea"
        },
        {
          "token": "frame",
          "hex": "#7A5534",
          "job": "wooden frame and chalk tray"
        }
      ],
      "typography": [
        "Board writing: Architects Daughter (OFL) 64–110 px, revealed stroke by stroke and textured as chalk.",
        "Board headings: Architects Daughter 130 px with a hand-drawn underline.",
        "Captions (on the tray strip): Andika (OFL) 600, 50 px : letterforms made for early readers."
      ],
      "preview": "previews/chalkboard-lesson.gif"
    },
    {
      "slug": "language-flashcards",
      "name": "Language Flashcards",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "Cream cards on a deep teal desk: a word flips to show its meaning and IPA, the stressed syllable jumps on its beat, and an example sentence follows with the word swiped in highlighter yellow.",
      "engine": "hyperframes",
      "bestFor": "vocabulary, pronunciation drills, phrase packs, false friends, short grammar points",
      "effort": "low",
      "essence": [
        "In one sentence: one word learned properly per card, in a rhythm the viewer can repeat.",
        "Three adjectives: friendly, clear, repeatable.",
        "Signature move: the card flips on its vertical axis and the stressed syllable jumps 24 px exactly when it is spoken."
      ],
      "useFor": "word-of-the-day series, travel phrases, pronunciation drills, false friends, quick quizzes.",
      "avoidFor": "long grammar theory, literature analysis, anything needing more than three facts per card.",
      "palette": [
        {
          "token": "background",
          "hex": "#0E4D5A",
          "job": "deep teal desk, soft top light"
        },
        {
          "token": "card",
          "hex": "#FFFCF4",
          "job": "cream card faces"
        },
        {
          "token": "ink",
          "hex": "#1C1B19",
          "job": "all text on cards"
        },
        {
          "token": "accent",
          "hex": "#FFCB3D",
          "job": "highlighter: the swipe behind the target word, the stressed syllable"
        },
        {
          "token": "correct",
          "hex": "#35C27A",
          "job": "quiz tick"
        },
        {
          "token": "wrong",
          "hex": "#EF5350",
          "job": "quiz cross"
        }
      ],
      "typography": [
        "Word: Nunito (OFL) 800, 130–170 px, written with the language's own capitalisation.",
        "IPA: Charis SIL (OFL) 400, 56 px, between /slashes/ or [brackets]; ˈ ˌ ː must render : Charis's latin-ext subset on Fontsource carries the IPA block.",
        "Sentences: Nunito 600, 52 px; translation Nunito 400 italic, 40 px, ink at 60 %."
      ],
      "preview": "previews/language-flashcards.gif"
    },
    {
      "slug": "marker-whiteboard",
      "name": "Marker Whiteboard",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "Hand-drawn marker sketches appearing on a clean board: simple icons, arrows and boxed words that build an idea step by step, as if a teacher is drawing it live.",
      "engine": "hyperframes (SVG stroke draw) or canvas",
      "bestFor": "concepts, frameworks, processes, education",
      "effort": "medium",
      "essence": [
        "In one sentence: the idea is being thought through in front of you.",
        "Three adjectives: friendly, clear, patient.",
        "Signature move: a marker line draws an arrow from one boxed word to the next, then a quick circle around the answer."
      ],
      "useFor": "frameworks, mental models, comparisons, learning content.",
      "avoidFor": "product launches, fashion, anything that needs photographic realism.",
      "palette": [
        {
          "token": "board",
          "hex": "#FAFAF7",
          "job": "background (soft centre light, faint smudges)"
        },
        {
          "token": "marker",
          "hex": "#1F2328",
          "job": "main lines and words"
        },
        {
          "token": "accent",
          "hex": "#E5484D",
          "job": "circles, underlines, the answer"
        },
        {
          "token": "support",
          "hex": "#2F6FEB",
          "job": "secondary marker for contrast or \"before/after\""
        }
      ],
      "typography": [
        "Hand fonts: Caveat or Kalam (OFL) 70–110 px for words on the board; Patrick Hand (OFL) for longer notes.",
        "Captions: Inter 700 50 px in a clean pill : keep hand fonts for the board only."
      ],
      "preview": "previews/marker-whiteboard.gif"
    },
    {
      "slug": "math-explainer",
      "name": "Math Explainer",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "Clean geometry and equations on a dark slate: shapes transform into each other, terms of an equation move to where they belong, and colour ties each symbol to its picture.",
      "engine": "canvas (or hyperframes with SVG + KaTeX)",
      "bestFor": "maths, physics, algorithms, ML concepts, any \"why does this work\"",
      "effort": "high",
      "essence": [
        "In one sentence: seeing the idea before reading the formula.",
        "Three adjectives: elegant, precise, satisfying.",
        "Signature move: a coloured term in an equation glides out and becomes the matching coloured shape in the figure."
      ],
      "useFor": "proofs, intuition for formulas, algorithm steps, physics, probability.",
      "avoidFor": "lifestyle, brand promos.",
      "palette": [
        {
          "token": "slate",
          "hex": "#15171C",
          "job": "background (soft centre light, grain)"
        },
        {
          "token": "chalk",
          "hex": "#ECEFF4",
          "job": "default strokes and text"
        },
        {
          "token": "term-a",
          "hex": "#58C4DD",
          "job": "first quantity"
        },
        {
          "token": "term-b",
          "hex": "#F0B35A",
          "job": "second quantity"
        },
        {
          "token": "term-c",
          "hex": "#8BD17C",
          "job": "third quantity / result"
        },
        {
          "token": "alert",
          "hex": "#FC6255",
          "job": "errors, counterexamples"
        }
      ],
      "typography": [
        "Equations: KaTeX (MIT) rendering with its bundled fonts (OFL), 64–90 px; or STIX Two Math (OFL).",
        "Prose labels: Inter 600 44 px, sparingly.",
        "Captions: Inter 700 50 px."
      ],
      "preview": "previews/math-explainer.gif"
    },
    {
      "slug": "quiz-countdown",
      "name": "Quiz Countdown",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "Game-show cobalt: a big question, four white answer tiles, a yellow 3-2-1 ring that drains exactly on the second, and a reveal that turns the right tile green.",
      "engine": "hyperframes",
      "bestFor": "trivia, test-yourself series, exam and licence-test practice, recap quizzes",
      "effort": "low",
      "essence": [
        "In one sentence: the viewer plays along against a fair, visible clock.",
        "Three adjectives: punchy, fair, playful.",
        "Signature move: the ring drains in three exact one-second steps and each digit punches in on its second."
      ],
      "useFor": "trivia, \"guess the…\", exam practice, product or brand quizzes, end-of-lesson recaps.",
      "avoidFor": "serious or sensitive topics, questions whose answer is contested.",
      "palette": [
        {
          "token": "background",
          "hex": "#1235C7",
          "job": "cobalt, soft top light #1E46E0, vignette 20 %"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "question text on cobalt"
        },
        {
          "token": "tile",
          "hex": "#FFFFFF",
          "job": "answer tiles; text on tiles #0B1240"
        },
        {
          "token": "accent",
          "hex": "#FFE14A",
          "job": "timer ring and digit, question number"
        },
        {
          "token": "correct",
          "hex": "#22D07A",
          "job": "the right tile at reveal"
        },
        {
          "token": "wrong",
          "hex": "#FF4B55",
          "job": "the viewer's wrong pick in \"you chose\" variants"
        }
      ],
      "typography": [
        "Question: Lilita One (OFL) 400, 84–104 px, sentence case, three lines max (about 60 characters).",
        "Answers: Rubik (OFL) 700, 52 px; letter badges Rubik 800, 40 px in 72 px circles.",
        "Timer digit: Rubik 900, 220 px, tabular."
      ],
      "preview": "previews/quiz-countdown.gif"
    },
    {
      "slug": "science-lab",
      "name": "Science Lab",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "A bright lab bench: clean labelled glassware, ball-and-stick molecules turning in 3D beside it, a reagent that changes colour on cue, and measurement callouts with proper units.",
      "engine": "hyperframes + three.js",
      "bestFor": "chemistry, biology and physics demos, \"what happens when…\", school and university science",
      "effort": "high",
      "essence": [
        "In one sentence: see the experiment and the particles behind it at the same moment.",
        "Three adjectives: bright, exact, hands-on.",
        "Signature move: the liquid in a beaker flips colour while the molecule in the inset breaks and re-forms its bonds."
      ],
      "useFor": "chemical reactions, states of matter, cell biology, lab techniques, a science headline explained.",
      "avoidFor": "medical advice, home experiments with hazardous materials, topics with no physical setup.",
      "palette": [
        {
          "token": "background",
          "hex": "#EDF4F1",
          "job": "lab white with a hint of green, soft top light"
        },
        {
          "token": "ink",
          "hex": "#14303A",
          "job": "deep teal-black: labels, equations, outlines"
        },
        {
          "token": "accent",
          "hex": "#E0337B",
          "job": "indicator magenta: the thing changing now, the active label, arrows"
        },
        {
          "token": "glass",
          "hex": "#9CCFD3",
          "job": "glassware tint and default liquid"
        },
        {
          "token": "support",
          "hex": "#5E7A82",
          "job": "units, leader lines, secondary labels"
        }
      ],
      "typography": [
        "Display: Lexend (OFL) 700, 96–120 px, sentence case, tracking −0.02 em.",
        "Labels: Atkinson Hyperlegible (OFL) 700, 34 px : clear l/1/I and 0/O in formulas; subscripts and superscripts at 70 % size, never faked with spacing.",
        "Equations: Atkinson Hyperlegible 400, 56 px; check that → and ⇌ render."
      ],
      "preview": "previews/science-lab.gif"
    },
    {
      "slug": "storybook-isometric",
      "name": "Storybook Isometric",
      "category": "education",
      "categoryEn": "Education & explainers",
      "categoryFr": "Éducation & pédagogie",
      "categoryOrder": 6,
      "look": "Small, tidy isometric worlds in soft pastel paint : tiny houses, roads and machines that assemble themselves while a calm voice explains how things connect.",
      "engine": "canvas or hyperframes (CSS 3D / three.js orthographic)",
      "bestFor": "systems, processes, cities, supply chains, \"how the internet works\"",
      "effort": "high",
      "essence": [
        "In one sentence: a complicated system shown as a friendly miniature you could hold in your hand.",
        "Three adjectives: cosy, orderly, curious.",
        "Signature move: blocks drop onto an island one by one and a little path lights up between them."
      ],
      "useFor": "processes with steps, data flows, logistics, ecosystems, onboarding explainers.",
      "avoidFor": "news, opinion, anything needing real people or real product UI.",
      "palette": [
        {
          "token": "sky",
          "hex": "#EAF2F0",
          "job": "background field (very light mint)"
        },
        {
          "token": "ground",
          "hex": "#CFE3C5",
          "job": "island tops"
        },
        {
          "token": "side-light",
          "hex": "#F5EBDD",
          "job": "lit faces of buildings"
        },
        {
          "token": "side-dark",
          "hex": "#C9B8A6",
          "job": "shaded faces"
        },
        {
          "token": "ink",
          "hex": "#2E3440",
          "job": "outlines (1.5–2 px), labels"
        },
        {
          "token": "accent",
          "hex": "#F08A4B",
          "job": "the thing being explained (packet, car, path)"
        },
        {
          "token": "support",
          "hex": "#7FB7D9",
          "job": "water, secondary paths"
        }
      ],
      "typography": [
        "Labels: Nunito or Baloo 2 (OFL) 700, 40–48 px, sentence case, on small rounded white tags with a leader line.",
        "Titles: Fraunces (OFL) 600, 90 px, soft serif."
      ],
      "preview": "previews/storybook-isometric.gif"
    },
    {
      "slug": "ai-agent-flow",
      "name": "AI Agent Flow",
      "category": "tech",
      "categoryEn": "Tech, SaaS & AI",
      "categoryFr": "Tech, SaaS & IA",
      "categoryOrder": 7,
      "look": "A clean ink diagram on pale sage paper: agents as rounded nodes, tools as square chips, and violet pulses travelling along the edges as work is handed from one to the next.",
      "engine": "hyperframes (SVG) or canvas",
      "bestFor": "agent architectures, automations, tool-calling explainers, workflow builds",
      "effort": "medium",
      "essence": [
        "In one sentence: you watch work move through a system, one handoff at a time.",
        "Three adjectives: legible, procedural, alive.",
        "Signature move: an edge draws itself, a violet pulse runs along it with a short fading trail, and the receiving node bumps as the pulse arrives."
      ],
      "useFor": "\"how my agent works\", multi-step automations, tool calls and retries, RAG pipelines, before/after process redesigns.",
      "avoidFor": "single-step tools (a screen capture is clearer), hype about \"AI thinking\". Agent names, tool names and outputs come from a real run or are labelled \"illustrative\"; tool and model logos only from the brand kit; never imply a product can do something it cannot.",
      "palette": [
        {
          "token": "background",
          "hex": "#EEF1EC",
          "job": "pale sage paper"
        },
        {
          "token": "node",
          "hex": "#FFFFFF",
          "job": "node and chip fill"
        },
        {
          "token": "ink",
          "hex": "#15201B",
          "job": "text, node outlines (3 px), active edges"
        },
        {
          "token": "accent",
          "hex": "#6B3CF0",
          "job": "violet: pulses, the active node ring, the current log line"
        },
        {
          "token": "support",
          "hex": "#8A9A90",
          "job": "idle edges, inactive nodes, muted labels"
        },
        {
          "token": "error",
          "hex": "#C9472F",
          "job": "failed calls and retries only"
        }
      ],
      "typography": [
        "Display: Instrument Sans (OFL) 700, 84–110 px, sentence case, tracking −0.02 em.",
        "Body / captions: Instrument Sans 500, 46–52 px.",
        "Node and log labels: Martian Mono (OFL) 500, 26–30 px, lowercase for identifiers (`search_docs`), uppercase 22 px for role tags (AGENT, TOOL, MEMORY)."
      ],
      "preview": "previews/ai-agent-flow.gif"
    },
    {
      "slug": "code-diff",
      "name": "Code Diff",
      "category": "tech",
      "categoryEn": "Tech, SaaS & AI",
      "categoryFr": "Tech, SaaS & IA",
      "categoryOrder": 7,
      "look": "A dark code editor where removed lines tint red and collapse, added lines open and type in green, and highlighter-yellow review pins explain why each change was made.",
      "engine": "hyperframes",
      "bestFor": "code reviews, refactors, bug-fix stories, \"what changed in this PR\", AI-written code",
      "effort": "medium",
      "essence": [
        "In one sentence: a pull request read aloud by a patient reviewer.",
        "Three adjectives: precise, readable, candid.",
        "Signature move: a removed line strikes through and folds away while the replacement types into the gap, then a yellow pin drops on the gutter with a one-line reason."
      ],
      "useFor": "bug fixes, refactors, security patches, performance changes, comparing human vs AI-written code, language feature tours.",
      "avoidFor": "whole files (show hunks), non-developer audiences without a plain-language caption. Code comes from the user's real repository or PR; illustrative snippets are labelled \"example\". Blur tokens, keys, emails and internal hostnames.",
      "palette": [
        {
          "token": "background",
          "hex": "#16181D",
          "job": "field around the editor, soft top light #22252C"
        },
        {
          "token": "editor",
          "hex": "#1C1F26",
          "job": "editor panel"
        },
        {
          "token": "ink",
          "hex": "#D6DAE0",
          "job": "code text, titles"
        },
        {
          "token": "muted",
          "hex": "#7D8590",
          "job": "line numbers, comments, file path"
        },
        {
          "token": "added",
          "hex": "#4CC38A",
          "job": "\"+\" glyph and added-line tint"
        },
        {
          "token": "removed",
          "hex": "#F07178",
          "job": "\"−\" glyph and removed-line tint"
        }
      ],
      "typography": [
        "Display: Red Hat Display (OFL) 800, 84–104 px, sentence case, tracking −0.02 em.",
        "Code: Fira Code (OFL) 500, 34–38 px, line height 1.5, ligatures off so `!=` and `=>` read literally; max 38 characters per visible line.",
        "Comments and captions: Red Hat Display 600, 38–48 px."
      ],
      "preview": "previews/code-diff.gif"
    },
    {
      "slug": "keynote-dark",
      "name": "Keynote Dark",
      "category": "tech",
      "categoryEn": "Tech, SaaS & AI",
      "categoryFr": "Tech, SaaS & IA",
      "categoryOrder": 7,
      "look": "A product-launch stage: near-black space, one luminous object, a gradient-lit headline word and big confident numbers revealed one at a time.",
      "engine": "hyperframes (CSS 3D / three.js)",
      "bestFor": "launches, feature reveals, before/after numbers, annual recaps",
      "effort": "medium",
      "essence": [
        "In one sentence: one thing at a time, shown like it matters.",
        "Three adjectives: premium, spacious, assured.",
        "Signature move: a hero object rotates slowly in a pool of light while a single word fades up beneath it."
      ],
      "useFor": "product and feature reveals, milestone numbers, comparisons.",
      "avoidFor": "dense tutorials, playful content.",
      "palette": [
        {
          "token": "void",
          "hex": "#050506",
          "job": "background with a soft spotlight (#1C1D22)"
        },
        {
          "token": "ink",
          "hex": "#F5F5F7",
          "job": "headlines"
        },
        {
          "token": "muted",
          "hex": "#86868B",
          "job": "sublines, units"
        },
        {
          "token": "accent",
          "hex": "#4CC2FF",
          "job": "gradient fill for one word or number"
        }
      ],
      "typography": [
        "Display: Inter (OFL) 700–800, 110–160 px, tracking −0.04 em, centred.",
        "Numbers: Inter 800, 220–300 px, tabular figures, units at 40 % size in muted.",
        "Body: Inter 500 44 px muted, max 2 lines."
      ],
      "preview": "previews/keynote-dark.gif"
    },
    {
      "slug": "saas-launch-glass",
      "name": "SaaS Launch Glass",
      "category": "tech",
      "categoryEn": "Tech, SaaS & AI",
      "categoryFr": "Tech, SaaS & IA",
      "categoryOrder": 7,
      "look": "Frosted glass panes float over a blurred capture of the real product; feature chips snap onto the glass one per beat, and a warm rose accent marks only what is new.",
      "engine": "hyperframes + three.js (device shots)",
      "bestFor": "SaaS launches, feature drops, changelog videos, pricing updates",
      "effort": "medium",
      "essence": [
        "In one sentence: the real product seen through layers of glass, each new feature lifted forward onto its own pane.",
        "Three adjectives: layered, crisp, warm.",
        "Signature move: a round glass lens slides over the blurred product screen, the area inside it turns sharp and magnified, and a rose chip names the feature."
      ],
      "useFor": "launch announcements, \"three things new in v2\", onboarding teasers, plan and pricing changes, integration news.",
      "avoidFor": "long tutorials (use `screencast-zoom`) and anything without a real capture; glass over nothing reads as a template. Panes hold real captures from the user or the brand kit; integration logos only from the brand kit. Never redraw a real product's UI.",
      "palette": [
        {
          "token": "background",
          "hex": "#0C1517",
          "job": "deep teal-black field with one light pool (#1C3236, 900 px radius, top-left)"
        },
        {
          "token": "ink",
          "hex": "#F2F7F8",
          "job": "headlines, chip text"
        },
        {
          "token": "muted",
          "hex": "#8FA6AA",
          "job": "sublines, labels, old version numbers"
        },
        {
          "token": "accent",
          "hex": "#FF6FA8",
          "job": "rose: the \"new\" chip, lens ring, one underline per screen"
        }
      ],
      "typography": [
        "Display: Plus Jakarta Sans (OFL) 800, 92–120 px, sentence case, tracking −0.03 em, max 2 lines.",
        "Body / captions: Plus Jakarta Sans 600, 46–54 px, 3–5 words per chunk.",
        "Labels and chips: DM Mono (OFL) 500, 28 px, uppercase, tracking 0.12 em (\"NEW\", \"BETA\", \"V2.4\")."
      ],
      "preview": "previews/saas-launch-glass.gif"
    },
    {
      "slug": "screencast-zoom",
      "name": "Screencast Zoom",
      "category": "tech",
      "categoryEn": "Tech, SaaS & AI",
      "categoryFr": "Tech, SaaS & IA",
      "categoryOrder": 7,
      "look": "Real screens, framed and directed: a browser or app window floats on a soft backdrop, the camera glides and zooms to each click, and highlights point at exactly what matters.",
      "engine": "hyperframes (or remotion)",
      "bestFor": "product demos, tutorials, repo/site walkthroughs, \"how I did X\"",
      "effort": "low-medium",
      "essence": [
        "In one sentence: a screen recording edited like a film.",
        "Three adjectives: practical, guided, polished.",
        "Signature move: a smooth zoom from the full window to a single button, a soft spotlight around it, and a cursor click ripple."
      ],
      "useFor": "SaaS demos, GitHub repos (README, stars, files), settings walkthroughs, social posts shown in context.",
      "avoidFor": "abstract ideas without a screen. Never mock up a real product's UI : use real captures.",
      "palette": [
        {
          "token": "backdrop",
          "hex": "#0E0F11",
          "job": "the standard dark/light field behind the window"
        },
        {
          "token": "frame",
          "hex": "#FFFFFF",
          "job": "browser/app chrome (light/dark)"
        },
        {
          "token": "accent",
          "hex": "#C8F53A",
          "job": "highlight boxes, click ripples, progress"
        }
      ],
      "typography": [
        "Titles: Inter 800 76–96 px above the window.",
        "Callouts: Inter 800 40 px on accent pills.",
        "Captions: Inter 700 50 px."
      ],
      "preview": "previews/screencast-zoom.gif"
    },
    {
      "slug": "terminal-crt",
      "name": "Terminal CRT",
      "category": "tech",
      "categoryEn": "Tech, SaaS & AI",
      "categoryFr": "Tech, SaaS & IA",
      "categoryOrder": 7,
      "look": "A glowing phosphor terminal on a curved tube: monospaced text typing out, a blinking block cursor, scanlines and a faint bloom : code and systems told as a session log.",
      "engine": "hyperframes (or canvas for the tube effect)",
      "bestFor": "developer tools, AI agents, hacking/security explainers, CLI walkthroughs",
      "effort": "low-medium",
      "essence": [
        "In one sentence: watching a machine think out loud.",
        "Three adjectives: focused, nerdy, suspenseful.",
        "Signature move: a command types out, a pause, then output scrolls in fast with a green \"✓ done\" line."
      ],
      "useFor": "CLI tools, agent runs, logs, \"what happens when you…\", retro computing.",
      "avoidFor": "non-technical audiences without captions; never fake a real product's output : use real runs.",
      "palette": [
        {
          "token": "tube",
          "hex": "#0A0F0A",
          "job": "screen background"
        },
        {
          "token": "phosphor",
          "hex": "#7CFF8A",
          "job": "text (amber variant: #FFB347)"
        },
        {
          "token": "accent",
          "hex": "#FFFFFF",
          "job": "the line that matters (bright white flash)"
        },
        {
          "token": "error",
          "hex": "#FF5F56",
          "job": "failures"
        }
      ],
      "typography": [
        "JetBrains Mono or IBM Plex Mono (OFL) 500, 34–40 px; VT323 (OFL) 56 px for a chunkier retro feel.",
        "Line length ≤ 34 characters in 9:16 (wrap long commands deliberately)."
      ],
      "preview": "previews/terminal-crt.gif"
    },
    {
      "slug": "budget-infographic",
      "name": "Budget Infographic",
      "category": "finance",
      "categoryEn": "Finance & money",
      "categoryFr": "Finance & données",
      "categoryOrder": 8,
      "look": "Friendly pastel icons on warm cream, a donut that splits into spending categories, bars that compare months, and a green savings counter that ticks up at the end.",
      "engine": "hyperframes (SVG)",
      "bestFor": "personal budgeting, saving plans, cost-of-living breakdowns, money tips",
      "effort": "low-medium",
      "essence": [
        "In one sentence: money made calm and countable.",
        "Three adjectives: approachable, tidy, reassuring.",
        "Signature move: a neutral ring draws itself, splits into segments with small gaps, and the one category being discussed slides out of the ring in green while its share counts up."
      ],
      "useFor": "monthly budgets, \"where my salary goes\", savings challenges, subscription audits, rule-of-thumb splits.",
      "avoidFor": "investment performance or market news (use `market-terminal`), serious debt or hardship stories where pastel tones feel flippant. Figures come from the user; example budgets are labelled \"example\"; shares add up to 100 %; no promised returns.",
      "palette": [
        {
          "token": "background",
          "hex": "#FBF4EA",
          "job": "warm cream"
        },
        {
          "token": "ink",
          "hex": "#2B2A33",
          "job": "numbers, headlines, icon outlines"
        },
        {
          "token": "accent",
          "hex": "#11A37F",
          "job": "the highlighted category, savings, \"you keep\" amounts"
        },
        {
          "token": "pastel-a",
          "hex": "#F7C9B6",
          "job": "second category fill, icon discs"
        },
        {
          "token": "pastel-b",
          "hex": "#C7DAF2",
          "job": "third category fill, icon discs"
        },
        {
          "token": "neutral",
          "hex": "#E4DCCF",
          "job": "every other segment, empty bar tracks"
        }
      ],
      "typography": [
        "Display: Outfit (OFL) 700, 88–120 px, sentence case, tracking −0.02 em.",
        "Numbers: Outfit 700 with tabular figures, 140–200 px hero, currency symbol at 60 % size, muted.",
        "Body / labels: Atkinson Hyperlegible (OFL) 400/700, 40–48 px; small labels 30 px."
      ],
      "preview": "previews/budget-infographic.gif"
    },
    {
      "slug": "crypto-neon-chart",
      "name": "Crypto Neon Chart",
      "category": "finance",
      "categoryEn": "Finance & money",
      "categoryFr": "Finance & données",
      "categoryOrder": 8,
      "look": "One glowing aqua price line racing across a black field, glossy coin and wallet cards that flip into view, and transfers traced as pulses between address chips.",
      "engine": "hyperframes + three.js (coin and wallet renders)",
      "bestFor": "crypto and token explainers, on-chain stories, wallet how-tos, volatility recaps",
      "effort": "medium",
      "essence": [
        "In one sentence: a single bright line tells the story while everything else stays in the dark.",
        "Three adjectives: electric, kinetic, nocturnal.",
        "Signature move: the price line draws with a glowing head, the camera follows the head, slows at the peak, and a percentage label pops at the turn."
      ],
      "useFor": "\"what happened to X this week\", how a transfer or swap works, wallet safety, drawdown and volatility explainers.",
      "avoidFor": "anything that reads as a price prediction or a promise of returns; slow, reflective finance content (use `market-terminal` or `data-story`). Prices carry a source and timestamp on screen. Token and exchange logos are trademarks: use them only from the user's licensed assets, otherwise generic coins with the ticker letters. Never show a seed phrase or private key, not even a fake one; real wallet addresses only if public and approved by the user.",
      "palette": [
        {
          "token": "background",
          "hex": "#07090C",
          "job": "black field with a faint 900 px bloom (#0F1A1A) behind the chart"
        },
        {
          "token": "ink",
          "hex": "#EEF3F2",
          "job": "numbers, headlines"
        },
        {
          "token": "muted",
          "hex": "#6E7C80",
          "job": "axis labels, timestamps, inactive cards"
        },
        {
          "token": "accent",
          "hex": "#3CFFC8",
          "job": "the one neon line, its glow (blur 18 px, 60 %), the active address chip"
        },
        {
          "token": "drawdown",
          "hex": "#FF5D73",
          "job": "losses and drawdown fills only (18 % opacity)"
        }
      ],
      "typography": [
        "Display: Unbounded (OFL) 700, 80–110 px, sentence case, tracking −0.01 em; wide letters, so max 12 characters per line.",
        "Numbers: Azeret Mono (OFL) 600, tabular, 40–56 px in cards, 140–180 px hero figure.",
        "Body / captions: Azeret Mono 500, 40–46 px, 3–4 words per chunk."
      ],
      "preview": "previews/crypto-neon-chart.gif"
    },
    {
      "slug": "data-story",
      "name": "Data Story",
      "category": "finance",
      "categoryEn": "Finance & money",
      "categoryFr": "Finance & données",
      "categoryOrder": 8,
      "look": "Clean, honest charts that animate one insight at a time: bars grow, lines draw, the key point lights up in the accent and gets a plain-language label.",
      "engine": "hyperframes (SVG/HTML charts)",
      "bestFor": "statistics, trends, comparisons, research summaries",
      "effort": "medium",
      "essence": [
        "In one sentence: one chart, one takeaway, no tricks.",
        "Three adjectives: clear, credible, calm.",
        "Signature move: all bars grow in neutral grey, then one bar turns accent and its value and label appear beside it."
      ],
      "useFor": "reports, \"the numbers behind…\", comparisons, before/after.",
      "avoidFor": "numbers you cannot source. Never invent data or fake precision.",
      "palette": [
        {
          "token": "background",
          "hex": "#0F1115",
          "job": "field"
        },
        {
          "token": "ink",
          "hex": "#F1F3F5",
          "job": "titles, values"
        },
        {
          "token": "neutral",
          "hex": "#5B6270",
          "job": "all non-highlighted data"
        },
        {
          "token": "axis",
          "hex": "#2A2F38",
          "job": "baseline and tick marks only"
        },
        {
          "token": "accent",
          "hex": "#FFB020",
          "job": "the one data point that matters"
        },
        {
          "token": "support",
          "hex": "#4DA3FF",
          "job": "a second series if unavoidable"
        }
      ],
      "typography": [
        "Titles: Inter 800 72–90 px, phrased as the takeaway (\"Mobile passed desktop in 2016\"), not as the variable name.",
        "Values: Inter 800 with tabular figures; units smaller and muted.",
        "Axis labels: Inter 500 30 px, muted; source line JetBrains Mono 26 px at the bottom of the chart."
      ],
      "preview": "previews/data-story.gif"
    },
    {
      "slug": "market-terminal",
      "name": "Market Terminal",
      "category": "finance",
      "categoryEn": "Finance & money",
      "categoryFr": "Finance & données",
      "categoryOrder": 8,
      "look": "A dense, sober trading-desk screen: monospaced prices, a scrolling ticker tape, candlesticks that build bar by bar, cells that flash green or red, and an amber crosshair on the one move that matters.",
      "engine": "hyperframes + three.js (globe scene only)",
      "bestFor": "market recaps, earnings, macro news, stock and index explainers",
      "effort": "medium",
      "essence": [
        "In one sentence: the calm authority of a professional market screen, read for you one number at a time.",
        "Three adjectives: dense, exact, composed.",
        "Signature move: a watchlist fills row by row, each change cell flashes once, then an amber crosshair snaps onto one candle and its price tag appears."
      ],
      "useFor": "daily and weekly market wraps, earnings results, index moves, rate decisions, sector rotation.",
      "avoidFor": "personal finance for beginners (use `budget-infographic`), crypto hype (use `crypto-neon-chart`). Every price comes from a named data source with a timestamp and \"delayed\" label where it applies; nothing is invented or rounded into a different story. Company logos only from the user's licensed assets; otherwise ticker symbols in type. Add the user's disclaimer line when the content could read as advice.",
      "palette": [
        {
          "token": "background",
          "hex": "#0A0C0F",
          "job": "near-black field"
        },
        {
          "token": "panel",
          "hex": "#12161B",
          "job": "panels, 1 px border #1F252D"
        },
        {
          "token": "ink",
          "hex": "#E3E7EC",
          "job": "prices, headlines"
        },
        {
          "token": "muted",
          "hex": "#6B7480",
          "job": "labels, timestamps, source line"
        },
        {
          "token": "up",
          "hex": "#26C281",
          "job": "price up (always with ▲)"
        },
        {
          "token": "down",
          "hex": "#F0524A",
          "job": "price down (always with ▼)"
        },
        {
          "token": "accent",
          "hex": "#FF9F1C",
          "job": "amber selection: crosshair, active ticker, brackets"
        }
      ],
      "typography": [
        "Display: IBM Plex Sans Condensed (OFL) 700, 84–104 px, sentence case, tracking −0.01 em.",
        "Numbers: IBM Plex Mono (OFL) 500/600, tabular, 34–44 px in tables, 120–160 px for the hero number.",
        "Labels: IBM Plex Mono 500, 24–26 px, uppercase, tracking 0.08 em; source line 24 px muted."
      ],
      "preview": "previews/market-terminal.gif"
    },
    {
      "slug": "receipt-roll",
      "name": "Receipt Roll",
      "category": "finance",
      "categoryEn": "Finance & money",
      "categoryFr": "Finance & données",
      "categoryOrder": 8,
      "look": "A thermal printer feeds a receipt line by line in step with the voice; prices align right, a dashed rule prints, the total pauses, and a blue rubber stamp lands on the result.",
      "engine": "hyperframes (canvas for paper curl)",
      "bestFor": "price breakdowns, \"what I spent\", cost comparisons, hidden fees, shopping hauls",
      "effort": "low-medium",
      "essence": [
        "In one sentence: the honesty of a printed receipt : every line counted, nothing hidden.",
        "Three adjectives: tactile, itemised, dry-witted.",
        "Signature move: the paper advances in small stepped jolts as each item is spoken, then the TOTAL line prints slower and a blue stamp slams across it."
      ],
      "useFor": "\"the real cost of…\", grocery or trip spending, subscription totals, fee breakdowns, price-change comparisons.",
      "avoidFor": "long narrative stories, numbers without a list structure. Prices come from the user or a dated real receipt; store names and logos only with rights; example receipts are labelled \"EXAMPLE\" in the header line. Mask card numbers, loyalty IDs, addresses and cashier names.",
      "palette": [
        {
          "token": "background",
          "hex": "#26221F",
          "job": "dark worn counter (or a blurred real counter photo)"
        },
        {
          "token": "paper",
          "hex": "#F7F6F1",
          "job": "thermal paper, slightly cool white"
        },
        {
          "token": "ink",
          "hex": "#2A2A2E",
          "job": "thermal print; seeded per-line density 85–100 %"
        },
        {
          "token": "muted",
          "hex": "#8E8A83",
          "job": "small print, footer lines, fade at the paper edge"
        },
        {
          "token": "accent",
          "hex": "#2F4BBF",
          "job": "rubber-stamp blue: stamps, circled prices, the one handwritten mark"
        },
        {
          "token": "headline",
          "hex": "#F2EEE6",
          "job": "headlines set on the counter, outside the paper"
        }
      ],
      "typography": [
        "Receipt lines: Courier Prime (OFL) 400, 36 px, uppercase item names, 32 characters per line, prices right-aligned to column 32.",
        "Totals: Space Mono (OFL) 700, 60–72 px, uppercase.",
        "Headlines (on the counter): Archivo Black (OFL) 400, 100–130 px, uppercase, tracking −0.01 em."
      ],
      "preview": "previews/receipt-roll.gif"
    },
    {
      "slug": "bistro-menu-cards",
      "name": "Bistro Menu Cards",
      "category": "food",
      "categoryEn": "Food & restaurants",
      "categoryFr": "Food & restaurants",
      "categoryOrder": 9,
      "look": "Cream menu cards placed one by one on real linen; dish photos slide out from under the paper, prices sit in a refined serif, and a bottle-green stamp marks the daily special.",
      "engine": "hyperframes",
      "bestFor": "restaurant and café menus, daily specials, tasting menus, opening announcements",
      "effort": "low-medium",
      "essence": [
        "In one sentence: the feeling of being handed a good menu by someone who cares.",
        "Three adjectives: unhurried, refined, hospitable.",
        "Signature move: a card lands on the linen with a slight settle, and the dish photo glides out from beneath its edge like a plate set down beside it."
      ],
      "useFor": "weekly specials, new menus, set lunches, wine pairings, seasonal dishes, reservations and events.",
      "avoidFor": "fast-food deals and flash sales (too quiet), recipes (use `recipe-top-down`). Dishes, prices and allergens come from the restaurant; photos show the actual dishes served; no invented reviews or ratings.",
      "palette": [
        {
          "token": "background",
          "hex": "#E9E2D3",
          "job": "linen (real linen photo preferred, else flat with weave grain)"
        },
        {
          "token": "card",
          "hex": "#FBF8F1",
          "job": "cream card stock"
        },
        {
          "token": "ink",
          "hex": "#2A2420",
          "job": "dish names, prices"
        },
        {
          "token": "muted",
          "hex": "#7A6E62",
          "job": "descriptions, small caps labels"
        },
        {
          "token": "accent",
          "hex": "#24533F",
          "job": "bottle green: the special stamp, today's price, one rule per card"
        },
        {
          "token": "gilt",
          "hex": "#B89A5E",
          "job": "hairline borders (1.5 px) and ornaments only"
        }
      ],
      "typography": [
        "Display: Cormorant Garamond (OFL) 600, 76–100 px, title case, tracking 0; italic 500 for descriptions at 42–48 px.",
        "Prices: Cormorant Garamond 600 with old-style figures, 56–64 px, no currency decimals when whole (\"14\", not \"14.00\"), currency per locale.",
        "Labels and body: Jost (OFL) 500, 30–36 px, small caps or uppercase, tracking 0.18 em (\"STARTERS\", \"TODAY\")."
      ],
      "preview": "previews/bistro-menu-cards.gif"
    },
    {
      "slug": "food-macro-warm",
      "name": "Food Macro Warm",
      "category": "food",
      "categoryEn": "Food & restaurants",
      "categoryFr": "Food & restaurants",
      "categoryOrder": 9,
      "look": "Extreme close-ups in warm light, shallow focus and rising steam, with one big italic appetite word tucked behind the food so the dish overlaps the letters.",
      "engine": "remotion (footage-heavy edit) + hyperframes (type layers)",
      "bestFor": "restaurant and product ads, signature dishes, bakery drops, food brand teasers",
      "effort": "medium-high",
      "essence": [
        "In one sentence: you should almost taste it before the first word is spoken.",
        "Three adjectives: sensory, golden, intimate.",
        "Signature move: the dish is cut out and layered in front of a huge italic word (\"crackle\"), so the crust overlaps the letters while steam drifts across both."
      ],
      "useFor": "a single hero dish or product, opening-week teasers, seasonal items, short paid ads, menu highlights.",
      "avoidFor": "step-by-step recipes (use `recipe-top-down`), price-heavy menus. Footage and photos show the actual dish as served; no inedible styling tricks or portion-size retouching that misrepresents it; prices only from the venue.",
      "palette": [
        {
          "token": "background",
          "hex": "#1A0F0A",
          "job": "espresso field for type-only frames and letterbox areas"
        },
        {
          "token": "ink",
          "hex": "#FFF1DC",
          "job": "cream: appetite words, captions"
        },
        {
          "token": "accent",
          "hex": "#F6B40E",
          "job": "saffron: one word or one price per shot"
        },
        {
          "token": "support",
          "hex": "#B8622E",
          "job": "crust brown: rules, small labels"
        },
        {
          "token": "muted",
          "hex": "#A68E78",
          "job": "secondary text"
        }
      ],
      "typography": [
        "Display: DM Serif Display (OFL) Italic, 160–240 px for single appetite words, lowercase, tracking −0.02 em.",
        "Body / captions: DM Sans (OFL) 500, 44–50 px; prices DM Sans 700, 64 px.",
        "Labels: DM Sans 600, 28 px, uppercase, tracking 0.16 em."
      ],
      "preview": "previews/food-macro-warm.gif"
    },
    {
      "slug": "recipe-top-down",
      "name": "Recipe Top-Down",
      "category": "food",
      "categoryEn": "Food & restaurants",
      "categoryFr": "Food & restaurants",
      "categoryOrder": 9,
      "look": "A locked overhead view of a slate worktop: ingredients get ticked off a checklist as they land in frame, numbered step cards slide up from the bottom, and a tomato-red timer ring runs while the footage fast-forwards.",
      "engine": "remotion (footage edit) + hyperframes (cards, timers)",
      "bestFor": "recipes, meal prep, cooking how-tos, bakery and café \"how we make it\"",
      "effort": "medium",
      "essence": [
        "In one sentence: a recipe you can actually follow from your phone propped on the counter.",
        "Three adjectives: practical, appetising, orderly.",
        "Signature move: a big tomato step number lands on a white card while the hands in the overhead shot start that exact action."
      ],
      "useFor": "short recipes (≤ 8 steps), meal prep, sauces and basics, \"3 ways with…\", a café's signature item.",
      "avoidFor": "restaurant menus (use `bistro-menu-cards`), mood-led food ads (use `food-macro-warm`). Quantities, times and temperatures come from the tested recipe; nutrition figures only if calculated from a named source; the footage shows the actual dish being made.",
      "palette": [
        {
          "token": "background",
          "hex": "#2F3437",
          "job": "slate worktop (real overhead footage preferred; this is the fallback field)"
        },
        {
          "token": "card",
          "hex": "#FFFDF8",
          "job": "step and checklist cards"
        },
        {
          "token": "ink",
          "hex": "#2E2A24",
          "job": "text on cards"
        },
        {
          "token": "accent",
          "hex": "#E4572E",
          "job": "tomato: step numbers, timer ring, the current checklist item"
        },
        {
          "token": "support",
          "hex": "#6B8F4E",
          "job": "herb green: ticked ingredients and \"done\" marks"
        },
        {
          "token": "muted",
          "hex": "#8A7F70",
          "job": "quantities' units, secondary notes"
        }
      ],
      "typography": [
        "Display: Fraunces (OFL) 800, soft optical size, 96–120 px for titles; step numbers 160 px.",
        "Body / step text: Karla (OFL) 600, 44–50 px, max 9 words per step card.",
        "Notes: Caveat (OFL) 600, 54 px, for one handwritten tip per video."
      ],
      "preview": "previews/recipe-top-down.gif"
    },
    {
      "slug": "clinic-clean",
      "name": "Clinic Clean",
      "category": "fitness",
      "categoryEn": "Fitness, health & wellness",
      "categoryFr": "Fitness, santé & bien-être",
      "categoryOrder": 10,
      "look": "Bright clinical white, one calm blue, numbered icon steps and a highly legible sans : health information that reads like a well-made patient leaflet in motion.",
      "engine": "hyperframes",
      "bestFor": "clinic and practitioner explainers, symptom/prevention info, procedure steps, appointment guides",
      "effort": "low",
      "essence": [
        "In one sentence: trustworthy health information, one step at a time, nothing that looks like an ad.",
        "Three adjectives: clear, reassuring, accurate.",
        "Signature move: the numbered step rail : circled step numbers on a thin blue line down the left edge; the current step's icon tile slides in beside it and the previous steps dim to 40 %."
      ],
      "useFor": "\"what to expect at your appointment\", prevention tips, how a test or treatment works, aftercare instructions, clinic and practitioner introductions.",
      "avoidFor": "emotional fundraising (use `cause-documentary`), fitness hype, anything requiring a diagnosis on screen.",
      "palette": [
        {
          "token": "background",
          "hex": "#F6F9FB",
          "job": "clinical white field"
        },
        {
          "token": "ink",
          "hex": "#13293D",
          "job": "headlines and body"
        },
        {
          "token": "accent",
          "hex": "#2A7FC9",
          "job": "step numbers, active icon tile, rail, links"
        },
        {
          "token": "support",
          "hex": "#D6E6F2",
          "job": "icon tile fills, inactive steps, card borders"
        },
        {
          "token": "caution",
          "hex": "#C8553D",
          "job": "warning tiles only (\"seek urgent care if…\")"
        }
      ],
      "typography": [
        "Display: Atkinson Hyperlegible (OFL) 700, 84–104 px, sentence case, tracking −0.005 em.",
        "Body / captions: Atkinson Hyperlegible 400, 48–54 px, line height 1.3, max 32 characters per line.",
        "Labels and source line: IBM Plex Mono (OFL) 400, 26 px, sentence case."
      ],
      "preview": "previews/clinic-clean.gif"
    },
    {
      "slug": "gym-hype",
      "name": "Gym Hype",
      "category": "fitness",
      "categoryEn": "Fitness, health & wellness",
      "categoryFr": "Fitness, santé & bien-être",
      "categoryOrder": 10,
      "look": "Black gym floor, chalk-white condensed type the height of the frame, one blaze-orange rep counter, and hard cuts that land on every rep.",
      "engine": "hyperframes (graphics) + remotion (optional, footage-heavy edits)",
      "bestFor": "training clips, PR attempts, coach tips, gym promos, challenge reels",
      "effort": "medium",
      "essence": [
        "In one sentence: the edit breathes with the lift; every rep is a cut, every number is earned.",
        "Three adjectives: loud, physical, exact.",
        "Signature move: the rep counter : a blaze-orange numeral that slams in at 420 px tall on the lockout frame of each rep, while the footage freezes for 2 frames."
      ],
      "useFor": "lifting and conditioning clips, coach cue breakdowns (\"3 mistakes on the squat\"), personal-record attempts, gym class promos, 30-day challenge recaps.",
      "avoidFor": "injury, rehab or medical advice (use `clinic-clean`), calm mobility or yoga (use `wellness-sage`), any claim about fat loss or results that the user cannot back with their own data.",
      "palette": [
        {
          "token": "background",
          "hex": "#0A0A0B",
          "job": "rubber-floor black behind cards and type"
        },
        {
          "token": "ink",
          "hex": "#F4F4F0",
          "job": "chalk-white headlines and captions"
        },
        {
          "token": "accent",
          "hex": "#FF4D00",
          "job": "rep counter, PR tag, the active caption word, timer bar"
        },
        {
          "token": "support",
          "hex": "#2B2D31",
          "job": "steel cards, plate rings, inactive counters"
        },
        {
          "token": "chalk",
          "hex": "#BDBDB5",
          "job": "sublines, labels, set/rep notation"
        }
      ],
      "typography": [
        "Display: Anton (OFL) 400, 180–320 px, uppercase, tracking −0.01 em, line height 0.86; one or two words per line.",
        "Counter numerals: Anton 400, 360–420 px, tabular, accent colour.",
        "Body / captions: Barlow Condensed (OFL) 700, 64–76 px, uppercase, 1–3 words per chunk."
      ],
      "preview": "previews/gym-hype.gif"
    },
    {
      "slug": "wellness-sage",
      "name": "Wellness Sage",
      "category": "fitness",
      "categoryEn": "Fitness, health & wellness",
      "categoryFr": "Fitness, santé & bien-être",
      "categoryOrder": 10,
      "look": "Sand-coloured paper light, a sage circle that swells and settles at breathing pace, a soft optical serif, and fades so slow you only notice them afterwards.",
      "engine": "hyperframes",
      "bestFor": "breathing exercises, yoga and mobility flows, sleep and stress routines, studio promos",
      "effort": "low",
      "essence": [
        "In one sentence: the video lowers the viewer's pace before it says anything.",
        "Three adjectives: unhurried, warm, grounded.",
        "Signature move: the breath circle : a sage disc that grows from 360 to 620 px over a 4 s inhale and shrinks over a 6 s exhale, with \"in\" and \"out\" written beneath in a light serif."
      ],
      "useFor": "guided breathing (box, 4-7-8, physiological sigh), stretch and mobility sequences, morning/evening routines, retreat and studio promos, mindful-habit tips.",
      "avoidFor": "fast hype, sales countdowns, clinical facts with figures (use `clinic-clean`), anything where a slow pace hides missing content.",
      "palette": [
        {
          "token": "background",
          "hex": "#EEE7DA",
          "job": "sand paper field"
        },
        {
          "token": "ink",
          "hex": "#33402F",
          "job": "deep moss text and line art"
        },
        {
          "token": "accent",
          "hex": "#7F9B76",
          "job": "breath circle, active step, progress thread"
        },
        {
          "token": "support",
          "hex": "#C99A7A",
          "job": "clay : secondary shapes, held-breath ring"
        },
        {
          "token": "mist",
          "hex": "#DCE3D4",
          "job": "card fills, inactive dots"
        }
      ],
      "typography": [
        "Display: Fraunces (OFL) 300, optical size 144, soft axis 100, 96–120 px, sentence case, tracking −0.01 em.",
        "Body / captions: Nunito Sans (OFL) 500, 46–52 px, sentence case, max 6 words per line, one line at a time.",
        "Labels: DM Mono (OFL) 400, 28 px, lowercase, tracking 0.08 em (\"inhale · 4\")."
      ],
      "preview": "previews/wellness-sage.gif"
    },
    {
      "slug": "workout-intervals",
      "name": "Workout Intervals",
      "category": "fitness",
      "categoryEn": "Fitness, health & wellness",
      "categoryFr": "Fitness, santé & bien-être",
      "categoryOrder": 10,
      "look": "A follow-along session screen: a thick countdown ring that empties in real time, mint for work, amber for rest, and an exercise card that tells you exactly what is next.",
      "engine": "hyperframes",
      "bestFor": "follow-along HIIT/Tabata/EMOM sessions, circuit plans, home-workout guides",
      "effort": "medium",
      "essence": [
        "In one sentence: the viewer can put the phone on the floor and train with it : the ring, not the voice, keeps time.",
        "Three adjectives: legible, steady, coach-like.",
        "Signature move: the interval ring : a 640 px ring whose arc empties clockwise in exact real time, with the seconds digit centred inside and the phase colour (work mint / rest amber) filling the stroke."
      ],
      "useFor": "timed sessions (20/10, 40/20, EMOM, AMRAP caps), circuit previews, \"5 moves, no equipment\" guides, warm-up and cool-down routines.",
      "avoidFor": "hype edits of heavy lifts (use `gym-hype`), medical or rehab prescriptions (use `clinic-clean`), anything where the timer cannot run in true time.",
      "palette": [
        {
          "token": "background",
          "hex": "#0C1A1F",
          "job": "deep teal-black field"
        },
        {
          "token": "ink",
          "hex": "#EAF4F2",
          "job": "exercise names, digits"
        },
        {
          "token": "accent (work)",
          "hex": "#2EE59D",
          "job": "ring stroke and \"WORK\" tag during work phases"
        },
        {
          "token": "support (rest)",
          "hex": "#FFB84D",
          "job": "ring stroke, \"REST\" tag and next-up card border during rest"
        },
        {
          "token": "track",
          "hex": "#20343B",
          "job": "empty ring track, inactive round dots, card fill"
        }
      ],
      "typography": [
        "Display: Barlow Condensed (OFL) 800, 120–150 px, uppercase, tracking 0.01 em : exercise names (\"JUMP SQUAT\").",
        "Timer digits: Roboto Mono (Apache-2.0, OFL-1.1 on Fontsource) 700, 260 px inside the ring, tabular so digits never jitter.",
        "Body / captions: Manrope (OFL) 600, 48–56 px, sentence case, form cues (\"Knees track over toes\")."
      ],
      "preview": "previews/workout-intervals.gif"
    },
    {
      "slug": "passport-stamps",
      "name": "Passport Stamps",
      "category": "travel",
      "categoryEn": "Travel & hospitality",
      "categoryFr": "Voyage & hôtellerie",
      "categoryOrder": 11,
      "look": "Cream security-paper pages with fine wavy guilloche lines, rubber entry stamps thudding down in vermilion and green ink, and a dashed flight path arcing to the next page.",
      "engine": "hyperframes (+ three.js for the globe beat)",
      "bestFor": "multi-country trips, travel recaps, visa and entry tips, \"countries I visited\" lists",
      "effort": "medium",
      "essence": [
        "In one sentence: a trip told as a passport filling up, one stamp per place.",
        "Three adjectives: tactile, official, nostalgic.",
        "Signature move: the stamp landing : a rotated rubber stamp drops onto the page, the frame jolts 4 px, and the ink shows uneven coverage with a slightly doubled edge."
      ],
      "useFor": "country-by-country recaps, round-the-world summaries, travel-agency itinerary teasers, entry-requirement explainers, \"year in travel\".",
      "avoidFor": "single-city guides with many places (use `route-journey`), luxury hotel promos (too playful), real document instructions where a mock could mislead.",
      "palette": [
        {
          "token": "background",
          "hex": "#EBE1C9",
          "job": "passport page cream"
        },
        {
          "token": "ink",
          "hex": "#1D2B45",
          "job": "navy page text, flight path, labels"
        },
        {
          "token": "accent",
          "hex": "#CF3F2A",
          "job": "the newest stamp, active route dot, date in focus"
        },
        {
          "token": "support",
          "hex": "#4E7A63",
          "job": "earlier stamps (visa green), secondary marks"
        },
        {
          "token": "guilloche",
          "hex": "#C9BC9A",
          "job": "fine security lines and page numbers"
        },
        {
          "token": "cover",
          "hex": "#22362F",
          "job": "passport cover for intro and outro (blind-embossed title)"
        }
      ],
      "typography": [
        "Display: Saira Stencil One (OFL) 400, 120–150 px, uppercase, tracking 0.04 em : country names inside stamps.",
        "Body / captions: Courier Prime (OFL) 700, 48–54 px, sentence case, like typed entries.",
        "Labels: IBM Plex Mono (OFL) 500, 26–30 px, uppercase, tracking 0.2 em (\"ENTRY · 14 MAR 2026 · DAY 6\")."
      ],
      "preview": "previews/passport-stamps.gif"
    },
    {
      "slug": "postcard-collage",
      "name": "Postcard Collage",
      "category": "travel",
      "categoryEn": "Travel & hospitality",
      "categoryFr": "Voyage & hôtellerie",
      "categoryOrder": 11,
      "look": "A kraft-paper desk where postcards, instant photos and ticket stubs are laid down by hand, held with washi tape, and annotated in blue ballpoint.",
      "engine": "hyperframes",
      "bestFor": "city guides, weekend trips, hotel and café recommendations, personal travel diaries",
      "effort": "medium",
      "essence": [
        "In one sentence: a friend's travel scrapbook being made in front of you, one keepsake at a time.",
        "Three adjectives: personal, handmade, sunny.",
        "Signature move: the drop-and-tape : a photo card falls onto the desk with a slight spin, settles at −4° to 6°, and a strip of washi tape slaps across one corner 4 frames later."
      ],
      "useFor": "\"where to eat in X\", favourite spots lists, boutique hotel or guesthouse features, weekend-trip diaries, local-host recommendations.",
      "avoidFor": "route logistics (use `route-journey`), corporate hospitality ads needing a strict grid, time-critical deals.",
      "palette": [
        {
          "token": "background",
          "hex": "#C8AC83",
          "job": "kraft-paper desk"
        },
        {
          "token": "card",
          "hex": "#FBF7EE",
          "job": "postcard and photo borders"
        },
        {
          "token": "ink",
          "hex": "#2A2522",
          "job": "printed text on cards"
        },
        {
          "token": "accent",
          "hex": "#2C4FA3",
          "job": "ballpoint handwriting, circled picks, arrows"
        },
        {
          "token": "tape",
          "hex": "#EADFAF",
          "job": "washi tape (support), printed with a faint dot motif"
        },
        {
          "token": "support",
          "hex": "#C46A5A",
          "job": "faded red for postmarks and a second tape colour"
        }
      ],
      "typography": [
        "Display: Abril Fatface (OFL) 400, 120–170 px, title case, set as old postcard greetings (\"Greetings from Lisbon\"), with a 6 px card-colour outline over photos.",
        "Handwriting: Caveat (OFL) 600, 64–80 px, in accent blue, baseline wobble ±3 px (seeded per word).",
        "Body / labels: Karla (OFL) 600, 34–40 px, sentence case; prices and hours in Karla 700 with tabular figures."
      ],
      "preview": "previews/postcard-collage.gif"
    },
    {
      "slug": "route-journey",
      "name": "Route Journey",
      "category": "travel",
      "categoryEn": "Travel & hospitality",
      "categoryFr": "Voyage & hôtellerie",
      "categoryOrder": 11,
      "look": "A muted OpenStreetMap base, one raspberry route line that draws itself leg by leg, transport icons riding the line, and day markers like milestones along the way.",
      "engine": "hyperframes (+ three.js for 3D city stops)",
      "bestFor": "road trips, rail journeys, multi-day itineraries, walking and cycling routes, tour packages",
      "effort": "medium",
      "essence": [
        "In one sentence: the viewer always knows where they are on the trip and how they got there.",
        "Three adjectives: oriented, practical, moving.",
        "Signature move: the leg draw : the route extends from the last day marker to the next while a transport icon (car, train, ferry, bike, walker) travels its head; distance and time count up beside it."
      ],
      "useFor": "\"7 days in X\" itineraries, road-trip and rail routes, hiking stages, tour-operator packages, hotel-to-sights guides.",
      "avoidFor": "one-place reviews (use `postcard-collage`), country-count recaps (use `passport-stamps`), routes the user has not actually planned or travelled.",
      "palette": [
        {
          "token": "background",
          "hex": "#EEEBE3",
          "job": "land (map base, desaturated)"
        },
        {
          "token": "water",
          "hex": "#AECBD8",
          "job": "sea, rivers, lakes"
        },
        {
          "token": "ink",
          "hex": "#1E2B2F",
          "job": "place names, labels, icons"
        },
        {
          "token": "accent",
          "hex": "#E23D6F",
          "job": "the route line, active day marker, current icon"
        },
        {
          "token": "support",
          "hex": "#CFDCC0",
          "job": "parks and forests; travelled-route ghost at 40 %"
        },
        {
          "token": "roads",
          "hex": "#FFFFFF",
          "job": "main roads (1.5–3 px), drawn under the route"
        }
      ],
      "typography": [
        "Display: Outfit (OFL) 800, 110–140 px, sentence case, tracking −0.02 em : day titles (\"Day 3 · Coast road\").",
        "Body / captions: Outfit 500, 48–54 px.",
        "Labels: Overpass Mono (OFL) 600, 26–30 px, uppercase, tracking 0.12 em : distances, times, coordinates (\"212 KM · 3 H 10\")."
      ],
      "preview": "previews/route-journey.gif"
    },
    {
      "slug": "festival-lineup",
      "name": "Festival Lineup",
      "category": "events",
      "categoryEn": "Music, events & weddings",
      "categoryFr": "Musique, événements & mariage",
      "categoryOrder": 12,
      "look": "A midnight-blue festival bill that builds tier by tier : small names first, the headliner last and biggest in sun-yellow : with day tabs that slide between Friday, Saturday and Sunday.",
      "engine": "hyperframes",
      "bestFor": "festival line-up announcements, day splits, stage times, conference and fair programmes",
      "effort": "medium",
      "essence": [
        "In one sentence: the reveal order builds anticipation, and the final frame works as the poster.",
        "Three adjectives: festive, ordered, building.",
        "Signature move: the tier build : the line-up assembles from the bottom tier up, each tier larger than the last, until the headliner drops in at 220 px with a sun-yellow underline."
      ],
      "useFor": "full line-up drops, \"Day 2 announced\", stage-time schedules, multi-day conferences and fairs with speaker tiers.",
      "avoidFor": "single-act shows (use `gig-poster-grunge` or `ticket-stub-event`), weddings, any bill not yet confirmed by the organiser.",
      "palette": [
        {
          "token": "background",
          "hex": "#123C69",
          "job": "midnight-blue field"
        },
        {
          "token": "ink",
          "hex": "#FFF7E6",
          "job": "act names, dates"
        },
        {
          "token": "accent",
          "hex": "#FFC145",
          "job": "headliner underline, active day tab, \"just added\" tag"
        },
        {
          "token": "support",
          "hex": "#6FB7C9",
          "job": "inactive day tabs, stage names, separators"
        }
      ],
      "typography": [
        "Display (headliners): Big Shoulders Display (OFL) 900, 180–230 px, uppercase, tracking 0.01 em.",
        "Tiers: Big Shoulders Display 800 at 110 / 76 / 56 px for tiers 2 / 3 / 4.",
        "Body / captions: Bricolage Grotesque (OFL) 600, 46–52 px, sentence case."
      ],
      "preview": "previews/festival-lineup.gif"
    },
    {
      "slug": "gig-poster-grunge",
      "name": "Gig Poster Grunge",
      "category": "events",
      "categoryEn": "Music, events & weddings",
      "categoryFr": "Musique, événements & mariage",
      "categoryOrder": 12,
      "look": "A photocopied show flyer come to life: toner-black slab type, torn paper edges, a day-glo sticker strip, and the date stamped down hard like it was done at the venue door.",
      "engine": "canvas (or hyperframes with blend modes)",
      "bestFor": "club nights, small-venue shows, band tours, open mics, DIY event promos",
      "effort": "medium",
      "essence": [
        "In one sentence: a show you would hear about from a flyer on a lamppost, with the rawness kept and the information still crystal clear.",
        "Three adjectives: raw, loud, local.",
        "Signature move: the date stamp : the show date lands in a rough rectangle stamp, one frame of heavy toner smear before it settles, while the flyer jumps 6 px like it was slammed on a copier."
      ],
      "useFor": "gig announcements, tour date lists, line-up changes, \"tickets on the door\", rehearsal or studio diaries, record-shop events.",
      "avoidFor": "weddings and formal galas (use `wedding-elegant`), big festival bills with many tiers (use `festival-lineup`), seated theatre events.",
      "palette": [
        {
          "token": "background",
          "hex": "#D9D3C5",
          "job": "photocopy paper, slightly grey and uneven"
        },
        {
          "token": "ink",
          "hex": "#121212",
          "job": "toner black for type, photos, stamps"
        },
        {
          "token": "accent",
          "hex": "#F4E409",
          "job": "day-glo sticker strip behind the date or the ticket line"
        },
        {
          "token": "support",
          "hex": "#8A8579",
          "job": "grey toner tints, faded second-generation copies"
        }
      ],
      "typography": [
        "Display: Alfa Slab One (OFL) 400, 150–260 px, uppercase, tracking −0.01 em, set tight and cropped by the frame edge when it helps.",
        "Body / captions: Archivo Narrow (OFL) 700, 52–60 px, uppercase, tracking 0.02 em.",
        "Labels and stamps: Sometype Mono (OFL) 700, 34–44 px, uppercase (\"FRI 14.11 · DOORS 20:00 · £8\")."
      ],
      "preview": "previews/gig-poster-grunge.gif"
    },
    {
      "slug": "lyric-kinetic",
      "name": "Lyric Kinetic",
      "category": "events",
      "categoryEn": "Music, events & weddings",
      "categoryFr": "Musique, événements & mariage",
      "categoryOrder": 12,
      "look": "Word-by-word lyrics on a deep wine field: each word lands on its syllable's beat, sung-long words stretch with the note, and the line rebuilds itself into a new shape every bar.",
      "engine": "hyperframes",
      "bestFor": "lyric videos, single and album teasers, song-snippet reels, live-session captions",
      "effort": "high",
      "essence": [
        "In one sentence: you can see the song's rhythm even with the sound off.",
        "Three adjectives: rhythmic, expressive, intimate.",
        "Signature move: the held note : a sustained word's letters spread apart (tracking 0 → 0.35 em) for exactly the note's length, then snap back on the next syllable."
      ],
      "useFor": "official lyric videos, release teasers (15–30 s hook sections), acoustic-session captions, cover-song reels where the user has the rights.",
      "avoidFor": "spoken explainers (use `kinetic-captions`), songs whose lyrics or recording the user does not own or license, dense rap verses above ~6 words/s (switch to line mode).",
      "palette": [
        {
          "token": "background",
          "hex": "#1C0A10",
          "job": "deep wine field (re-tint from the cover art, keep L* ≤ 10)"
        },
        {
          "token": "ink",
          "hex": "#FFF4EC",
          "job": "sung words"
        },
        {
          "token": "accent",
          "hex": "#FF8A5B",
          "job": "the word being sung right now, held-note stretch"
        },
        {
          "token": "support",
          "hex": "#6B3A44",
          "job": "upcoming words (ghosted at 60 %), past lines"
        },
        {
          "token": "glow",
          "hex": "#FFD1BA",
          "job": "24 px soft glow behind the accent word only"
        }
      ],
      "typography": [
        "Display: DM Serif Display (OFL) 400 for emotional lines, 120–200 px, sentence case, tracking −0.02 em.",
        "Rhythm words: Syne (OFL) 800, 110–180 px, lowercase, for percussive or fast lines.",
        "Labels: Space Mono (OFL) 400, 26 px, uppercase, tracking 0.18 em (artist, title, timecode)."
      ],
      "preview": "previews/lyric-kinetic.gif"
    },
    {
      "slug": "ticket-stub-event",
      "name": "Ticket Stub Event",
      "category": "events",
      "categoryEn": "Music, events & weddings",
      "categoryFr": "Musique, événements & mariage",
      "categoryOrder": 12,
      "look": "The whole promo is one oversized paper ticket: fields for date, door, row and seat fill in like they are being printed, the stub tears along its perforation, and the back shows a small map of the venue.",
      "engine": "hyperframes (+ three.js for the venue pin)",
      "bestFor": "single-date events: concerts, comedy nights, theatre, talks, screenings, sports nights at local venues",
      "effort": "low",
      "essence": [
        "In one sentence: everything the viewer needs to attend, delivered as the object they will hold at the door.",
        "Three adjectives: practical, tactile, inviting.",
        "Signature move: the tear : the stub separates along the perforation in 0.4 s, the main ticket slides up, and the stub drops with the seat number facing camera."
      ],
      "useFor": "one-night events, \"tickets on sale now\", \"last 50 seats\", venue reminders, reserved-seating shows, private screenings.",
      "avoidFor": "multi-act bills (use `festival-lineup`), grungy band flyers (use `gig-poster-grunge`), events without fixed date and venue.",
      "palette": [
        {
          "token": "background",
          "hex": "#17181C",
          "job": "dark venue field (or blurred venue photo at 35 %)"
        },
        {
          "token": "ticket",
          "hex": "#F3E7CB",
          "job": "ticket paper"
        },
        {
          "token": "ink",
          "hex": "#23201C",
          "job": "printed fields on the ticket"
        },
        {
          "token": "accent",
          "hex": "#1FA5A0",
          "job": "the ticket's colour band, the field being filled, map pin"
        },
        {
          "token": "support",
          "hex": "#8C8577",
          "job": "field labels, perforation dots, secondary map lines"
        }
      ],
      "typography": [
        "Display: Oswald (OFL) 700, 120–170 px, uppercase, tracking 0.02 em : event title on the ticket.",
        "Fields: Spline Sans Mono (OFL) 600, 56–72 px, uppercase values (\"ROW F · SEAT 14\").",
        "Body / captions: Familjen Grotesk (OFL) 600, 46–52 px, sentence case, off-ticket captions."
      ],
      "preview": "previews/ticket-stub-event.gif"
    },
    {
      "slug": "wedding-elegant",
      "name": "Wedding Elegant",
      "category": "events",
      "categoryEn": "Music, events & weddings",
      "categoryFr": "Musique, événements & mariage",
      "categoryOrder": 12,
      "look": "Ivory stationery in motion: a flowing script name pair, a classic high-contrast serif, fine botanical line art that grows around the frame, and soft gold foil that catches a slow light sweep.",
      "engine": "hyperframes",
      "bestFor": "save-the-dates, wedding films' titles and highlights, invitations, anniversaries, venue and planner promos",
      "effort": "medium",
      "essence": [
        "In one sentence: the couple's printed invitation, brought gently to life.",
        "Three adjectives: graceful, warm, timeless.",
        "Signature move: the vine frame : a single fine botanical line grows around the names in 3 s, and a gold foil sheen sweeps across the script once it is complete."
      ],
      "useFor": "save-the-date reels, invitation videos with RSVP details, ceremony and reception titles, highlight-film chapter cards, venue, florist and planner showcases.",
      "avoidFor": "fast party promos (use `festival-lineup` or `gig-poster-grunge`), corporate events, anything needing dense information.",
      "palette": [
        {
          "token": "background",
          "hex": "#FAF6EF",
          "job": "ivory stationery"
        },
        {
          "token": "ink",
          "hex": "#3B3530",
          "job": "warm charcoal for serif text"
        },
        {
          "token": "accent",
          "hex": "#B8945A",
          "job": "soft gold: script names, foil sheen, the date"
        },
        {
          "token": "support",
          "hex": "#E9D5CC",
          "job": "blush wash behind photos and cards"
        },
        {
          "token": "line",
          "hex": "#A7B39C",
          "job": "sage botanical line art"
        }
      ],
      "typography": [
        "Display (names): Pinyon Script (OFL) 400, 150–200 px, title case, tracking 0, ligatures on; the ampersand set in Cormorant Garamond Italic 120 px.",
        "Body: Cormorant Garamond (OFL) 500, 52–64 px, sentence case, line height 1.35.",
        "Labels: Cormorant Garamond 600, 30 px, uppercase small caps, tracking 0.24 em (\"SATURDAY · 12 SEPTEMBER 2026\")."
      ],
      "preview": "previews/wedding-elegant.gif"
    },
    {
      "slug": "breaking-ticker",
      "name": "Breaking Ticker",
      "category": "news",
      "categoryEn": "News & commentary",
      "categoryFr": "Actualités & médias",
      "categoryOrder": 13,
      "look": "A broadcast news package in 9:16: a red tag slams onto a white headline slab, a yellow ticker crawls at a steady pace below, a LIVE dot pulses, and headlines stack like a running order.",
      "engine": "hyperframes (remotion for footage-heavy packages)",
      "bestFor": "news updates, announcements, policy changes, results, event coverage",
      "effort": "medium",
      "essence": [
        "In one sentence: what happened, when, and who says so : in a structure viewers already trust.",
        "Three adjectives: urgent, ordered, sober.",
        "Signature move: the headline slab wipes in from the left, the red tag slams onto its corner, and the ticker is already running underneath."
      ],
      "useFor": "news summaries, company or product announcements, regulation changes, results, live-event updates.",
      "avoidFor": "evergreen tips, opinion essays (use `newspaper-print`), comedy : news parody only when it is obviously parody.",
      "palette": [
        {
          "token": "background",
          "hex": "#071A33",
          "job": "studio navy, or real footage darkened 40 %"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "text on navy and footage"
        },
        {
          "token": "accent",
          "hex": "#D3122A",
          "job": "alert red: BREAKING / LIVE / DEVELOPING tags only"
        },
        {
          "token": "banner",
          "hex": "#F5F7FA",
          "job": "headline slab; slab text #0A1220"
        },
        {
          "token": "support",
          "hex": "#F2C230",
          "job": "ticker strip with dark text"
        }
      ],
      "typography": [
        "Headline: Barlow Condensed (OFL) 700, 76–92 px, sentence case, two lines and 42 characters max.",
        "Tags: Barlow Condensed 800, 44 px, uppercase, tracking 0.06 em, white on red.",
        "Ticker: Source Sans 3 (OFL) 600, 36 px, sentence case, items separated by \"•\"."
      ],
      "preview": "previews/breaking-ticker.gif"
    },
    {
      "slug": "newspaper-print",
      "name": "Newspaper Print",
      "category": "news",
      "categoryEn": "News & commentary",
      "categoryFr": "Actualités & médias",
      "categoryOrder": 13,
      "look": "A front page on grey-white newsprint: dense justified columns, a heavy serif headline the camera dives into, halftone photos, and blue copy-editor's pencil circling the sentence that matters.",
      "engine": "hyperframes (canvas halftone pass)",
      "bestFor": "news analysis, press roundups, historic front pages, op-eds, explaining one article",
      "effort": "medium",
      "essence": [
        "In one sentence: reading the paper over an editor's shoulder.",
        "Three adjectives: dense, credible, editorial.",
        "Signature move: the camera dives from the full page into one column as a blue pencil circles a sentence and writes a margin note."
      ],
      "useFor": "commentary on published stories, \"what the papers said\", historic front pages, weekly roundups, op-ed adaptations.",
      "avoidFor": "live or breaking updates (use `breaking-ticker`), product promos, very young audiences.",
      "palette": [
        {
          "token": "background",
          "hex": "#E2DED2",
          "job": "newsprint, slightly grey, yellowing at the edges"
        },
        {
          "token": "ink",
          "hex": "#151515",
          "job": "text, headlines, rules, halftone dots"
        },
        {
          "token": "accent",
          "hex": "#2F63C4",
          "job": "copy-editor's blue pencil: circles, arrows, margin notes"
        },
        {
          "token": "support",
          "hex": "#8A877E",
          "job": "secondary text blocks, column rules, captions"
        }
      ],
      "typography": [
        "Headline: Playfair Display (OFL) 900, 120–170 px, leading 0.95, tracking −0.015 em; italic 900 for decks.",
        "Body columns: Gelasio (OFL) 400, 28–32 px at zoom, justified with hyphenation, 6–8 words per line.",
        "Kickers and labels: Libre Franklin (OFL) 800, 30 px, uppercase, tracking 0.12 em."
      ],
      "preview": "previews/newspaper-print.gif"
    },
    {
      "slug": "social-recap",
      "name": "Social Recap",
      "category": "news",
      "categoryEn": "News & commentary",
      "categoryFr": "Actualités & médias",
      "categoryOrder": 13,
      "look": "Real posts as white cards stacked on a cool grey field: each new card slides up and pushes the last one back, its counts tick to the captured value, and the line that matters gets a coral swipe.",
      "engine": "hyperframes",
      "bestFor": "reaction roundups, online debates, launch responses, weekly internet recaps",
      "effort": "low",
      "essence": [
        "In one sentence: what people are saying, shown with the receipts.",
        "Three adjectives: current, quick, evidenced.",
        "Signature move: the stack : a new post rises from below while the previous one shrinks to 94 %, lifts 40 px and dims."
      ],
      "useFor": "reactions to a launch or announcement, statements by public figures and organisations, community feedback, trend recaps.",
      "avoidFor": "pile-ons against private people, unverified rumours, anything where the posts are the only evidence for a serious claim.",
      "palette": [
        {
          "token": "background",
          "hex": "#E3E7ED",
          "job": "cool grey field with a soft top light"
        },
        {
          "token": "card",
          "hex": "#FFFFFF",
          "job": "card behind each screenshot"
        },
        {
          "token": "ink",
          "hex": "#0F1217",
          "job": "titles, counts"
        },
        {
          "token": "accent",
          "hex": "#FF5C3A",
          "job": "coral: highlight swipe, ticking count, trend arrow"
        },
        {
          "token": "support",
          "hex": "#6B7380",
          "job": "labels, \"as of\" stamps, timestamps"
        }
      ],
      "typography": [
        "Titles: Manrope (OFL) 800, 88–110 px, sentence case, tracking −0.03 em.",
        "Counts: Manrope 800, 64 px, tabular, abbreviated per locale (12.4K / 12,4 B).",
        "Labels: Red Hat Mono (OFL) 500, 28 px, uppercase, tracking 0.1 em (\"REPLIES · AS OF 2 NOV\")."
      ],
      "preview": "previews/social-recap.gif"
    },
    {
      "slug": "annual-report",
      "name": "Annual Report",
      "category": "business",
      "categoryEn": "Business, B2B & local",
      "categoryFr": "Business, B2B & local",
      "categoryOrder": 14,
      "look": "A composed corporate layout on light stone: brand-colour blocks wipe across the frame, KPI tiles count up in tabular figures, and every number carries its period and source.",
      "engine": "hyperframes + three.js (columns and globe scenes)",
      "bestFor": "year-in-review, investor and stakeholder updates, quarterly results, company milestones",
      "effort": "medium",
      "essence": [
        "In one sentence: a year of work shown with the steadiness of a well-set annual report.",
        "Three adjectives: composed, credible, structured.",
        "Signature move: a full-width brand block sweeps across, leaves a KPI tile behind, and the figure counts up to the exact published value with its period label underneath."
      ],
      "useFor": "annual and quarterly results, impact numbers, milestones, leadership messages, hiring and expansion summaries.",
      "avoidFor": "casual social trends, consumer promos. Figures come from the published report with the period (FY2025, Q3) and an \"unaudited\" note where it applies; logos and brand colours from the company's brand kit; people on screen only with consent.",
      "palette": [
        {
          "token": "background",
          "hex": "#F4F5F2",
          "job": "light stone field"
        },
        {
          "token": "ink",
          "hex": "#0E1A2B",
          "job": "navy text and figures"
        },
        {
          "token": "accent",
          "hex": "#1550E8",
          "job": "brand primary (map the real brand colour here): blocks, the key KPI, progress"
        },
        {
          "token": "support",
          "hex": "#5C6B7A",
          "job": "slate: labels, secondary figures, axes"
        },
        {
          "token": "block",
          "hex": "#DDE2E6",
          "job": "neutral blocks and empty tracks"
        }
      ],
      "typography": [
        "Display: Public Sans (OFL) 800, 96–140 px, sentence case, tracking −0.03 em.",
        "Figures: Public Sans 700, tabular, 160–220 px for hero KPIs; units at 45 % size.",
        "Narrative quotes: Source Serif 4 (OFL) 500 italic, 56–64 px."
      ],
      "preview": "previews/annual-report.gif"
    },
    {
      "slug": "case-study",
      "name": "Case Study",
      "category": "business",
      "categoryEn": "Business, B2B & local",
      "categoryFr": "Business, B2B & local",
      "categoryOrder": 14,
      "look": "A three-act business story on warm stone: an editorial serif chapter card for Problem, Approach and Result, greyed \"before\" captures, and a teal metric delta that only appears once the result is proven.",
      "engine": "hyperframes (remotion for interview-led edits)",
      "bestFor": "client case studies, project retrospectives, agency portfolios, B2B proof stories",
      "effort": "medium",
      "essence": [
        "In one sentence: a short, honest story of a problem solved, told like a magazine feature with numbers.",
        "Three adjectives: editorial, evidential, restrained.",
        "Signature move: the \"before\" capture sits desaturated; on the word \"after\" it regains colour from left to right and a teal \"from → to\" metric lands beside it."
      ],
      "useFor": "agency and consultancy work, SaaS customer stories, freelancer portfolios, internal project wins.",
      "avoidFor": "product launches (use `saas-launch-glass`), anything without a measurable result. Client name, logo and screenshots only with the client's written permission; every metric states its period and baseline (\"Mar–Jun 2026 vs. prior quarter\"); quotes are real, attributed and approved.",
      "palette": [
        {
          "token": "background",
          "hex": "#E8E6E1",
          "job": "warm stone"
        },
        {
          "token": "ink",
          "hex": "#121212",
          "job": "headlines, body, chapter numerals"
        },
        {
          "token": "accent",
          "hex": "#00A88F",
          "job": "teal: result metrics, the \"after\" state, the Result chapter rule"
        },
        {
          "token": "support",
          "hex": "#8A857C",
          "job": "muted labels, the problem state, timelines"
        },
        {
          "token": "card",
          "hex": "#FAF9F6",
          "job": "quote and metric cards"
        }
      ],
      "typography": [
        "Display: Newsreader (OFL) 600, 96–130 px, sentence case, tracking −0.02 em; italic for chapter names.",
        "Body / captions: Hanken Grotesk (OFL) 500, 44–50 px.",
        "Metrics: Hanken Grotesk 800, tabular, 150–200 px; \"from\" value 60 % size in support grey."
      ],
      "preview": "previews/case-study.gif"
    },
    {
      "slug": "local-shop-promo",
      "name": "Local Shop Promo",
      "category": "business",
      "categoryEn": "Business, B2B & local",
      "categoryFr": "Business, B2B & local",
      "categoryOrder": 14,
      "look": "The real storefront in morning light, opening hours set letter by letter on a felt board, a pin dropping onto an OpenStreetMap street, and two big yellow buttons: Call and Directions.",
      "engine": "hyperframes + three.js (map scene); remotion for footage-heavy edits",
      "bestFor": "shops, cafés, salons, workshops, clinics, new openings, local services",
      "effort": "low-medium",
      "essence": [
        "In one sentence: make a neighbour want to walk in today, and know exactly how.",
        "Three adjectives: friendly, local, useful.",
        "Signature move: white plastic letters drop into the grooves of a black felt board to spell the opening hours, one row at a time."
      ],
      "useFor": "openings, new hours, seasonal offers, \"meet the owner\", moving to a new address, local events.",
      "avoidFor": "online-only brands, big-chain campaigns. Hours, prices, phone and address come from the owner; photos and footage are of the real shop; reviews only if real, attributed and allowed by the review platform's terms. Maps use OpenStreetMap data with \"© OpenStreetMap contributors\" visible, or tiles the user supplies; never screenshots of commercial map apps.",
      "palette": [
        {
          "token": "background",
          "hex": "#213A2F",
          "job": "shopfront green (fallback field behind cards)"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "headlines, letter-board letters"
        },
        {
          "token": "accent",
          "hex": "#FFC845",
          "job": "sign yellow: buttons, map pin, \"open now\" dot"
        },
        {
          "token": "felt",
          "hex": "#151515",
          "job": "hours board"
        },
        {
          "token": "muted",
          "hex": "#B9C4BC",
          "job": "secondary text, map labels"
        }
      ],
      "typography": [
        "Display: Barlow Condensed (OFL) 800, 120–150 px, uppercase, tracking 0.01 em.",
        "Letter board: Barlow Condensed 600, 64 px, uppercase, tracking 0.06 em, fixed character cells of 42 px.",
        "Body / buttons: Barlow (OFL) 600, 44–52 px."
      ],
      "preview": "previews/local-shop-promo.gif"
    },
    {
      "slug": "now-hiring",
      "name": "Now Hiring",
      "category": "business",
      "categoryEn": "Business, B2B & local",
      "categoryFr": "Business, B2B & local",
      "categoryOrder": 14,
      "look": "Bright butter-yellow field, role cards dealt like a hand of cards, real team faces and perks popping in as icons, and an orange Apply button that gets pressed at the end.",
      "engine": "hyperframes + three.js (remote-team globe only)",
      "bestFor": "job openings, recruitment campaigns, internship calls, employer-brand shorts",
      "effort": "low-medium",
      "essence": [
        "In one sentence: a warm, specific invitation to come and work here.",
        "Three adjectives: open, upbeat, concrete.",
        "Signature move: three role cards fan out with small rotations, one is pulled to the front and flips to show location, type and salary band."
      ],
      "useFor": "one to five open roles, internships, seasonal hiring, \"day in the team\", employer brand.",
      "avoidFor": "layoffs or sensitive HR news, generic company promos. Team members appear only with their consent; perks, salary bands, locations and benefits come from the employer and are current; follow pay-transparency rules where they apply; use inclusive, plain job language (no \"rockstar\" or \"ninja\").",
      "palette": [
        {
          "token": "background",
          "hex": "#FFF4D6",
          "job": "butter-yellow field"
        },
        {
          "token": "card",
          "hex": "#FFFFFF",
          "job": "role cards, perk tiles"
        },
        {
          "token": "ink",
          "hex": "#14161A",
          "job": "all text"
        },
        {
          "token": "accent",
          "hex": "#FF5C39",
          "job": "Apply button, role tag, the one highlighted perk"
        },
        {
          "token": "muted",
          "hex": "#6B6457",
          "job": "secondary details, labels"
        }
      ],
      "typography": [
        "Display: Bricolage Grotesque (OFL) 800, 110–150 px, sentence case, tracking −0.035 em.",
        "Body: Figtree (OFL) 500/700, 44–52 px; role titles Figtree 800 64 px.",
        "Labels: Figtree 700, 28 px, uppercase, tracking 0.1 em (\"REMOTE\", \"FULL-TIME\")."
      ],
      "preview": "previews/now-hiring.gif"
    },
    {
      "slug": "esports-hud",
      "name": "Esports HUD",
      "category": "gaming",
      "categoryEn": "Gaming & esports",
      "categoryFr": "Gaming & esports",
      "categoryOrder": 15,
      "look": "Broadcast-style match graphics: chamfered dark panels, two team colours split across a score bug, a kill feed stacking in the corner, angular player-cam frames and a gold flash on the play of the round.",
      "engine": "remotion (gameplay edit) + hyperframes (HUD layers)",
      "bestFor": "match recaps, tournament highlights, team announcements, stream clips",
      "effort": "medium-high",
      "essence": [
        "In one sentence: a highlight packaged like it went out live on a tournament stream.",
        "Three adjectives: angular, fast, competitive.",
        "Signature move: gameplay freezes on the decisive frame, a chevron wipe slams the player card in from the side, and the gold \"PLAY OF THE ROUND\" strip cuts across."
      ],
      "useFor": "tournament and scrim highlights, roster reveals, match-day announcements, ranked clips, team socials.",
      "avoidFor": "slow analysis or patch rundowns (use `patch-notes`), non-competitive gaming. Team logos, player photos and game footage are trademarks, likeness and publisher content: use only what the user has rights to (their own team, their own gameplay under the publisher's video policy); otherwise generic shapes and initials. Stats from official match data or the user's records.",
      "palette": [
        {
          "token": "background",
          "hex": "#0B0E14",
          "job": "near-black field for full-graphic frames"
        },
        {
          "token": "panel",
          "hex": "#141A24",
          "job": "HUD panels, 2 px edge #283246"
        },
        {
          "token": "ink",
          "hex": "#F4F6FA",
          "job": "names, scores"
        },
        {
          "token": "team-a",
          "hex": "#FF3D5A",
          "job": "left team (replace with the real team colour)"
        },
        {
          "token": "team-b",
          "hex": "#2BC0FF",
          "job": "right team (replace with the real team colour)"
        },
        {
          "token": "accent",
          "hex": "#FFCC33",
          "job": "gold: MVP, play of the round, objective timer"
        },
        {
          "token": "muted",
          "hex": "#7C8798",
          "job": "labels, round history"
        }
      ],
      "typography": [
        "Display: Saira Condensed (OFL) 800, 110–150 px, uppercase, tracking 0.02 em, italic slant via skewX(−8°).",
        "Names and scores: Saira Condensed 700, 56–72 px; scores tabular 96 px.",
        "Labels and stats: Chakra Petch (OFL) 600, 26–32 px, uppercase, tracking 0.1 em."
      ],
      "preview": "previews/esports-hud.gif"
    },
    {
      "slug": "patch-notes",
      "name": "Patch Notes",
      "category": "gaming",
      "categoryEn": "Gaming & esports",
      "categoryFr": "Gaming & esports",
      "categoryOrder": 15,
      "look": "A dark in-game menu with gold trim: a version banner unfurls, ability and item rows show old value → new value, and green buff or red nerf arrows bounce beside each change.",
      "engine": "hyperframes (remotion for gameplay inserts)",
      "bestFor": "patch and update rundowns, balance changes, tier shifts, game-dev changelogs",
      "effort": "low-medium",
      "essence": [
        "In one sentence: a clear, fair read of what changed and who it affects.",
        "Three adjectives: methodical, game-native, readable.",
        "Signature move: an old value strikes through, an arrow draws, the new value flips in, and a buff or nerf arrow bounces once with back.out(2)."
      ],
      "useFor": "patch rundowns, \"biggest winners and losers\", indie devs announcing their own updates, season changes, tier list shifts.",
      "avoidFor": "live match highlights (use `esports-hud`), story trailers. Values come from the official patch notes, with version and date on screen. Ability icons, character art and game UI belong to the publisher: use them only under the publisher's fan content policy or with rights (indie devs: their own art); otherwise generic icon shapes and names in type. No ripped models.",
      "palette": [
        {
          "token": "background",
          "hex": "#141820",
          "job": "dark slate field"
        },
        {
          "token": "panel",
          "hex": "#1E2430",
          "job": "rows and cards, 2 px edge #2C3444"
        },
        {
          "token": "ink",
          "hex": "#E8EAF0",
          "job": "names and values"
        },
        {
          "token": "accent",
          "hex": "#D9B36C",
          "job": "gold trim: version banner, the changed value's frame, section headers"
        },
        {
          "token": "buff",
          "hex": "#4FD18B",
          "job": "upward arrows and \"+\" values"
        },
        {
          "token": "nerf",
          "hex": "#F2605B",
          "job": "downward arrows and \"−\" values"
        },
        {
          "token": "muted",
          "hex": "#8C93A3",
          "job": "old values, descriptions, labels"
        }
      ],
      "typography": [
        "Display: Oxanium (OFL) 700, 96–130 px, uppercase, tracking 0.04 em.",
        "Body: Titillium Web (OFL) 400/600, 40–48 px; ability names Titillium Web 700, 54 px.",
        "Values: Oxanium 600, tabular, 64–84 px; old values muted with a 3 px strike."
      ],
      "preview": "previews/patch-notes.gif"
    },
    {
      "slug": "pixel-quest",
      "name": "Pixel Quest",
      "category": "gaming",
      "categoryEn": "Gaming & esports",
      "categoryFr": "Gaming & esports",
      "categoryOrder": 15,
      "look": "A 16-bit adventure: chunky pixel sprites, tile-built levels, dialogue boxes and level-up chimes : explaining a journey as a game.",
      "engine": "canvas (pixel-exact)",
      "bestFor": "step-by-step journeys, \"level up your skills\", gaming and dev culture",
      "effort": "medium-high",
      "essence": [
        "In one sentence: progress feels like a game you are winning.",
        "Three adjectives: playful, crisp, nostalgic.",
        "Signature move: a dialogue box types out a line, then an XP bar fills and \"LEVEL UP\" flashes."
      ],
      "useFor": "learning paths, career steps, product onboarding as quests, dev tooling with humour.",
      "avoidFor": "luxury, healthcare, anything needing photographic trust. Never reuse sprites or characters from existing games.",
      "palette": [
        {
          "token": "night",
          "hex": "#1A1C2C",
          "job": "background sky / UI boxes"
        },
        {
          "token": "deep",
          "hex": "#333C57",
          "job": "shadows, box borders"
        },
        {
          "token": "grass",
          "hex": "#38B764",
          "job": "ground"
        },
        {
          "token": "sand",
          "hex": "#F4F4F4",
          "job": "text, highlights"
        },
        {
          "token": "accent",
          "hex": "#EF7D57",
          "job": "player, XP bar"
        },
        {
          "token": "support",
          "hex": "#41A6F6",
          "job": "water, mana, links"
        }
      ],
      "typography": [
        "Pixel fonts: Press Start 2P or Silkscreen (OFL) at integer multiples of their base size (e.g. 8 px × 5 = 40 px); VT323 (OFL) for longer dialogue.",
        "Dialogue: max 2 lines × 22 characters per box."
      ],
      "preview": "previews/pixel-quest.gif"
    },
    {
      "slug": "clay-look",
      "name": "Clay Look",
      "category": "kids",
      "categoryEn": "Kids & animation",
      "categoryFr": "Enfants & animation",
      "categoryOrder": 16,
      "look": "Stop-motion plasticine in 3D: chunky rounded shapes with thumbprint texture on a putty-coloured set, soft shadows, squash and stretch on every landing, and everything stepped on twos.",
      "engine": "hyperframes + three.js",
      "bestFor": "friendly explainers, kids' lessons, mascots, playful product stories",
      "effort": "high",
      "essence": [
        "In one sentence: a handmade little world where every object has weight and looks squeezable.",
        "Three adjectives: handmade, squishy, cosy.",
        "Signature move: the morph squash : one clay object squashes flat, rolls into a ball and pops up as the next object."
      ],
      "useFor": "kids' learning, mascot stories, \"how it works\" for simple objects, playful brand explainers, holiday greetings.",
      "avoidFor": "data-heavy topics, serious news, real people or real products that must look exact.",
      "palette": [
        {
          "token": "background",
          "hex": "#E9DFD3",
          "job": "putty-coloured set and back wall"
        },
        {
          "token": "ink",
          "hex": "#2C2620",
          "job": "text, eyes, outlines of clay letters"
        },
        {
          "token": "accent",
          "hex": "#2E9E6B",
          "job": "pine-green clay: the hero object or character"
        },
        {
          "token": "support",
          "hex": "#F2A541",
          "job": "warm orange clay for props"
        },
        {
          "token": "support-2",
          "hex": "#7DB3E0",
          "job": "sky-blue clay for water, sky, second character"
        }
      ],
      "typography": [
        "Display: Fredoka (OFL) 700, 100–130 px, sentence case, built as extruded clay letters (depth 24 px) for titles.",
        "Body / captions: Lexend (OFL) 500, 48–54 px, 3–5 words per chunk, flat ink on a putty plate.",
        "Labels: Lexend 600, 30 px, sentence case, on small clay tags."
      ],
      "preview": "previews/clay-look.gif"
    },
    {
      "slug": "crayon-story",
      "name": "Crayon Story",
      "category": "kids",
      "categoryEn": "Kids & animation",
      "categoryFr": "Enfants & animation",
      "categoryOrder": 16,
      "look": "A child's drawing come to life: waxy crayon strokes that skip over the paper's tooth, wobbly outlines that shimmer on twos, bright red, blue and yellow, and big hand-drawn words to read along.",
      "engine": "canvas",
      "bestFor": "picture-book stories, early learning, counting and letters, family channels",
      "effort": "medium",
      "essence": [
        "In one sentence: a story that looks as if a six-year-old drew it and a patient adult read it aloud.",
        "Three adjectives: bright, wobbly, warm.",
        "Signature move: the scribble wipe : a red crayon zig-zags across the page in half a second and the next scene is underneath."
      ],
      "useFor": "bedtime stories, counting, colours and letters, kindness and safety lessons, kids' book promos.",
      "avoidFor": "adult topics that would read as childish, dense information, anything with real people or products.",
      "palette": [
        {
          "token": "background",
          "hex": "#FBF8F1",
          "job": "drawing paper"
        },
        {
          "token": "ink",
          "hex": "#262421",
          "job": "black crayon outlines and text"
        },
        {
          "token": "accent",
          "hex": "#E63B2E",
          "job": "red crayon: the hero, the read-along underline, the scribble wipe"
        },
        {
          "token": "support",
          "hex": "#2F5FD0",
          "job": "blue crayon: sky, water, second character"
        },
        {
          "token": "support-2",
          "hex": "#FFC93C",
          "job": "yellow crayon: sun, stars, highlights"
        }
      ],
      "typography": [
        "Display: Baloo 2 (OFL) 800, 110–140 px, sentence case, tracking 0, filled with a crayon texture mask.",
        "Body / read-along: Patrick Hand (OFL) 400, 54–60 px, 3–6 words per line, max 2 lines.",
        "Labels: Patrick Hand 400, 40 px (numbers, names on drawings)."
      ],
      "preview": "previews/crayon-story.gif"
    },
    {
      "slug": "retro-anime-cel",
      "name": "Retro Anime Cel",
      "category": "kids",
      "categoryEn": "Kids & animation",
      "categoryFr": "Enfants & animation",
      "categoryOrder": 16,
      "look": "Hand-painted look of late-20th-century cel animation: hard-edged shadow shapes, glowing highlights, dramatic speed lines and sunset skies : energy and nostalgia.",
      "engine": "canvas (or hyperframes with SVG)",
      "bestFor": "dramatic hooks, launches, \"the moment everything changed\", music-driven pieces",
      "effort": "high",
      "essence": [
        "In one sentence: an ordinary moment staged like the climax of a series opening.",
        "Three adjectives: dramatic, glowing, nostalgic.",
        "Signature move: a held key frame with a two-tone shadow, then a burst of speed lines and a lens flare as the title slams in."
      ],
      "useFor": "hooks, product reveals, sports or gaming topics, fan-friendly communities.",
      "avoidFor": "serious data, B2B compliance topics. Never imitate a specific series, character or studio; design your own.",
      "palette": [
        {
          "token": "dusk",
          "hex": "#2B1E4F",
          "job": "sky gradient (as an object in the scene, not a flat UI background)"
        },
        {
          "token": "ink",
          "hex": "#1B1426",
          "job": "line art"
        },
        {
          "token": "skin-light / skin-shadow",
          "hex": "#F6D3B3",
          "job": "two-tone shading example for characters"
        },
        {
          "token": "neon",
          "hex": "#5CF2E6",
          "job": "highlights, speed lines, UI glints"
        },
        {
          "token": "accent",
          "hex": "#FF4F7B",
          "job": "title, impact frames"
        }
      ],
      "typography": [
        "Titles: Anton or Bebas Neue (OFL) 160 px, italic skew −8°, with a 6 px ink outline and offset neon shadow.",
        "Captions: M PLUS Rounded 1c (OFL; Latin + Japanese) 700, 52 px, white with ink outline."
      ],
      "preview": "previews/retro-anime-cel.gif"
    },
    {
      "slug": "rubber-hose-toon",
      "name": "Rubber-Hose Toon",
      "category": "kids",
      "categoryEn": "Kids & animation",
      "categoryFr": "Enfants & animation",
      "categoryOrder": 16,
      "look": "Early-cartoon charm: bendy limbs without elbows, pie-cut eyes, everything bouncing to a jaunty beat, printed in sepia ink on cream.",
      "engine": "canvas or hyperframes (SVG)",
      "bestFor": "light-hearted explainers, mascots, product personalities, seasonal posts",
      "effort": "medium-high",
      "essence": [
        "In one sentence: even a spreadsheet can dance.",
        "Three adjectives: bouncy, cheeky, warm.",
        "Signature move: an object comes to life : grows arms and a face : and bounces in time with the music."
      ],
      "useFor": "friendly brands, how-to with humour, holiday greetings, kids' education.",
      "avoidFor": "serious or sensitive topics. Design original characters; never imitate existing cartoon characters.",
      "palette": [
        {
          "token": "cream",
          "hex": "#F3E6C8",
          "job": "paper background"
        },
        {
          "token": "ink",
          "hex": "#1E1A16",
          "job": "lines and solid black shapes"
        },
        {
          "token": "sepia",
          "hex": "#8A6A48",
          "job": "shadows, secondary fills"
        },
        {
          "token": "accent",
          "hex": "#D9452B",
          "job": "one red element (bow, button, highlight)"
        }
      ],
      "typography": [
        "Titles: Shrikhand or Lobster (OFL) 120 px, with a cream outline on black banners; or hand-lettered.",
        "Captions: Fredoka (OFL) 600, 50 px."
      ],
      "preview": "previews/rubber-hose-toon.gif"
    },
    {
      "slug": "fashion-editorial",
      "name": "Fashion Editorial",
      "category": "fashion",
      "categoryEn": "Fashion & beauty",
      "categoryFr": "Mode & beauté",
      "categoryOrder": 17,
      "look": "A print magazine spread that moves: a hairline-serif masthead across the top, tall model-crop frames that slide like turning pages, oxblood folio numbers, and generous bone-white margins.",
      "engine": "hyperframes (remotion optional for lookbook footage)",
      "bestFor": "lookbooks, collection stories, designer and stylist profiles, beauty features, brand campaigns",
      "effort": "medium",
      "essence": [
        "In one sentence: the reel reads like the opening pages of a fashion issue : image first, words placed with care.",
        "Three adjectives: composed, editorial, tactile.",
        "Signature move: the masthead crop : the title in a 260 px high-contrast serif runs across the top and the model's head overlaps it, cut out, so the photo sits between the letters and the page."
      ],
      "useFor": "collection and capsule launches, lookbook stories, designer interviews, stylist \"how to wear\", beauty features with product credits, editorial campaigns.",
      "avoidFor": "drops and countdowns (use `streetwear-drop`), runway recaps (use `runway-flash`), discount-led sales.",
      "palette": [
        {
          "token": "background",
          "hex": "#ECE6DD",
          "job": "bone paper page"
        },
        {
          "token": "ink",
          "hex": "#111014",
          "job": "masthead, headlines, body"
        },
        {
          "token": "accent",
          "hex": "#7A1F2B",
          "job": "oxblood: folio numbers, pull-quote marks, one key word"
        },
        {
          "token": "support",
          "hex": "#B7AEA2",
          "job": "captions, rules, credits"
        }
      ],
      "typography": [
        "Display (masthead and headlines): Bodoni Moda (OFL) 400–700, optical 28, 200–280 px masthead, 96–140 px headlines, title case, tracking −0.02 em; italic for deck lines.",
        "Body / captions: Hanken Grotesk (OFL) 400, 40–46 px, sentence case, line height 1.4, max 30 characters per line.",
        "Labels: Hanken Grotesk 600, 24 px, uppercase, tracking 0.28 em (section names, \"LOOK 07\", credits)."
      ],
      "preview": "previews/fashion-editorial.gif"
    },
    {
      "slug": "runway-flash",
      "name": "Runway Flash",
      "category": "fashion",
      "categoryEn": "Fashion & beauty",
      "categoryFr": "Mode & beauté",
      "categoryOrder": 17,
      "look": "Black room, white catwalk light, camera-flash frames, and a numbered look card for every exit : the reel walks at the pace of the show.",
      "engine": "remotion (footage-heavy) or hyperframes",
      "bestFor": "runway and show recaps, graduate collections, model walk compilations, backstage-to-runway reels",
      "effort": "medium",
      "essence": [
        "In one sentence: every look gets its moment, in order, at the rhythm of a walk.",
        "Three adjectives: fast, precise, glamorous.",
        "Signature move: the flash freeze : at the model's turn, a 2-frame white flash, the frame freezes for 0.5 s, and the look number \"07\" stamps in red beside the silhouette."
      ],
      "useFor": "show recaps (20–40 looks), graduate showcases, model portfolio walks, backstage-to-runway contrasts, beauty looks from a show.",
      "avoidFor": "editorial stories with text (use `fashion-editorial`), product drops (use `streetwear-drop`), viewers sensitive to flashing (offer the no-flash variant).",
      "palette": [
        {
          "token": "background",
          "hex": "#09090B",
          "job": "show-room black"
        },
        {
          "token": "ink",
          "hex": "#F2F2F2",
          "job": "look numbers, labels, flash frames"
        },
        {
          "token": "accent",
          "hex": "#FF1F3D",
          "job": "the current look number and the progress bar"
        },
        {
          "token": "support",
          "hex": "#5A5A5A",
          "job": "past look numbers, credits, catwalk line"
        }
      ],
      "typography": [
        "Display: Jost (OFL) 300, 64–90 px, uppercase, tracking 0.42 em : designer and collection name, centred.",
        "Look numbers: Azeret Mono (OFL) 600, 220–300 px, tabular, two digits always (\"07\").",
        "Body / labels: Jost 400, 30–34 px, uppercase, tracking 0.3 em (fabric, credit, city and season)."
      ],
      "preview": "previews/runway-flash.gif"
    },
    {
      "slug": "streetwear-drop",
      "name": "Streetwear Drop",
      "category": "fashion",
      "categoryEn": "Fashion & beauty",
      "categoryFr": "Mode & beauté",
      "categoryOrder": 17,
      "look": "Raw concrete wall, black condensed type pasted on it, cobalt sticker labels slapped onto the product, a size run that lights up, and a countdown that ticks to the release minute.",
      "engine": "hyperframes + three.js",
      "bestFor": "limited releases, restocks, collab capsules, sneaker and apparel drops, pop-up shop announcements",
      "effort": "medium",
      "essence": [
        "In one sentence: the viewer learns what drops, when, in which sizes and for how much : and wants to set an alarm.",
        "Three adjectives: urgent, street, factual.",
        "Signature move: the sticker slap : a cobalt label with the product code smacks onto the garment at 8° with a 3-frame squash, peeling corner and all."
      ],
      "useFor": "drop announcements, \"tomorrow 10:00\" countdowns, size and colourway runs, restock alerts, pop-up store openings, product detail breakdowns.",
      "avoidFor": "luxury tailoring (use `fashion-editorial`), runway shows (use `runway-flash`), permanent catalogue items without a release moment.",
      "palette": [
        {
          "token": "background",
          "hex": "#8F8D89",
          "job": "concrete wall (real photo texture, desaturated)"
        },
        {
          "token": "ink",
          "hex": "#0D0D0D",
          "job": "pasted type, size run, countdown digits"
        },
        {
          "token": "accent",
          "hex": "#2340FF",
          "job": "cobalt sticker labels, the active size, release time"
        },
        {
          "token": "support",
          "hex": "#FFFFFF",
          "job": "paste-up paper behind type, sticker borders"
        },
        {
          "token": "shade",
          "hex": "#3A3936",
          "job": "dark concrete, shadows, sold-out sizes"
        }
      ],
      "typography": [
        "Display: Bebas Neue (OFL) 400, 220–380 px, uppercase, tracking 0.01 em, stacked lines, line height 0.84.",
        "Body / captions: Schibsted Grotesk (OFL) 700, 46–54 px, sentence case.",
        "Labels and codes: Martian Mono (OFL) 600, 28–34 px, uppercase, tracking 0.1 em (\"SKU 0427-BLK · EU 38–46\")."
      ],
      "preview": "previews/streetwear-drop.gif"
    },
    {
      "slug": "car-spec-hud",
      "name": "Car Spec HUD",
      "category": "automotive",
      "categoryEn": "Automotive",
      "categoryFr": "Automobile",
      "categoryOrder": 18,
      "look": "A gunmetal instrument cluster comes alive: needles sweep, an amber 0–100 timer runs, and spec readouts lock into place around the car like a head-up display.",
      "engine": "hyperframes (SVG gauges); hyperframes + three.js for model turntables",
      "bestFor": "car reviews, spec comparisons, dealer stock reels, EV range explainers, track-day results",
      "effort": "medium",
      "essence": [
        "In one sentence: the numbers behind the car, shown the way the car itself would show them.",
        "Three adjectives: precise, mechanical, charged.",
        "Signature move: the ignition sweep: needles swing to full scale and back in 1.2 s while the tick marks light one by one, then the first readout locks on with a short amber flash."
      ],
      "useFor": "performance and spec explainers, used-car stock reels for dealers, EV range and charging comparisons, track-day lap and acceleration results.",
      "avoidFor": "restoration diaries (use `garage-build-log`), lifestyle car films, unverified \"top speed\" bragging.",
      "palette": [
        {
          "token": "background",
          "hex": "#0B0E11",
          "job": "gunmetal field"
        },
        {
          "token": "panel",
          "hex": "#151A1F",
          "job": "instrument faces, ring #2A3138"
        },
        {
          "token": "ink",
          "hex": "#DCE3EA",
          "job": "backlit instrument white: numerals, labels"
        },
        {
          "token": "accent",
          "hex": "#FF7A1A",
          "job": "instrument amber: needles, the live readout, timer digits"
        },
        {
          "token": "support",
          "hex": "#E8261B",
          "job": "redline arc and limiter flash only"
        },
        {
          "token": "muted",
          "hex": "#6C7884",
          "job": "minor ticks, units"
        }
      ],
      "typography": [
        "Display: Rajdhani (OFL) 700, 96–140 px, uppercase, tracking 0.06 em.",
        "Readouts: Azeret Mono (OFL) 600, tabular, 72–200 px (main timer 220 px).",
        "Body / captions: Rajdhani 600, 46–52 px."
      ],
      "preview": "previews/car-spec-hud.gif"
    },
    {
      "slug": "garage-build-log",
      "name": "Garage Build Log",
      "category": "automotive",
      "categoryEn": "Automotive",
      "categoryFr": "Automobile",
      "categoryOrder": 18,
      "look": "A workshop diary: parts laid out flat on a dark shop mat, masking-tape labels in marker, stencilled day numbers, torque specs with a paint-pen stripe, and before/after wipes from the same angle.",
      "engine": "hyperframes (overlays) + remotion (optional, footage-heavy edits)",
      "bestFor": "car and motorbike builds and restorations, maintenance how-tos, workshop and parts-shop accounts",
      "effort": "medium",
      "essence": [
        "In one sentence: the honest grind of a build, one day and one job at a time.",
        "Three adjectives: hands-on, methodical, gritty.",
        "Signature move: the torque stamp: on the exact frame the torque wrench clicks, a stencilled \"45 N·m\" sprays on beside the bolt and a yellow paint-pen stripe draws across its head."
      ],
      "useFor": "build diaries, restorations, service and repair how-tos, parts unboxing for workshops, before/after reveals.",
      "avoidFor": "spec and performance comparisons (use `car-spec-hud`), glossy dealer promos, procedures the user has not actually done.",
      "palette": [
        {
          "token": "background",
          "hex": "#26292B",
          "job": "shop-mat grey, flat-lay surface and fallback field"
        },
        {
          "token": "ink",
          "hex": "#F2EEE4",
          "job": "chalky off-white titles and captions"
        },
        {
          "token": "tape",
          "hex": "#E8DDBF",
          "job": "masking-tape label strips"
        },
        {
          "token": "marker",
          "hex": "#1A1A1A",
          "job": "marker text on tape"
        },
        {
          "token": "accent",
          "hex": "#F5C400",
          "job": "paint-pen yellow: torque stripes, step numbers, before/after divider"
        },
        {
          "token": "support",
          "hex": "#8F8A80",
          "job": "part numbers, dates, muted text"
        }
      ],
      "typography": [
        "Display: Big Shoulders Stencil Display (OFL) 800, 120–180 px, uppercase, tracking 0.04 em (\"DAY 14\", \"REAR BRAKES\").",
        "Body / captions: Courier Prime (OFL) 700, 44–48 px on an 80 % black plate; specs Courier Prime 700 34–40 px (\"M10 × 1.25 · 45 N·m\").",
        "Labels: Caveat (OFL) 700, 44–56 px in marker black on tape, 1–4 words."
      ],
      "preview": "previews/garage-build-log.gif"
    },
    {
      "slug": "agency-info-brand",
      "name": "Agency Info Brand",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "A brand-kit-driven explainer that people save and send: brand colours on a dark field, a small corner mark, clean captions, a \"save / send\" call to action and a logo end card.",
      "engine": "remotion or hyperframes",
      "bestFor": "agency and company accounts, practical tips, checklists, myth vs fact",
      "effort": "low-medium",
      "essence": [
        "In one sentence: useful, calm, unmistakably on-brand information in under 80 seconds.",
        "Three adjectives: clear, trustworthy, tidy.",
        "Signature move: the save + send CTA : a bookmark icon that fills in, a paper-plane that lifts : followed by the logo card with handle and site."
      ],
      "useFor": "\"3 mistakes…\", \"what X means\", tool comparisons, checklists, seasonal tips.",
      "avoidFor": "personal stories, hype or sales pitches (the format earns trust by being useful first).",
      "palette": [
        {
          "token": "background",
          "hex": "#0B0F14",
          "job": "dark field, soft brand-tinted light from the top"
        },
        {
          "token": "ink",
          "hex": "#FFFFFF",
          "job": "headings, captions"
        },
        {
          "token": "accent",
          "hex": "#3BD6C6",
          "job": "active caption word, highlights, check marks"
        },
        {
          "token": "accent-2",
          "hex": "#2F7BFF",
          "job": "gradient end for the accent word and lines"
        },
        {
          "token": "muted",
          "hex": "#9AA6B8",
          "job": "labels, sublines"
        }
      ],
      "typography": [
        "Display: the brand's heading font if it is free to use (else Inter or Sora, OFL), 700–800, 80–100 px, tracking −0.03 em.",
        "Body and captions: the brand's body font (else Inter) 600–700, 50 px.",
        "Labels: JetBrains Mono (OFL) 500, 30 px, uppercase, tracking 0.18 em, in the accent."
      ],
      "preview": "previews/agency-info-brand.gif"
    },
    {
      "slug": "collage-zine",
      "name": "Collage Zine",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "Scissor-cut photo fragments glued onto grey photocopy paper, headlines assembled from mismatched cut-out letters, and one blue marker scrawl that says what matters.",
      "engine": "canvas (or hyperframes with SVG masks)",
      "bestFor": "opinion and culture essays, manifestos, local scene stories, book and art promos, activism with the user's own material",
      "effort": "medium",
      "essence": [
        "In one sentence: an argument built by hand, piece by piece, out of found images.",
        "Three adjectives: cut-up, opinionated, handmade.",
        "Signature move: the ransom headline : each letter of a word is a separate scrap with its own face, size and paper colour, and they drop in one by one on the syllables."
      ],
      "useFor": "video essays, cultural commentary, \"why X matters\" opinion pieces, zine and book launches, community and grassroots stories, art-school projects.",
      "avoidFor": "event logistics (use `gig-poster-grunge` for shows), product launches needing polish, sad or traumatic stories where cut-up faces would feel disrespectful.",
      "palette": [
        {
          "token": "background",
          "hex": "#E2DFD8",
          "job": "grey photocopy paper"
        },
        {
          "token": "ink",
          "hex": "#101010",
          "job": "toner black: body, outlines, halftone photos"
        },
        {
          "token": "accent",
          "hex": "#1E50FF",
          "job": "blue marker: the scrawl, circles, arrows, one key word"
        },
        {
          "token": "support",
          "hex": "#F2EFE9",
          "job": "white paper scraps behind letters"
        },
        {
          "token": "toner",
          "hex": "#9C9890",
          "job": "second-generation grey copies, shadows of scraps"
        }
      ],
      "typography": [
        "Ransom letters: a seeded pool of five faces : Yeseva One, Rubik Mono One, Abril Fatface, Anton, Sometype Mono (all OFL) : 110–190 px, each letter rotated −8° to 8°, on its own scrap with a 6–14 px paper margin.",
        "Body / captions: Instrument Sans (OFL) 600, 44–50 px, on white strips like typed labels.",
        "Marker: a hand-drawn path (not a font) for scrawls; short words written as SVG strokes drawn by the user or the agent."
      ],
      "preview": "previews/collage-zine.gif"
    },
    {
      "slug": "ink-crosshatch",
      "name": "Ink Crosshatch",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "Pen-and-ink illustration on warm paper: shading built from hatched and cross-hatched lines, a single wash of colour, lines that draw themselves like an engraver at work.",
      "engine": "canvas",
      "bestFor": "essays, literature, history, science stories, long-form opinion",
      "effort": "high",
      "essence": [
        "In one sentence: a thoughtful illustrated essay coming to life on the page.",
        "Three adjectives: literary, detailed, serious.",
        "Signature move: a drawing's shadows fill in hatch layer by hatch layer, darkest last, as the narrator reaches the point."
      ],
      "useFor": "essays, biographies, science history, philosophy, book summaries.",
      "avoidFor": "upbeat promos, fast-paced trend content.",
      "palette": [
        {
          "token": "paper",
          "hex": "#F3ECDD",
          "job": "background with fibre texture"
        },
        {
          "token": "ink",
          "hex": "#1C1A17",
          "job": "all line work and text"
        },
        {
          "token": "wash",
          "hex": "#B5482F",
          "job": "one watercolour wash for the subject"
        }
      ],
      "typography": [
        "Titles: EB Garamond or Libre Baskerville (OFL) 600, 96 px, small caps for kickers.",
        "Captions: EB Garamond 500, 50 px, or Inter 600 for maximum legibility."
      ],
      "preview": "previews/ink-crosshatch.gif"
    },
    {
      "slug": "neon-noir",
      "name": "Neon Noir",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "A rain-wet street after midnight: deep navy dark, one magenta neon sign that buzzes on, cyan reflections smeared across wet asphalt, and type that glows like bent glass tubing.",
      "engine": "hyperframes (remotion optional for night footage)",
      "bestFor": "nightlife and bar promos, night-city stories, mystery and thriller teasers, late-night food spots, music releases",
      "effort": "high",
      "essence": [
        "In one sentence: the city at night, lit only by signs, and the message is one of them.",
        "Three adjectives: moody, wet, electric.",
        "Signature move: the sign strike : a neon word flickers on (off-on-off-on over 0.5 s, seeded), hums, and its reflection appears 0.1 s later rippling in the puddle below."
      ],
      "useFor": "bars, clubs and late-night restaurants, night-photography reels, mystery/thriller book or film teasers made by the user, synth and electronic releases, city-at-night guides.",
      "avoidFor": "daytime brands, health and children's content, data-heavy explainers (glow lowers legibility), viewers sensitive to flicker (use the steady-on variant).",
      "palette": [
        {
          "token": "background",
          "hex": "#070B18",
          "job": "deep navy night"
        },
        {
          "token": "ink",
          "hex": "#E8F1FF",
          "job": "cool white body text and captions"
        },
        {
          "token": "accent",
          "hex": "#FF2D95",
          "job": "the magenta neon sign : one message per frame"
        },
        {
          "token": "support",
          "hex": "#2BB8FF",
          "job": "cyan secondary neon, reflections, rim light"
        },
        {
          "token": "wet",
          "hex": "#1A2440",
          "job": "wet asphalt and wall surfaces, mid-shadows"
        }
      ],
      "typography": [
        "Display (neon): Tilt Neon (OFL) 400, 140–200 px, lowercase or title case, tracking 0.02 em, rendered as a 6 px tube with glow; tube joins (small gaps) every 2–3 letters.",
        "Body / captions: Chakra Petch (OFL) 500, 44–50 px, sentence case.",
        "Labels: Chakra Petch 600, 26–30 px, uppercase, tracking 0.22 em (addresses, opening hours, \"OPEN TIL 4\")."
      ],
      "preview": "previews/neon-noir.gif"
    },
    {
      "slug": "paper-cutout",
      "name": "Paper Cutout",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "Layers of coloured card cut with scissors, stacked with real drop shadows and nudged frame by frame like a tabletop stop-motion set.",
      "engine": "canvas or hyperframes (layered SVG/PNG)",
      "bestFor": "friendly explainers, kids' education, nonprofit stories, seasonal posts",
      "effort": "medium",
      "essence": [
        "In one sentence: a handmade diorama that tells the story one layer at a time.",
        "Three adjectives: tactile, warm, charming.",
        "Signature move: a new paper layer slides in from the edge, casts a soft shadow on the layer below and settles with a tiny wobble."
      ],
      "useFor": "stories about people and places, processes for beginners, charity and community topics.",
      "avoidFor": "precise technical data, real product UI.",
      "palette": [
        {
          "token": "backing",
          "hex": "#F1E9DA",
          "job": "background card"
        },
        {
          "token": "card-1",
          "hex": "#E86F4F",
          "job": "warm main shapes"
        },
        {
          "token": "card-2",
          "hex": "#2F7F79",
          "job": "cool contrast shapes"
        },
        {
          "token": "card-3",
          "hex": "#F2C14E",
          "job": "highlights, suns, stars"
        },
        {
          "token": "ink",
          "hex": "#2A2320",
          "job": "small details, text"
        }
      ],
      "typography": [
        "Titles: letters cut as paper shapes, or Fraunces / Bricolage Grotesque (OFL) 700, 110 px, on a paper label.",
        "Captions: Nunito (OFL) 700, 50 px, on a cream paper strip."
      ],
      "preview": "previews/paper-cutout.gif"
    },
    {
      "slug": "riso-print",
      "name": "Riso Print",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "Two or three spot inks on uncoated paper: fluorescent pink and blue overprinting into purple, grainy halftones, slightly misregistered layers.",
      "engine": "canvas (or hyperframes with blend modes)",
      "bestFor": "editorial, culture, indie brands, zines, event promos, opinion pieces",
      "effort": "medium",
      "essence": [
        "In one sentence: a hand-made print that moves.",
        "Three adjectives: tactile, bold, imperfect.",
        "Signature move: two ink layers drift a few pixels apart and snap back into register on the beat."
      ],
      "useFor": "book and music promos, culture commentary, quotes, editorial explainers.",
      "avoidFor": "precise product UI and data tables (misregistration hurts legibility).",
      "palette": [
        {
          "token": "paper",
          "hex": "#F4EFE6",
          "job": "uncoated paper"
        },
        {
          "token": "ink-1",
          "hex": "#FF48B0",
          "job": "fluorescent pink layer"
        },
        {
          "token": "ink-2",
          "hex": "#0078BF",
          "job": "blue layer"
        },
        {
          "token": "ink-3 (optional)",
          "hex": "#FFE800",
          "job": "yellow third drum"
        }
      ],
      "typography": [
        "Display: Space Grotesk or Archivo Black (OFL), 120–160 px, printed in one ink.",
        "Body: IBM Plex Mono (OFL) 500, 40 px."
      ],
      "preview": "previews/riso-print.gif"
    },
    {
      "slug": "sketchbook-pencil",
      "name": "Sketchbook Pencil",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "Graphite sketches and notes on a sketchbook page: loose construction lines, smudged shading, sticky notes and taped-in photos : ideas caught while they form.",
      "engine": "canvas or hyperframes",
      "bestFor": "creative process, design thinking, travel notes, behind-the-scenes, personal stories",
      "effort": "medium",
      "essence": [
        "In one sentence: looking over someone's shoulder while they figure something out.",
        "Three adjectives: personal, loose, inventive.",
        "Signature move: a rough pencil sketch firms up into a clean line, with a handwritten note and an arrow pointing at the key part."
      ],
      "useFor": "design/process stories, brainstorming, product concepts, travel or study notes.",
      "avoidFor": "authoritative news, data-heavy reports.",
      "palette": [
        {
          "token": "page",
          "hex": "#F7F4EC",
          "job": "paper (with the faint shadow of the book's gutter)"
        },
        {
          "token": "graphite",
          "hex": "#4A4A4A",
          "job": "pencil lines (light #9A9A9A for construction lines)"
        },
        {
          "token": "note",
          "hex": "#FFE27A",
          "job": "sticky notes"
        },
        {
          "token": "accent",
          "hex": "#2D6CDF",
          "job": "a blue pen for the final idea"
        }
      ],
      "typography": [
        "Handwriting: Gochi Hand or Caveat (OFL) 60–90 px for notes; keep notes to 3–6 words.",
        "Captions: Inter 600 48 px in a clean pill so the voice stays readable."
      ],
      "preview": "previews/sketchbook-pencil.gif"
    },
    {
      "slug": "swiss-poster",
      "name": "Swiss Poster",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "International-style typography in motion: strict alignment, huge grotesque type, flat primary blocks and asymmetric balance : information as architecture.",
      "engine": "hyperframes",
      "bestFor": "announcements, manifestos, data points, design and architecture topics",
      "effort": "low-medium",
      "essence": [
        "In one sentence: clarity so strong it becomes the decoration.",
        "Three adjectives: rational, bold, rhythmic.",
        "Signature move: a giant number or word slides along a strict column while a red block snaps to the edge."
      ],
      "useFor": "event promos, key statistics, product principles, typographic quotes.",
      "avoidFor": "warm personal stories, children's content.",
      "palette": [
        {
          "token": "paper",
          "hex": "#F2F0EB",
          "job": "background (or #111111 for the dark version)"
        },
        {
          "token": "ink",
          "hex": "#111111",
          "job": "type"
        },
        {
          "token": "accent",
          "hex": "#E2231A",
          "job": "one red block or word"
        },
        {
          "token": "support",
          "hex": "#1F4BB8",
          "job": "optional second flat colour, used rarely"
        }
      ],
      "typography": [
        "Display: Inter Tight or Archivo (OFL) 800–900, 180–320 px, tight tracking (−0.05 em), flush-left, ragged-right.",
        "Secondary: Inter 500 40 px, flush-left, generous leading.",
        "Numbers: tabular figures, very large."
      ],
      "preview": "previews/swiss-poster.gif"
    },
    {
      "slug": "watercolor-wash",
      "name": "Watercolor Wash",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "Cold-press paper where colour blooms outward from a wet edge, pigment pools darker at the rims, and hand-lettered words appear as if written with a brush pen.",
      "engine": "canvas",
      "bestFor": "gentle stories, book and poetry promos, illustrators' and artists' reels, cafés and small brands, greeting and seasonal messages",
      "effort": "medium",
      "essence": [
        "In one sentence: a painting being made at the speed of the story, with the white of the paper left to breathe.",
        "Three adjectives: soft, luminous, hand-made.",
        "Signature move: the bloom reveal : a photo or illustration appears through a watercolour wash that spreads from one point with an irregular, darker-rimmed edge in 1.2 s."
      ],
      "useFor": "storytelling and poetry, illustrated explainers for children and families, artists' process reels, cafés, bakeries, florists, seasonal greetings, gentle nonprofit updates.",
      "avoidFor": "hard news, finance and data with precise numbers, tech UI walkthroughs, anything urgent.",
      "palette": [
        {
          "token": "background",
          "hex": "#FBF8F2",
          "job": "cold-press paper white"
        },
        {
          "token": "ink",
          "hex": "#3A3A44",
          "job": "lettering and body text (dark wet graphite)"
        },
        {
          "token": "accent",
          "hex": "#E2725B",
          "job": "coral wash: the key word, the bloom that carries the message"
        },
        {
          "token": "support",
          "hex": "#6E9FC9",
          "job": "cerulean wash for skies, water and secondary shapes"
        },
        {
          "token": "ochre",
          "hex": "#F2D7A6",
          "job": "warm under-wash behind cards and captions"
        }
      ],
      "typography": [
        "Display: Libre Caslon Display (OFL) 400, 110–150 px, sentence case, tracking −0.01 em, for titles.",
        "Hand-lettering: Kalam (OFL) 700, 70–96 px, in ink or coral, revealed with a brush-stroke mask, baseline wobble ±2 px (seeded).",
        "Body / captions: Mulish (OFL) 600, 44–50 px, sentence case, on an ochre wash strip."
      ],
      "preview": "previews/watercolor-wash.gif"
    },
    {
      "slug": "y2k-chrome",
      "name": "Y2K Chrome",
      "category": "art-direction",
      "categoryEn": "Art direction & design looks",
      "categoryFr": "Direction artistique & design",
      "categoryOrder": 19,
      "look": "Liquid-chrome lettering reflecting a pale sky, bubbly translucent shapes, glossy aqua buttons and early-2000s desktop windows : optimism with a reflection map.",
      "engine": "hyperframes + three.js",
      "bestFor": "music and fashion teasers, retro tech nostalgia, party and club nights, playful brand campaigns, app launches with a nostalgic hook",
      "effort": "high",
      "essence": [
        "In one sentence: the turn of the millennium imagined the future as shiny, rounded and blue, and this style takes that at its word.",
        "Three adjectives: glossy, bubbly, nostalgic.",
        "Signature move: the chrome word : a 3D-extruded chrome title rotates 25° in, the sky environment slides across its surface, and a sparkle glint (4-point star, 0.3 s) pops on one letter."
      ],
      "useFor": "retro-tech explainers (\"phones in 2003\"), music and nightlife promos, fashion capsules with a 2000s look, playful product launches, culture and trend reels.",
      "avoidFor": "serious news, health, finance, anything needing high information density (chrome type is hard to read in long lines).",
      "palette": [
        {
          "token": "background",
          "hex": "#CFE3F2",
          "job": "pale icy sky field"
        },
        {
          "token": "ink",
          "hex": "#0B1E3F",
          "job": "body text, window titles, outlines"
        },
        {
          "token": "accent",
          "hex": "#FF5FCF",
          "job": "the one hot-pink pointer: a word, a cursor, a sparkle"
        },
        {
          "token": "support",
          "hex": "#A9B4C2",
          "job": "chrome mid-tone, window chrome, bevels"
        },
        {
          "token": "aqua",
          "hex": "#7FE7F2",
          "job": "glossy buttons and bubble tints"
        }
      ],
      "typography": [
        "Display: Unbounded (OFL) 800–900, 140–220 px, lowercase or title case, tracking −0.03 em, rendered as chrome (3D extrude 30 px in three.js, or SVG with a reflection gradient + 2 px white top highlight).",
        "Body / captions: Lexend (OFL) 500, 46–52 px, sentence case.",
        "Labels and system text: VT323 (OFL) 400, 40–48 px, for window titles, file names and status bars."
      ],
      "preview": "previews/y2k-chrome.gif"
    },
    {
      "slug": "cause-documentary",
      "name": "Cause Documentary",
      "category": "nonprofit",
      "categoryEn": "Nonprofit & causes",
      "categoryFr": "Associations & causes",
      "categoryOrder": 20,
      "look": "Handheld, warm-dark field documentary for a cause: real people in close-up, their words set in a quiet italic serif on warm black, and one apricot counter that stops at the verified total.",
      "engine": "remotion (footage edit) + hyperframes (cards, counters)",
      "bestFor": "fundraising appeals, programme stories, beneficiary and volunteer testimony",
      "effort": "medium",
      "essence": [
        "In one sentence: one person's story carries a larger need, told with their consent and in their words.",
        "Three adjectives: human, grounded, direct.",
        "Signature move: the testimony card : the quote builds line by line in italic serif, first name and place appear beneath, then the cut returns to their face."
      ],
      "useFor": "appeals, field stories, awareness campaigns, volunteer recruitment, thank-you films for a single programme.",
      "avoidFor": "annual summaries with many figures (use `impact-annual`), upbeat brand promos, emergencies needing facts first.",
      "palette": [
        {
          "token": "background",
          "hex": "#181512",
          "job": "warm black for cards"
        },
        {
          "token": "ink",
          "hex": "#F2ECE2",
          "job": "quotes, titles, subtitles"
        },
        {
          "token": "accent",
          "hex": "#F4A259",
          "job": "apricot: counter value, call-to-action button, the opening quote mark"
        },
        {
          "token": "support",
          "hex": "#9A8F82",
          "job": "attribution, dates, sources"
        }
      ],
      "typography": [
        "Testimony: Newsreader (OFL) italic 500, 66–80 px, sentence case, 24 characters per line max, leading 1.2.",
        "Attribution and labels: Figtree (OFL) 700, 32 px, uppercase, tracking 0.12 em.",
        "Counters: Figtree 800, 140–180 px, tabular."
      ],
      "preview": "previews/cause-documentary.gif"
    },
    {
      "slug": "impact-annual",
      "name": "Impact Annual",
      "category": "nonprofit",
      "categoryEn": "Nonprofit & causes",
      "categoryFr": "Associations & causes",
      "categoryOrder": 20,
      "look": "A nonprofit's year on warm unbleached paper: tally marks bundle into big totals, project pins drop onto a quiet map, deep-green counters carry their footnotes, and documentary photos come with full captions.",
      "engine": "hyperframes + three.js (globe opener)",
      "bestFor": "annual impact recaps, donor thank-yous, grant and programme reports",
      "effort": "medium",
      "essence": [
        "In one sentence: a thank-you that shows its working.",
        "Three adjectives: grateful, transparent, organised.",
        "Signature move: the tally bundle : marks draw in fives, the bundles slide together and collapse into one large green number."
      ],
      "useFor": "annual reports as video, donor updates, end-of-year campaigns, \"where your money went\".",
      "avoidFor": "single-person stories (use `cause-documentary`), emergency appeals, campaigns without published figures.",
      "palette": [
        {
          "token": "background",
          "hex": "#F3EBDD",
          "job": "unbleached cotton paper, soft centre light"
        },
        {
          "token": "ink",
          "hex": "#1D2A26",
          "job": "green-black text"
        },
        {
          "token": "accent",
          "hex": "#1F7A5C",
          "job": "deep green: totals, pins, progress"
        },
        {
          "token": "support",
          "hex": "#C9A27E",
          "job": "warm clay: a second series, land fill on maps at 30 %"
        },
        {
          "token": "muted",
          "hex": "#8E8A80",
          "job": "footnotes, sources, captions"
        }
      ],
      "typography": [
        "Display: Bricolage Grotesque (OFL) 800 : numbers 180–240 px tabular, titles 90–110 px sentence case, tracking −0.03 em.",
        "Body: Karla (OFL) 500, 44 px.",
        "Footnotes and sources: Azeret Mono (OFL) 400, 24–26 px, in muted."
      ],
      "preview": "previews/impact-annual.gif"
    }
  ]
};
