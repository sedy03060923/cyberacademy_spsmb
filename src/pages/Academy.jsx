import { CheckCircle2, ChevronRight, Clock3, GraduationCap, LockKeyhole, X } from 'lucide-react';
import ChapterCard from '../components/ChapterCard.jsx';
import { PageHeading, ProgressBar } from '../components/Layout.jsx';
import { chapters } from '../data/chapters.js';
import { TOTAL_MISSIONS, isChapterUnlocked } from '../utils.js';

export default function Academy({ selectedChapter, onSelectChapter, onOpenMission, reviewedIds, unlockedMissionId }) {
  const chapter = chapters.find((item) => item.id === selectedChapter);
  const reviewedCount = reviewedIds.length;
  const isUnlocked = chapter && isChapterUnlocked(chapter, unlockedMissionId);

  return (
    <>
      <PageHeading eyebrow="STUDIJNÍ PLÁN" title={<>Tvá <span className="gradient-text">akademie.</span></>} description="Pět kapitol a patnáct misí. Každou další ukázku si zpřístupníš postupně." aside={<span className="count-chip"><GraduationCap size={18} /> 5 KAPITOL · 15 MISÍ</span>} />
      <section className="academy-progress" aria-label="Postup v prototypu">
        <div><small>PROHLÉDNUTÉ UKÁZKY</small><strong>{reviewedCount} <span>/ {TOTAL_MISSIONS}</span></strong></div>
        <div className="academy-progress-right">
          <ProgressBar value={reviewedCount / TOTAL_MISSIONS * 100} />
          <p>Postup se teď neukládá. Opravdové plnění misí a skóre přibudou později.</p>
        </div>
      </section>

      {chapter && (
        <section className="chapter-detail" id="chapter-detail">
          <div className="chapter-detail-heading">
            <div><p className="eyebrow">KAPITOLA {String(chapter.id).padStart(2, '0')}</p><h2>{chapter.title}</h2><p>{chapter.tagline}</p></div>
            <button type="button" className="outline-button" onClick={() => onSelectChapter(null)}><X size={17} /> Zavřít</button>
          </div>
          {!isUnlocked && <div className="lock-notice"><LockKeyhole size={21}/><div><strong>Kapitola je zamčená</strong><p>Nejprve si projdi ukázky předchozí kapitoly. Názvy misí uvidíš už teď, ale jejich náhledy budou dostupné postupně.</p></div></div>}
          <div className="mission-list">
            {chapter.missions.map((mission, index) => {
              const completed = reviewedIds.includes(mission.id);
              const available = mission.id <= unlockedMissionId;
              return (
                <button key={mission.id} type="button" className={`mission-row${available ? '' : ' mission-row--locked'}`} disabled={!available} onClick={() => onOpenMission(mission.id)}>
                  <strong className="mission-index" style={{ color: chapter.color }}>{String(mission.id).padStart(2, '0')}</strong>
                  <span className="mission-details"><strong>{mission.name}</strong><small>Mise {index + 1} ze 3 · {mission.difficulty} obtížnost · {completed ? 'Ukázka prohlédnuta' : available ? 'Ukázka dostupná' : 'Zatím zamčeno'}</small></span>
                  <span className="mission-duration"><Clock3 size={15} />{mission.duration}</span>
                  {completed ? <CheckCircle2 size={20} className="status-reviewed" /> : available ? <ChevronRight size={18} className="mission-chevron" /> : <LockKeyhole size={17} className="status-locked" />}
                </button>
              );
            })}
          </div>
        </section>
      )}
      <div className="chapter-grid">{chapters.map((item) => <ChapterCard key={item.id} chapter={item} onOpen={onSelectChapter} unlockedMissionId={unlockedMissionId} reviewedIds={reviewedIds} />)}</div>
      {!chapter && <p className="academy-footnote">Klikni na kapitolu. Zamčené kapitoly si můžeš prohlédnout, ale jednotlivé ukázky se odemykají v pořadí.</p>}
    </>
  );
}
