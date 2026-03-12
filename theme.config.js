/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║                    APEX THEME CONFIG                        ║
 * ║  Edit this file to restyle the entire site in one place.   ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * Usage in any component:
 *   import theme from '@/theme.config'
 *   style={{ background: theme.colors.bg, fontFamily: theme.fonts.display }}
 */

const theme = {

  /* ── Brand identity ─────────────────────────────────────────── */
  brand: {
    name:       "APEX",                    // Main wordmark
    suffix:     "ATHLETIC SYSTEMS",        // Tagline shown next to dot
    tagline:    "SS25 · APEX COLLECTION",  // Eyebrow label in hero
    season:     "SS25",                    // Season badge
    copyright:  "© 2026 APEX. ALL RIGHTS RESERVED.",
  },

  /* ── Core color palette ─────────────────────────────────────── */
  colors: {
    // Page foundations
    bg:            "#0a0a0b",   // Main page background
    bgDeep:        "#080808",   // Deeper sections (hero, editorial)
    bgDeepost:     "#050505",   // Footer / darkest surfaces
    surface:       "#111114",   // Card / panel background
    surfaceHover:  "#18181d",   // Card hover state

    // Borders & dividers
    border:        "#242428",   // Default border

    // Typography
    text:          "#e8e6e1",   // Primary text
    muted:         "#6b6a6e",   // Secondary / label text

    // ★ Primary accent — change this to repaint buttons, highlights, prices
    accent:        "#d4f500",   // Acid green — CTAs, prices, star ratings
    accentHover:   "#bfe000",   // Hover state for accent buttons
    accentDark:    "#080808",   // Text on top of accent-colored buttons

    // Brutalist nav accent
    navAccent:     "#1a1ff0",   // Electric blue — ticker, nav underlines

    // ── Blueprint / Merchant Dashboard palette ──────────────────
    blueprint: {
      bg:          "#050e1a",                   // Dashboard background
      grid:        "rgba(56,154,218,0.09)",     // Major grid lines
      gridMinor:   "rgba(56,154,218,0.04)",     // Minor grid lines
      cyan:        "#38c4e8",                   // Primary blueprint color
      cyanDim:     "rgba(56,196,232,0.55)",     // Dimmed (borders, labels)
      cyanFaint:   "rgba(56,196,232,0.12)",     // Very faint fill / hover
      cyanGlow:    "rgba(56,196,232,0.25)",     // Text shadow glow
      text:        "#a8dff0",                   // Blueprint body text
      textDim:     "rgba(168,223,240,0.4)",     // Dim annotation text
      annotation:  "rgba(56,196,232,0.35)",     // Dashed lines, dividers
    },
  },

  /* ── Typography ─────────────────────────────────────────────── */
  fonts: {
    // ★ Display font — used for all large headings, nav items, prices
    // Drop-in replacements: 'Oswald', 'Bebas Neue', 'Anton', 'Roboto Condensed'
    display: "'Barlow Condensed', 'Arial Narrow', sans-serif",

    // Monospace — used for labels, tags, spec data, eyebrows
    // Drop-in replacements: 'JetBrains Mono', 'IBM Plex Mono', 'Fira Code'
    mono:    "'DM Mono', 'Courier New', monospace",

    // Body — used for descriptions and prose
    // Drop-in replacements: 'Inter', 'Plus Jakarta Sans', 'Lato'
    body:    "'Instrument Sans', 'Helvetica Neue', sans-serif",

    // Brutalist nav — separate font for the top nav only
    // Drop-in replacements: 'Impact', 'Anton', 'Black Han Sans'
    brutal:  "'Bebas Neue', 'Impact', 'Arial Black', sans-serif",
  },

  /* ── Font scale ─────────────────────────────────────────────── */
  fontSizes: {
    heroDisplay:  "clamp(3.2rem, 5.5vw, 6.5rem)",  // Hero h1
    sectionHead:  "clamp(2rem, 3.5vw, 3.5rem)",    // Section h2
    footerCTA:    "clamp(3rem, 7vw, 7rem)",         // Footer CTA h2
    navItem:      "1.05rem",                         // Desktop nav links
    price:        "2rem",                            // PDP price
    tag:          "10px",                            // Tag / badge labels
    mono:         "0.82rem",                         // General mono text
  },

  /* ── Spacing ────────────────────────────────────────────────── */
  spacing: {
    sectionPadding: "7rem 2rem",    // Top/bottom padding for all sections
    contentMaxWidth: "1200px",      // Max-width wrapper
    navHeight:      "72px",         // Sticky nav height
    tickerHeight:   "30px",         // Announcement ticker height
    cardPadding:    "1.5rem",       // Product card inner padding
    pdpGap:         "3.5rem",       // Gap between PDP image and details
  },

  /* ── Motion / animation ─────────────────────────────────────── */
  motion: {
    // Easing curves
    easeOut:   [0.22, 1, 0.36, 1],   // Used on reveals and slide-ins
    easeSnap:  [0.76, 0, 0.24, 1],   // Used on menu open/close

    // Durations (seconds)
    fast:      0.25,
    medium:    0.5,
    slow:      0.85,

    // Scroll reveal
    revealY:         36,        // px — how far elements travel on reveal
    revealViewport:  "-80px",   // IntersectionObserver root margin
    staggerDelay:    0.09,      // Seconds between staggered children

    // Marquee
    marqueeSpeed:    20,        // Seconds per full loop (lower = faster)
    tickerSpeed:     18,        // Ticker speed (seconds)
  },

  /* ── Product config ─────────────────────────────────────────── */
  product: {
    currency:  "$",
    sizes:     ["XS", "S", "M", "L", "XL", "XXL"],
    colorways: [
      { id: "obsidian", hex: "#1a1a1e", label: "Obsidian",    bgAccent: "rgba(255,255,255,0.06)" },
      { id: "arctic",   hex: "#d4f500", label: "Arctic Volt", bgAccent: "rgba(212,245,0,0.08)"  },
      { id: "stealth",  hex: "#2b3a4a", label: "Stealth Navy",bgAccent: "rgba(56,100,180,0.1)"  },
      { id: "ember",    hex: "#c0392b", label: "Ember Red",   bgAccent: "rgba(192,57,43,0.1)"   },
    ],
  },

  /* ── Merchant / blueprint spec data ────────────────────────── */
  techSpecs: {
    documentRef: "APEX-MTS-230-FL",
    revision:    "REV 2.4",
    clearance:   "B2B · VERIFIED",
    techPackFile:"APEX-230-FL_TECHPACK_v2.4.pdf",
    techPackSize:"2.4 MB",
    techPackDate:"12 MAR 2026",
    moqNote:     "MOQ 50 UNITS · LEAD TIME 21 DAYS · NDA REQUIRED FOR FULL SPEC ACCESS",
    hashStamp:   "SHA · A4F2-09C1",
    specs: [
      { code: "GSM-001", label: "Fabric Weight",  value: "230 g/m²",             sub: "Mid-weight performance knit"         },
      { code: "GSM-002", label: "Composition",    value: "78% Poly · 22% Elastane", sub: "4-way mechanical stretch"          },
      { code: "STT-001", label: "Stitch Type",    value: "Flatlock",              sub: "6-thread, 6mm seam allowance"       },
      { code: "STT-002", label: "Stitch Density", value: "14 SPI",               sub: "Stitches per inch at tension 3.2"   },
      { code: "FIN-001", label: "Finish",         value: "DWR Coating",          sub: "Water-resistant, 5-wash durable"    },
      { code: "MFG-001", label: "Origin",         value: "PT · Factory 04",      sub: "Certified OEKO-TEX® Standard 100"   },
    ],
  },

  /* ── Nav config ─────────────────────────────────────────────── */
  nav: {
    items:       ["SHOP", "COLLECTIONS", "EDITORIAL", "ABOUT", "CONTACT"],
    ticker:      "FREE SHIPPING OVER $150 &nbsp;✦&nbsp; NEW DROP: SS25 CAPSULE &nbsp;✦&nbsp; USE CODE BRUTAL20 FOR 20% OFF &nbsp;✦&nbsp;",
    cartCount:   3,
  },

  /* ── Features section ───────────────────────────────────────── */
  features: [
    { icon: "◈", title: "4-WAY STRETCH",  desc: "Unrestricted range of motion in every plane of movement."              },
    { icon: "◉", title: "FLATLOCK SEAMS", desc: "Zero chafe construction at every high-friction contact point."         },
    { icon: "◎", title: "DWR FINISH",     desc: "Durable water repellency rated to 5 machine wash cycles."             },
    { icon: "⊕", title: "OEKO-TEX® 100", desc: "Certified free from harmful substances. Skin-safe guaranteed."         },
  ],

  /* ── Hero stats ─────────────────────────────────────────────── */
  heroStats: [
    { value: "38%", label: "Performance Uplift" },
    { value: "0.2s", label: "Faster Recovery"   },
    { value: "4X",  label: "Durability Rating"  },
  ],

  /* ── Editorial section ──────────────────────────────────────── */
  editorial: {
    eyebrow:  "EDITORIAL · SS25",
    heading:  ["THE SHAPE", "OF MOTION", "ITSELF."],
    accentLine: 1,  // Index of heading line to color with accent
    body: "Every seam placed with the precision of a technical drawing. Every panel cut to move exactly as the body moves — no more, no less. The Velocity series isn't activewear. It's applied biomechanics.",
    stats: [
      { value: "12",  label: "PANELS"         },
      { value: "3D",  label: "PATTERN CUT"    },
      { value: "0",   label: "EXCESS FABRIC"  },
    ],
    ctaLabel: "VIEW FULL LOOKBOOK",
  },

  /* ── Testimonials ───────────────────────────────────────────── */
  testimonials: [
    { text: "The flatlock construction is the real deal. Zero irritation across a full marathon.",             author: "MARA K.",    role: "Ultra Endurance Athlete"   },
    { text: "Finally a brand that actually understands garment engineering. The tech pack speaks for itself.", author: "JAMES T.",   role: "Team Buyer, Pro Cycling"   },
    { text: "230 GSM is the sweet spot. Heavy enough for cold sessions, breathable enough to push hard.",     author: "PRIYA S.",   role: "CrossFit L3 Coach"         },
  ],

  /* ── Footer CTA ─────────────────────────────────────────────── */
  footerCTA: {
    heading:     ["READY TO", "PERFORM?"],
    primaryCTA:  "SHOP SS25",
    secondaryCTA:"B2B ENQUIRY",
  },

  /* ── Social / footer links ──────────────────────────────────── */
  social:    ["INSTAGRAM", "TWITTER", "TIKTOK"],
  footerNav: ["PRIVACY", "TERMS", "ACCESSIBILITY", "SITEMAP"],
};

export default theme;


/* ─────────────────────────────────────────────────────────────
   QUICK SWAP PRESETS
   Uncomment one of these blocks to instantly switch the theme.
   ─────────────────────────────────────────────────────────────

// ── DARK CRIMSON (luxury streetwear) ──────────────────────────
// theme.brand.name         = "VANTA"
// theme.brand.suffix       = "STUDIO"
// theme.colors.accent      = "#e8003d"
// theme.colors.accentHover = "#c0002e"
// theme.colors.navAccent   = "#e8003d"
// theme.fonts.display      = "'Oswald', sans-serif"
// theme.fonts.brutal       = "'Bebas Neue', sans-serif"

// ── BONE WHITE (minimalist premium) ──────────────────────────
// theme.brand.name         = "FORM"
// theme.brand.suffix       = "ESSENTIALS"
// theme.colors.bg          = "#f7f5f0"
// theme.colors.bgDeep      = "#eeece8"
// theme.colors.surface     = "#ffffff"
// theme.colors.text        = "#1a1a1a"
// theme.colors.muted       = "#9a9893"
// theme.colors.border      = "#e0ddd8"
// theme.colors.accent      = "#1a1a1a"
// theme.colors.accentDark  = "#f7f5f0"
// theme.fonts.display      = "'Cormorant Garamond', serif"

// ── ELECTRIC ORANGE (sport performance) ──────────────────────
// theme.brand.name         = "SURGE"
// theme.brand.suffix       = "PERFORMANCE"
// theme.colors.accent      = "#ff5c00"
// theme.colors.accentHover = "#e05200"
// theme.colors.navAccent   = "#ff5c00"
// theme.blueprint.cyan     = "#ff5c00"

─────────────────────────────────────────────────────────────── */
