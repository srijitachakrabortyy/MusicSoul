# 🎵 MusicSoul

> Discover your musical alter-ego! **MusicSoul** is an interactive full-stack web application that connects users with iconic musical and cinematic characters based on their personality, energy, and rhythm preferences.

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live_Demo-black?style=for-the-badge&logo=vercel)](https://music-soul-murex.vercel.app)
**Live Demo:** [https://music-soul-murex.vercel.app](https://music-soul-murex.vercel.app)

---

## 🌟 Overview

**MusicSoul** brings music and cinema together into an immersive, gamified experience. Users can explore legendary characters from Hollywood and Bollywood musical cinema, listen to thematic audio previews powered by Web Audio API visualizers, take an interactive personality match quiz, earn unlockable badges, and compete on a live global leaderboard.

---

## ✨ Features

- 🎧 **Interactive Audio Player & Synthesizer**: Custom Web Audio engine generating dynamic soundscapes and responsive background visualizer animations.
- 🎭 **Character Showcase**: Explore curated profiles of musical character archetypes complete with origins, genres, instruments, top quotes, and audio tracks.
- 🧩 **Personality Match Quiz**: Multi-step interactive quiz scoring musical energy, vibe, movie preferences, and instruments to compute compatibility percentages.
- 🏅 **Gamification & Badges**: Unlock achievement badges (e.g., *Soul Seeker*, *Perfect Harmony*, *Rhythm Master*) as you interact with the platform.
- 🏆 **Live Leaderboard**: Real-time ranking system backed by an Express REST API to record high scores and top character matches.
- 🎨 **Luminous Dark UI**: Modern responsive design featuring sleek neon aesthetics, glassmorphism, dynamic equalizers, and micro-interactions.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: Modern Vanilla CSS (Custom Design System, Glassmorphism, CSS Animations)
- **Audio & Animations**: Web Audio API (Synthesizer & Visualizer), `canvas-confetti`
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend & Storage
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js v5](https://expressjs.com/)
- **CORS**: Enforces cross-origin resource sharing for local dev
- **Database**: File-backed JSON Storage (`server/data/db.json`)

---

## 📁 Project Structure

```
MusicSoul/
├── index.html              # HTML entry point
├── package.json            # Project dependencies and scripts
├── vite.config.js          # Vite configuration
├── server/                 # Express backend API
│   ├── server.js           # Server routes & business logic
│   └── data/
│       └── db.json         # Persistent JSON database for leaderboard & match history
├── src/                    # React frontend source
│   ├── App.jsx             # Main App layout & state orchestrator
│   ├── index.css           # Global design system & custom styles
│   ├── main.jsx            # React root mount
│   ├── components/         # React UI components
│   │   ├── AudioPlayerDrawer.jsx  # Floating bottom audio player
│   │   ├── AudioVisualizer.jsx   # Canvas-based background audio visualizer
│   │   ├── BadgeSection.jsx      # Badges & achievements display
│   │   ├── CharacterCard.jsx     # Individual character card component
│   │   ├── CharacterSection.jsx  # Filterable character grid
│   │   ├── Footer.jsx            # Application footer
│   │   ├── HeroSection.jsx       # Hero banner with call-to-action
│   │   ├── LeaderboardSection.jsx# Live ranking board component
│   │   ├── Navbar.jsx            # Top navigation bar
│   │   └── QuizModal.jsx         # Interactive match quiz modal
│   ├── data/               # Static dataset definitions
│   │   ├── badges.js         # Badge metadata
│   │   ├── characters.js     # Character profiles & audio tracks
│   │   └── leaderboard.js    # Default leaderboard seed data
│   ├── services/
│   │   └── api.js            # Frontend API client service
│   └── utils/
│       └── audioEngine.js    # Web Audio API synthesizer engine
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js** (v16 or higher) and **npm** installed on your system.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd MusicSoul
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. **Start the Express API Backend**:
   ```bash
   npm run server
   ```
   The backend server will run on `http://127.0.0.1:3001`.

2. **Start the Frontend Development Server** (in a separate terminal):
   ```bash
   npm run dev
   ```
   Open the printed local URL (typically `http://localhost:5173`) in your web browser.

---

## 📡 API Endpoints Reference

The backend server exposes the following REST API endpoints under `/api`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check endpoint returning server status |
| `GET` | `/api/characters` | Returns all character profiles (supports `?origin=` filter) |
| `GET` | `/api/characters/:id` | Returns details for a specific character by ID |
| `GET` | `/api/badges` | Returns all available achievement badges |
| `GET` | `/api/leaderboard` | Fetches current leaderboard rankings sorted by score |
| `POST` | `/api/leaderboard` | Submits a user's match score and updates rankings |
| `POST` | `/api/match` | Computes character match percentage based on quiz answers |

---

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Launches Vite dev server for the React frontend.
- `npm run server`: Runs the Express backend API.
- `npm run build`: Bundles the app for production.
- `npm run preview`: Previews the production build locally.
- `npm run lint`: Runs ESLint check across project files.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
