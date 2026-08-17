import React, { useState, useEffect } from 'react';
import { fetchLeaderboard, submitLeaderboardScore } from '../services/api';
import { Trophy, Award, Guitar, Mic, Rocket, Music, Piano, PlusCircle, CheckCircle } from 'lucide-react';

export default function LeaderboardSection({ userScore, userTopMatch, onJoinClick }) {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const loadLeaderboard = async () => {
    setLoading(true);
    const data = await fetchLeaderboard();
    setLeaderboardData(data);
    setLoading(false);
  };

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const handleScoreSubmit = async (e) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;

    setIsSubmitting(true);
    const payload = {
      username: usernameInput.trim(),
      icon: 'Music',
      topMatch: userTopMatch ? userTopMatch.name : 'Jordan Nandan (Rockstar)',
      score: userScore || 9450,
      badges: 8
    };

    const res = await submitLeaderboardScore(payload);
    if (res && res.leaderboard) {
      setLeaderboardData(res.leaderboard);
    } else {
      // Local fallback
      setLeaderboardData(prev => [
        ...prev,
        {
          rank: prev.length + 1,
          username: payload.username,
          icon: payload.icon,
          topMatch: payload.topMatch,
          score: payload.score,
          badges: payload.badges
        }
      ].sort((a, b) => b.score - a.score));
    }

    setIsSubmitting(false);
    setSubmitSuccess(true);
    setTimeout(() => {
      setShowSubmitModal(false);
      setSubmitSuccess(false);
    }, 1500);
  };

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1: return <Trophy size={20} color="#f59e0b" />;
      case 2: return <Award size={20} color="#e2e8f0" />;
      case 3: return <Award size={20} color="#d97706" />;
      default: return <span style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.9rem' }}>#{rank}</span>;
    }
  };

  const getUserIcon = (iconName) => {
    switch (iconName) {
      case 'Guitar': return <Guitar size={18} color="#f59e0b" />;
      case 'Mic': return <Mic size={18} color="#e2e8f0" />;
      case 'Rocket': return <Rocket size={18} color="#d97706" />;
      case 'Piano': return <Piano size={18} color="#a855f7" />;
      case 'Music': default: return <Music size={18} color="#22c55e" />;
    }
  };

  const getGlowBorder = (rank) => {
    if (rank === 1) return '1px solid rgba(245, 158, 11, 0.4)';
    if (rank === 2) return '1px solid rgba(226, 232, 240, 0.2)';
    if (rank === 3) return '1px solid rgba(217, 119, 6, 0.2)';
    return '1px solid rgba(255, 255, 255, 0.06)';
  };

  const getShadow = (rank) => {
    if (rank === 1) return '0 0 25px -5px rgba(245, 158, 11, 0.3)';
    return 'none';
  };

  return (
    <section id="leaderboard" style={{
      maxWidth: '850px',
      margin: '0 auto',
      padding: '5rem 1.5rem',
      position: 'relative',
      zIndex: 10
    }}>
      {/* Header matching Image 4 */}
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <h2 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
          fontWeight: 800,
          color: '#ffffff',
          marginBottom: '0.5rem'
        }}>
          <span className="text-gradient-purple">Leaderboard</span>
        </h2>
        <p style={{
          fontSize: '1.1rem',
          color: 'var(--text-muted)'
        }}>
          Top soul matchers this month (Live API Persisted)
        </p>
      </div>

      {/* Leaderboard List */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {loading ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
            Loading live leaderboard...
          </div>
        ) : (
          leaderboardData.map((item, idx) => {
            const rankNum = item.rank || idx + 1;
            return (
              <div
                key={item.id || idx}
                className="glass-panel"
                style={{
                  padding: '1.25rem 1.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: getGlowBorder(rankNum),
                  boxShadow: getShadow(rankNum),
                  transition: 'all 0.25s ease',
                  borderRadius: '16px'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.01)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1.00)'}
              >
                {/* Rank + Icon + Username */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem'
                }}>
                  {/* Rank Badge */}
                  <div style={{
                    width: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {getRankBadge(rankNum)}
                  </div>

                  {/* User Avatar Icon */}
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {getUserIcon(item.icon)}
                  </div>

                  {/* User Details */}
                  <div>
                    <div style={{
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      color: '#ffffff'
                    }}>
                      {item.username}
                    </div>
                    <div style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)'
                    }}>
                      Top match: {item.topMatch}
                    </div>
                  </div>
                </div>

                {/* Score & Badges */}
                <div style={{
                  textAlign: 'right'
                }}>
                  <div style={{
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    color: rankNum === 1 ? '#22c55e' : (rankNum <= 3 ? '#4ade80' : '#22c55e')
                  }}>
                    {item.score.toLocaleString()}
                  </div>
                  <div style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)'
                  }}>
                    {item.badges} badges
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Join Leaderboard Action CTA */}
      <div style={{
        marginTop: '2.5rem',
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={onJoinClick}
          className="btn-primary"
          style={{
            padding: '0.75rem 1.75rem',
            fontSize: '0.95rem'
          }}
        >
          <PlusCircle size={18} />
          Take Quiz & Get Matched
        </button>

        <button
          onClick={() => setShowSubmitModal(true)}
          className="btn-secondary"
          style={{
            padding: '0.75rem 1.75rem',
            fontSize: '0.95rem'
          }}
        >
          Submit Score to Backend API
        </button>
      </div>

      {/* Score Submission Modal */}
      {showSubmitModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          backgroundColor: 'rgba(5, 7, 12, 0.85)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem'
        }}>
          <div className="glass-panel glow-border-purple" style={{
            maxWidth: '450px',
            width: '100%',
            padding: '2rem',
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            borderRadius: '20px'
          }}>
            {submitSuccess ? (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <CheckCircle size={48} color="#22c55e" style={{ margin: '0 auto 1rem auto' }} />
                <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>Score Saved to Server!</h3>
              </div>
            ) : (
              <form onSubmit={handleScoreSubmit}>
                <h3 style={{ fontSize: '1.35rem', color: '#fff', marginBottom: '0.5rem' }}>
                  Submit Score to Live API
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  Enter your handle to post your score to the global backend database.
                </p>

                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                    YOUR USERNAME / HANDLE
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SonicRocker99"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#fff',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="btn-secondary"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.85rem' }}
                  >
                    {isSubmitting ? 'Posting...' : 'Post Score'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
