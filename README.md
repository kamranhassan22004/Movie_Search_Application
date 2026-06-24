# CineVerse 🎬

Movie search app built with Next.js 14, Tailwind CSS, and OMDb API.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

```
cineverse/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.js         # Root layout (fonts, meta)
│   └── page.js           # Main page (all views)
├── components/
│   ├── Navbar.jsx        # Top navigation + search
│   ├── Hero.jsx          # Featured movie banner
│   ├── ScrollRow.jsx     # Horizontal scrollable row
│   ├── MovieCard.jsx     # Individual movie card
│   └── DetailModal.jsx   # Full movie detail overlay
└── lib/
    └── omdb.js           # OMDb API calls + movie lists
```

## To change the API key

Edit `lib/omdb.js` and replace the `KEY` value.
