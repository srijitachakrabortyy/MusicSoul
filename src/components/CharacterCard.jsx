import React from 'react';
import { Play, Pause, Music, Quote, Sparkles, Film } from 'lucide-react';
import { playAudioTrack, stopAudio } from '../utils/audioEngine';

export default function CharacterCard({ character, playingTrackId, setPlayingTrackId, onMatchClick }) {
  const getGlowClass = (theme) => {
    switch (theme) {
      case 'purple': return 'glow-border-purple';
      case 'amber': return 'glow-border-amber';
      case 'red': return 'glow-border-red';
      case 'green': default: return 'glow-border-green';
    }
  };

  const getPillClass = (theme) => {
    switch (theme) {
      case 'purple': return 'pill-purple';
      case 'amber': return 'pill-amber';
      case 'red': return 'pill-red';
      case 'green': default: return 'pill-green';
    }
  };

  const handlePlayTrack = (track) => {
    if (playingTrackId === track.id) {
      stopAudio();
      setPlayingTrackId(null);
    } else {
      setPlayingTrackId(track.id);
      playAudioTrack(track, () => {
        setPlayingTrackId(null);
      });
    }
  };

  return (
    <div className={`glass-panel-interactive ${getGlowClass(character.colorTheme)}`} style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Top Image Banner Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '240px',
        overflow: 'hidden',
        borderTopLeftRadius: '15px',
        borderTopRightRadius: '15px'
      }}>
        <img 
          src={character.avatar} 
          alt={character.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1.00)'}
        />
        
        {/* Gradient dark overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(18, 24, 38, 0.95) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.6) 100%)'
        }} />

        {/* Origin Pill (Top Right) */}
        <div style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          color: '#e2e8f0',
          fontSize: '0.75rem',
          fontWeight: 600,
          padding: '0.25rem 0.75rem',
          borderRadius: '9999px'
        }}>
          {character.origin}
        </div>

        {/* Archetype Tag (Bottom Left over image) */}
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem'
        }}>
          <span className={`pill-tag ${getPillClass(character.colorTheme)}`}>
            {character.archetype}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        gap: '0.85rem'
      }}>
        {/* Character Title & Movie */}
        <div>
          <h3 style={{
            fontSize: '1.35rem',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
            {character.name}
          </h3>
          {character.movie && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.8rem',
              color: '#22c55e',
              fontWeight: 600,
              marginTop: '0.25rem'
            }}>
              <Film size={12} />
              <span>{character.movie}</span>
            </div>
          )}
        </div>

        {/* Quote */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'flex-start',
          color: 'rgba(255, 255, 255, 0.85)',
          fontSize: '0.88rem',
          fontStyle: 'italic',
          lineHeight: 1.45
        }}>
          <Quote size={15} color="#22c55e" style={{ flexShrink: 0, marginTop: '3px' }} />
          <span>{character.quote}</span>
        </div>

        {/* Personality Traits Chips */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.4rem',
          margin: '0.1rem 0'
        }}>
          {character.tags.map((tag, idx) => (
            <span key={idx} className="pill-tag pill-dark">
              {tag}
            </span>
          ))}
        </div>

        {/* Top Tracks List with Real Preview MP3s */}
        <div style={{
          marginTop: 'auto',
          paddingTop: '0.75rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '0.78rem',
            fontWeight: 600,
            color: 'var(--text-muted)',
            marginBottom: '0.6rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            <Music size={14} color="#22c55e" />
            <span>Official Movie Tracks</span>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem'
          }}>
            {character.topTracks.map(track => {
              const isThisPlaying = playingTrackId === track.id;
              return (
                <div 
                  key={track.id}
                  onClick={() => handlePlayTrack(track)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.45rem 0.65rem',
                    borderRadius: '8px',
                    backgroundColor: isThisPlaying ? 'rgba(34, 197, 94, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                    border: isThisPlaying ? '1px solid rgba(34, 197, 94, 0.4)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isThisPlaying) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.07)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isThisPlaying) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                  }}
                >
                  <div style={{ maxWidth: '82%', overflow: 'hidden' }}>
                    <div style={{
                      fontSize: '0.85rem',
                      color: isThisPlaying ? '#22c55e' : '#ffffff',
                      fontWeight: isThisPlaying ? '600' : '500',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {track.title}
                    </div>
                    {track.artist && (
                      <div style={{
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {track.artist}
                      </div>
                    )}
                  </div>

                  <button style={{
                    background: 'none',
                    border: 'none',
                    color: isThisPlaying ? '#22c55e' : 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center'
                  }}>
                    {isThisPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Test Match Button */}
        <button 
          onClick={() => onMatchClick(character)}
          style={{
            width: '100%',
            marginTop: '0.75rem',
            padding: '0.65rem',
            borderRadius: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.4rem',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.15)';
            e.currentTarget.style.borderColor = 'rgba(34, 197, 94, 0.4)';
            e.currentTarget.style.color = '#22c55e';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.color = '#fff';
          }}
        >
          <Sparkles size={14} />
          Match with {character.name.split(' ')[0]}
        </button>
      </div>
    </div>
  );
}
