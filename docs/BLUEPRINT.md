# CAR CONCEPT — Project Blueprint & Manual

> A complete guide to the CAR CONCEPT premium automobile website.
> Read this once and you will be able to explain, present, edit and extend every part of the site.

---

## 1. Project at a glance

| Item | Details |
| --- | --- |
| Project name | CAR CONCEPT |
| Type | Premium multi-page automobile website |
| Frontend | React 18 (functional components + hooks) |
| Build tool | Vite 5 |
| Routing | React Router DOM 6 |
| UI framework | Bootstrap 5 (grid, utilities) + custom CSS |
| Icons | Bootstrap Icons |
| Fonts | Bebas Neue (display) + Outfit (body) |
| Animation | CSS keyframes, transitions, scroll-driven reveal |
| Styling approach | One global stylesheet with CSS variables |
| Pages | 9 separate routes |
| Images | AI-generated sample photography in `public/images` |
| Forms | Front-end validation with success/confirmation states |

### What makes it feel premium

- Deep black (`#080808`) canvas with charcoal panels and a single gold accent.
- Large cinematic photography and generous white space.
- Wide-tracked uppercase labels and thin lines instead of heavy borders.
- Square-edged buttons and cards; shadows are soft and rare.
- Motion is subtle: fade-ups, image zooms, underline sweeps — no cursor effects.
- A one-time branded loading screen sets the tone before the first page appears.

---

## 2. Setup and commands

```bash
npm install      # install dependencies
npm run dev      # development server with hot reload
npm run build    # production build into dist/
npm run preview   # serve the production build locally
npm run docs:ppt # regenerate docs/CAR-CONCEPT-Blueprint.pptx
```

Requirements: Node.js 18 or newer.

If your machine blocks npm install scripts (some managed setups do), run:

```bash
npm rebuild esbuild
```

---

## 3. Folder structure explained

```
src/
├── Components/          Reusable UI shared by pages
│   ├── Header.jsx       Sticky navigation + mobile menu + active links
│   ├── Footer.jsx       Footer, newsletter, social links, contact info
│   ├── LoadingScreen.jsx One-time animated intro with progress bar
│   ├── PageTransition.jsx Fade-in wrapper for every route
│   ├── ScrollToTop.jsx  Resets scroll position on navigation
│   ├── CarCard.jsx      Car summary card (image, price, specs, link)
│   ├── CTA.jsx          Reusable call-to-action band
│   └── TestimonialCard.jsx Customer review card
│
├── Data/
│   └── cars.js          All 10 cars: specs, prices, features, images
│
├── Pages/               One file per page, content lives inside
│   ├── Home.jsx         Homepage sections and homepage-only content
│   ├── Products.jsx     Collection page + filter logic
│   ├── CarDetails.jsx   Dynamic page for /cars/:id
│   ├── About.jsx        Story, mission, vision, timeline
│   ├── Services.jsx     8 services, process, finance example
│   ├── Testimonials.jsx Reviews slider + grid
│   ├── FAQs.jsx         FAQ data + accordion + category filter
│   ├── Contact.jsx      Contact form, details, map
│   └── Enquiry.jsx      Car-specific enquiry form + confirmation
│
├── App.css              Global theme, layout, animations, responsive rules
├── App.jsx              App shell, loading state, all routes
└── main.jsx             React entry, Bootstrap imports, Router
```

**Design decision:** each page owns its own copy for headings, feature lists and reviews. A beginner can open one file, read top to bottom, and understand everything on that page. Only data that is reused across pages (the car catalogue) lives in `src/Data`.

---

## 4. Design system

### Colour palette

| Token | Hex | Use |
| --- | --- | --- |
| `--black` | `#080808` | Page background |
| `--charcoal` | `#171717` | Cards, panels |
| `--gold` | `#C9A45C` | Accent, price, active states |
| `--gold-light` | `#E6C88A` | Hover highlights |
| `--white` | `#FFFFFF` | Headings and key text |
| `--grey` | `#D1D1D1` | Body text |
| `--muted` | `#9A9A9A` | Secondary text and labels |
| `--border` | `rgba(255,255,255,.08)` | Hairline dividers |

All colours are defined once at the top of `src/App.css`. Change the gold value there and the whole site updates.

### Typography

- **Display — Bebas Neue:** hero headline, page titles, car names, prices, statistics. Always uppercase, tight line-height (0.92–1.02).
- **Body — Outfit:** paragraphs, forms, navigation. Light weight (300) for body, 500–600 for emphasis.

Scale:

| Style | Size | Where |
| --- | --- | --- |
| Hero | `clamp(3.4rem, 8vw, 7rem)` | Home hero |
| Page title | `clamp(2.6rem, 6vw, 4.6rem)` | Inner page heroes |
| Section title | `clamp(2.2rem, 4.5vw, 3.4rem)` | Section headings |
| Card title | ~1.15rem | Card headings |
| Label | 0.7rem, letterspacing 0.18em | Eyebrows, form labels |

### Shared visual elements

| Element | Class | Notes |
| --- | --- | --- |
| Section wrapper | `.section` | 100px vertical padding |
| Alternate band | `.section-alt` | Darker background with hairline borders |
| Eyebrow label | `.eyebrow` | Gold micro-label with a short line |
| Primary button | `.btn-gold` | Gold fill, turns transparent on hover |
| Secondary button | `.btn-ghost` | Thin border, gold hover |
| Text link | `.link-arrow` | Uppercase link with moving arrow |
| Glass panel | `.glass-card` | Translucent card with blur |
| Car card | `.car-card` | Image zoom + lift on hover |
| Icon tile | `.icon-box` | Square gold-tinted icon container |

---

## 5. Routes and navigation

| Route | Component | Notes |
| --- | --- | --- |
| `/` | `Home` | Default landing page |
| `/products` | `Products` | Reads `?category=` to pre-select a filter |
| `/cars/:id` | `CarDetails` | Dynamic; finds a car by its `id` |
| `/about` | `About` | Static |
| `/services` | `Services` | Static |
| `/testimonials` | `Testimonials` | Local slider state |
| `/faqs` | `FAQs` | Local accordion state |
| `/contact` | `Contact` | Validated form |
| `/enquiry` | `Enquiry` | Reads `?car=` to pre-select a vehicle |

### Header behaviour

- Sticky at the top of the viewport on all pages.
- Transparent at the top of the page; becomes solid after 30px of scroll (scroll listener + `scrolled` state).
- `NavLink` automatically applies the `.active` gold state.
- Mobile: below 992px the desktop menu hides and a hamburger opens a full-width panel. The panel closes automatically on route change.
- The "Explore Cars" button always links to `/products`.

### Enquiry deep link

Car details pages link to `/enquiry?car=<id>`. The enquiry page reads the query parameter:

```jsx
const [searchParams] = useSearchParams()
const carFromUrl = searchParams.get('car') || ''
```

That value seeds the form, so the customer never searches for the car twice.

---

## 6. Page-by-page blueprint

### 6.1 Home — `src/Pages/Home.jsx`

**Purpose:** create a cinematic first impression and route visitors to the collection.

| Block | Content | Implementation |
| --- | --- | --- |
| Hero | Eyebrow, headline "Drive Your Dream. Experience the Extraordinary.", intro, two CTAs, scroll cue | Background image `/images/hero.jpg`, gradient overlay, CSS fade-up classes |
| Featured vehicles | 3 most popular cars | Sorts `cars` by `popularity`, renders `CarCard` |
| Categories | 6 image tiles (SUV, Sedan, Sports, Luxury, Electric, Hatchback) | Links to `/products?category=<name>` |
| Why choose us | Showroom image + 4 reasons | Two-column Bootstrap grid |
| Statistics | 12+ years, 4,800+ deliveries, 38 brands, 96% satisfaction | `Counter` component animating from 0 |
| Services preview | 4 services | `glass-card` grid |
| Reviews preview | 3 testimonials | `TestimonialCard` |
| CTA | Enquiry band | `CTA` component |

Homepage-only copy (categories, reasons, services, reviews) is declared as constants at the top of this file.

---

### 6.2 Products / Collection — `src/Pages/Products.jsx`

**Purpose:** let visitors browse and narrow the full catalogue.

**Filter state**

```jsx
const [search, setSearch] = useState('')
const [category, setCategory] = useState(startingCategory)
const [maxPrice, setMaxPrice] = useState(350000)
const [sortBy, setSortBy] = useState('popular')
```

**Filter pipeline**

```jsx
const filteredCars = cars
  .filter((car) => {
    const matchesSearch =
      car.name.toLowerCase().includes(search.toLowerCase()) ||
      car.brand.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || car.category === category
    const matchesPrice = car.price <= maxPrice
    return matchesSearch && matchesCategory && matchesPrice
  })
  .sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    if (sortBy === 'newest') return b.year - a.year
    return b.popularity - a.popularity
  })
```

**Controls**

- Search by car name or brand.
- Category pills: All, SUV, Sedan, Sports, Luxury, Electric, Hatchback.
- Price range slider from $25,000 to $350,000.
- Sort: most popular, price low→high, price high→low, newest.
- Live result count, reset button, and an empty state with a reset action.

Every result card links to its dynamic details page.

---

### 6.3 Car Details — `src/Pages/CarDetails.jsx`

**Purpose:** the full story of one car, plus a direct path to an enquiry.

**Dynamic lookup**

```jsx
const { id } = useParams()
const car = cars.find((item) => item.id === id)
```

If no car matches, a friendly "Car Not Found" panel appears with a link back to the collection.

**Sections**

1. Breadcrumb (Home → Cars → car name).
2. Gallery: main image with three clickable thumbnails (`car.image`, `/images/interior.jpg`, `/images/detail-headlight.jpg`).
3. Summary: category, brand, year, star rating from `car.rating`, description, price, two CTAs.
4. Quick spec grid (engine, power, 0–100 km/h, drivetrain).
5. Full specification grid (10 rows) and six feature highlights.
6. Test drive card linking to the enquiry page with the car pre-selected.
7. Related vehicles: up to three cars from the same category; falls back to other popular cars.
8. Shared CTA band.

**Why the gallery uses `useState`:** clicking a thumbnail changes `activeImage`, which is used as the large image `src`. No external library needed.

---

### 6.4 About Us — `src/Pages/About.jsx`

**Purpose:** build trust in the brand.

1. Page hero with showroom image.
2. **Our Story:** interior photo plus three paragraphs and a link to the collection.
3. **Mission & Vision:** two large glass cards.
4. **Values:** craftsmanship, honesty, people first.
5. **Why choose us:** six checklist points and four stat cards.
6. **Achievements:** five-step vertical timeline from 2012 to 2025 (`.timeline`).
7. CTA to plan a visit.

All copy and the timeline array live at the top of the file.

---

### 6.5 Services — `src/Pages/Services.jsx`

**Purpose:** show the complete service offer beyond selling cars.

**Eight services:** buying assistance, selling assistance, used car assistance, vehicle consultation, financing, insurance, premium support, vehicle information services. Each card has an icon, description and "Learn More" link to `/contact`.

**Four-step process:** tell us what you need → we curate a shortlist → drive and decide → paperwork and delivery.

**Finance example:** a sample plan card (price, 20% deposit, 60 months, 8.5% APR, estimated monthly payment) with a clear "illustrative only" note. It demonstrates how EMI information would be presented without pretending to be a real quote.

---

### 6.6 Testimonials — `src/Pages/Testimonials.jsx`

**Purpose:** social proof.

- Rating summary strip: 4.9 average, 4,800+ delivered, 96% would recommend.
- **Featured slider:** one large review at a time with quote mark, stars, customer photo, name and role.
  - Previous/next buttons wrap around using modulo-style logic.
  - Dot navigation jumps to a review.
- **All reviews grid:** six testimonials rendered with `TestimonialCard`.

The review array lives inside this page file; Home defines its own three-item preview array so each page stays independent.

---

### 6.7 FAQs — `src/Pages/FAQs.jsx`

**Purpose:** remove objections before they reach the contact form.

- 12 questions across six categories: Buying, Selling, Specifications, Financing, Insurance, Booking.
- Category pills filter the list and reset the open question to the first item.
- Custom accordion (no Bootstrap JS):
  - `openIndex` stores which question is open (`-1` means none).
  - The question button toggles the index and exposes `aria-expanded`.
  - The answer uses `max-height` transition for a smooth open/close.
  - The plus icon rotates 45° into an "x".
- Side help card with phone, email and hours, plus a Contact button.

---

### 6.8 Contact — `src/Pages/Contact.jsx`

**Purpose:** accept general messages.

**Fields:** full name, email, phone, subject (select), message.

**Validation rules**

| Field | Rule |
| --- | --- |
| Full name | At least 2 characters |
| Email | Standard `name@domain.com` pattern |
| Phone | At least 10 digits after removing spaces/symbols |
| Subject | Must be selected |
| Message | At least 10 characters |

Invalid fields receive a red border (`.input-error`) and a message beneath the field. A successful submit clears the form, shows a confirmation banner with the sender's name and states the reply time.

**Contact details:** showroom address, phone, email, opening hours, social links.

**Map:** Google Maps embed centred on a sample Baner, Pune location, with a note that it is a sample location. Needs internet to render.

---

### 6.9 Enquiry — `src/Pages/Enquiry.jsx`

**Purpose:** convert interest in a specific car into a lead.

**Flow**

1. Optionally arrives from a car page with `?car=id`.
2. Customer enters name, email, phone, selects a car, chooses a preferred contact method (Phone / Email / WhatsApp) and writes an optional message.
3. Validation runs on submit (same rules as contact, plus a required car).
4. On success the page switches to a confirmation view:
   - Reference number in the form `CC-123456`.
   - Summary of the car, price, contact details and preference.
   - Buttons to browse more cars or submit another enquiry.
5. The page scrolls to the top so the confirmation is immediately visible.

**Live selection card:** as soon as a car is chosen, the right-hand panel shows its image, price, engine, power, acceleration and seats, with a link to the full details page.

---

## 7. Component reference

### Header.jsx

- `navLinks` array keeps the menu in one place.
- Scroll listener toggles a `scrolled` class for the solid background.
- `useEffect` on `location.pathname` closes the mobile menu.
- Renders desktop nav, mobile hamburger and a mobile panel.

### Footer.jsx

- Logo and brand paragraph.
- Quick links and service links (React Router `Link`).
- Contact details and four social links.
- Newsletter form with a light email check and a thank-you message.
- Copyright uses the current year from `new Date().getFullYear()`.

### LoadingScreen.jsx

- Simulated progress: `progress` increases by 4 every 50ms until 100.
- At 100: fade class after 300ms, `onFinish` after 900ms.
- Locks page scroll while visible and restores it afterwards.
- Contains brand wordmark, tagline, animated car icon, progress bar, percentage and welcome line.
- **Timing:** roughly 1.7 seconds from open to reveal, so it never feels like a stall.

### PageTransition.jsx

Wraps the routes in a `div` keyed by `pathname`. The key change restarts a 0.5s fade-in. No animation library required.

### ScrollToTop.jsx

`useEffect` on `pathname` calls `window.scrollTo(0, 0)`. Prevents new pages from opening halfway down.

### CarCard.jsx

- Image with category badge and hover zoom.
- Brand, name, formatted price (`toLocaleString`), fuel, seats and 0–100 time.
- Model year and a "View Details" link to `/cars/<id>`.
- Used on Home, Products, Car Details (related) — one card, one design language.

### TestimonialCard.jsx

- Shows the customer's photo in a circular frame; falls back to derived initials if no image is supplied.
- Renders five star icons, filled according to `rating`.
- Quote text, name and role.
- Used on Home and Testimonials.

### CTA.jsx

Reusable band with defaults (title, text, button label, button link) so pages can pass custom copy. Background uses the headlight detail image with a dark overlay.

---

## 8. Car data model — `src/Data/cars.js`

Each car is one object:

```js
{
  id: 'aurelia-gt',            // used in the URL
  name: 'Aurelia GT',
  brand: 'Aurelia',
  category: 'Sports',          // drives filters and related cars
  price: 185000,               // number, formatted in the UI
  year: 2025,
  image: '/images/sport-gt.jpg',
  tagline: '...',
  description: '...',
  engine: '4.0L Twin-Turbo V8',
  power: '612 hp',
  acceleration: '3.4 s',
  topSpeed: '318 km/h',
  fuel: 'Petrol',
  transmission: '8-Speed Automatic',
  seats: 2,
  drive: 'Rear-Wheel Drive',
  mileage: '9.2 km/l',
  rating: 4.9,
  popularity: 96,              // used for "most popular" sorting
  features: ['...', '...']     // shown on the details page
}
```

### Add a new car in four steps

1. Copy an existing object in `cars.js`.
2. Give it a unique `id` (lowercase, hyphens) and a unique name.
3. Point `image` at a file inside `public/images`.
4. Save. It now appears on the collection page, can be sorted and filtered, has its own details page, appears in the enquiry dropdown and may appear in "related cars".

No other file needs to change.

---

## 9. Interactivity and state

| Feature | File | State |
| --- | --- | --- |
| Product filters | `Products.jsx` | search, category, max price, sort |
| Gallery | `CarDetails.jsx` | active image |
| FAQ accordion + filter | `FAQs.jsx` | open index, active category |
| Testimonial slider | `Testimonials.jsx` | active slide index |
| Contact form | `Contact.jsx` | form object, errors, submitted flag, sender name |
| Enquiry form | `Enquiry.jsx` | form object, errors, confirmation object |
| Newsletter | `Footer.jsx` | email, message |
| Mobile nav / sticky style | `Header.jsx` | menu open, scrolled |
| Loading screen | `LoadingScreen.jsx` + `App.jsx` | progress, hide, loading |
| Animated counters | `Home.jsx` | count value |

Everything is local component state (`useState`) or derived data. There is no global store, no context and no state library — deliberately simple.

### Why the loading screen shows only once

`App` mounts once per browser load. The loading state lives in `App`, and route changes only swap the `Routes` output. Because `App` does not remount, the intro never replays during navigation.

---

## 10. Animation system

All motion is CSS-based for performance and simplicity.

| Animation | Where | How |
| --- | --- | --- |
| Logo entrance | Loading screen | `logoIn` keyframes: opacity, letterspacing, translate |
| Car slide-in | Loading screen | `carSlide` keyframes |
| Progress fill | Loading screen | width transition on `progress` |
| Hero fade-up | Home | `.fade-up` + `.delay-1/2/3` |
| Page fade | Every route | `.page-enter` animation restarted by key |
| Scroll reveal | Sections with `.reveal` | `animation-timeline: view()` where supported |
| Card lift | Hover on cards | transform + border + shadow transitions |
| Image zoom | Car cards, categories | `transform: scale(1.07)` inside `overflow: hidden` |
| Nav underline sweep | Header | `::after` width transition |
| Button inversion | Buttons | background/colour transition |
| Accordion | FAQs | `max-height` + rotating icon |
| Slider change | Testimonials | content swap (state) with card styling |

**Accessibility:** `prefers-reduced-motion` reduces every animation and transition to near zero.

**Deliberately excluded:** custom cursors, mouse-follow effects, parallax hijacking, heavy scroll libraries.

**Browser support note:** scroll reveal uses modern view timelines. Browsers without support simply show the content in its final state, so nothing is hidden.

---

## 11. Responsive behaviour

| Breakpoint | Changes |
| --- | --- |
| ≥1200px | Full desktop nav, 3–4 column grids, 100px section padding |
| 992–1199px | Tighter nav spacing; desktop nav still visible |
| <992px | Nav becomes hamburger; hero height reduces; grids collapse to 2 columns |
| <768px | Hero buttons full width; single-column specs/features; footer stacks; gallery thumbnails shrink |

The layout is built on Bootstrap's `container`, `row` and `col-*` classes, with custom CSS handling spacing, type scaling (`clamp`) and component styling.

---

## 12. Content editing cookbook

**Change the gold accent**

1. Open `src/App.css`.
2. Edit `--gold` (and optionally `--gold-light`) in `:root`.

**Change the hero image**

Replace `public/images/hero.jpg` with a new image of the same name, or update the `background-image` URL in `.hero` inside `App.css`.

**Add a page**

1. Create `src/Pages/NewPage.jsx` with a `<section className="page-hero">` and content.
2. Import it in `src/App.jsx`.
3. Add `<Route path="/new-page" element={<NewPage />} />`.
4. Add the link to `navLinks` in `Header.jsx` (and optionally the footer).

**Replace the logo mark**

Edit the `logo` block in `Header.jsx` and `Footer.jsx` (the `CC` monogram). For an image logo, swap the `.logo-mark` span for an `<img>`.

**Change contact details**

Search the project for `hello@carconcept.com` or `+91 98765 43210` — they appear in the footer, contact page, FAQ help card and enquiry sidebar.

**Adjust form validation**

Validation lives in `validate()` inside `Contact.jsx` and `Enquiry.jsx`. Add or edit conditions there and the error messages in the same file.

---

## 13. Quality checklist

Use this before a demo or submission.

- [ ] `npm install` and `npm run dev` start without errors.
- [ ] `npm run build` completes successfully.
- [ ] Loading screen appears once, fills, fades and never blocks the site.
- [ ] All nine routes open from the header and footer.
- [ ] Active nav item is highlighted on every page.
- [ ] Mobile menu opens, closes on link click and on route change.
- [ ] Every car card opens the correct details page.
- [ ] Category tiles pre-select the right filter on the collection page.
- [ ] Search, category, price and sort all work together; reset clears them.
- [ ] An empty filter result shows the empty state.
- [ ] Gallery thumbnails change the main image.
- [ ] Related cars do not include the car being viewed.
- [ ] FAQ categories filter correctly and answers animate open/closed.
- [ ] Testimonial slider next/previous wrap in both directions.
- [ ] Contact form blocks empty/invalid input and confirms a valid submit.
- [ ] Enquiry page pre-selects a car from a details page link.
- [ ] Enquiry confirmation shows the reference, car and contact preference.
- [ ] Images all load; no broken links in the header or footer.
- [ ] Layout holds at 1440px, 1024px, 768px and 390px widths.
- [ ] All external social/map links open without breaking the site.

---

## 14. Presentation script

Use this with `docs/CAR-CONCEPT-Blueprint.pptx`. Suggested time: 7–10 minutes.

1. **Title (10s)**
   "CAR CONCEPT is a premium multi-page automobile website built with React, Vite and Bootstrap 5. It is designed to feel like an official luxury brand site rather than a single scrolling page."

2. **The brief (30s)**
   The goal was a complete showroom experience: cinematic first impression, browsable collection, detailed vehicle pages, trust-building brand pages, and two working lead forms.

3. **Design language (40s)**
   Point out the palette: deep black, charcoal, a single gold accent. Bebas Neue for display, Outfit for body. Square edges, thin borders, restrained motion. Show the hero and a card.

4. **Site map (30s)**
   Nine dedicated routes: Home, Products, Car Details, About, Services, Testimonials, FAQs, Contact, Enquiry. The header and footer appear on all of them.

5. **Home (45s)**
   Full-screen hero with the headline and two calls to action, featured cars, category tiles, why-us, animated counters, services and reviews.

6. **Collection and filters (45s)**
   Demonstrate typing a brand, selecting a category, dragging the price slider and changing the sort order. Mention that the category tiles deep-link into this page.

7. **Car details (45s)**
   Open a car. Show the gallery, specifications, feature list and the enquiry button that carries the car into the form automatically.

8. **Brand and support pages (40s)**
   About: story, mission, vision, timeline. Services: eight services, four-step process, illustrative finance plan.

9. **Forms and validation (40s)**
   Submit the contact form empty to show field errors, then valid to show the success message. Show the enquiry confirmation with its reference number.

10. **Code structure (45s)**
    Open the folder tree. Emphasise that page content lives inside each page file, reusable UI lives in Components, and only the car catalogue is shared data. Mention the loading screen runs once, and that animations are CSS-only.

11. **Quality and next steps (30s)**
    Responsive at all breakpoints, reduced-motion support, no cursor effects. Next: connect the forms to a backend or CRM, replace sample images, add real map coordinates, and possibly a favourites feature.

12. **Close (10s)**
    "CAR CONCEPT delivers the feel of a premium automotive brand with code a beginner can read, present and extend."

---

## 15. Known limitations and next steps

| Area | Current state | Suggested next step |
| --- | --- | --- |
| Forms | Front-end only | Connect to an API, CRM or email service |
| Car data | Static JS file | Move to a CMS or REST API |
| Images | AI-generated samples | Replace with real showroom photography |
| Map | Public Google Maps embed | Use a business profile or Maps API key |
| Search | Simple case-insensitive match | Add filters for fuel, seats or year |
| Accounts | None | Add saved cars / wishlist |
| Performance | Local images | Add responsive `srcset` and WebP |

---

*End of blueprint.*
