import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductBrowser from './components/ProductBrowser';
import SkeletonProductCard from './components/SkeletonProductCard';
import SectionTitle from './components/SectionTitle';
import FeaturedBanner from './components/FeaturedBanner';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartPanel from './components/CartPanel';
import WishlistPanel from './components/WishlistPanel';
import FeaturedCategories from './components/FeaturedCategories';
import ProductDetails from './components/ProductDetails';
import StorePage from './components/StorePage';
import CategoriesPage from './components/CategoriesPage';
import { NEW_COLLECTION, GALLERY_PRODUCTS } from './data';
import { StoreProvider } from './context/StoreContext';
import { RouterProvider, useRouter } from './context/RouterContext';

const HomeView: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const newCollectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const initialProducts = NEW_COLLECTION.filter(p => p.isNew);
  const visibleProducts = isExpanded ? NEW_COLLECTION : initialProducts;

  const handleToggleExpand = () => {
    if (isExpanded) {
      newCollectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <Hero />
      <FeaturedCategories />
      
      <section id="new-collection" className="py-20 container mx-auto px-6 scroll-mt-20" ref={newCollectionRef}>
        <SectionTitle title="New Collection" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, idx) => (
              <SkeletonProductCard key={idx} />
            ))
          ) : (
            visibleProducts.map((product) => (
              <div key={product.id} className="animate-fade-in">
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>

        {!isLoading && NEW_COLLECTION.length > initialProducts.length && (
          <div className="flex justify-center">
            <button 
              onClick={handleToggleExpand}
              className="group flex flex-col items-center gap-1 text-sm font-bold uppercase tracking-widest text-accent-dark hover:text-accent-red transition-colors"
            >
              {isExpanded ? 'View Less' : 'View More'}
              <span className={`h-px bg-current transition-all duration-300 ${isExpanded ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
          </div>
        )}
      </section>

      <FeaturedBanner />

      <section id="store" className="py-24 container mx-auto px-6 scroll-mt-20">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl text-accent-dark">Our Store</h2>
        </div>
        <ProductBrowser products={GALLERY_PRODUCTS} />
      </section>

      <ContactSection />
    </>
  );
};

const MainContent: React.FC = () => {
  const { currentView } = useRouter();

  return (
    <div className="min-h-screen bg-cream-50 font-sans text-accent-dark selection:bg-accent-red selection:text-white">
      <Header />
      
      <main>
        {currentView === 'HOME' && <HomeView />}
        {currentView === 'STORE' && <StorePage />}
        {currentView === 'PRODUCT' && <ProductDetails />}
        {currentView === 'CATEGORIES' && <CategoriesPage />}
      </main>

      <Footer />
      
      {/* Global Overlays */}
      <CartPanel />
      <WishlistPanel />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <RouterProvider>
      <StoreProvider>
        <MainContent />
      </StoreProvider>
    </RouterProvider>
  );
};

export default App;