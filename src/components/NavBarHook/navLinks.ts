/** The site's destinations, shared by the header and the footer. */
export interface NavItem {
  label: string;
  to: string;
  /** Route pattern that marks the link as current; defaults to `to`. */
  match?: string;
}

export const ATLAS_LINK: NavItem = { label: 'Atlas', to: '/atlas', match: '/atlas/*' };

export const PRIMARY_LINKS: NavItem[] = [
  ATLAS_LINK,
  { label: 'Research', to: '/book/01-introduction', match: '/book/*' },
];

export const DATA_LINKS: NavItem[] = [
  { label: 'Data list', to: '/datalist', match: '/datalist/*' },
  { label: 'Dashboard', to: '/dashboard' },
];

export const HOME_LINK: NavItem = { label: 'Home', to: '/' };
export const NEWS_LINK: NavItem = { label: 'News', to: '/news' };
export const ABOUT_LINK: NavItem = { label: 'About', to: '/about' };
export const SUGGEST_LINK: NavItem = { label: 'Suggest a change', to: '/suggestions/new' };
export const ADMIN_LINK: NavItem = { label: 'Admin panel', to: '/admin-panel' };
export const LOGIN_LINK: NavItem = { label: 'Login', to: '/login' };
