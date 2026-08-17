import React from 'react';
import { Music, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      backgroundColor: 'rgba(5, 7, 12, 0.95)',
      padding: '3rem 1.5rem',
      textAlign: 'center',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '1.25rem',
          fontWeight: 800,
          fontFamily: 'var(--font-heading)'
        }}>
          <Music size={20} color="#22c55e" />
          <span style={{ color: '#ffffff' }}>Music</span>
          <span style={{ color: '#ffffff' }}>Soul</span>
        </div>

        <p style={{
          fontSize: '0.9rem',
          color: 'var(--text-muted)'
        }}>
          © 2026 MusicSoul. Your music. Your character. Your soul.
        </p>
      </div>
    </footer>
  );
}
