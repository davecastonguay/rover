// @ts-check
// Built from src/siteMenu.js, the same list the phone menu shows.
import {SITE_MENU} from './src/siteMenu.js';

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  book: SITE_MENU.map((section) => ({
    type: 'category',
    label: section.label,
    collapsed: false,
    collapsible: false,
    items: section.items.map((it) => (Array.isArray(it) ? {type: 'doc', id: it[0], label: it[1]} : {type: 'link', label: it.label, href: it.href})),
  })),
};

export default sidebars;
