# Kalinga Events — Luxury Event Planning & Management

A single-page React + Tailwind CSS web application for **Kalinga Events**, crafted with a luxury Indian-inspired editorial aesthetic, dual dark/light themes, curated CDN event photography, and responsive interactive sections.

---

## Key Features

- **7 Integrated Sections**: Home (Hero), About Us, Services, Catering Menu, Gallery, Contact Us, and Footer with smooth scrolling and active link highlighting.
- **Dark & Light Theme System**: Persists user preference in `localStorage` (`kalinga-theme`), respects OS `prefers-color-scheme` on first visit, and avoids theme flash on initial load.
- **Indian Luxury Typography**: Combines **Samarkan** (used selectively for cultural accents and the brand wordmark), **Cormorant Garamond** (editorial headings), and **DM Sans** (body copy, navigation, and forms).
- **Interactive Catering Menu**: Segmented category tabs (*Welcome Drinks*, *Starters*, *Main Course*, *Desserts*, *Beverages*) with veg/non-veg indicators and a *"Request a Custom Menu"* flow.
- **Gallery Preview, Full-Screen Portfolio & Lightbox**:
  - Displays **15 curated images** in the initial Gallery preview grid.
  - *"View All Gallery"* opens a full-screen in-app portfolio dialog (*"Our Moments, Our Stories"*) featuring all **24 images** with category filters (*All*, *Weddings*, *Corporate*, *Celebrations*, *Decorations*, *Catering*, *Destination Events*).
  - Clicking any image opens a keyboard-accessible lightbox (`ArrowLeft`, `ArrowRight`, `Escape`, and backdrop close) with scroll locking and focus restoration.
- **Validated Inquiry Form**: Client-side validation for full name, email, phone number, event type, event date, guest count, and message, plus service pre-selection from *"Explore More"* and *"Request a Custom Menu"*.
- **Accessibility & Motion**: Respects `prefers-reduced-motion`, includes skip-to-content navigation, and manages dialog focus and scroll restoration.

---

## Tech Stack

- **Framework**: React 19 + Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + CSS custom properties
- **Icons**: `lucide-react` & `@icons-pack/react-simple-icons`
- **Fonts**: Google Fonts (`Cormorant Garamond`, `DM Sans`) & CDNFonts (`Samarkan`)
- **Photography**: CDN-hosted Unsplash URLs with lazy loading and fallback handling

---

## Project Structure

```text
kalinga-events/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.png
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    │   └── logo.png
    ├── components/
    │   ├── About.jsx
    │   ├── BrandLogo.jsx
    │   ├── CateringMenu.jsx
    │   ├── Contact.jsx
    │   ├── ContactForm.jsx
    │   ├── Footer.jsx
    │   ├── Gallery.jsx
    │   ├── GalleryDialog.jsx
    │   ├── GalleryFilters.jsx
    │   ├── GalleryGrid.jsx
    │   ├── GalleryLightbox.jsx
    │   ├── Hero.jsx
    │   ├── MobileMenu.jsx
    │   ├── Navbar.jsx
    │   ├── SectionHeading.jsx
    │   ├── ServiceCard.jsx
    │   ├── Services.jsx
    │   └── ThemeToggle.jsx
    ├── data/
    │   ├── cateringMenu.js
    │   ├── galleryImages.js
    │   ├── navigation.js
    │   └── services.js
    ├── hooks/
    │   ├── useInView.js
    │   ├── useScrollPosition.js
    │   └── useTheme.js
    └── styles/
        └── index.css
```

---

## Getting Started

### Prerequisites

- Node.js 18+ (verified with Node v22)
- npm

### Installation & Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## Customization

- **Brand, Hero, About & Navigation**: Edit `src/data/navigation.js`.
- **Services**: Edit `src/data/services.js`.
- **Catering Categories & Dishes**: Edit `src/data/cateringMenu.js`.
- **Gallery Photography & Categories**: Edit `src/data/galleryImages.js` (the first `GALLERY_PREVIEW_COUNT = 15` items appear in the initial preview; all items appear in the full-screen gallery dialog).
- **Theme Colors & Scrollbar**: Edit CSS variables (`--bg-main`, `--bg-secondary`, `--bg-card`, `--accent`, etc.) in `src/styles/index.css`.
