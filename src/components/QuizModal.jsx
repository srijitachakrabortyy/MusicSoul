import React, { useState } from 'react';
import { X, Sparkles, Check, Play, RefreshCw, Trophy, Share2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CHARACTERS } from '../data/characters';
import { playAudioTrack, stopAudio } from '../utils/audioEngine';

export default function QuizModal({ isOpen, onClose, onCompleteMatch, setPlayingTrackId }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    energy: '',
    vibe: '',
    movie: '',
    instrument: ''
  });
  const [matchedCharacter, setMatchedCharacter] = useState(null);
  const [matchPercentage, setMatchPercentage] = useState(0);
  const [usernameInput, setUsernameInput] = useState('');
  const [submittedToLeaderboard, setSubmittedToLeaderboard] = useState(false);

  if (!isOpen) return null;

  const questions = [
    {
      key: 'energy',
      title: 'Select your preferred sound energy level:',
      options: [
        { label: 'High-Octane & Rebellious', tag: 'rock' },
        { label: 'Cosmic, Atmospheric & Spacey', tag: 'space' },
        { label: 'Dark, Orchestral & Majestic', tag: 'dark' },
        { label: 'Serene, Ethereal & Melancholic', tag: 'lofi' },
        { label: 'Hypnotic Synth & Electronic Bass', tag: 'cyberpunk' }
      ]
    },
    {
      key: 'vibe',
      title: 'What vibe defines your favorite late-night playlist?',
      options: [
        { label: 'Fierce Anthems & Stadium Chants', tag: 'energetic' },
        { label: 'Floating through Star Fields', tag: 'ambient' },
        { label: 'Calculated Classical Masterpieces', tag: 'orchestral' },
        { label: 'Soft Rainy Window Memories', tag: 'gentle' },
        { label: 'Heavy Neon Basslines in the Rain', tag: 'bass' }
      ]
    },
    {
      key: 'movie',
      title: 'Which movie setting feels like your home?',
      options: [
        { label: 'Bollywood Rebel Concerts & Drama', tag: 'bollywood' },
        { label: 'Interstellar Deep Space Expeditions', tag: 'sci-fi' },
        { label: 'Gothic Castles & Dark Kingdoms', tag: 'epic' },
        { label: 'Tokyo Twilight Anime Alleyways', tag: 'anime' },
        { label: 'Futuristic Cyberpunk Metropolis', tag: 'cyberpunk' }
      ]
    },
    {
      key: 'instrument',
      title: 'Choose the lead instrument of your soul:',
      options: [
        { label: 'Overdriven Electric Guitar', tag: 'guitar' },
        { label: 'Analog Synthesizer & Oscillators', tag: 'synthwave' },
        { label: 'Dramatic Minor Cello & Brass', tag: 'classical' },
        { label: 'Gentle Grand Piano', tag: 'piano' },
        { label: 'Sub-Bass Synthesizer Drops', tag: 'techno' }
      ]
    }
  ];

  const handleSelectOption = (key, tag) => {
    const newAnswers = { ...answers, [key]: tag };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers) => {
    const selectedTags = Object.values(finalAnswers);

    // Score each character based on tag overlap
    let bestChar = CHARACTERS[0];
    let maxMatches = -1;

    CHARACTERS.forEach(char => {
      let score = 0;
      selectedTags.forEach(tag => {
        if (char.matchTags.includes(tag)) score += 2;
      });
      // Add slight variance for realism
      if (score > maxMatches) {
        maxMatches = score;
        bestChar = char;
      }
    });

    const percent = Math.floor(Math.random() * 8) + 91; // 91% - 98% match
    setMatchedCharacter(bestChar);
    setMatchPercentage(percent);
    setStep(questions.length);

    // Fire Confetti animation
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore if confetti fails
    }

    if (onCompleteMatch) {
      onCompleteMatch(bestChar, percent);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers({ energy: '', vibe: '', movie: '', instrument: '' });
    setMatchedCharacter(null);
    setSubmittedToLeaderboard(false);
  };

  const handlePlayCharacterTrack = () => {
    if (matchedCharacter && matchedCharacter.topTracks.length > 0) {
      const firstTrack = matchedCharacter.topTracks[0];
      setPlayingTrackId(firstTrack.id);
      playAudioTrack(firstTrack, () => setPlayingTrackId(null));
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      backgroundColor: 'rgba(5, 7, 12, 0.85)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div className="glass-panel glow-border-green" style={{
        maxWidth: '600px',
        width: '100%',
        padding: '2.5rem',
        position: 'relative',
        borderRadius: '24px',
        backgroundColor: 'rgba(15, 23, 42, 0.95)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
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

        {/* Step Progress Bar */}
        {step < questions.length && (
          <div style={{ marginBottom: '2rem' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              marginBottom: '0.5rem',
              fontWeight: 600
            }}>
              <span>QUESTION {step + 1} OF {questions.length}</span>
              <span>{Math.round(((step + 1) / questions.length) * 100)}% COMPLETE</span>
            </div>

            <div style={{
              width: '100%',
              height: '6px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '9999px',
              overflow: 'hidden'
            }}>
              <div style={{
                height: '100%',
                width: `${((step + 1) / questions.length) * 100}%`,
                backgroundColor: '#22c55e',
                boxShadow: '0 0 10px #22c55e',
                transition: 'width 0.3s ease'
              }} />
            </div>
          </div>
        )}

        {/* Question View */}
        {step < questions.length ? (
          <div>
            <h3 style={{
              fontSize: '1.35rem',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '1.5rem',
              lineHeight: 1.3
            }}>
              {questions[step].title}
            </h3>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              {questions[step].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(questions[step].key, opt.tag)}
                  style={{
                    width: '100%',
                    padding: '1rem 1.25rem',
                    textAlign: 'left',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    color: '#e2e8f0',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.12)';
                    e.currentTarget.style.borderColor = 'rgba(34, 197, 94, 0.4)';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.color = '#e2e8f0';
                  }}
                >
                  <span>{opt.label}</span>
                  <Sparkles size={16} color="#22c55e" style={{ opacity: 0.7 }} />
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Match Result Screen */
          <div style={{ textAlign: 'center' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: 'rgba(34, 197, 94, 0.15)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              color: '#4ade80',
              padding: '0.35rem 1rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 700,
              marginBottom: '1rem'
            }}>
              <Sparkles size={14} />
              PERFECT HARMONY FOUND
            </div>

            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: 900,
              color: '#ffffff',
              marginBottom: '0.25rem'
            }}>
              {matchPercentage}% Match!
            </h2>

            <p style={{
              color: 'var(--text-muted)',
              fontSize: '1rem',
              marginBottom: '1.5rem'
            }}>
              Your musical soul resonates with:
            </p>

            {/* Character Card Box */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
              borderRadius: '16px',
              padding: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              textAlign: 'left',
              marginBottom: '1.5rem'
            }}>
              <img
                src={matchedCharacter.avatar}
                alt={matchedCharacter.name}
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '14px',
                  objectFit: 'cover'
                }}
              />

              <div>
                <div style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#22c55e',
                  textTransform: 'uppercase'
                }}>
                  {matchedCharacter.origin} • {matchedCharacter.archetype}
                </div>
                <div style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: '#ffffff'
                }}>
                  {matchedCharacter.name}
                </div>
                <div style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  fontStyle: 'italic',
                  marginTop: '0.2rem'
                }}>
                  {matchedCharacter.quote}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <button
                onClick={handlePlayCharacterTrack}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <Play size={18} />
                Play Anthem Preview
              </button>

              <button
                onClick={handleRestart}
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <RefreshCw size={16} />
                Retake Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
