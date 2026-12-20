import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import QuoteModal from './components/QuoteModal';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Projects from './pages/Projects';
import Corporate from './pages/Corporate';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import KVKK from './pages/KVKK';
import Cookies from './pages/Cookies';
import Regions from './pages/Regions';
import RegionDetail from './pages/RegionDetail';
import NotFound from './pages/NotFound';

// Eski #hash bağlantılarını (ör. /#services) yeni adreslere yönlendirir.
const LEGACY_HASHES = {
  home: '/',
  services: '/hizmetler',
  projects: '/projeler',
  corporate: '/kurumsal',
  blog: '/blog',
  careers: '/kariyer',
  contact: '/iletisim',
  privacy: '/gizlilik',
  cookies: '/cerezler',
  terms: '/kullanim-kosullari',
  kvkk: '/kvkk',
};

const NAV_ID = {
  '': 'home',
  hizmetler: 'services',
  projeler: 'projects',
  kurumsal: 'corporate',
  blog: 'blog',
  kariyer: 'careers',
  iletisim: 'contact',
};

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const openQuote = () => setIsQuoteModalOpen(true);

  // Eski hash adreslerini yönlendir
  useEffect(() => {
    const legacy = LEGACY_HASHES[location.hash.replace('#', '')];
    if (location.pathname === '/' && legacy && legacy !== '/') {
      navigate(legacy, { replace: true });
    }
  }, [location.pathname, location.hash, navigate]);

  // Sayfa değişince en üste git (aynı sayfadaki #anchor'lar hariç)
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  // İç bağlantılara tıklanınca sayfa yenilemeden geç; href'ler gerçek URL olarak kalır.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  const first = location.pathname.split('/')[1] || '';
  const currentPage = NAV_ID[first] || '';

  return (
    <div className="flex flex-col min-h-screen">
      <Header currentPage={currentPage} onOpenQuote={openQuote} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home onOpenQuote={openQuote} />} />
          <Route path="/hizmetler" element={<Services />} />
          <Route path="/hizmetler/:slug" element={<ServiceDetail onOpenQuote={openQuote} />} />
          <Route path="/hizmet-bolgeleri" element={<Regions onOpenQuote={openQuote} />} />
          <Route path="/hizmet-bolgeleri/:slug" element={<RegionDetail onOpenQuote={openQuote} />} />
          <Route path="/projeler" element={<Projects onOpenQuote={openQuote} />} />
          <Route path="/kurumsal" element={<Corporate />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/kariyer" element={<Careers />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="/gizlilik" element={<Privacy />} />
          <Route path="/cerezler" element={<Cookies />} />
          <Route path="/kullanim-kosullari" element={<Terms />} />
          <Route path="/kvkk" element={<KVKK />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </div>
  );
}
