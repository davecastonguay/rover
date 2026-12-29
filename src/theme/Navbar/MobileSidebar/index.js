import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useAllDocsData} from '@docusaurus/plugin-content-docs/client';
import {useLockBodyScroll, useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import NavbarMobileSidebarHeader from '@theme/Navbar/MobileSidebar/Header';
import {SITE_MENU} from '@site/src/siteMenu';

// The phone menu. It always shows the whole site in the same order, on every page,
// instead of switching between the top menu and the page's own sidebar.
function useDocPaths() {
  const data = useAllDocsData();
  const plugin = data.default || Object.values(data)[0];
  const version = plugin.versions.find((v) => v.name === 'current') || plugin.versions[0];
  return Object.fromEntries(version.docs.map((d) => [d.id, d.path]));
}

export default function NavbarMobileSidebar() {
  const mobileSidebar = useNavbarMobileSidebar();
  useLockBodyScroll(mobileSidebar.shown);
  const paths = useDocPaths();
  const {pathname} = useLocation();
  const base = useBaseUrl('/');
  if (!mobileSidebar.shouldRender) return null;
  const here = pathname.replace(/\/$/, '');
  const close = () => mobileSidebar.toggle();
  return (
    <div className="navbar-sidebar">
      <NavbarMobileSidebarHeader />
      <div className="navbar-sidebar__items">
        <div className="navbar-sidebar__item menu jr-mobilemenu">
          <ul className="menu__list">
            {SITE_MENU.map((section) => (
              <li key={section.label} className="menu__list-item">
                <div className="jr-mobilemenu-head">{section.label}</div>
                <ul className="menu__list">
                  {section.items.map((it) => {
                    const [label, to] = Array.isArray(it) ? [it[1], paths[it[0]]] : [it.label, it.href];
                    if (!to) return null;
                    const full = to.startsWith(base) ? to : base.replace(/\/$/, '') + to;
                    const active = here === full.replace(/\/$/, '');
                    return (
                      <li key={label} className="menu__list-item">
                        <Link to={to} className={clsx('menu__link', active && 'menu__link--active')} aria-current={active ? 'page' : undefined} onClick={close}>
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
            <li className="menu__list-item">
              <a className="menu__link" href="https://github.com/davecastonguay/rover" target="_blank" rel="noopener noreferrer">GitHub</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
