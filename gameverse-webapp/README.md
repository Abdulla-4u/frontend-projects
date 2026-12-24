# GameVerse — Discover Your Next World

A modern, responsive game discovery platform built with React, TypeScript, and the RAWG API. Explore trending games, discover upcoming releases, search for your favorite titles, and find your next gaming adventure.

## Live Preview

<p align="center">
  <a href="https://gameverse-games.vercel.app/" target="_blank" rel="noopener noreferrer">
    <img
      src="./public/gameverse-preview.png"
      alt="GameVerse — Game Discovery Platform Preview"
      width="100%"
    />
  </a>
</p>

<p align="center">
  <a href="https://gameverse-games.vercel.app/" target="_blank" rel="noopener noreferrer">
    <strong>Explore Live Demo →</strong>
  </a>
</p>

> Click the preview image to visit GameVerse.

## Features

- **Game Discovery** — Explore trending, popular, and highly rated games.
- **Smart Game Search** — Get real-time game suggestions with artwork, platform icons, and keyboard navigation.
- **Advanced Filtering** — Discover games using genre, platform, release date, Metacritic score, and sorting options.
- **Game Details** — Explore game descriptions, ratings, release dates, developers, publishers, genres, and supported platforms.
- **Interactive Screenshot Gallery** — Browse game screenshots with an animated image viewer, navigation controls, and keyboard support.
- **Favorites Management** — Save and manage your favorite games.
- **Game Comparison** — Compare multiple games across ratings, release dates, platforms, genres, and other details.
- **Genre Exploration** — Browse games by genre.
- **Platform Exploration** — Discover games across PC, PlayStation, Xbox, Nintendo Switch, macOS, and Linux.
- **Upcoming Releases** — Explore games scheduled for release.
- **New Releases** — Browse recently released games.
- **Responsive Design** — Optimized experience across desktop, tablet, and mobile devices.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router |
| Data Fetching & Caching | TanStack Query |
| HTTP Client | Axios |
| State Management | Zustand |
| Animations | Motion |
| Icons | Lucide React |
| Date Utilities | date-fns, React Day Picker |
| API | RAWG Video Games Database API |

## Getting Started

Follow these steps to run GameVerse locally.

### Prerequisites

- Node.js
- npm
- RAWG API key

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Abdulla-4u/frontend-projects.git
```

**2. Navigate to the project directory**

```bash
cd frontend-projects/gameverse-webapp
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the project root:

```env
VITE_RAWG_API_KEY=your_rawg_api_key
VITE_RAWG_BASE_URL=https://api.rawg.io/api
```

Get your API key from <a href="https://rawg.io/apidocs" target="_blank" rel="noopener noreferrer">RAWG API</a>.

**5. Start the development server**

```bash
npm run dev
```

**6. Create a production build**

```bash
npm run build
```

> Keep your local `.env` file out of version control. Vite exposes `VITE_` variables in client-side code, so never use them for private secrets.

## API Reference

GameVerse uses the <a href="https://rawg.io/apidocs" target="_blank" rel="noopener noreferrer">RAWG Video Games Database API</a> to retrieve game information, ratings, screenshots, genres, platforms, and release data.

An API key is required to access the API.

## Project Highlights

Some of the key implementation decisions behind GameVerse:

- Reusable components and feature-based project organization.
- Server-state management and caching with TanStack Query.
- Global client-side state management with Zustand.
- Debounced search to reduce unnecessary API requests.
- Request cancellation using Axios and AbortSignal.
- URL-based search and filtering for shareable discovery pages.
- Responsive layouts and restrained animations for a consistent user experience.

## About Me

I'm **Abdullah**, a web developer focused on building modern, responsive, and user-friendly web applications. I enjoy working with React, TypeScript, and the MERN stack, turning ideas and designs into functional web experiences.

- **GitHub:** <a href="https://github.com/Abdulla-4u" target="_blank" rel="noopener noreferrer">Abdulla-4u</a>
- **LinkedIn:** <a href="https://www.linkedin.com/in/md-abdullah-mollah-94094939b/" target="_blank" rel="noopener noreferrer">MD Abdullah Mollah</a>

---

<p align="center">
  Built with React, TypeScript, and a passion for gaming.
</p>

<p align="center">
  <a href="https://gameverse-games.vercel.app/" target="_blank" rel="noopener noreferrer">Live Demo</a> ·
  <a href="https://github.com/Abdulla-4u/frontend-projects" target="_blank" rel="noopener noreferrer">Repository</a>
</p>