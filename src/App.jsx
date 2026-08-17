import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CharacterSection from './components/CharacterSection';
import BadgeSection from './components/BadgeSection';
import LeaderboardSection from './components/LeaderboardSection';
import Footer from './components/Footer';
import QuizModal from './components/QuizModal';
import AudioPlayerDrawer from './components/AudioPlayerDrawer';
import AudioVisualizer from './components/AudioVisualizer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [playingTrackId, setPlayingTrackId] = useState(null);
  const [userBadges, setUserBadges] = useState(['soul-seeker']);
  const [userTopMatch, setUserTopMatch] = useState(null);

  const handleOpenQuiz = () => {
    setIsQuizOpen(true);
  };

  const handleExploreCharacters = () => {
    const el = document.getElementById('characters');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMatchWithCharacter = (character) => {
    setIsQuizOpen(true);
  };

  const handleCompleteQuizMatch = (character, percent) => {
    setUserTopMatch(character);
    // Unlock badges if criteria met
    const newBadges = [...userBadges];
    if (!newBadges.includes('soul-seeker')) newBadges.push('soul-seeker');
    if (percent >= 95 && !newBadges.includes('perfect-harmony')) {
      newBadges.push('perfect-harmony');
    }
    setUserBadges(newBadges);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#07090e' }}>
      {/* Background Interactive Equalizer Canvas Visualizer */}
      <AudioVisualizer isPlaying={!!playingTrackId} />

      {/* Header Bar */}
      <Navbar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenQuiz={handleOpenQuiz}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <HeroSection 
          onOpenQuiz={handleOpenQuiz}
          onExploreCharacters={handleExploreCharacters}
        />

        {/* Character Showcase ("Meet Your Matches") */}
        <CharacterSection 
          playingTrackId={playingTrackId}
          setPlayingTrackId={setPlayingTrackId}
          onMatchClick={handleMatchWithCharacter}
        />

        {/* Badges Section ("Earn Badges") */}
        <BadgeSection 
          userBadges={userBadges}
          onOpenQuiz={handleOpenQuiz}
        />

        {/* Leaderboard Section */}
        <LeaderboardSection 
          onJoinClick={handleOpenQuiz}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Quiz Modal */}
      <QuizModal 
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onCompleteMatch={handleCompleteQuizMatch}
        setPlayingTrackId={setPlayingTrackId}
      />

      {/* Bottom Floating Music Player Bar */}
      <AudioPlayerDrawer 
        playingTrackId={playingTrackId}
        setPlayingTrackId={setPlayingTrackId}
      />
    </div>
  );
}
