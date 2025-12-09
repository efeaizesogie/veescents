import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingCart, User, Menu, X, ChevronDown } from 'lucide-react';
import { NavLink } from '../types';
import SearchOverlay from './SearchOverlay';
import { useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';

const NAV_LINKS: NavLink[] = [
  { label: 'Home', view: 'HOME', hasDropdown: false },
  { 
    label: 'Products', 
    view: 'STORE', 
    hasDropdown: true,
    dropdownItems: [
      { label: 'All Products', view: 'STORE' },
      { label: 'New Arrivals', view: 'STORE', params: { sort: 'newest' } },
      { label: 'Best Sellers', view: 'STORE', params: { sort: 'rating' } }
    ]
  },
  { 
    label: 'Categories', 
    view: 'CATEGORIES', 
    hasDropdown: true,
    dropdownItems: [
      { label: 'Women', view: 'STORE', params: { category: 'women' } },
      { label: 'Men', view: 'STORE', params: { category: 'men' } },
      { label: 'Unisex', view: 'STORE', params: { category: 'unisex' } }
    ]
  },
  { label: 'Pages', view: 'HOME', hasDropdown: true }, // Placeholder
  { label: 'Blog', view: 'HOME', hasDropdown: false }, // Placeholder
  { label: 'Contact us', view: 'HOME', params: { section: 'contact' }, hasDropdown: false },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const { cartCount, wishlist, setIsCartOpen, setIsWishlistOpen } = useStore();
  const { navigateTo } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link: NavLink) => {
    if (link.params?.section) {
      // If it's a section on home, navigate home then scroll
      navigateTo('HOME');
      setTimeout(() => {
        const el = document.getElementById(link.params.section);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigateTo(link.view, link.params);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-4' : 'bg-cream-50 py-6'
        }`}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="w-1/4">
            <button onClick={() => navigateTo('HOME')} className="font-serif text-3xl font-bold text-accent-red">
              Veescents
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center flex-1 space-x-8">
            {NAV_LINKS.map((link) => (
              <div 
                key={link.label} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(link.label)}
              >
                <button 
                  onClick={() => handleNavClick(link)}
                  className="text-accent-dark hover:text-accent-red text-sm font-medium transition-colors flex items-center gap-1 py-2"
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown size={14} className="text-gray-400 group-hover:text-accent-red" />}
                </button>

                {/* Dropdown Menu */}
                {link.hasDropdown && activeDropdown === link.label && link.dropdownItems && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-48 animate-fade-in">
                    <div className="bg-white shadow-xl rounded-sm py-2 border-t-2 border-accent-red">
                      {link.dropdownItems.map((item, idx) => (
                        <button
                          key={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigateTo(item.view, item.params);
                            setActiveDropdown(null);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-accent-red transition-colors"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Icons */}
          <div className="w-1/4 flex items-center justify-end space-x-5 text-gray-600">
            <button 
              className="hover:text-accent-red transition-colors"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open Search"
            >
              <Search size={20} />
            </button>
            
            <button 
              className="hover:text-accent-red transition-colors hidden sm:block relative"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Open Wishlist"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-accent-red rounded-full"></span>
              )}
            </button>
            
            <button 
              className="hover:text-accent-red transition-colors relative"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Cart"
            >
              <ShoppingCart size={20} />
              <span className={`absolute -top-2 -right-2 bg-accent-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center transition-transform ${cartCount > 0 ? 'scale-100' : 'scale-0'}`}>
                {cartCount}
              </span>
            </button>
            
            <button className="hover:text-accent-red transition-colors hidden sm:flex items-center gap-2">
              <span className="text-xs font-medium">Account</span>
              <User size={20} />
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden hover:text-accent-red"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-6 flex flex-col space-y-4 max-h-[80vh] overflow-y-auto">
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                <button 
                  className="w-full text-left text-accent-dark hover:text-accent-red font-medium py-2 border-b border-gray-50 last:border-0 flex justify-between items-center"
                  onClick={() => {
                    if (!link.hasDropdown) {
                      handleNavClick(link);
                    } else {
                       // Toggle logic for mobile could go here, for now just go to main link
                       handleNavClick(link);
                    }
                  }}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown size={14} />}
                </button>
                {/* Simple mobile sublevel */}
                {link.hasDropdown && link.dropdownItems && (
                  <div className="pl-4 py-2 space-y-2 bg-gray-50">
                    {link.dropdownItems.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                           navigateTo(item.view, item.params);
                           setIsMobileMenuOpen(false);
                        }}
                        className="block text-sm text-gray-500 hover:text-accent-red"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </header>
      
      {/* Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Header;