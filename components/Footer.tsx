import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-cream-100 pt-20 pb-10 border-t border-gray-200">
      <div className="container mx-auto px-6">
        
        {/* Brand Strip */}
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 mb-20 opacity-60 grayscale">
          {['MARK', 'Clasik', 'vagoda', 'katerio', 'MANICA'].map((brand) => (
            <span key={brand} className="text-xl md:text-2xl font-serif font-bold tracking-widest uppercase">
              {brand}
            </span>
          ))}
        </div>

        {/* Instagram Feed Strip (Mini) */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mb-16">
            {[1,2,3,4,5,6].map((i) => (
                <div key={i} className="aspect-square bg-gray-200 relative group overflow-hidden cursor-pointer">
                    <img src={`https://picsum.photos/300/300?random=${i+10}`} alt="Instagram" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Instagram className="text-white w-6 h-6" />
                    </div>
                </div>
            ))}
        </div>

        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-gray-300 pb-10">
          <div className="mb-6 md:mb-0">
             <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Contact</div>
             <div className="text-sm text-gray-600">+1 (234) 567-8900</div>
          </div>
          
          <div className="mb-6 md:mb-0 text-center">
            <a href="#" className="font-serif text-3xl font-bold text-accent-red">Veescents</a>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Follow Me</div>
            <div className="flex space-x-4 text-gray-400">
                <Facebook size={16} className="hover:text-accent-red cursor-pointer" />
                <Twitter size={16} className="hover:text-accent-red cursor-pointer" />
                <Instagram size={16} className="hover:text-accent-red cursor-pointer" />
                <Linkedin size={16} className="hover:text-accent-red cursor-pointer" />
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
            <p>Privacy Policy | Terms & Condition</p>
            <p>&copy; {new Date().getFullYear()} Veescents. All rights reserved.</p>
            <div className="flex gap-2 mt-2 md:mt-0">
                <div className="w-8 h-5 bg-gray-200 rounded"></div>
                <div className="w-8 h-5 bg-gray-200 rounded"></div>
                <div className="w-8 h-5 bg-gray-200 rounded"></div>
            </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;