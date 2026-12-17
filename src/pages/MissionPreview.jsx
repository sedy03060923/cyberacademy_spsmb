import { ArrowLeft, ArrowRight, CheckCircle2, CircleHelp, Eye, LockKeyhole, Mail, ShieldAlert, ShieldCheck } from 'lucide-react';
import { PageHeading } from '../components/Layout.jsx';
import { TOTAL_MISSIONS, getMissionById } from '../utils.js';
import { scenarioPreviews } from '../data/scenarios.js';

export default function MissionPreview({ mission, chapter, navigate, onOpenMission, onFinishPreview, reviewedIds, unlockedMissionId }) {
  if (!mission || !chapter) return null;
  const isPhishing = mission.id === 1;
  const scenario = scenarioPreviews[mission.id];
  const reviewed = reviewedIds.includes(mission.id);
  const next = getMissionById(mission.id + 1);
  const nextAvailable = next && next.mission.id <= unlockedMissionId;

  return (
    <>
      <PageHeading eyebrow="NÁHLED MISE · PROTOTYP" title={<>Seznam se s <span className="gradient-text">misí.</span></>} description="Tohle je návrh prostředí. Rozhodování, animované následky a vyhodnocování přibudou v dalším termínu." />
      <div className="preview-layout">
        <section className="preview-window">
          <div className="window-title"><span className="window-dots"><i /><i /><i /></span><strong>NÁHLED SITUACE</strong><span><Eye size={15} /> DEMO</span></div>
          <div className="preview-content">
            <div className="preview-tags"><span>MISE {String(mission.id).padStart(2, '0')}</span><small>{chapter.title}</small></div>
            <h2>{mission.name}</h2>
            <p className="preview-description">{scenario.intro}</p>
            {isPhishing ? (
              <div className="email-mock">
                <div className="email-sender"><span className="email-logo"><Mail size={20} /></span><div><strong>Oddělení bezpečnosti</strong><small>podpora@banka-overeni-example.com</small></div><small>Dnes 9:41</small></div>
                <div className="email-body"><strong>Předmět: Váš účet bude zablokován!</strong><p>Z důvodu podezřelé aktivity musíte během 30 minut ověřit svou totožnost. Jinak bude váš účet omezen.</p><span className="fake-button">OVĚŘIT ÚČET</span><small>Fiktivní příklad. Odkaz není aktivní a neshromažďuje údaje.</small></div>
              </div>
            ) : (
              <div className="scenario-placeholder"><ShieldAlert size={41} /><span className="scenario-setting">{scenario.setting}</span><strong>{mission.name}</strong><p>{scenario.task}</p><small>Prototyp scény – bez aktivního rozhodování</small></div>
            )}
            <div className="choice-preview"><small>BUDOUCÍ ROZHODOVÁNÍ</small><div><CircleHelp size={16} /> Bezpečný postup <ArrowRight size={16} /></div><div><CircleHelp size={16} /> Rizikové rozhodnutí <ArrowRight size={16} /></div></div>
          </div>
        </section>
        <div className="preview-sidebar">
          <article className="preview-aside-card"><span className="aside-label"><ShieldCheck size={18} /> CO SE STANE POTOM?</span><h3>Vizualizace následků</h3><p>Ve finální simulaci se po volbě ukáže možný výsledek rozhodnutí, vysvětlení a bezpečný postup.</p><div className="flow-steps"><span><b>01</b> Rozhodnutí uživatele</span><span><b>02</b> Animovaný následek</span><span><b>03</b> Vysvětlení a poučení</span></div></article>
          <article className="preview-aside-card highlighted">
            <CheckCircle2 size={24} />
            <h3>{reviewed ? 'Ukázku už máš prohlédnutou' : 'Odemkni další ukázku'}</h3>
            <p>Pro účely návrhu dokonči prohlídku této obrazovky. Je to pouze demonstrace odemykání, nikoliv splnění skutečné mise.</p>
            {!reviewed && mission.id === unlockedMissionId && <button className="primary-button unlock-preview" onClick={() => onFinishPreview(mission.id)}><CheckCircle2 size={17} /> Prohlédnuto – odemknout další</button>}
            {nextAvailable && <button className="inline-button preview-next" onClick={() => onOpenMission(next.mission.id)}>Další ukázka: {next.mission.name} <ArrowRight size={17} /></button>}
            {next && !nextAvailable && <p className="next-locked"><LockKeyhole size={14} /> Další ukázka je zatím zamčená.</p>}
            {!next && reviewed && <p className="completion-message">Prohlédl/a sis všech {TOTAL_MISSIONS} ukázek!</p>}
            <button className="inline-button" onClick={() => navigate('academy')}>Zpět do akademie <ArrowLeft size={17} /></button>
          </article>
        </div>
      </div>
    </>
  );
}
