import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { NEW_COLLECTION, GALLERY_PRODUCTS } from '../data';
import ProductCard from './ProductCard';
import SectionTitle from './SectionTitle';
import { useRouter } from '../context/RouterContext';

const StorePage: React.FC = () => {
  const { viewParams } = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState(viewParams.category || 'all');
  const [sortOption, setSortOption] = useState(viewParams.sort || 'default');

  const allProducts = [...NEW_COLLECTION, ...GALLERY_PRODUCTS];
  // Deduplicate
  const uniqueProducts = Array.from(new Map(allProducts.map(p => [p.id, p])).values());

  const filteredProducts = useMemo(() => {
    let result = uniqueProducts;

    // Search
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(lower) || 
        p.brand.toLowerCase().includes(lower)
      );
    }

    // Category
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }

    // Sort
    const res = [...result];
    if (sortOption === 'price-asc') res.sort((a, b) => a.price - b.price);
    else if (sortOption === 'price-desc') res.sort((a, b) => b.price - a.price);
    else if (sortOption === 'rating') res.sort((a, b) => b.rating - a.rating);
    else if (sortOption === 'newest') res.sort((a, b) => (a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1));

    return res;
  }, [uniqueProducts, searchTerm, activeCategory, sortOption]);

  const categories = ['all', 'women', 'men', 'unisex'];

  return (
    <div className="pt-32 pb-20 bg-cream-50 min-h-screen">
      <div className="container mx-auto px-6">
        <SectionTitle title="Our Collection" subtitle="Explore our complete range of premium fragrances." />

        {/* Toolbar */}
        <div className="bg-white p-6 shadow-sm rounded-sm mb-12 flex flex-col lg:flex-row justify-between gap-6 items-center">
          
          {/* Categories */}
          <div className="flex gap-4 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`uppercase text-xs font-bold tracking-widest px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                  activeCategory === cat ? 'bg-accent-dark text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-sm focus:outline-none focus:border-accent-dark w-full"
              />
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            {/* Sort */}
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-sm focus:outline-none focus:border-accent-dark bg-white"
            >
              <option value="default">Sort By: Default</option>
              <option value="newest">New Arrivals</option>
              <option value="rating">Best Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(p => (
              <div key={p.id} className="animate-fade-in">
                <ProductCard product={p} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500">
              No products found.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default StorePage;