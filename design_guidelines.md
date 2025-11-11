# CineStream Design Guidelines

## Design Approach: Reference-Based (Netflix)

**Primary Reference:** Netflix web interface
**Supporting References:** Disney+, HBO Max for supplementary patterns

**Core Principle:** Immersive, content-first experience that puts movies and series center stage with minimal UI interference.

---

## Typography System

**Font Families:**
- Primary: Netflix Sans (fallback: 'Helvetica Neue', Arial, sans-serif)
- Use Google Fonts alternative: 'Bebas Neue' for bold headings, 'Inter' for body text

**Hierarchy:**
- Hero Title: text-5xl to text-7xl, font-bold, tracking-tight
- Section Headings: text-2xl to text-3xl, font-semibold
- Card Titles: text-lg, font-medium
- Body Text: text-base, font-normal
- Meta Info: text-sm, font-light, opacity-80

---

## Layout System

**Spacing Units:** Use Tailwind units of 2, 4, 6, and 8 primarily
- Component padding: p-4, p-6, p-8
- Section margins: my-8, my-12, my-16
- Card gaps: gap-4, gap-6

**Container Strategy:**
- Full-bleed content (carousels): w-full
- Standard content: max-w-7xl mx-auto
- Form containers: max-w-md mx-auto

**Grid System:**
- Carousels: Horizontal scroll with flex, gap-4
- Content grids: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5

---

## Component Library

### Navigation Bar
- Fixed position (sticky top-0)
- Height: h-16 to h-20
- Logo left, navigation center, user avatar right
- Gradient fade background: from solid to transparent on scroll
- Links: Horizontal flex with gap-8

### Hero Section (Landing/Home)
- Full viewport height: min-h-screen
- Large background image with gradient overlay (bottom-to-top dark fade)
- Content positioned left, occupying 40-50% width (max-w-2xl)
- Vertical spacing: flex flex-col gap-6
- CTA buttons: Primary large (px-8 py-4), secondary outlined
- **Image:** Feature a cinematic movie poster or scene as full-screen background

### Horizontal Carousels
- Section title above: mb-4
- Card aspect ratio: 16:9 for landscape thumbnails
- Card dimensions: w-64 to w-80 on desktop, w-48 on mobile
- Hover effect: scale-110 transition-transform duration-300
- Show 5-6 cards visible on desktop, 2-3 on mobile
- Smooth scroll behavior, hide scrollbar
- Add shadow on hover: hover:shadow-2xl

### Content Cards
- Rounded corners: rounded-md
- No borders in default state
- Thumbnail image fills card with object-cover
- Overlay gradient on hover revealing title and rating
- Quick info bar at bottom: genre, year, duration (absolute bottom-0)

### Modal (Detail View)
- Overlay: Full screen with backdrop-blur
- Modal container: max-w-4xl, centered
- Close button: Absolute top-right
- Layout: Image/trailer left (60%), details right (40%)
- Buttons section at bottom: flex gap-4
- Trailer: 16:9 aspect ratio YouTube embed

### Video Player
- Full screen layout (w-screen h-screen)
- Custom controls overlay (absolute bottom-0)
- Progress bar: Full width, thin (h-1), grows on hover (h-2)
- Control buttons: Left (play/pause, volume), Right (fullscreen, back)
- Auto-hide controls after 3 seconds of inactivity

### Authentication Forms
- Centered card: max-w-md
- Dark translucent background: bg-black/80
- Input fields: Full width, border-b only, focus:border-red-600
- Submit button: Full width, py-3
- Links: Underline on hover, text-sm

### Admin Panel
- Sidebar navigation: w-64, fixed left
- Main content: ml-64, p-8
- Data table: Striped rows, hover highlight
- Action buttons: Icon-only (edit, delete), small size
- Form: Two-column grid for inputs (grid-cols-2 gap-6)

### Footer
- Multi-column layout: grid-cols-2 md:grid-cols-4
- Links: text-sm, opacity-70, hover:opacity-100
- Spacing: py-12, gap-8

---

## Visual Effects & Interactions

**Transitions:**
- Hover effects: duration-300 ease-in-out
- Modal open/close: duration-200
- Card zoom: transform scale-110

**Shadows:**
- Cards: shadow-lg on hover
- Modals: shadow-2xl
- Navigation: shadow-md when scrolled

**Avoid:** Complex animations, parallax effects, unnecessary micro-interactions

---

## Responsive Breakpoints

**Mobile (< 768px):**
- Single column layouts
- Simplified navigation (hamburger menu)
- 2-3 cards visible in carousels
- Hero text: text-3xl

**Tablet (768px - 1024px):**
- 3-4 cards visible in carousels
- Two-column grids

**Desktop (> 1024px):**
- Full carousel experience (5-6 cards)
- Multi-column footers
- Expanded navigation

---

## Images

**Hero Section:**
- Large, cinematic movie backdrop (1920x1080 minimum)
- Dark gradient overlay from bottom (60% opacity)

**Movie/Series Thumbnails:**
- 16:9 aspect ratio
- High quality (at least 480x270)
- Use placeholder images from TMDB API or similar

**User Avatars:**
- Circular, 40x40px in navigation
- 80x80px in profile pages

---

## Key Screens Structure

**Landing:** Hero + 3 carousel sections ("Trending," "Popular," "New Releases") + CTA banner + Footer

**Catalog:** Search bar + Filter chips + Multiple carousels by genre (8-10 sections) + Infinite scroll

**Player:** Minimal chrome, video-first, overlay controls

**Admin:** Sidebar + Table view + Form modals