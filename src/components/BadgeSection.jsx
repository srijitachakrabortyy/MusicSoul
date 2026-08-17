import React, { useState } from 'react';
import { BADGES } from '../data/badges';
import { Music, Headphones, Globe, Sparkles, Crown, Flame, Lock, CheckCircle2, X, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BadgeSection({ userBadges = [], onOpenQuiz }) {
  const [selectedBadge, setSelectedBadge] = useState(null);

  const getBadgeIcon = (iconName, size = 28) => {
    switch (iconName) {
      case 'Headphones': return <Headphones size={size} />;
      case 'Globe': return <Globe size={size} />;
      case 'Sparkles': return <Sparkles size={size} />;
      case 'Crown': return <Crown size={size} />;
      case 'Flame': return <Flame size={size} />;
      case 'Music': default: return <Music size={size} />;
    }
  };

  const getGlowStyle = (colorTheme, isUnlocked) => {
    if (!isUnlocked) return '1px solid rgba(255, 255, 255, 0.08)';

    switch (colorTheme) {
      case 'green': return '1px solid rgba(34, 197, 94, 0.4)';
      case 'purple': return '1px solid rgba(168, 85, 247, 0.4)';
      case 'amber': return '1px solid rgba(245, 158, 11, 0.5)';
      default: return '1px solid rgba(255, 255, 255, 0.15)';
    }
  };

  const getShadowStyle = (colorTheme, isUnlocked) => {
    if (!isUnlocked) return 'none';

    switch (colorTheme) {
      case 'green': return '0 0 25px -5px rgba(34, 197, 94, 0.35)';
      case 'purple': return '0 0 25px -5px rgba(168, 85, 247, 0.35)';
      case 'amber': return '0 0 30px -3px rgba(245, 158, 11, 0.4)';
      default: return '0 0 15px rgba(255, 255, 255, 0.1)';
    }
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'LEGENDARY': return '#f59e0b';
      case 'EPIC': return '#a855f7';
      case 'RARE': return '#22c55e';
      case 'COMMON': default: return '#94a3b8';
    }
  };

  const handleBadgeClick = (badge, isUnlocked) => {
    setSelectedBadge({ ...badge, isUnlocked });
    if (isUnlocked) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (e) {}
    }
  };

  return (
    <section id="badges" style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '5rem 1.5rem',
      position: 'relative',
      zIndex: 10
    }}>
      {/* Header matching Image 3 */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <h2 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          color: '#ffffff',
          marginBottom: '0.75rem'
        }}>
          Earn <span className="text-gradient-amber">Badges</span>
        </h2>
        <p style={{
          fontSize: '1.1rem',
          color: 'var(--text-muted)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          Unlock achievements as you explore your musical identity. Click any badge to view progress.
        </p>
      </div>

      {/* Grid of Badges matching Image 3 (Now Clickable!) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '1.75rem'
      }}>
        {BADGES.map((badge) => {
          const isUnlocked = badge.unlockedDefault || userBadges.includes(badge.id);

          return (
            <div
              key={badge.id}
              onClick={() => handleBadgeClick(badge, isUnlocked)}
              className="glass-panel"
              style={{
                padding: '2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                border: getGlowStyle(badge.colorTheme, isUnlocked),
                boxShadow: getShadowStyle(badge.colorTheme, isUnlocked),
                position: 'relative',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                opacity: isUnlocked ? 1 : 0.75
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                e.currentTarget.style.borderColor = getRarityColor(badge.rarity);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1.00)';
                e.currentTarget.style.border = getGlowStyle(badge.colorTheme, isUnlocked);
              }}
            >
              {/* Badge Lock/Unlock indicator pill */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: isUnlocked ? getRarityColor(badge.rarity) : 'var(--text-dim)'
              }}>
                {isUnlocked ? <CheckCircle2 size={15} /> : <Lock size={15} />}
              </div>

              {/* Badge Icon */}
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                backgroundColor: isUnlocked ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isUnlocked ? getRarityColor(badge.rarity) : '#64748b',
                marginBottom: '1.25rem',
                boxShadow: isUnlocked ? `0 0 20px ${getRarityColor(badge.rarity)}44` : 'none',
                transition: 'transform 0.3s ease'
              }}>
                {getBadgeIcon(badge.icon)}
              </div>

              {/* Title */}
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '0.4rem'
              }}>
                {badge.title}
              </h3>

              {/* Description */}
              <p style={{
                fontSize: '0.88rem',
                color: 'var(--text-muted)',
                marginBottom: '1.25rem',
                lineHeight: 1.4
              }}>
                {badge.description}
              </p>

              {/* Rarity Pill matching Image 3 */}
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.1em',
                color: getRarityColor(badge.rarity),
                textTransform: 'uppercase',
                marginTop: 'auto'
              }}>
                {badge.rarity}
              </span>
            </div>
          );
        })}
      </div>

      {/* Clicked Badge Details Modal */}
      {selectedBadge && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 110,
          backgroundColor: 'rgba(5, 7, 12, 0.85)',
          backdropFilter: 'blur(18px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          animation: 'fadeIn 0.25s ease-out'
        }}>
          <div className="glass-panel" style={{
            maxWidth: '480px',
            width: '100%',
            padding: '2.5rem',
            position: 'relative',
            borderRadius: '24px',
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            border: `1px solid ${getRarityColor(selectedBadge.rarity)}`,
            boxShadow: `0 0 40px ${getRarityColor(selectedBadge.rarity)}33`,
            textAlign: 'center'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedBadge(null)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text-muted)',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>

            {/* Glowing Big Icon */}
            <div style={{
              width: '84px',
              height: '84px',
              borderRadius: '24px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              border: `1px solid ${getRarityColor(selectedBadge.rarity)}`,
              color: getRarityColor(selectedBadge.rarity),
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto',
              boxShadow: `0 0 30px ${getRarityColor(selectedBadge.rarity)}55`
            }}>
              {getBadgeIcon(selectedBadge.icon, 40)}
            </div>

            {/* Badge Title */}
            <h3 style={{
              fontSize: '1.6rem',
              fontWeight: 800,
              color: '#ffffff',
              marginBottom: '0.25rem'
            }}>
              {selectedBadge.title}
            </h3>

            {/* Rarity Pill */}
            <span style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: getRarityColor(selectedBadge.rarity),
              backgroundColor: `${getRarityColor(selectedBadge.rarity)}22`,
              border: `1px solid ${getRarityColor(selectedBadge.rarity)}55`,
              padding: '0.25rem 0.85rem',
              borderRadius: '9999px',
              marginBottom: '1rem',
              textTransform: 'uppercase'
            }}>
              {selectedBadge.rarity} BADGE
            </span>

            {/* Description */}
            <p style={{
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              lineHeight: 1.5,
              marginBottom: '1.5rem'
            }}>
              {selectedBadge.description}
            </p>

            {/* Progress Bar Container */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '14px',
              padding: '1rem',
              marginBottom: '1.5rem',
              textAlign: 'left'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
                fontWeight: 600,
                marginBottom: '0.5rem'
              }}>
                <span>UNLOCK PROGRESS</span>
                <span style={{ color: getRarityColor(selectedBadge.rarity) }}>
                  {selectedBadge.isUnlocked ? 'UNLOCKED 100%' : `${selectedBadge.progress} / ${selectedBadge.totalRequired}`}
                </span>
              </div>

              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '9999px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: selectedBadge.isUnlocked ? '100%' : `${Math.round((selectedBadge.progress / selectedBadge.totalRequired) * 100)}%`,
                  backgroundColor: getRarityColor(selectedBadge.rarity),
                  boxShadow: `0 0 10px ${getRarityColor(selectedBadge.rarity)}`,
                  transition: 'width 0.4s ease'
                }} />
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={() => {
                setSelectedBadge(null);
                if (onOpenQuiz) onOpenQuiz();
              }}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>Take Quiz to Unlock More Badges</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
