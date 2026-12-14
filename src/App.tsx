import { useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AuthProvider } from './context/AuthContext';
import { useLenis } from './hooks/useLenis';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DownloadPage } from './pages/DownloadPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { NewsPage } from './pages/NewsPage';
import { ConstellationPage } from './pages/ConstellationPage';
import { TechnologyPage } from './pages/TechnologyPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  useLenis();

  return (
    <div className="relative min-h-screen bg-[#06080d] text-[#eef2f8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#00e5ff] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#06080d]"
      >
        Skip to content
      </a>

      <CustomCursor />
      <ScrollManager />
      <Navbar />

      {/* Main Content sits above the sticky reveal Footer */}
      <main
        id="main-content"
        className="relative z-10 bg-[#06080d] shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/constellation" element={<ConstellationPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
