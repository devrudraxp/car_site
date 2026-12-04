/**
 * Generates docs/CAR-CONCEPT-Blueprint.pptx
 * Run with: npm run docs:ppt
 */
const path = require('path')
const PptxGenJS = require('pptxgenjs')

const pptx = new PptxGenJS()
pptx.layout = 'LAYOUT_16x9' // 10 x 5.625 inches
pptx.author = 'CAR CONCEPT'
pptx.company = 'CAR CONCEPT'
pptx.subject = 'Premium automobile website - project blueprint'
pptx.title = 'CAR CONCEPT - Project Blueprint'

const GOLD = 'C9A45C'
const GOLD_LIGHT = 'E6C88A'
const BG = '080808'
const PANEL = '141414'
const LINE = '262626'
const WHITE = 'FFFFFF'
const GREY = 'C9C9C9'
const MUTED = '8F8F8F'
const FONT = 'Segoe UI'

const image = (file) => path.join(__dirname, '..', 'public', 'images', file)

function footer(slide, number) {
  slide.addShape(pptx.ShapeType.line, {
    x: 0.55, y: 5.16, w: 8.9, h: 0,
    line: { color: '242424', width: 0.75 },
  })
  slide.addText('CAR CONCEPT   |   PROJECT BLUEPRINT', {
    x: 0.55, y: 5.2, w: 6, h: 0.22,
    fontFace: FONT, fontSize: 7, color: '6E6E6E', charSpacing: 1.5,
  })
  slide.addText(String(number).padStart(2, '0'), {
    x: 8.9, y: 5.2, w: 0.55, h: 0.22,
    fontFace: FONT, fontSize: 7, color: GOLD, align: 'right',
  })
}

function heading(slide, eyebrow, title, options = {}) {
  const width = options.width || 8.8
  slide.addText(eyebrow.toUpperCase(), {
    x: 0.6, y: 0.42, w: width, h: 0.25,
    fontFace: FONT, fontSize: 9, bold: true, color: GOLD, charSpacing: 2.5,
  })
  slide.addText(title, {
    x: 0.6, y: 0.7, w: width, h: 0.62,
    fontFace: FONT, fontSize: 25, bold: true, color: WHITE,
  })
  slide.addShape(pptx.ShapeType.line, {
    x: 0.6, y: 1.36, w: 0.6, h: 0,
    line: { color: GOLD, width: 2 },
  })
}

function bulletList(slide, items, box) {
  slide.addText(
    items.map((text) => ({
      text: `—   ${text}`,
      options: { breakLine: true, paraSpaceAfter: 9 },
    })),
    {
      x: box.x, y: box.y, w: box.w, h: box.h || 3.3,
      fontFace: FONT, fontSize: box.fontSize || 11.5, color: GREY,
      valign: 'top', lineSpacingMultiple: 1.05,
    },
  )
}

function sideImage(slide, file) {
  slide.addImage({
    path: image(file),
    x: 6.55, y: 0, w: 3.45, h: 5.625,
    sizing: { type: 'cover', w: 3.45, h: 5.625 },
  })
  slide.addShape(pptx.ShapeType.rect, {
    x: 6.55, y: 0, w: 3.45, h: 5.625,
    fill: { color: BG, transparency: 18 }, line: { color: BG, transparency: 100 },
  })
  slide.addShape(pptx.ShapeType.line, {
    x: 6.55, y: 0, w: 0, h: 5.625,
    line: { color: GOLD, width: 0.75 },
  })
}

/* ------------------------------------------------------------------ */
/* 01 - Title                                                          */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  slide.addImage({
    path: image('hero.jpg'),
    x: 0, y: 0, w: 10, h: 5.625,
    sizing: { type: 'cover', w: 10, h: 5.625 },
  })
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 10, h: 5.625,
    fill: { color: BG, transparency: 32 },
    line: { color: BG, transparency: 100 },
  })
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 6.1, h: 5.625,
    fill: { color: BG, transparency: 12 },
    line: { color: BG, transparency: 100 },
  })

  slide.addText('PROJECT BLUEPRINT  &  PRESENTATION', {
    x: 0.65, y: 0.85, w: 6, h: 0.3,
    fontFace: FONT, fontSize: 9, bold: true, color: GOLD, charSpacing: 3,
  })
  slide.addText('CAR', {
    x: 0.6, y: 1.35, w: 6, h: 1.05,
    fontFace: FONT, fontSize: 64, bold: true, color: WHITE, charSpacing: 4,
  })
  slide.addText('CONCEPT', {
    x: 0.6, y: 2.25, w: 6, h: 1.05,
    fontFace: FONT, fontSize: 64, bold: true, color: GOLD, charSpacing: 4,
  })
  slide.addShape(pptx.ShapeType.line, {
    x: 0.65, y: 3.48, w: 1.1, h: 0, line: { color: GOLD, width: 2 },
  })
  slide.addText('A premium multi-page automobile experience.', {
    x: 0.65, y: 3.68, w: 5.6, h: 0.35,
    fontFace: FONT, fontSize: 14, color: GREY,
  })
  slide.addText('React 18   ·   Vite   ·   Bootstrap 5   ·   React Router', {
    x: 0.65, y: 4.15, w: 6, h: 0.3,
    fontFace: FONT, fontSize: 9.5, color: MUTED, charSpacing: 1,
  })
  slide.addText('December 2026', {
    x: 0.65, y: 4.65, w: 4, h: 0.25,
    fontFace: FONT, fontSize: 9, color: '777777',
  })
}

/* ------------------------------------------------------------------ */
/* 02 - Agenda                                                         */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Contents', 'What This Presentation Covers')

  const agenda = [
    ['01', 'The Concept', 'Goal, audience and what makes it premium'],
    ['02', 'Design Language', 'Colour, type, layout and motion'],
    ['03', 'The Nine Pages', 'Every route, section by section'],
    ['04', 'Code Architecture', 'Components, data and local state'],
    ['05', 'Interactions', 'Filters, forms, slider and accordion'],
    ['06', 'Demo & Next Steps', 'How to run it and where it can go'],
  ]

  agenda.forEach((item, index) => {
    const col = index % 2
    const row = Math.floor(index / 2)
    const x = 0.65 + col * 4.45
    const y = 1.65 + row * 1.08

    slide.addText(item[0], {
      x, y, w: 0.55, h: 0.4,
      fontFace: FONT, fontSize: 16, bold: true, color: GOLD,
    })
    slide.addText(item[1], {
      x: x + 0.55, y: y - 0.02, w: 3.6, h: 0.3,
      fontFace: FONT, fontSize: 13, bold: true, color: WHITE,
    })
    slide.addText(item[2], {
      x: x + 0.55, y: y + 0.28, w: 3.6, h: 0.3,
      fontFace: FONT, fontSize: 9, color: MUTED,
    })
    slide.addShape(pptx.ShapeType.line, {
      x: x + 0.55, y: y + 0.68, w: 3.5, h: 0,
      line: { color: LINE, width: 0.75 },
    })
  })

  footer(slide, 2)
}

/* ------------------------------------------------------------------ */
/* 03 - Overview                                                       */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  sideImage(slide, 'urban-suv.jpg')
  heading(slide, 'Project Overview', 'A Digital Showroom, Not a Landing Page', { width: 5.5 })

  slide.addText(
    'CAR CONCEPT is a complete multi-page website that lets a visitor discover a car, understand it in detail, build trust in the brand and submit an enquiry — all without leaving the site.',
    {
      x: 0.6, y: 1.6, w: 5.55, h: 0.9,
      fontFace: FONT, fontSize: 11.5, color: GREY,
    },
  )

  bulletList(slide, [
    'Nine dedicated pages with a shared header and footer',
    'Cinematic dark theme with a single gold accent',
    'A browsable catalogue with four working filters',
    'Two validated lead-capture forms',
    'Simple React code a beginner can read and extend',
  ], { x: 0.6, y: 2.55, w: 5.55, h: 2.3, fontSize: 11 })

  footer(slide, 3)
}

/* ------------------------------------------------------------------ */
/* 04 - Tech stack                                                     */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Technology', 'Six Tools, Used Deliberately')

  const stack = [
    ['React 18', 'Functional components and hooks. No classes, no global store.'],
    ['Vite 5', 'Instant dev server and a clean production build.'],
    ['React Router 6', 'Nine routes, active links and dynamic /cars/:id pages.'],
    ['Bootstrap 5', 'Responsive grid and spacing utilities, restyled to match.'],
    ['CSS3', 'One theme file: variables, keyframes, hover states, media queries.'],
    ['Bootstrap Icons', 'A single consistent icon set across cards and forms.'],
  ]

  stack.forEach((item, index) => {
    const col = index % 3
    const row = Math.floor(index / 3)
    const x = 0.6 + col * 3.03
    const y = 1.62 + row * 1.55

    slide.addShape(pptx.ShapeType.rect, {
      x, y, w: 2.82, h: 1.38,
      fill: { color: PANEL }, line: { color: LINE, width: 1 },
    })
    slide.addShape(pptx.ShapeType.line, {
      x, y, w: 0.5, h: 0,
      line: { color: GOLD, width: 2 },
    })
    slide.addText(item[0], {
      x: x + 0.2, y: y + 0.18, w: 2.45, h: 0.3,
      fontFace: FONT, fontSize: 13, bold: true, color: WHITE,
    })
    slide.addText(item[1], {
      x: x + 0.2, y: y + 0.52, w: 2.45, h: 0.72,
      fontFace: FONT, fontSize: 8.8, color: MUTED, lineSpacingMultiple: 1.05,
    })
  })

  footer(slide, 4)
}

/* ------------------------------------------------------------------ */
/* 05 - Design system                                                  */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Design Language', 'Black, Charcoal and One Gold')

  const swatches = [
    ['080808', 'Deep Black', 'Background', BG, WHITE],
    ['171717', 'Charcoal', 'Cards', '171717', WHITE],
    ['C9A45C', 'Premium Gold', 'Accent', GOLD, '080808'],
    ['FFFFFF', 'White', 'Headings', 'FFFFFF', '080808'],
    ['D1D1D1', 'Light Grey', 'Body text', 'D1D1D1', '080808'],
  ]

  swatches.forEach((swatch, index) => {
    const x = 0.6 + index * 1.78
    slide.addShape(pptx.ShapeType.rect, {
      x, y: 1.62, w: 1.6, h: 0.72,
      fill: { color: swatch[3] }, line: { color: '333333', width: 1 },
    })
    slide.addText(swatch[1], {
      x, y: 2.42, w: 1.6, h: 0.22,
      fontFace: FONT, fontSize: 9, bold: true, color: WHITE,
    })
    slide.addText(`#${swatch[0]}  ·  ${swatch[2]}`, {
      x, y: 2.62, w: 1.7, h: 0.22,
      fontFace: FONT, fontSize: 7.5, color: MUTED,
    })
  })

  slide.addText('Bebas Neue', {
    x: 0.6, y: 3.2, w: 4, h: 0.45,
    fontFace: FONT, fontSize: 26, bold: true, color: WHITE,
  })
  slide.addText('Display type — headlines, car names, prices, statistics', {
    x: 0.6, y: 3.68, w: 4.4, h: 0.3,
    fontFace: FONT, fontSize: 9, color: GOLD,
  })
  slide.addText('Outfit', {
    x: 5.2, y: 3.2, w: 3.8, h: 0.45,
    fontFace: FONT, fontSize: 20, color: WHITE,
  })
  slide.addText('Body type — paragraphs, forms, navigation', {
    x: 5.2, y: 3.68, w: 4.2, h: 0.3,
    fontFace: FONT, fontSize: 9, color: GOLD,
  })

  slide.addText(
    'Square edges, hairline borders, wide-tracked uppercase labels, restrained motion. The gold is never used for large fills — only for accents, prices and active states.',
    {
      x: 0.6, y: 4.2, w: 8.7, h: 0.7,
      fontFace: FONT, fontSize: 10, color: GREY, italic: true,
    },
  )

  footer(slide, 5)
}

/* ------------------------------------------------------------------ */
/* 06 - Site map                                                       */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Information Architecture', 'Nine Routes, One Experience')

  const head = ['ROUTE', 'PAGE', 'WHAT IT DOES'].map((text) => ({
    text,
    options: {
      bold: true, color: GOLD, fontSize: 8, fill: { color: '1C1C1C' },
      fontFace: FONT,
    },
  }))

  const rows = [
    ['/', 'Home', 'Cinematic hero, featured cars, categories, trust sections'],
    ['/products', 'Cars Collection', 'Search, category, price and sort filters'],
    ['/cars/:id', 'Car Details', 'Gallery, specifications, features, related cars'],
    ['/about', 'About Us', 'Story, mission, vision, values and milestones'],
    ['/services', 'Services', 'Eight services, four-step process, finance example'],
    ['/testimonials', 'Testimonials', 'Featured review slider plus full review grid'],
    ['/faqs', 'FAQs', 'Category filters and an animated accordion'],
    ['/contact', 'Contact', 'Validated message form, details and sample map'],
    ['/enquiry', 'Car Enquiry', 'Car selection, contact preference, confirmation'],
  ].map((row, index) =>
    row.map((text, column) => ({
      text,
      options: {
        fontSize: column === 0 ? 8.5 : 8.5,
        color: column === 0 ? GOLD_LIGHT : WHITE,
        fontFace: column === 0 ? 'Consolas' : FONT,
        fill: { color: index % 2 === 0 ? '111111' : '171717' },
      },
    })),
  )

  slide.addTable([head, ...rows], {
    x: 0.6, y: 1.55, w: 8.8,
    colW: [1.5, 1.9, 5.4],
    rowH: 0.31,
    border: { type: 'solid', color: '262626', pt: 0.5 },
    margin: 0.05,
    valign: 'middle',
  })

  slide.addText('Dynamic routes: /cars/:id uses useParams  ·  /enquiry?car=id uses useSearchParams', {
    x: 0.6, y: 4.72, w: 8.8, h: 0.25,
    fontFace: FONT, fontSize: 8.5, color: MUTED,
  })

  footer(slide, 6)
}

/* ------------------------------------------------------------------ */
/* 07 - Home                                                           */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  sideImage(slide, 'sport-gt.jpg')
  heading(slide, 'Page 01  /  Home', 'A Cinematic First Impression', { width: 5.5 })

  bulletList(slide, [
    'Full-screen hero with headline, intro and two CTAs',
    'Featured vehicles: the three most popular cars',
    'Six category tiles that deep-link into the collection',
    'Why-us section and animated statistics counters',
    'Service preview, review preview and closing CTA',
  ], { x: 0.6, y: 1.65, w: 5.55, h: 2.7, fontSize: 11 })

  slide.addText(
    '"DRIVE YOUR DREAM. EXPERIENCE THE EXTRAORDINARY."',
    {
      x: 0.6, y: 4.35, w: 5.6, h: 0.4,
      fontFace: FONT, fontSize: 10, bold: true, color: GOLD, italic: true,
    },
  )

  footer(slide, 7)
}

/* ------------------------------------------------------------------ */
/* 08 - Products                                                       */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  sideImage(slide, 'terra-suv.jpg')
  heading(slide, 'Page 02  /  Products', 'Filtering That Actually Works', { width: 5.5 })

  bulletList(slide, [
    'Search across car name and brand, instantly',
    'Category pills: SUV, Sedan, Sports, Luxury, Electric, Hatchback',
    'Price slider from $25,000 to $350,000',
    'Sort by popularity, price or newest',
    'Live result count, reset button and a helpful empty state',
  ], { x: 0.6, y: 1.65, w: 5.55, h: 2.7, fontSize: 11 })

  slide.addText('All filters combine in one readable .filter() chain.', {
    x: 0.6, y: 4.35, w: 5.6, h: 0.3,
    fontFace: 'Consolas', fontSize: 9, color: GOLD,
  })

  footer(slide, 8)
}

/* ------------------------------------------------------------------ */
/* 09 - Car details                                                    */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  sideImage(slide, 'phantom-sedan.jpg')
  heading(slide, 'Page 03  /  Car Details', 'Every Answer on One Page', { width: 5.5 })

  bulletList(slide, [
    'Dynamic route: /cars/:id with a friendly not-found state',
    'Three-image gallery with clickable thumbnails',
    'Price, rating, description and two calls to action',
    'Ten-row specification grid plus six feature highlights',
    'Related vehicles from the same category',
    'Enquiry button carries the car into the form',
  ], { x: 0.6, y: 1.6, w: 5.55, h: 3, fontSize: 10.5 })

  footer(slide, 9)
}

/* ------------------------------------------------------------------ */
/* 10 - About                                                          */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  sideImage(slide, 'about.jpg')
  heading(slide, 'Page 04  /  About', 'Building Trust in the Brand', { width: 5.5 })

  bulletList(slide, [
    'Our story: from a six-car studio to a flagship showroom',
    'Mission and vision as paired glass panels',
    'Three values: craftsmanship, honesty, people first',
    'Six reasons to choose us and four proof-point stats',
    'Five-stop achievement timeline from 2012 to 2025',
  ], { x: 0.6, y: 1.65, w: 5.55, h: 2.8, fontSize: 10.5 })

  footer(slide, 10)
}

/* ------------------------------------------------------------------ */
/* 11 - Services                                                       */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Page 05  /  Services', 'Everything Around the Car')

  const services = [
    'Buying Assistance',
    'Selling Assistance',
    'Used Car Assistance',
    'Vehicle Consultation',
    'Financing Information',
    'Insurance Assistance',
    'Premium Support',
    'Vehicle Information',
  ]

  services.forEach((service, index) => {
    const col = index % 4
    const row = Math.floor(index / 4)
    const x = 0.6 + col * 2.24
    const y = 1.58 + row * 0.95

    slide.addShape(pptx.ShapeType.rect, {
      x, y, w: 2.05, h: 0.78,
      fill: { color: PANEL }, line: { color: LINE, width: 1 },
    })
    slide.addText(String(index + 1).padStart(2, '0'), {
      x: x + 0.12, y: y + 0.1, w: 0.35, h: 0.2,
      fontFace: FONT, fontSize: 7, bold: true, color: GOLD,
    })
    slide.addText(service, {
      x: x + 0.12, y: y + 0.3, w: 1.8, h: 0.35,
      fontFace: FONT, fontSize: 9.5, color: WHITE,
    })
  })

  slide.addText('HOW IT WORKS', {
    x: 0.6, y: 3.55, w: 3, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  slide.addText(
    '01  Tell us what you need     →     02  We curate a shortlist     →     03  Drive and decide     →     04  Paperwork and delivery',
    {
      x: 0.6, y: 3.82, w: 8.8, h: 0.4,
      fontFace: FONT, fontSize: 9, color: GREY,
    },
  )

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 4.35, w: 8.8, h: 0.6,
    fill: { color: PANEL }, line: { color: LINE, width: 1 },
  })
  slide.addText(
    'Finance example card: car price · 20% deposit · 60 months · 8.5% APR · estimated monthly payment — clearly marked as illustrative.',
    {
      x: 0.78, y: 4.47, w: 8.4, h: 0.38,
      fontFace: FONT, fontSize: 8.5, color: MUTED,
    },
  )

  footer(slide, 11)
}

/* ------------------------------------------------------------------ */
/* 12 - Testimonials & FAQs                                            */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  sideImage(slide, 'royale-luxury.jpg')
  heading(slide, 'Pages 06 & 07', 'Social Proof and Clear Answers', { width: 5.4 })

  slide.addText('TESTIMONIALS', {
    x: 0.6, y: 1.55, w: 3, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  bulletList(slide, [
    'Rating summary strip',
    'Featured review slider with dots and arrows',
    'Six review cards in the grid',
  ], { x: 0.6, y: 1.82, w: 5.5, h: 1.2, fontSize: 9.5 })

  slide.addText('FAQS', {
    x: 0.6, y: 3.0, w: 3, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  bulletList(slide, [
    'Twelve questions across six categories',
    'Animated custom accordion, no Bootstrap JS',
    'Side help card with contact details',
  ], { x: 0.6, y: 3.27, w: 5.5, h: 1.2, fontSize: 9.5 })

  footer(slide, 12)
}

/* ------------------------------------------------------------------ */
/* 13 - Contact & Enquiry                                              */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  sideImage(slide, 'volt-electric.jpg')
  heading(slide, 'Pages 08 & 09', 'Two Forms, Real Validation', { width: 5.4 })

  bulletList(slide, [
    'Contact: name, email, phone, subject, message',
    'Enquiry: customer details, car, contact preference, message',
    'Rules: 2+ character name, valid email, 10+ digit phone',
    'Inline errors, red field states, success messages',
    'Enquiry returns a CC reference and a full summary',
    'Car details link pre-selects the vehicle automatically',
  ], { x: 0.6, y: 1.6, w: 5.5, h: 3, fontSize: 9.8 })

  footer(slide, 13)
}

/* ------------------------------------------------------------------ */
/* 14 - Components                                                     */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Code Architecture', 'Eight Components, One Job Each')

  const components = [
    ['Header.jsx', 'Sticky nav, active links, mobile menu'],
    ['Footer.jsx', 'Links, contact, socials, newsletter'],
    ['LoadingScreen.jsx', 'One-time branded intro with progress'],
    ['PageTransition.jsx', 'Fade-in wrapper for every route'],
    ['ScrollToTop.jsx', 'Resets scroll on navigation'],
    ['CarCard.jsx', 'Car summary used in three places'],
    ['CTA.jsx', 'Reusable enquiry band'],
    ['TestimonialCard.jsx', 'Stars, quote, avatar, name'],
  ]

  components.forEach((item, index) => {
    const col = index % 2
    const row = Math.floor(index / 2)
    const x = 0.6 + col * 4.5
    const y = 1.6 + row * 0.82

    slide.addText(`/  ${item[0]}`, {
      x, y, w: 4.1, h: 0.25,
      fontFace: 'Consolas', fontSize: 9.5, color: GOLD_LIGHT,
    })
    slide.addText(item[1], {
      x, y: 0.22 + y, w: 4.1, h: 0.25,
      fontFace: FONT, fontSize: 8.5, color: MUTED,
    })
    slide.addShape(pptx.ShapeType.line, {
      x, y: y + 0.6, w: 4.2, h: 0, line: { color: LINE, width: 0.75 },
    })
  })

  footer(slide, 14)
}

/* ------------------------------------------------------------------ */
/* 15 - Data flow                                                      */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Data & State', 'One Data File, Local State Everywhere')

  const boxes = [
    ['cars.js', '10 cars, all specs'],
    ['Pages', 'Filter, sort, select'],
    ['CarCard / Details', 'Display one car'],
    ['Enquiry', 'Convert interest'],
  ]

  boxes.forEach((box, index) => {
    const x = 0.6 + index * 2.31
    slide.addShape(pptx.ShapeType.rect, {
      x, y: 1.65, w: 1.95, h: 0.85,
      fill: { color: PANEL }, line: { color: index === 0 ? GOLD : LINE, width: 1 },
    })
    slide.addText(box[0], {
      x: x + 0.14, y: 1.76, w: 1.7, h: 0.28,
      fontFace: index === 0 ? 'Consolas' : FONT, fontSize: 10.5, bold: true,
      color: index === 0 ? GOLD : WHITE,
    })
    slide.addText(box[1], {
      x: x + 0.14, y: 2.06, w: 1.7, h: 0.3,
      fontFace: FONT, fontSize: 7.8, color: MUTED,
    })
    if (index < boxes.length - 1) {
      slide.addText('→', {
        x: x + 1.95, y: 1.9, w: 0.36, h: 0.3,
        fontFace: FONT, fontSize: 13, color: GOLD, align: 'center',
      })
    }
  })

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 2.95, w: 4.3, h: 1.55,
    fill: { color: '101010' }, line: { color: LINE, width: 1 },
  })
  slide.addText('WHERE STATE LIVES', {
    x: 0.8, y: 3.08, w: 3.9, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  slide.addText(
    'useState in the page that owns the interaction: filters, gallery, accordion, slider, forms, counters, menu.',
    {
      x: 0.8, y: 3.38, w: 3.9, h: 0.95,
      fontFace: FONT, fontSize: 9, color: GREY,
    },
  )

  slide.addShape(pptx.ShapeType.rect, {
    x: 5.1, y: 2.95, w: 4.3, h: 1.55,
    fill: { color: '101010' }, line: { color: LINE, width: 1 },
  })
  slide.addText('URL AS STATE', {
    x: 5.3, y: 3.08, w: 3.9, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  slide.addText(
    '?category=Sports pre-selects a filter. ?car=volt-e1 pre-selects a vehicle. Shareable links, no extra code.',
    {
      x: 5.3, y: 3.38, w: 3.9, h: 0.95,
      fontFace: FONT, fontSize: 9, color: GREY,
    },
  )

  footer(slide, 15)
}

/* ------------------------------------------------------------------ */
/* 16 - Animations                                                     */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Motion', 'Subtle, Fast and CSS-Only')

  bulletList(slide, [
    'Loading screen: logo reveal, car slide, progress fill, fade out',
    'Hero content: staggered fade-up on load',
    'Page changes: 0.5s fade restarted on each route',
    'Scroll reveal: fade-up using native view timelines',
    'Cards: image zoom, lift, gold border on hover',
    'Accordion: max-height transition with rotating icon',
    'Reduced-motion support turns all of this off',
  ], { x: 0.6, y: 1.55, w: 5.4, h: 3.2, fontSize: 9.8 })

  slide.addShape(pptx.ShapeType.rect, {
    x: 6.3, y: 1.6, w: 3.1, h: 2.85,
    fill: { color: PANEL }, line: { color: LINE, width: 1 },
  })
  slide.addText('LOADING SCREEN', {
    x: 6.5, y: 1.75, w: 2.7, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  slide.addText('0%', {
    x: 6.5, y: 2.05, w: 1, h: 0.5,
    fontFace: FONT, fontSize: 22, bold: true, color: WHITE,
  })
  slide.addText('→', {
    x: 7.3, y: 2.13, w: 0.4, h: 0.35,
    fontFace: FONT, fontSize: 14, color: GOLD, align: 'center',
  })
  slide.addText('100%', {
    x: 7.65, y: 2.05, w: 1.5, h: 0.5,
    fontFace: FONT, fontSize: 22, bold: true, color: GOLD,
  })
  slide.addShape(pptx.ShapeType.rect, {
    x: 6.5, y: 2.75, w: 2.7, h: 0.06,
    fill: { color: '2A2A2A' }, line: { color: '2A2A2A', width: 0 },
  })
  slide.addShape(pptx.ShapeType.rect, {
    x: 6.5, y: 2.75, w: 2.2, h: 0.06,
    fill: { color: GOLD }, line: { color: GOLD, width: 0 },
  })
  slide.addText('~1.7 seconds, once per app start', {
    x: 6.5, y: 2.95, w: 2.7, h: 0.3,
    fontFace: FONT, fontSize: 8, color: MUTED,
  })
  slide.addText('No custom cursor.\nNo mouse-follow effects.', {
    x: 6.5, y: 3.45, w: 2.7, h: 0.7,
    fontFace: FONT, fontSize: 10, color: GREY, italic: true,
  })

  footer(slide, 16)
}

/* ------------------------------------------------------------------ */
/* 17 - Folder structure                                               */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Files', 'Where Everything Lives')

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 1.55, w: 4.75, h: 3.35,
    fill: { color: '0E0E0E' }, line: { color: LINE, width: 1 },
  })

  const tree = [
    'src/',
    '├── Components/',
    '│   ├── Header.jsx',
    '│   ├── Footer.jsx',
    '│   ├── LoadingScreen.jsx',
    '│   ├── PageTransition.jsx',
    '│   ├── ScrollToTop.jsx',
    '│   ├── CarCard.jsx',
    '│   ├── CTA.jsx',
    '│   └── TestimonialCard.jsx',
    '├── Data/cars.js',
    '├── Pages/            (9 page files)',
    '├── App.css',
    '├── App.jsx',
    '└── main.jsx',
  ].join('\n')

  slide.addText(tree, {
    x: 0.8, y: 1.7, w: 4.35, h: 3.05,
    fontFace: 'Consolas', fontSize: 8.6, color: GREY, lineSpacingMultiple: 1.12,
  })

  slide.addText('PAGE CONTENT', {
    x: 5.7, y: 1.6, w: 3.6, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  slide.addText(
    'Headings, features, FAQs and reviews sit at the top of the page file that uses them. Open one file and the whole page makes sense.',
    {
      x: 5.7, y: 1.9, w: 3.65, h: 1,
      fontFace: FONT, fontSize: 9.5, color: GREY,
    },
  )

  slide.addText('SHARED DATA', {
    x: 5.7, y: 2.9, w: 3.6, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  slide.addText(
    'Only the car catalogue is shared. Add one object to cars.js and every page updates automatically.',
    {
      x: 5.7, y: 3.2, w: 3.65, h: 1,
      fontFace: FONT, fontSize: 9.5, color: GREY,
    },
  )

  footer(slide, 17)
}

/* ------------------------------------------------------------------ */
/* 18 - Run & quality                                                  */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  heading(slide, 'Demo', 'Run It, Check It, Present It')

  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 1.55, w: 4.2, h: 1.75,
    fill: { color: '0E0E0E' }, line: { color: GOLD, width: 1 },
  })
  slide.addText('$ npm install\n$ npm run dev\n$ npm run build\n$ npm run preview', {
    x: 0.82, y: 1.7, w: 3.8, h: 1.5,
    fontFace: 'Consolas', fontSize: 9.5, color: GOLD_LIGHT, lineSpacingMultiple: 1.25,
  })

  slide.addText('VERIFIED BEFORE DELIVERY', {
    x: 0.6, y: 3.55, w: 4.2, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })
  slide.addText(
    'Production build passes. All nine routes render. Images and links checked.',
    {
      x: 0.6, y: 3.85, w: 4.2, h: 0.75,
      fontFace: FONT, fontSize: 9.5, color: GREY,
    },
  )

  slide.addText('QUALITY CHECKLIST', {
    x: 5.3, y: 1.55, w: 4.1, h: 0.22,
    fontFace: FONT, fontSize: 8, bold: true, color: GOLD, charSpacing: 2,
  })

  const checks = [
    'Loading screen plays once',
    'Active nav state on every page',
    'Filters, slider and accordion work',
    'Forms validate and confirm',
    'Responsive at 390–1440px',
    'No cursor effects',
  ]

  checks.forEach((check, index) => {
    slide.addText('✓', {
      x: 5.3, y: 1.85 + index * 0.36, w: 0.25, h: 0.3,
      fontFace: FONT, fontSize: 9, color: GOLD,
    })
    slide.addText(check, {
      x: 5.6, y: 1.85 + index * 0.36, w: 3.8, h: 0.3,
      fontFace: FONT, fontSize: 9.3, color: GREY,
    })
  })

  footer(slide, 18)
}

/* ------------------------------------------------------------------ */
/* 19 - Thank you                                                      */
/* ------------------------------------------------------------------ */
{
  const slide = pptx.addSlide()
  slide.background = { color: BG }
  slide.addImage({
    path: image('detail-headlight.jpg'),
    x: 0, y: 0, w: 10, h: 5.625,
    sizing: { type: 'cover', w: 10, h: 5.625 },
  })
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 10, h: 5.625,
    fill: { color: BG, transparency: 28 },
    line: { color: BG, transparency: 100 },
  })

  slide.addText('THANK YOU', {
    x: 0.6, y: 1.6, w: 8.8, h: 0.9,
    fontFace: FONT, fontSize: 44, bold: true, color: WHITE, charSpacing: 2,
  })
  slide.addShape(pptx.ShapeType.line, {
    x: 0.65, y: 2.6, w: 0.9, h: 0, line: { color: GOLD, width: 2 },
  })
  slide.addText('Questions, discussion and a live walkthrough.', {
    x: 0.65, y: 2.82, w: 7, h: 0.35,
    fontFace: FONT, fontSize: 13, color: GREY,
  })
  slide.addText('CAR CONCEPT   |   hello@carconcept.com   |   +91 98765 43210', {
    x: 0.65, y: 4.55, w: 8.6, h: 0.3,
    fontFace: FONT, fontSize: 9, color: MUTED, charSpacing: 1,
  })
}

/* ------------------------------------------------------------------ */
const output = path.join(__dirname, 'CAR-CONCEPT-Blueprint.pptx')
pptx
  .writeFile({ fileName: output })
  .then(() => {
    console.log(`Created ${output}`)
  })
  .catch((error) => {
    console.error('Could not create the presentation:', error)
    process.exit(1)
  })
