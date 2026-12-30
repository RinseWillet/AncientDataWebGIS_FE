import type { ReactNode } from 'react';
import { Link } from 'react-router';
import {
  ABOUT_LINK,
  DATA_LINKS,
  NEWS_LINK,
  PRIMARY_LINKS,
  SUGGEST_LINK,
  type NavItem,
} from '../NavBarHook/navLinks';
import './Footer.css';

interface FooterProps {
  isHercules: boolean;
  onToggleHercules: () => void;
}

const ELSEWHERE = [
  { label: 'GitHub', href: 'https://github.com/RinseWillet' },
  { label: 'YouTube', href: 'https://www.youtube.com/@rinsewillet1934' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rinse-willet-9b520693/' },
];

const Column = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="footer__column">
    <h4 className="footer__title">{title}</h4>
    {children}
  </div>
);

const internalLinks = (items: NavItem[]) =>
  items.map((item) => (
    <Link key={item.to} to={item.to}>
      {item.label}
    </Link>
  ));

const ExternalLink = ({ label, href }: { label: string; href: string }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {label}
  </a>
);

const Footer = ({ isHercules, onToggleHercules }: FooterProps) => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__brand">
        <span className="footer__name">AncientData</span>
        <span>Built and researched by Rinse Willet.</span>
        <span>© {new Date().getFullYear()} Rinse Willet</span>
      </div>
      <Column title="Explore">{internalLinks([...PRIMARY_LINKS, ...DATA_LINKS])}</Column>
      <Column title="Project">
        {internalLinks([ABOUT_LINK, NEWS_LINK, SUGGEST_LINK])}
        <button
          type="button"
          className="footer__hercules"
          onClick={onToggleHercules}
          aria-pressed={isHercules}
        >
          Hercules terminal (F9)
        </button>
      </Column>
      <Column title="Licence">
        <span>Code: Apache 2.0</span>
        <ExternalLink
          label="Data & texts: CC BY 4.0"
          href="https://creativecommons.org/licenses/by/4.0/"
        />
      </Column>
      <Column title="Elsewhere">
        {ELSEWHERE.map((link) => (
          <ExternalLink key={link.href} {...link} />
        ))}
      </Column>
    </div>
  </footer>
);

export default Footer;
