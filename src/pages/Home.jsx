import { ArrowRight, BarChart3, Eye, Medal, ShieldCheck, Sparkles, Target } from 'lucide-react';
import ChapterCard from '../components/ChapterCard.jsx';
import { PageHeading } from '../components/Layout.jsx';
import { chapters } from '../data/chapters.js';
import { TOTAL_MISSIONS, getMissionById } from '../utils.js';


export default function Home({ navigate, openChapter, onOpenMission, reviewedIds, unlockedMissionId }) {
  const next = getMissionById(unlockedMissionId);
  const stats = [
    { label: 'Prohlédnuté ukázky', value: `${reviewedIds.length} / ${TOTAL_MISSIONS}`, hint: 'Postup prototypem', icon: Target, color: '#37e1c1' },
    { label: 'Zkušenostní body', value: '0 XP', hint: 'Až v další fázi', icon: Sparkles, color: '#b69aff' },
    { label: 'Úspěšnost', value: '—', hint: 'Zatím bez testů', icon: BarChart3, color: '#64a7ff' },
    { label: 'Odznaky', value: '0 / 4', hint: 'Až po simulacích', icon: Medal, color: '#ffbb71' },
  ];
  return (
    <>
      <PageHeading eyebrow="VÍTEJ V AKADEMII" title={<>Ahoj, <span className="gradient-text">Cyber Studente.</span></>} description="Nauč se poznat internetové hrozby dřív, než bude pozdě." />
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label"><span /> TVŮJ KYBERBEZPEČNOSTNÍ VÝCVIK</span>
          <h2>Bezpečnější internet<br /><em>začíná u tebe.</em></h2>
          <p>5 kapitol a 15 připravených misí. Projdi si návrhy a vyzkoušej jejich postupné odemykání.</p>
          <div className="hero-actions"><button className="primary-button" onClick={() => navigate('academy')}>Prohlédnout akademii <ArrowRight size={18} /></button>
          {next && <button className="secondary-hero-button" onClick={() => onOpenMission(next.mission.id)}>Pokračovat: Mise {next.mission.id}</button>}</div>
        </div>
        <div className="hero-decoration" aria-hidden="true"><div className="hero-ring" /><div className="hero-ring ring-2" /><ShieldCheck size={106} strokeWidth={1.1} /></div>
      </section>

      <section className="stat-grid" aria-label="Stav návrhu">
        {stats.map(({ label, value, hint, icon: Icon, color }) => (
          <article className="stat-card" key={label}>
            <div className="stat-head"><Icon color={color} size={23} /><small>{hint}</small></div>
            <strong>{value}</strong><span>{label}</span>
          </article>
        ))}
      </section>

      <div className="section-title"><div><p className="eyebrow">TVŮJ VÝCVIK</p><h2>Vyber si kapitolu</h2></div><button className="inline-button" onClick={() => navigate('academy')}>Všechny kapitoly <ArrowRight size={16} /></button></div>
      <div className="chapter-grid">{chapters.slice(0, 3).map((chapter) => <ChapterCard key={chapter.id} chapter={chapter} onOpen={openChapter} unlockedMissionId={unlockedMissionId} reviewedIds={reviewedIds} />)}</div>

      <div className="tip-grid">
        <article className="tip-card"><Eye size={24} /><div><strong>Uč se z reálných situací</strong><p>Po dokončení hry uvidíš také možné následky rozhodnutí v reálném životě.</p></div></article>
        <article className="tip-card"><Target size={24} /><div><strong>Opakuj a zlepšuj se</strong><p>Nyní můžeš procházet ukázky postupně. Bodování a trénink chyb připravíme později.</p></div></article>
      </div>
    </>
  );
}
