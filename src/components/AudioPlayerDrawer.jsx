import React from 'react';
import { Pause, Volume2, Music, X } from 'lucide-react';
import { stopAudio } from '../utils/audioEngine';
import { CHARACTERS } from '../data/characters';

export default function AudioPlayerDrawer({ playingTrackId, setPlayingTrackId }) {
  if (!playingTrackId) return null;

  // Find track and character
  let currentTrack = null;
  let currentCharacter = null;

  for (const char of CHARACTERS) {
    const found = char.topTracks.find(t => t.id === playingTrackId);
    if (found) {
      currentTrack = found;
      currentCharacter = char;
      break;
    }
  }

  if (!currentTrack) return null;

  const handleStop = () => {
    stopAudio();
    setPlayingTrackId(null);
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 90,
      width: 'calc(100% - 3rem)',
      maxWidth: '650px',
      backgroundColor: 'rgba(11, 15, 23, 0.92)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(34, 197, 94, 0.4)',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.7), 0 0 20px rgba(34, 197, 94, 0.25)',
      borderRadius: '20px',
      padding: '0.85rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      animation: 'fadeIn 0.3s ease-out'
    }}>
      {/* Track & Character Info */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.85rem',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'relative',
          width: '42px',
          height: '42px',
          borderRadius: '10px',
          overflow: 'hidden',
          flexShrink: 0
        }}>
          <img
            src={currentCharacter.avatar}
            alt={currentCharacter.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ overflow: 'hidden' }}>
          <div style={{
            fontSize: '0.95rem',
            fontWeight: 700,
            color: '#ffffff',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {currentTrack.title}
          </div>
          <div style={{
            fontSize: '0.78rem',
            color: '#22c55e',
            fontWeight: 600
          }}>
            {currentCharacter.name} • Anthem Preview
          </div>
        </div>
      </div>

      {/* Animated Equalizer Waveform & Controls */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        flexShrink: 0
      }}>
        {/* Equalizer Graphic */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '3px',
          height: '18px'
        }}>
          <div className="equalizer-bar" style={{ animationDelay: '0s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.2s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.4s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.1s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.3s' }}></div>
        </div>

        {/* Pause/Stop Button */}
        <button
          onClick={handleStop}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: '#22c55e',
            border: 'none',
            color: '#000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 15px rgba(34, 197, 94, 0.5)'
          }}
        >
          <Pause size={18} fill="#000000" />
        </button>

        {/* Close Drawer Button */}
        <button
          onClick={handleStop}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
