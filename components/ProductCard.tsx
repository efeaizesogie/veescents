import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const { navigateTo } = useRouter();
  
  const isWishlisted = isInWishlist(product.id);
  const EXCHANGE_RATE = 1600;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleClick = () => {
    navigateTo('PRODUCT', { id: product.id });
  };

  return (
    <div className="group flex flex-col items-center relative" onClick={handleClick}>
      {/* Wishlist Button - Absolute positioning for easy access */}
      <button 
        onClick={handleWishlist}
        className="absolute top-2 right-2 z-20 p-2 rounded-full bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white text-accent-red shadow-sm transform translate-y-2 group-hover:translate-y-0"
        aria-label="Toggle Wishlist"
      >
        <Heart 
          size={18} 
          className={`transition-colors duration-300 ${isWishlisted ? 'fill-accent-red text-accent-red' : 'text-gray-400 hover:text-accent-red'}`} 
        />
      </button>

      {/* Image Container */}
      <div className="relative w-full aspect-[4/5] bg-gray-100 mb-6 overflow-hidden rounded-sm cursor-pointer">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        
        {/* Overlay Action */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`text-xs ${i < product.rating ? 'text-accent-red' : 'text-gray-300'}`}>★</span>
        ))}
      </div>

      {/* Info */}
      <h3 className="font-serif text-lg text-accent-dark mb-1 group-hover:text-accent-red transition-colors cursor-pointer text-center">
        {product.name}
      </h3>
      <p className="text-gray-500 text-xs uppercase tracking-wide mb-2">{product.brand}</p>
      
      {/* Price & Add to Cart */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-accent-red font-medium">₦{(product.price * EXCHANGE_RATE).toLocaleString()}</span>
        <button 
          onClick={handleAddToCart}
          className="text-xs font-bold uppercase border-b border-transparent hover:border-accent-dark text-gray-400 hover:text-accent-dark transition-all pb-0.5 active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;