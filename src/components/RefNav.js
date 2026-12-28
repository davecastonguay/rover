import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Every reference page, in one row, so you can jump between them like tabs. Shown at the top of each reference page.
export const REF_PAGES = [
  ['drawings', 'All drawings'],
  ['wiring-layout', 'Wiring layout'],
  ['wiring', 'Wiring table'],
  ['breadboard', 'Breadboard'],
  ['perfboard', 'Perfboard'],
  ['cut-list', 'Cut list'],
  ['full-frame', 'Full frame options'],
  ['box-options', 'Box options'],
  ['firmware', 'Firmware'],
  ['troubleshooting', 'Troubleshooting'],
];

export default function RefNav() {
  const {pathname} = useLocation();
  const base = useBaseUrl('/book/');
  const here = pathname.replace(/\/$/, '');
  return (
    <nav className="jr-refnav" aria-label="Reference pages">
      <span className="lbl">Reference:</span>
      {REF_PAGES.map(([id, label]) => {
        const to = base + id;
        const current = here === to;
        return (
          <Link key={id} to={to} className={current ? 'current' : undefined} aria-current={current ? 'page' : undefined}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
