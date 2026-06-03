import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useLiveScores } from './hooks/useLiveScores';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GroupsPage from './pages/GroupsPage';
import MatchesPage from './pages/MatchesPage';
import BracketPage from './pages/BracketPage';
import './styles/globals.css';
import './styles/animations.css';
import './styles/tv-focus.css';

function AppContent() {
  const liveScores = useLiveScores();

  return (
    <div className="container">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage liveScores={liveScores} />} />
          <Route path="/grupos" element={<GroupsPage liveScores={liveScores} />} />
          <Route path="/jogos" element={<MatchesPage liveScores={liveScores} />} />
          <Route path="/mata-mata" element={<BracketPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
