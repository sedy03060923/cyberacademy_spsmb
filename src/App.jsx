import { useEffect, useMemo, useState } from 'react';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Academy from './pages/Academy.jsx';
import MissionPreview from './pages/MissionPreview.jsx';
import Results from './pages/Results.jsx';
import Achievements from './pages/Achievements.jsx';
import About from './pages/About.jsx';
import { getMissionById, nextUnlockedId } from './utils.js';

const PAGES = new Set(['home', 'academy', 'mission', 'results', 'achievements', 'about']);

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedMissionId, setSelectedMissionId] = useState(1);
  // Schválně jen v paměti komponenty: ukládání postupu patří k pozdějšímu bodu zadání.
  const [reviewedIds, setReviewedIds] = useState([]);

  const unlockedMissionId = useMemo(() => nextUnlockedId(reviewedIds), [reviewedIds]);
  const selected = getMissionById(selectedMissionId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, selectedChapter, selectedMissionId]);

  function navigate(nextPage) {
    if (!PAGES.has(nextPage)) return;
    if (nextPage === 'mission' && selectedMissionId > unlockedMissionId) return;
    setPage(nextPage);
  }

  function openChapter(chapterId) {
    setSelectedChapter(chapterId);
    navigate('academy');
  }

  function openMission(missionId) {
    if (missionId > unlockedMissionId) return;
    const selected = getMissionById(missionId);
    if (!selected) return;
    setSelectedChapter(selected.chapter.id);
    setSelectedMissionId(missionId);
    setPage('mission');
  }

  function finishPreview(missionId) {
    if (missionId !== unlockedMissionId || !getMissionById(missionId)) return;
    setReviewedIds((ids) => ids.includes(missionId) ? ids : [...ids, missionId]);
  }

  const common = { reviewedIds, unlockedMissionId };

  let screen;
  switch (page) {
    case 'academy':
      screen = <Academy {...common} selectedChapter={selectedChapter} onSelectChapter={setSelectedChapter} onOpenMission={openMission} />;
      break;
    case 'mission':
      screen = <MissionPreview {...common} {...selected} navigate={navigate} onOpenMission={openMission} onFinishPreview={finishPreview} />;
      break;
    case 'results': screen = <Results />; break;
    case 'achievements': screen = <Achievements />; break;
    case 'about': screen = <About />; break;
    default: screen = <Home {...common} navigate={navigate} openChapter={openChapter} onOpenMission={openMission} />;
  }

  return <Layout page={page} onNavigate={navigate}>{screen}</Layout>;
}
