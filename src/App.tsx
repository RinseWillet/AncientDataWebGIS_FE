import { Suspense, lazy, useEffect, useRef } from 'react';
import './App.css';
import 'leaflet/dist/leaflet.css';
import { Route, Routes, useLocation, useMatch } from 'react-router';
import NavbarHook from './components/NavBarHook/NavbarHook';
import { ATLAS_LINK } from './components/NavBarHook/navLinks';
import Footer from './components/Footer/Footer';
import AdminRoute from './components/Routes/AdminRoute';
import { useTheme } from './theme/useTheme';
import { ThemeContext } from './theme/ThemeContext';

const About = lazy(() => import('./pages/About'));
const Atlas = lazy(() => import('./pages/Atlas'));
const BookChapter = lazy(() => import('./pages/BookChapter'));
const Home = lazy(() => import('./pages/Home'));
const News = lazy(() => import('./pages/News'));
const RoadInfo = lazy(() => import('./pages/RoadInfo'));
const SiteInfo = lazy(() => import('./pages/SiteInfo'));
const DataList = lazy(() => import('./pages/DataList'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const NoPage = lazy(() => import('./pages/NoPage'));
const LoginRegister = lazy(() => import('./pages/LoginRegister'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));
const SuggestChange = lazy(() => import('./pages/SuggestChange'));

const App = () => {
  const { theme, toggleNight, toggleHercules } = useTheme();
  const onAtlas = !!useMatch(ATLAS_LINK.match ?? ATLAS_LINK.to);
  const { pathname } = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Page and footer scroll together, so a new page has to start at the top again.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [pathname]);

  return (
    <div className="App">
      <NavbarHook theme={theme} onToggleNight={toggleNight} />

      <div className="App__scroll" ref={scrollRef}>
        <div className="App__page">
          <ThemeContext.Provider value={theme}>
            <Suspense fallback={<div className="pagebox">Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/news" element={<News />} />
                <Route path="/about" element={<About />} />
                <Route path="/book/:slug" element={<BookChapter />} />
                <Route path="/login" element={<LoginRegister />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/atlas" element={<Atlas />} />
                <Route path="/atlas/:id?" element={<Atlas />} />
                <Route path="/datalist" element={<DataList />} />
                <Route path="/datalist/roadinfo/:id?" element={<RoadInfo />} />
                <Route path="/datalist/siteinfo/:id?" element={<SiteInfo />} />
                <Route path="/suggestions/new" element={<SuggestChange />} />

                <Route
                  path="/admin-panel"
                  element={
                    <AdminRoute>
                      <AdminPanel />
                    </AdminRoute>
                  }
                />

                <Route path="*" element={<NoPage />} />
              </Routes>
            </Suspense>
          </ThemeContext.Provider>
        </div>

        {!onAtlas && <Footer isHercules={theme === 'hercules'} onToggleHercules={toggleHercules} />}
      </div>
    </div>
  );
};

export default App;
