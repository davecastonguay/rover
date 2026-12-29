import React from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

import {SITE_MENU} from '../siteMenu';

// Every reference page, in one row, so you can jump between them like tabs. Shown at the top of each reference page.
// The list is the "Drawings and reference" section of the site menu.
export const REF_PAGES = SITE_MENU.find((s) => s.label === 'Drawings and reference').items.map(([id, label]) => [id, label.split(':')[0]]);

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
