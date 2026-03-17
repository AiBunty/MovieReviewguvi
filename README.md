# CineRate — Movie Review App

A responsive movie review application built with **React JS** + **TailwindCSS** (v4) + **Vite**.

## Features

- **Browse Movies** — Responsive grid of movie cards with posters, genres, year, and average rating
- **Search** — Real-time title search with clear button
- **Filter** — Filter by genre, release decade, and minimum rating
- **Movie Details** — Click any card to open a modal with full details (description, cast, director, runtime, language)
- **Star Ratings** — Rate any movie 1–5 stars directly on the card or in the detail modal; badge updates immediately
- **Mock Data** — 12 popular movies pre-loaded; easily swappable with OMDB API

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI components & hooks |
| TailwindCSS v4 | Styling |
| Vite 8 | Build tool & dev server |
| lucide-react | Icons |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── FilterBar.jsx    # Genre / year / rating filters
│   ├── MovieCard.jsx    # Individual movie card with inline star rating
│   ├── MovieList.jsx    # Responsive grid of MovieCards
│   ├── MovieModal.jsx   # Full-screen movie detail modal
│   ├── Navbar.jsx       # App header
│   ├── SearchBar.jsx    # Search input
│   └── StarRating.jsx   # Reusable 1–5 star rating component
├── data/
│   ├── movies.js        # Mock movie dataset
│   └── filters.js       # Filter option constants
├── App.jsx              # Root component with state
├── index.css            # Tailwind import + global styles
└── main.jsx             # React entry point
```

## Deployment

Deploy to **Netlify** by connecting the GitHub repository and setting:
- Build command: `npm run build`
- Publish directory: `dist`


This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
