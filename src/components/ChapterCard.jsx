import { ArrowRight, BookOpen, Eye, Laptop, LockKeyhole, ShieldCheck, Target, Unlock } from 'lucide-react';
import { isChapterUnlocked } from '../utils.js';

const icons = [ShieldCheck, Eye, LockKeyhole, Laptop, Target];

export default function ChapterCard({ chapter, onOpen, unlockedMissionId = 1, reviewedIds = [] }) {
  const Icon = icons[chapter.id - 1];
  const unlocked = isChapterUnlocked(chapter, unlockedMissionId);
  const reviewedCount = chapter.missions.filter((mission) => reviewedIds.includes(mission.id)).length;

  return (
    <article className={`chapter-card${unlocked ? '' : ' chapter-card--locked'}`} style={{ '--accent': chapter.color }}>
      <div className="chapter-card-top">
        <span className="chapter-index">{String(chapter.id).padStart(2, '0')}</span>
        <span className="chapter-topic">{chapter.topic}</span>
      </div>
      <div className="chapter-art"><Icon size={44} strokeWidth={1.35} /></div>
      <h3>{chapter.title}</h3>
      <p>{chapter.tagline}</p>
      <div className="chapter-meta">
        <span><BookOpen size={14} /> {reviewedCount}/3 ukázky</span>
        <span>{unlocked ? <Unlock size={14} /> : <LockKeyhole size={14} />}{unlocked ? 'Odemčeno' : 'Zamčeno'}</span>
      </div>
      <button className="chapter-open" onClick={() => onOpen(chapter.id)}>
        {unlocked ? 'Zobrazit mise' : 'Zobrazit požadavky'} <ArrowRight size={17} />
      </button>
    </article>
  );
}
