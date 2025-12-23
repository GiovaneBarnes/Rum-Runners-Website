import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { usePageTitle } from '@/lib/utils';
import { Layout } from '@/components/layout/Layout';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Home } from '@/pages/Home';
import { Menus } from '@/pages/Menus';
import { Gallery } from '@/pages/Gallery';
import { HoursLocation } from '@/pages/HoursLocation';
import { DeckBar } from '@/pages/DeckBar';
import { Shop } from '@/pages/Shop';
import { GiftCertificates } from '@/pages/GiftCertificates';

function NotFound() {
  usePageTitle('Page Not Found | Rum Runners St. Croix');

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Page not found</p>
        <a href="/" className="text-amber-600 hover:text-amber-700 font-medium">
          Return to Home
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menus" element={<Menus />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/hours" element={<HoursLocation />} />
            <Route path="/deck-bar" element={<DeckBar />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/gift-certificates" element={<GiftCertificates />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
  );
}

export default App;
