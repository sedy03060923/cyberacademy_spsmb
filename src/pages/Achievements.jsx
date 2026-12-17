import { LockKeyhole, Medal } from 'lucide-react';
import { PageHeading } from '../components/Layout.jsx';
import { achievements } from '../data/chapters.js';

export default function Achievements() {
  return (
    <>
      <PageHeading eyebrow="ODZNAKY A MOTIVACE" title={<>Sbírka <span className="gradient-text">úspěchů.</span></>} description="Za splněné mise a bezpečná rozhodnutí budeš získávat nové odznaky." />
      <div className="achievement-grid">{achievements.map((badge) => (
        <article className="achievement-card" key={badge.title}>
          <div className="achievement-symbol" aria-hidden="true">{badge.symbol}</div>
          <span><LockKeyhole size={13} /> Připravuje se</span><h3>{badge.title}</h3><p>{badge.text}</p>
        </article>
      ))}</div>
      <div className="tip-card achievement-note"><Medal size={26} /><div><strong>Odznaky jsou zatím návrh</strong><p>Pravidla jejich získání vzniknou až při tvorbě herní logiky.</p></div></div>
    </>
  );
}
