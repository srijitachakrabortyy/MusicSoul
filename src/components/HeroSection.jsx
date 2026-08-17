import React from 'react';
import { Sparkles, Music, Headphones, Radio } from 'lucide-react';

export default function HeroSection({ onOpenQuiz, onExploreCharacters }) {
  return (
    <section style={{
      position: 'relative',
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '4rem 1.5rem 6rem 1.5rem',
      zIndex: 10,
      overflow: 'hidden'
    }}>
      {/* Background ambient lighting */}
      <div className="ambient-glow pulse-glow" style={{
        top: '20%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '500px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(34, 197, 94, 0.22) 0%, rgba(0, 0, 0, 0) 70%)'
      }} />

      {/* Decorative floating music icons matching Image 1 */}
      <div style={{
        position: 'absolute',
        top: '18%',
        left: '12%',
        opacity: 0.25,
        animation: 'bounce 3s infinite ease-in-out alternate'
      }}>
        <Music size={42} color="#22c55e" />
      </div>

      <div style={{
        position: 'absolute',
        bottom: '22%',
        right: '14%',
        opacity: 0.25,
        animation: 'bounce 4s infinite ease-in-out alternate-reverse'
      }}>
        <Headphones size={48} color="#a855f7" />
      </div>

      <div style={{
        position: 'absolute',
        top: '25%',
        right: '18%',
        opacity: 0.3,
        animation: 'pulseGlow 2.5s infinite ease-in-out'
      }}>
        <Sparkles size={32} color="#f59e0b" />
      </div>

      <div style={{
        maxWidth: '850px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Main Title matching Image 1 */}
        <h1 style={{
          fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          marginBottom: '1rem'
        }}>
          <span className="text-gradient-green" style={{
            filter: 'drop-shadow(0 0 35px rgba(34, 197, 94, 0.4))'
          }}>
            Music
          </span>
          <span style={{ color: '#ffffff' }}>Soul</span>
        </h1>

        {/* Sub-headline badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.75rem',
          color: 'var(--text-muted)',
          fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
          fontWeight: 700,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: '1.75rem'
        }}>
          <span>CHARACTER</span>
          <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>×</span>
          <span>MUSIC</span>
          <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>×</span>
          <span>MATCH</span>
        </div>

        {/* Description text matching Image 1 */}
        <p style={{
          fontSize: 'clamp(1.05rem, 2.2vw, 1.3rem)',
          color: 'var(--text-muted)',
          maxWidth: '640px',
          margin: '0 auto 2.75rem auto',
          fontWeight: 400,
          lineHeight: 1.6
        }}>
          Discover which iconic movie character shares your musical soul. Your taste in music reveals more than you think.
        </p>

        {/* Action Buttons matching Image 1 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.25rem',
          flexWrap: 'wrap'
        }}>
          <button 
            onClick={onOpenQuiz}
            className="btn-primary"
            style={{
              padding: '1rem 2.25rem',
              fontSize: '1.1rem'
            }}
          >
            <Sparkles size={20} />
            Find Your Match
          </button>

          <button 
            onClick={onExploreCharacters}
            className="btn-secondary"
            style={{
              padding: '1rem 2.25rem',
              fontSize: '1.1rem'
            }}
          >
            Explore Characters
          </button>
        </div>

        {/* Animated Sound Equalizer bars at bottom of hero */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: '6px',
          height: '24px',
          marginTop: '3.5rem',
          opacity: 0.6
        }}>
          <div className="equalizer-bar" style={{ animationDelay: '0s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.2s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.4s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.1s' }}></div>
          <div className="equalizer-bar" style={{ animationDelay: '0.3s' }}></div>
        </div>
      </div>
    </section>
  );
}
