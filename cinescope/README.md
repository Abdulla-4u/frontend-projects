# CineScope — Discover Your Next Favorite Movie

A modern, cinematic movie discovery experience built with React, TypeScript, and the OMDb API. Explore movies and TV series, discover titles, view detailed information, and save your favorites — all through a clean, responsive interface.

## Live Preview

<p align="center">
  <a href="https://cinescope-hub.vercel.app/" target="_blank" rel="noopener noreferrer">
    <img
      src="./public/images/cinescope-preview.png"
      alt="CineScope — Movie Discovery App Preview"
      width="100%"
    />
  </a>
</p>

<p align="center">
  <a href="https://cinescope-hub.vercel.app/" target="_blank" rel="noopener noreferrer">
    <strong>Explore Live Demo →</strong>
  </a>
</p>

> Click the preview image to visit CineScope.
## Overview

CineScope is a frontend movie discovery application designed around a premium dark interface and a smooth browsing experience. It brings movie search, filtering, detailed movie information, and personal favorites together in one place.

The application uses the OMDb API to retrieve movie information and TanStack Query to manage server state, caching, and API requests.

## Features

- **Movie Discovery** — Explore a curated selection of movies and popular titles.
- **Smart Search** — Search for movies, series, and episodes.
- **Advanced Filtering** — Filter titles by content type and release year.
- **Pagination** — Navigate through search results with URL-based state.
- **Movie Details** — View detailed information, ratings, genres, cast, directors, and plot summaries.
- **Favorites Collection** — Save and manage favorite titles with persistent local storage.
- **Responsive Design** — Optimized layouts for desktop, tablet, and mobile devices.
- **Smooth Animations** — Subtle transitions and interactive elements powered by Motion.
- **Optimized API Requests** — Debounced search and query caching to reduce unnecessary requests.
- **Loading & Error States** — Thoughtful feedback during data fetching and API errors.

## Tech Stack

| Technology      | Purpose                        |
| --------------- | ------------------------------ |
| React           | Component-based UI             |
| TypeScript      | Type safety                    |
| Vite            | Development and build tooling  |
| Tailwind CSS v4 | Styling and responsive layouts |
| TanStack Query  | Server state and caching       |
| Axios           | HTTP requests                  |
| Zustand         | Favorites state management     |
| React Router    | Client-side routing            |
| Motion          | Animations and transitions     |
| Lucide React    | Icons                          |
| Swiper          | Movie carousels                |
| OMDb API        | Movie and series data          |

## Getting Started

Follow these steps to run CineScope locally.

### Prerequisites

- Node.js (LTS recommended)
- npm
- An OMDb API key

### 1. Clone the repository

```bash
git clone https://github.com/Abdulla-4u/frontend-projects.git
```

### 2. Navigate to the project

```bash
cd frontend-projects/cinescope
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and add:

```env
VITE_OMDB_API_KEY=your_omdb_api_key
VITE_OMDB_BASE_URL=https://www.omdbapi.com/
```

You can obtain an API key from \<a href="[https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)" target="\_blank" rel="noopener noreferrer">OMDb API\</a>.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite to explore the application.

## Environment Variables

| Variable             | Description       |
| -------------------- | ----------------- |
| `VITE_OMDB_API_KEY`  | OMDb API key      |
| `VITE_OMDB_BASE_URL` | OMDb API base URL |

**Note:** Environment variables prefixed with `VITE_` are exposed to the client-side bundle. The OMDb API key should not be considered a private server-side secret.

## Future Improvements

- Streaming availability information.
- More personalized movie recommendations.
- Additional movie discovery categories.

---

## About Me

Hey, I'm **Abdullah** — a web developer passionate about building modern, responsive, and user-friendly web experiences.

I enjoy turning ideas and designs into functional products while continuously learning and improving my development skills.

I'm always open to connecting with developers, collaborating on interesting projects, and exploring new opportunities.

<p align="center">
  <a href="https://www.linkedin.com/in/md-abdullah-mollah-94094939b/" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="Connect on LinkedIn" />
  </a>
  <a href="https://github.com/Abdulla-4u" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white" alt="Follow on GitHub" />
  </a>
</p>

<p align="center">
  Built with care by <strong>Abdullah</strong> ❤️
</p>

<p align="center">
  <a href="https://cinescope-hub.vercel.app/" target="_blank" rel="noopener noreferrer">Live Demo</a> ·
  <a href="https://github.com/Abdulla-4u/frontend-projects" target="_blank" rel="noopener noreferrer">Repository</a>
</p>
