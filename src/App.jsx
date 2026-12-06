import { useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Product from './pages/Product';
import ProductDetailPage from './pages/ProductDetailPage';
import TawkChat from './components/chat/TawkChat';

function parseHashRoute() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/product/')) {
    const slug = decodeURIComponent(hash.replace('#/product/', '').trim());
    if (slug) {
      return { page: 'product-detail', productSlug: slug };
    }
  }
  if (hash === '#/products') {
    return { page: 'product', productSlug: null };
  }
  return { page: 'home', productSlug: null };
}

function App() {
  const initialRoute = parseHashRoute();
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [selectedProductSlug, setSelectedProductSlug] = useState(
    initialRoute.productSlug
  );
  const [catalogCategory, setCatalogCategory] = useState('all');

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute();
      setCurrentPage(next.page);
      setSelectedProductSlug(next.productSlug);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page, sectionId = null) => {
    setCurrentPage(page);

    if (page === 'product') {
      setCatalogCategory('all');
      window.location.hash = '#/products';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      window.location.hash = `#${sectionId}`;
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.location.hash = '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateDetail = (product) => {
    const identifier = product.slug || product.id;
    setSelectedProductSlug(identifier);
    setCurrentPage('product-detail');
    window.location.hash = `#/product/${encodeURIComponent(identifier)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = (categoryId = 'all') => {
    setCatalogCategory(categoryId);
    setCurrentPage('product');
    window.location.hash = '#/products';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-[#f97316] selection:text-white flex flex-col">
      <Header />
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === 'product' && (
        <Product
          key={catalogCategory}
          initialCategory={catalogCategory}
          onNavigateDetail={handleNavigateDetail}
          onNavigateHome={() => handleNavigate('home')}
        />
      )}

      {currentPage === 'product-detail' && (
        <ProductDetailPage
          productIdentifier={selectedProductSlug}
          onBackToCatalog={handleBackToCatalog}
          onNavigateHome={() => handleNavigate('home')}
          onGoToContact={() => handleNavigate('home', 'contact')}
        />
      )}

      {currentPage === 'home' && <Home />}

      <Footer />
      <TawkChat />
    </div>
  );
}

export default App;
