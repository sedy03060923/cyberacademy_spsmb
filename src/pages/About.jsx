import { BookOpen, Code2, GraduationCap, ShieldCheck } from 'lucide-react';
import { PageHeading } from '../components/Layout.jsx';

const facts = [
  { title: 'Co je CyberAcademy?', icon: ShieldCheck, text: 'Webová výuková aplikace, která pomocí interaktivních situací učí uživatele rozpoznávat a řešit běžné bezpečnostní hrozby.' },
  { title: 'Co bude obsahovat?', icon: BookOpen, text: 'Pět tematických kapitol, patnáct simulací, vysvětlení indicií, vizualizace následků rozhodnutí, bodování a opakování chyb.' },
  { title: 'Použité technologie', icon: Code2, text: 'React, JavaScript, JSX, CSS a Vite. Bez TypeScriptu, TSX, Expressu a databáze.' },
  { title: 'Aktuální fáze vývoje', icon: GraduationCap, text: 'Body 1–4: hotový návrh, responzivní React aplikace, výběr 15 misí a demonstrace jejich postupného odemykání. Interaktivní simulace, skóre a trvalé uložení postupu budou vznikat v dalších fázích.' },
];

export default function About() {
  return (
    <>
      <PageHeading eyebrow="ROČNÍKOVÁ PRÁCE · TÉMA 43" title={<>O projektu <span className="gradient-text">CyberAcademy.</span></>} description="Výukový simulátor bezpečnosti na internetu." />
      <div className="about-grid">{facts.map(({ title, icon: Icon, text }) => (
        <article className="about-card" key={title}><span className="about-icon"><Icon size={24} /></span><h2>{title}</h2><p>{text}</p></article>
      ))}</div>
    </>
  );
}
