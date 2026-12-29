// The one site menu. sidebars.js builds the desktop sidebar from it, and
// src/theme/Navbar/MobileSidebar shows exactly the same list on phones, on every page.
// Items are doc ids (paths under docs/, without the extension) or {label, href} links.

export const SITE_MENU = [
  {
    label: 'Start here',
    items: [
      ['index', 'Overview'],
      ['how-to', 'How to follow'],
      ['progress', 'Progress'],
      ['changes', "What's new"],
    ],
  },
  {
    label: 'Parts and tools',
    items: [
      ['shopping', 'Shopping list'],
      ['parts-guide', "What's this part?"],
      ['tools', 'Tools'],
    ],
  },
  {
    label: 'Build',
    items: [
      ['stages/get-ready', '0 · Get ready'],
      ['stages/cut', '1 · Cut everything'],
      ['stages/frame', '2 · Frame'],
      ['stages/decks', '3 · Decks and parts layout'],
      ['stages/power-safety', '4 · Power and safety'],
      ['stages/motor-check', '5 · Motor check on the bench'],
      ['stages/motors-wheels', '6 · Motors and wheels'],
      ['stages/electronics', '7 · Electronics'],
      ['stages/first-drive', '8 · First drive from the iPhone'],
      ['stages/speed-control', '9 · Straight driving: speed control'],
      ['stages/outdoor', '10 · Outdoor shakedown'],
    ],
  },
  {
    label: 'Drawings and reference',
    items: [
      ['drawings', 'All drawings'],
      ['frame', 'Frame'],
      ['wiring', 'Wiring'],
      ['breadboard', 'Breadboard'],
      ['perfboard', 'Perfboard'],
      ['firmware', 'Firmware and fixes'],
    ],
  },
  {
    label: 'Future',
    items: [
      ['roadmap', 'Roadmap'],
      ['v2-plan', 'V2 plan'],
      {label: 'Evolution', href: '/evolution'},
      {label: 'Build journal', href: '/journal'},
    ],
  },
];
