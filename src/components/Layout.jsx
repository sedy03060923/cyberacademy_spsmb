import { useState } from 'react';
import {
  BarChart3, ChevronRight, GraduationCap, House,
  Info, Menu, Medal, ShieldCheck, Sparkles, Target, X,
} from 'lucide-react';

const navigation = [
  { label: 'HLAVNÍ MENU', links: [
    { id: 'home', text: 'Přehled', icon: House },
    { id: 'academy', text: 'Akademie', icon: GraduationCap },
    { id: 'mission', text: 'Náhled mise', icon: Target },
  ] },
  { label: 'MŮJ POSTUP', links: [
    { id: 'results', text: 'Výsledky', icon: BarChart3 },
    { id: 'achievements', text: 'Odznaky', icon: Medal },
  ] },
  { label: 'INFORMACE', links: [
    { id: 'about', text: 'O projektu', icon: Info },
  ] },
];

const pageTitles = {
  home: 'Přehled', academy: 'Akademie', mission: 'Náhled mise',
  results: 'Výsledky', achievements: 'Odznaky', about: 'O projektu',
};

export default function Layout({ page, onNavigate, children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(nextPage) {
    onNavigate(nextPage);
    setMenuOpen(false);
  }

  return (
    <div className="app-shell">
      {menuOpen && <button className="mobile-overlay" aria-label="Zavřít nabídku" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar${menuOpen ? ' sidebar--open' : ''}`} aria-label="Hlavní navigace">
        <button className="brand" onClick={() => navigate('home')}>
          <span className="brand-icon"><ShieldCheck size={26} /></span>
          <span><strong>Cyber<span>Academy</span></strong><small>LEARN. DEFEND. REPEAT.</small></span>
        </button>
        <nav>
          {navigation.map((section) => (
            <div className="nav-section" key={section.label}>
              <p className="nav-caption">{section.label}</p>
              {section.links.map(({ id, text, icon: Icon }) => (
                <button
                  key={id}
                  className={`nav-link${page === id ? ' is-active' : ''}`}
                  onClick={() => navigate(id)}
                  aria-current={page === id ? 'page' : undefined}
                >
                  <Icon size={19} strokeWidth={1.8} />
                  {text}
                  {page === id && <span className="active-dot" />}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-tip">
          <Sparkles size={20} />
          <div><strong>Uč se z rozhodnutí</strong><p>Poznej hrozby dřív, než tě překvapí.</p></div>
        </div>
        <div className="sidebar-version">CYBERACADEMY <span>VERZE 0.3</span></div>
      </aside>

      <div className="workspace">
        <header className="topbar">
          <div className="topbar-location">
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Zavřít nabídku' : 'Otevřít nabídku'}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span>CyberAcademy</span><ChevronRight size={15} /><strong>{pageTitles[page]}</strong>
          </div>
          <div className="topbar-status"><span className="status-dot" /> PROTOTYP AKADEMIE</div>
        </header>
        <main className="main-content" id="main-content">{children}</main>
        <footer className="footer"><span>© 2026 CyberAcademy · Ročníková práce</span><span>Body 1–4 / 10 · Návrh a postupné odemykání</span></footer>
      </div>
    </div>
  );
}

export function PageHeading({ eyebrow, title, description, aside }) {
  return (
    <header className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {description && <p className="page-subtitle">{description}</p>}
      </div>
      {aside}
    </header>
  );
}

export function ProgressBar({ value = 0 }) {
  return <div className="progress-track" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100"><span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}

export function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><Icon size={34} /></div>
      <h2>{title}</h2>
      <p>{description}</p>
      <small>OBRAZOVKA JE ZATÍM NÁVRH · BEZ UKLÁDÁNÍ DAT</small>
    </div>
  );
}
