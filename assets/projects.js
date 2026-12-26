// Single source for everything shown on the board.
const PAGES = 'https://hilderonny.github.io/';
const REPOS = 'https://github.com/hilderonny/';

// Target devices; every notice names one of these keys.
export const DEVICES = {
  phone: { label: 'Für Smartphones gemacht', icon: 'phone' },
  keyboard: { label: 'Für PC und Laptop mit Tastatur', icon: 'laptop' },
  tablet: { label: 'Für Tablets gemacht', icon: 'tablet' },
  any: { label: 'Läuft auf jedem Gerät', icon: 'any' },
};

export const NOTICES = [
  {
    id: 'lernwelten',
    shot: 'assets/shots/lernwelten.webp',
    kicker: 'Gesucht: Wissbegierige',
    name: 'Lernwelten',
    text: 'Lernpfade durch Dschungel und Wüste. Sammle Erfahrung, steige auf und kleide deinen Recken neu ein.',
    cta: 'In die Welten ziehen',
    url: `${PAGES}lernwelten/`,
    device: 'phone',
    seal: '#8e1f1f',
  },
  {
    id: 'chemiewelten',
    shot: 'assets/shots/chemiewelten.webp',
    kicker: 'Aus dem Laboratorium',
    name: 'Chemiewelten',
    text: 'Atome verbinden, Stoffe erhitzen, Gleichungen ins Gleichgewicht bringen. Alchemie, aber richtig.',
    cta: 'Das Labor betreten',
    url: `${PAGES}chemiewelten/`,
    device: 'phone',
    seal: '#2f5d3a',
  },
  {
    id: 'zehnfinger',
    shot: 'assets/shots/zehnfinger.webp',
    kicker: 'Schreiberlehrlinge gesucht',
    name: 'Zehnfinger',
    text: 'Lerne das Schreiben mit zehn Fingern. Wehre den Meteoritenschauer ab und verdiene dir eine Urkunde.',
    cta: 'Die Lehre beginnen',
    url: `${PAGES}zehnfinger/`,
    device: 'keyboard',
    seal: '#24427a',
  },
  {
    id: 'npc-welt',
    shot: 'assets/shots/npc-welt.webp',
    kicker: 'Neues aus den Dörfern',
    name: 'NPC-Welt',
    text: 'Eine weite Pixelwelt, deren Bewohner essen, schlafen, lernen und sich erinnern.',
    cta: 'Das Volk beobachten',
    url: `${PAGES}npc-welt/`,
    device: 'any',
    seal: '#6b2c7a',
  },
  {
    id: 'computerlinguistik',
    shot: 'assets/shots/computerlinguistik.webp',
    kicker: 'Für Gelehrte und Grübler',
    name: 'Computer\u00ADlinguistik', // soft hyphen for narrow notices
    text: 'Sätze zerlegen nach festen Regeln, mit einem Wörterbuch, das mit dir wächst.',
    cta: 'Die Schreibstube öffnen',
    url: `${PAGES}computerlinguistik/`,
    device: 'any',
    seal: '#8a5a12',
  },
  {
    id: 'kleinprojekte',
    shot: 'assets/shots/kleinprojekte.webp',
    kicker: 'Für Baumeister',
    name: 'Kleinprojekte',
    text: 'Aufgaben, Termine und Kosten deiner eigenen Vorhaben, sicher verwahrt auf deinem Gerät.',
    cta: 'Vorhaben planen',
    url: `${PAGES}kleinprojekte/`,
    device: 'any',
    seal: '#7a2410',
  },
  {
    id: 'blubb',
    shot: 'assets/shots/blubb.webp',
    kicker: 'Frisch vom Hafen',
    name: 'Blubb!',
    text: 'Lass Meerestiere ins Becken fallen. Zwei gleiche verschmelzen zum nächstgrößeren, von der Perle bis zum Wal.',
    cta: 'Ins Becken tauchen',
    url: `${PAGES}blubb/`,
    device: 'any',
    seal: '#1f6470',
  },
  {
    id: 'mergegame',
    shot: 'assets/shots/mergegame.webp',
    kicker: 'Nachricht aus dem Silberkar',
    name: 'Gondel Sieben',
    text: 'Bring eine stillgelegte Seilbahn wieder in Gang: Ziehe gleiche Dinge zusammen und renoviere Station für Station.',
    cta: 'Zur Talstation fahren',
    url: `${PAGES}mergegame/`,
    device: 'tablet',
    seal: '#a33b20',
  },
];

export const TOOLS = [
  { name: 'KI-Display', text: 'Claude-Inhalte auf Bildschirme im Haus.', url: `${REPOS}ki-display` },
  { name: 'KI-Projektvorlage', text: 'Bauplan für Projekte mit Claude Code.', url: `${REPOS}kiprojektvorlage` },
  { name: 'Projektleitung', text: 'Cockpit mit erklärenden Ampeln.', url: `${REPOS}projektleitung` },
  { name: 'itplan', text: 'Übergabe von IT-Projekten an den Betrieb.', url: `${REPOS}itplan` },
  { name: 'TaskBridge', text: 'Verteilte Aufgaben über HTTP.', url: `${REPOS}taskbridge` },
];
