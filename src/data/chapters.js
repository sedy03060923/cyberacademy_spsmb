// Data akademie: 5 kapitol a 15 ukázkových misí. Herní logika přijde později.
export const chapters = [
  {
    id: 1,
    title: 'Digitální začátečník',
    tagline: 'Nauč se rozpoznávat první varovné signály.',
    topic: 'Základy bezpečnosti',
    color: '#39e6bf',
    missions: [
      { id: 1, name: 'Phishingový e-mail', duration: '5 min', difficulty: 'Lehká' },
      { id: 2, name: 'Bezpečné heslo', duration: '4 min', difficulty: 'Lehká' },
      { id: 3, name: 'Podezřelý odkaz', duration: '6 min', difficulty: 'Lehká' },
    ],
  },
  {
    id: 2,
    title: 'Lovec podvodů',
    tagline: 'Prokoukni podvodné stránky a zprávy.',
    topic: 'Internetové podvody',
    color: '#64a7ff',
    missions: [
      { id: 4, name: 'Falešný e-shop', duration: '7 min', difficulty: 'Střední' },
      { id: 5, name: 'Podvodná SMS', duration: '5 min', difficulty: 'Střední' },
      { id: 6, name: 'Falešné bankovnictví', duration: '7 min', difficulty: 'Střední' },
    ],
  },
  {
    id: 3,
    title: 'Ochránce účtů',
    tagline: 'Chraň přístupové údaje a soukromí.',
    topic: 'Účty a identita',
    color: '#b69aff',
    missions: [
      { id: 7, name: 'Podvod na Discordu', duration: '6 min', difficulty: 'Střední' },
      { id: 8, name: 'Podvod na Instagramu', duration: '6 min', difficulty: 'Střední' },
      { id: 9, name: 'Dvoufázové ověření', duration: '5 min', difficulty: 'Střední' },
    ],
  },
  {
    id: 4,
    title: 'Bezpečnostní specialista',
    tagline: 'Řeš složitější digitální hrozby.',
    topic: 'Pokročilé situace',
    color: '#ffb968',
    missions: [
      { id: 10, name: 'Veřejná Wi-Fi', duration: '7 min', difficulty: 'Těžká' },
      { id: 11, name: 'Škodlivý soubor', duration: '7 min', difficulty: 'Těžká' },
      { id: 12, name: 'Falešná aktualizace', duration: '6 min', difficulty: 'Těžká' },
    ],
  },
  {
    id: 5,
    title: 'Cyber Master',
    tagline: 'Zvládni komplexní bezpečnostní výzvy.',
    topic: 'Závěrečné výzvy',
    color: '#ff7c9c',
    missions: [
      { id: 13, name: 'Sociální inženýrství', duration: '8 min', difficulty: 'Těžká' },
      { id: 14, name: 'Únik osobních údajů', duration: '8 min', difficulty: 'Těžká' },
      { id: 15, name: 'Napadený účet', duration: '9 min', difficulty: 'Těžká' },
    ],
  },
];

export const achievements = [
  { symbol: '✦', title: 'První krok', text: 'Dokonči svou první misi.' },
  { symbol: '◎', title: 'Lovec phishingu', text: 'Rozpoznej všechny phishingové indicie.' },
  { symbol: '◆', title: 'Bez chyby', text: 'Dokonči simulaci na první pokus.' },
  { symbol: '★', title: 'Cyber Master', text: 'Dokonči celou akademii.' },
];
