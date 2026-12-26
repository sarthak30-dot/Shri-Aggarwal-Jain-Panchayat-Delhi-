import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import NamokarPlayer from './components/NamokarPlayer';

// The homepage loads eagerly; everything else is split out. The build was
// one 684 kB chunk, which meant every first-time visitor downloaded Leaflet
// and the whole history chronicle before they could read the darshan
// timings. Leaflet is only used by /temples and /history.
import HomePage from './pages/HomePage';

const TemplesPage       = lazy(() => import('./pages/TemplesPage'));
const TempleDetailPage  = lazy(() => import('./pages/TempleDetailPage'));
const BirdsHospitalPage = lazy(() => import('./pages/BirdsHospitalPage'));
const DharamshaalaPage  = lazy(() => import('./pages/DharamshaalaPage'));
const LibraryPage       = lazy(() => import('./pages/LibraryPage'));
const SchoolsPage       = lazy(() => import('./pages/SchoolsPage'));
const DonatePage        = lazy(() => import('./pages/DonatePage'));
const HistoryPage       = lazy(() => import('./pages/HistoryPage'));
const NotFoundPage      = lazy(() => import('./pages/NotFoundPage'));

// Deliberately quiet: a spinner that flashes for 80ms is worse than a
// blank panel. This only ever shows on a slow connection.
const RouteFallback = () => (
  <div className="route-fallback" role="status" aria-live="polite">
    <span className="deva">लोड हो रहा है…</span>
  </div>
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { 
    if (!hash) {
      window.scrollTo(0, 0); 
    }
  }, [pathname, hash]);
  return null;
}

// The restored header is position:fixed, so it occupies no layout space.
// Every route needs that space back -- except the homepage, whose hero
// section carries its own 90px top padding, the way it did at baseline.
// Giving it a spacer as well would put a pale band above the dark hero.
function Layout({ children }) {
  const isHome = useLocation().pathname === '/';
  return (
    <main id="main" tabIndex={-1} style={{ paddingTop: isHome ? 0 : 'var(--header-h)' }}>
      {children}
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* First focusable element in the DOM, visible only on focus. The
          site had no skip link, so keyboard users had to tab through the
          whole masthead on every page. */}
      <a href="#main" className="skip-link">मुख्य सामग्री पर जाएँ · Skip to main content</a>
      <Navbar />
      <Layout>
        <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/"                   element={<HomePage />} />
          <Route path="/temples"            element={<TemplesPage />} />
          <Route path="/temples/:slug"      element={<TempleDetailPage />} />
          <Route path="/birds-hospital"     element={<BirdsHospitalPage />} />
          <Route path="/dharamshala"        element={<DharamshaalaPage />} />
          <Route path="/library"            element={<LibraryPage />} />
          <Route path="/schools"            element={<SchoolsPage />} />
          <Route path="/history"            element={<HistoryPage />} />
          <Route path="/donate"             element={<DonatePage />} />
          <Route path="*"                   element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </Layout>
      {/* Fixed on desktop, in normal flow on phones (see the media query on
          .mandir-audio-bar), so it sits here rather than after the footer. */}
      <NamokarPlayer />
      <Footer />
      <ChatWidget />
    </BrowserRouter>
  );
}
