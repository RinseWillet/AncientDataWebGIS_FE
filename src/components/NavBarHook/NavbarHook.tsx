import { Link, useMatch, useNavigate } from 'react-router';
import { IoMenu, IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';
import { useMediaQuery } from 'react-responsive';
import { logout } from '../../features/authentication/authSlice';
import { selectAuthUser, selectIsAdmin } from '../../features/authentication/authSelectors';
import { resetSites } from '../../features/site/siteSlice';
import { resetRoads } from '../../features/road/roadSlice';
import { resetModRefs } from '../../features/modref/modRefSlice';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import type { Theme } from '../../theme/useTheme';
import NavDropdown from './NavDropdown';
import Logo from './Logo';
import {
  ABOUT_LINK,
  ADMIN_LINK,
  ATLAS_LINK,
  DATA_LINKS,
  HOME_LINK,
  LOGIN_LINK,
  NEWS_LINK,
  PRIMARY_LINKS,
  SUGGEST_LINK,
  type NavItem,
} from './navLinks';
import { PHONE_QUERY } from '../../utils/breakpoints';
import './NavbarHook.css';

interface NavbarHookProps {
  theme: Theme;
  onToggleNight: () => void;
}

const HeaderLink = ({ item, className }: { item: NavItem; className: string }) => {
  const isCurrent = !!useMatch(item.match ?? item.to);

  return (
    <Link to={item.to} className={className} aria-current={isCurrent ? 'page' : undefined}>
      {item.label}
    </Link>
  );
};

const menuLinks = (items: NavItem[]) =>
  items.map((item) => (
    <li key={item.to}>
      <HeaderLink item={item} className="header__item" />
    </li>
  ));

const ThemeButton = ({
  theme,
  onToggleNight,
  className,
}: NavbarHookProps & { className: string }) => {
  const isNight = theme === 'night';
  const action = isNight ? 'Switch to day theme' : 'Switch to night theme';

  return (
    <button
      type="button"
      className={className}
      onClick={onToggleNight}
      aria-pressed={isNight}
      aria-label={action}
      title={action}
    >
      {isNight ? <IoSunnyOutline aria-hidden="true" /> : <IoMoonOutline aria-hidden="true" />}
      {isNight ? 'Day' : 'Night'}
    </button>
  );
};

/**
 * The slim top bar. A phone keeps only the logo, Night and Menu, and on the Atlas just a floating
 * Menu button, so the map gets the whole screen.
 */
const NavbarHook = ({ theme, onToggleNight }: NavbarHookProps) => {
  const isPhone = useMediaQuery({ query: PHONE_QUERY });
  const onAtlas = !!useMatch(ATLAS_LINK.match ?? ATLAS_LINK.to);
  const onData = [useMatch('/datalist/*'), useMatch('/dashboard')].some(Boolean);
  const isFloating = isPhone && onAtlas;

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectAuthUser);
  const isAdmin = useAppSelector(selectIsAdmin);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetSites());
    dispatch(resetRoads());
    dispatch(resetModRefs());
    navigate('/login');
  };

  const userLinks = [...(user ? [SUGGEST_LINK] : []), ...(isAdmin ? [ADMIN_LINK] : [])];

  const menu = (
    <NavDropdown
      label={
        <>
          <IoMenu aria-hidden="true" />
          Menu
        </>
      }
    >
      {isPhone && menuLinks([...PRIMARY_LINKS, ...DATA_LINKS])}
      {menuLinks([HOME_LINK, NEWS_LINK, ABOUT_LINK, ...userLinks])}
      {isFloating && (
        <li>
          <ThemeButton theme={theme} onToggleNight={onToggleNight} className="header__item" />
        </li>
      )}
      {user ? (
        <>
          <li className="header__note">Signed in as {user.username}</li>
          <li>
            <button type="button" className="header__item" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </>
      ) : (
        menuLinks([LOGIN_LINK])
      )}
    </NavDropdown>
  );

  return (
    <header className={`header${isFloating ? ' header--floating' : ''}`}>
      <nav className="header__bar" aria-label="Main">
        {!isFloating && (
          <Link to="/" className="header__logo">
            <Logo />
            AncientData
          </Link>
        )}

        {!isPhone && (
          <>
            {PRIMARY_LINKS.map((item) => (
              <HeaderLink key={item.to} item={item} className="header__pill header__pill--ghost" />
            ))}
            <div className="header__data">
              <NavDropdown label="Data ▾" active={onData}>
                {menuLinks(DATA_LINKS)}
              </NavDropdown>
            </div>
          </>
        )}

        {!isFloating && (
          <ThemeButton theme={theme} onToggleNight={onToggleNight} className="header__pill" />
        )}
        {menu}
      </nav>
    </header>
  );
};

export default NavbarHook;
