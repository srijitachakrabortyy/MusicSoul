import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CHARACTERS } from '../src/data/characters.js';
import { BADGES } from '../src/data/badges.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'data', 'db.json');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Helper to read database
function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      return { leaderboard: [], userMatches: [] };
    }
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading db:', err);
    return { leaderboard: [], userMatches: [] };
  }
}

// Helper to write database
function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing db:', err);
  }
}

// --- API ENDPOINTS ---

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'MusicSoul API', timestamp: new Date().toISOString() });
});

// GET /api/characters - Fetch all movie characters
app.get('/api/characters', (req, res) => {
  const { origin } = req.query;
  let result = CHARACTERS;
  if (origin && origin !== 'All') {
    result = CHARACTERS.filter(c => c.origin.toLowerCase() === origin.toLowerCase());
  }
  res.json({ success: true, count: result.length, characters: result });
});

// GET /api/characters/:id - Fetch single character by ID
app.get('/api/characters/:id', (req, res) => {
  const char = CHARACTERS.find(c => c.id === req.params.id);
  if (!char) {
    return res.status(404).json({ success: false, error: 'Character not found' });
  }
  res.json({ success: true, character: char });
});

// GET /api/badges - Fetch all badges
app.get('/api/badges', (req, res) => {
  res.json({ success: true, count: BADGES.length, badges: BADGES });
});

// GET /api/leaderboard - Fetch leaderboard rankings
app.get('/api/leaderboard', (req, res) => {
  const db = readDb();
  // Sort descending by score
  const sorted = [...db.leaderboard].sort((a, b) => b.score - a.score);
  // Reassign rank numbers
  const ranked = sorted.map((item, index) => ({
    ...item,
    rank: index + 1
  }));

  res.json({ success: true, leaderboard: ranked });
});

// POST /api/leaderboard - Add new score to leaderboard
app.post('/api/leaderboard', (req, res) => {
  const { username, topMatch, score, badges, icon } = req.body;

  if (!username || !topMatch || score === undefined) {
    return res.status(400).json({ success: false, error: 'Username, topMatch, and score are required' });
  }

  const db = readDb();
  const newItem = {
    id: `lb-${Date.now()}`,
    username: username.trim(),
    icon: icon || 'Music',
    topMatch,
    score: Number(score),
    badges: Number(badges) || 1,
    createdAt: new Date().toISOString()
  };

  db.leaderboard.push(newItem);
  
  // Keep top 20
  db.leaderboard.sort((a, b) => b.score - a.score);
  db.leaderboard = db.leaderboard.slice(0, 20);

  writeDb(db);

  // Return updated ranked list
  const ranked = db.leaderboard.map((item, index) => ({
    ...item,
    rank: index + 1
  }));

  res.json({ success: true, message: 'Score submitted successfully!', leaderboard: ranked, entry: newItem });
});

// POST /api/match - Calculate character match percentage & save match history
app.post('/api/match', (req, res) => {
  const { answers, username } = req.body; // answers = { energy, vibe, movie, instrument }

  if (!answers) {
    return res.status(400).json({ success: false, error: 'Quiz answers are required' });
  }

  const selectedTags = Object.values(answers);

  // Match scoring engine
  let bestChar = CHARACTERS[0];
  let maxScore = -1;

  CHARACTERS.forEach(char => {
    let score = 0;
    selectedTags.forEach(tag => {
      if (char.matchTags.includes(tag)) score += 3;
    });

    if (score > maxScore) {
      maxScore = score;
      bestChar = char;
    }
  });

  const matchPercentage = Math.floor(Math.random() * 8) + 91; // 91% - 98%
  const unlockedBadges = ['soul-seeker'];
  if (matchPercentage >= 95) unlockedBadges.push('perfect-harmony');

  // Save match record in database
  const db = readDb();
  const matchRecord = {
    id: `match-${Date.now()}`,
    username: username || 'Anonymous Soul',
    characterId: bestChar.id,
    characterName: bestChar.name,
    matchPercentage,
    answers,
    timestamp: new Date().toISOString()
  };

  db.userMatches = db.userMatches || [];
  db.userMatches.push(matchRecord);
  writeDb(db);

  res.json({
    success: true,
    matchedCharacter: bestChar,
    matchPercentage,
    unlockedBadges,
    matchRecord
  });
});

if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`🚀 MusicSoul Backend Server running at http://127.0.0.1:${PORT}`);
  });
}

export default app;
