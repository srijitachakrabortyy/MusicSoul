import { CHARACTERS } from '../data/characters';
import { INITIAL_LEADERBOARD } from '../data/leaderboard';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export async function fetchCharacters(origin = 'All') {
  try {
    const res = await fetch(`${API_BASE_URL}/characters?origin=${encodeURIComponent(origin)}`);
    if (!res.ok) throw new Error('API server error');
    const data = await res.json();
    return data.characters;
  } catch (err) {
    console.warn('Backend server unavailable, falling back to local characters data');
    if (origin === 'All') return CHARACTERS;
    return CHARACTERS.filter(c => c.origin.toLowerCase() === origin.toLowerCase());
  }
}

export async function fetchLeaderboard() {
  try {
    const res = await fetch(`${API_BASE_URL}/leaderboard`);
    if (!res.ok) throw new Error('API server error');
    const data = await res.json();
    return data.leaderboard;
  } catch (err) {
    console.warn('Backend server unavailable, falling back to local leaderboard data');
    return INITIAL_LEADERBOARD;
  }
}

export async function submitLeaderboardScore(scorePayload) {
  try {
    const res = await fetch(`${API_BASE_URL}/leaderboard`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scorePayload)
    });
    if (!res.ok) throw new Error('API submission error');
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('Backend server unavailable, using local score state');
    return { success: false, fallback: true };
  }
}

export async function calculateQuizMatchAPI(answers, username) {
  try {
    const res = await fetch(`${API_BASE_URL}/match`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers, username })
    });
    if (!res.ok) throw new Error('API match error');
    const data = await res.json();
    return data;
  } catch (err) {
    console.warn('Backend server unavailable, using local calculation engine');
    return null;
  }
}
