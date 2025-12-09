import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';

const FeaturedCategories: React.FC = () => {
  const { navigateTo } = useRouter();

  const categories = [
    {
      id: 'women',
      label: 'Women',
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop',
      description: 'Elegant & timeless'
    },
    {
      id: 'men',
      label: 'Men',
      image: 'https://images.unsplash.com/photo-1590156424570-698d124ec7dd?q=80&w=800&auto=format&fit=crop',
      description: 'Bold & sophisticated'
    },
    {
      id: 'unisex',
      label: 'Unisex',
      image: 'https://images.unsplash.com/photo-1512777576255-a876cea05f8e?q=80&w=800&auto=format&fit=crop',
      description: 'Shared & modern'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-serif text-4xl text-accent-dark mb-2">Shop by Category</h2>
            <p className="text-gray-500">Find the perfect scent for everyone</p>
          </div>
          <button 
            onClick={() => navigateTo('CATEGORIES')}
            className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent-red hover:text-accent-dark transition-colors"
          >
            See All Categories <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div 
              key={cat.id}
              onClick={() => navigateTo('STORE', { category: cat.id })}
              className="group relative h-[400px] overflow-hidden cursor-pointer"
            >
              <img 
                src={cat.image} 
                alt={cat.label} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8 text-white">
                <span className="block text-xs font-bold uppercase tracking-widest mb-2 opacity-80">{cat.description}</span>
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-3xl">{cat.label}</h3>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <button 
                onClick={() => navigateTo('CATEGORIES')}
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-accent-red"
            >
                See All Categories <ArrowRight size={16} />
            </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;