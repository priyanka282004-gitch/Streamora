# STREAMORA — Movie & TV Show Discovery App

> **Discover what to watch. Explore what you love.**

Streamora is a modern 2026 production-grade movie and television discovery platform built with **React, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router, and the TMDB API**.

---

## ✨ Features

- 🎬 **Cinematic Dark & Light Interface**: Tailored 2026 aesthetics with glassmorphism, accent glows, micro-interactions, and instant theme switching.
- ⚡ **Real TMDB API Integration + Offline Fallback**: Live TMDB data integration that gracefully falls back to built-in high-resolution offline mock data when no API key is supplied.
- 🔮 **Interactive Mood Engine**: "What are you in the mood for?" discovery feature mapping emotional vibes (*Adrenaline, Laugh Out Loud, Mind Bending, Sci-Fi, Cozy*) to rich genre mixes.
- 🎲 **Surprise Me Selector**: Instant random media selector directing users to unexpected cinematic gems.
- 🔍 **Live Debounced Search**: Fast multi-search across movies, TV shows, and cast with local search history and quick suggestions.
- 🧭 **Advanced Filterable Discovery**: Real-time filtering by media type, genre, release year, minimum user rating, language, and sorting with full URL search param syncing.
- 🍿 **Accessible YouTube Trailer Modal**: Embedded video player with backdrop blur, focus trapping, Escape key closing, and body scroll locking.
- 📋 **Personalized Watchlist & Favorites**: Client-side library persistence backed by `localStorage` with reactive badge counters and toast feedback.
- 🕒 **Recently Viewed History**: "Continue Exploring" tracker remembering previously viewed titles.
- ♿ **Accessibility First**: Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), keyboard navigation, visible focus rings, ARIA labels, and skip-to-content links.
- 🧪 **Unit & Integration Test Suite**: Powered by **Vitest** and **React Testing Library**.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **React 18+** | Modern functional component UI architecture |
| **TypeScript** | Strict static type definitions and data models |
| **Vite** | Fast ES module development server and optimized rollup bundler |
| **Tailwind CSS** | Utility-first custom design system with dark mode |
| **TanStack Query v5** | Server-state management, automated caching, and request deduplication |
| **React Router v6** | Client-side routing with nested paths and URL parameter syncing |
| **Lucide React** | Modern, accessible iconography |
| **Vitest & React Testing Library** | Unit and component integration testing |
| **TMDB API** | Rich entertainment metadata and media assets |

---

## 📁 Project Structure

```text
src/
├── assets/                  # Static media assets and logos
├── components/
│   ├── common/              # Button, IconButton, Badge, Rating, Skeleton, Modal, TrailerModal, EmptyState, ErrorState
│   ├── feedback/            # ErrorBoundary
│   ├── home/                # Hero banner, MoodDiscovery engine
│   ├── layout/              # Navbar, Footer
│   ├── movie/               # MovieCard, MovieGrid, MovieCarousel
│   └── search/              # SearchBar
├── constants/               # TMDB Genres, Mood mappings, Language presets
├── context/                 # ThemeContext, ToastContext, WatchlistContext, FavoritesContext
├── hooks/                   # useDebounce, useTheme, useWatchlist, useFavorites, useRecentlyViewed, useMediaQuery
├── pages/
│   ├── Home/                # Main landing experience
│   ├── Discover/            # Multi-filter media discovery
│   ├── Movies/              # Movie catalog & collections
│   ├── TVShows/             # TV series catalog & seasons
│   ├── Trending/            # Real-time trending velocity
│   ├── Search/              # Live search & history
│   ├── Details/             # MovieDetails & TVDetails pages
│   ├── Watchlist/           # Saved watchlist queue
│   ├── Favorites/           # Favorited titles
│   ├── Profile/             # User settings & statistics
│   ├── About/               # Architecture showcase
│   └── NotFound/            # Cinematic 404 page
├── routes/                  # AppRoutes configuration
├── services/
│   └── tmdb/                # TMDB API client, endpoints & mock fallback
├── test/                    # Vitest setup, providers & component test specs
├── types/                   # TypeScript interfaces & types
├── utils/                   # Formatters, image helpers & clsx merge
├── App.tsx                  # Root application wrapper
├── main.tsx                 # React entrypoint
└── index.css                # Tailwind directives & design system tokens
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### 1. Installation
```bash
git clone https://github.com/your-username/streamora.git
cd streamora
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` and add your free TMDB API key:
```env
VITE_TMDB_API_KEY=your_actual_tmdb_api_key_here
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
```

> **Note**: If `VITE_TMDB_API_KEY` is omitted, Streamora will automatically run in **Offline Fallback Mode** using high-quality local mock data.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing

Run automated tests with Vitest:
```bash
npm run test
```

To run tests in interactive watch mode:
```bash
npm run test:watch
```

---

## 📦 Production Build

Compile TypeScript and bundle for production:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## 🏛 Key Technical Decisions

1. **Server State via TanStack Query**: Cached responses with 5-minute stale-time prevent redundant API calls while navigating between views.
2. **Graceful Degradation Architecture**: Every API service endpoint encapsulates fallbacks to ensure zero UI breakage even during TMDB rate limits or missing credentials.
3. **URL-driven Filter State**: Query parameters on `/discover` and `/search` maintain complete bookmarkable state across browser refreshes.
4. **Accessible Micro-interactions**: ARIA live regions for toasts, focus trapping in modal dialogs, and native keyboard shortcuts (`Escape`, `Enter`).

---

## 📄 License

MIT © 2026 Streamora. Designed for frontend developer portfolios and modern web application benchmarks.
