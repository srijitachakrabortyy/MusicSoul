import React, { useState } from 'react';
import CharacterCard from './CharacterCard';
import { CHARACTERS } from '../data/characters';
import { Search } from 'lucide-react';

export default function CharacterSection({ playingTrackId, setPlayingTrackId, onMatchClick }) {
  const [selectedOrigin, setSelectedOrigin] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const origins = ['All', 'Bollywood', 'Hollywood', 'Anime', 'Cyberpunk', 'Sci-Fi'];

  const filteredCharacters = CHARACTERS.filter(char => {
    const matchesOrigin = selectedOrigin === 'All' || char.origin === selectedOrigin;
    const matchesSearch = char.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          char.archetype.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          char.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesOrigin && matchesSearch;
  });

  return (
    <section id="characters" style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '5rem 1.5rem',
      position: 'relative',
      zIndex: 10
    }}>
      {/* Section Header matching Image 2 */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <h2 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          color: '#ffffff',
          marginBottom: '0.75rem'
        }}>
          Meet Your <span className="text-gradient-green">Matches</span>
        </h2>
        <p style={{
          fontSize: '1.1rem',
          color: 'var(--text-muted)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Each character embodies a unique musical personality. Which one resonates with your soul?
        </p>

        {/* Filter Controls & Search */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem',
          marginTop: '2.25rem'
        }}>
          {/* Origin Tabs */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.5rem',
            backgroundColor: 'rgba(18, 24, 38, 0.6)',
            padding: '0.35rem',
            borderRadius: '9999px',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            {origins.map(origin => (
              <button
                key={origin}
                onClick={() => setSelectedOrigin(origin)}
                style={{
                  background: selectedOrigin === origin ? '#22c55e' : 'transparent',
                  color: selectedOrigin === origin ? '#000000' : 'var(--text-muted)',
                  fontWeight: selectedOrigin === origin ? '700' : '500',
                  fontSize: '0.85rem',
                  padding: '0.45rem 1.1rem',
                  borderRadius: '9999px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease'
                }}
              >
                {origin}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '320px'
          }}>
            <Search size={16} color="var(--text-muted)" style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)'
            }} />
            <input
              type="text"
              placeholder="Search by character or vibe..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 1rem 0.5rem 2.5rem',
                borderRadius: '9999px',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#fff',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>
        </div>
      </div>

      {/* Grid of Character Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem'
      }}>
        {filteredCharacters.map(character => (
          <CharacterCard
            key={character.id}
            character={character}
            playingTrackId={playingTrackId}
            setPlayingTrackId={setPlayingTrackId}
            onMatchClick={onMatchClick}
          />
        ))}
      </div>
    </section>
  );
}
