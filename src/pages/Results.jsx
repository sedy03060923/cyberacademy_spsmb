import { BarChart3, BookOpen, Sparkles, Target } from 'lucide-react';
import { EmptyState, PageHeading } from '../components/Layout.jsx';

export default function Results() {
  return (
    <>
      <PageHeading eyebrow="ANALÝZA POKROKU" title={<>Tvoje <span className="gradient-text">výsledky.</span></>} description="Přehled toho, co ses naučil a co ještě potřebuješ procvičit." />
      <div className="stat-grid results-stats">
        {[
          { icon: Target, label: 'Dokončené mise', value: '0', note: 'Z 15 misí' },
          { icon: BarChart3, label: 'Průměrná úspěšnost', value: '—', note: 'Bez dat' },
          { icon: Sparkles, label: 'Celkové XP', value: '0', note: 'Level 1' },
          { icon: BookOpen, label: 'Mise k opakování', value: '0', note: 'Zatím žádné' },
        ].map(({ icon: Icon, label, value, note }) => (
          <article className="stat-card" key={label}><div className="stat-head"><Icon size={22} /><small>{note}</small></div><strong>{value}</strong><span>{label}</span></article>
        ))}
      </div>
      <EmptyState icon={BarChart3} title="Na první výsledky teprve čekáme" description="Po naprogramování misí zde bude přehled úspěšnosti, vyhodnocení rozhodnutí a doporučený trénink." />
    </>
  );
}
