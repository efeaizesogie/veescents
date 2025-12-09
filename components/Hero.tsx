import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden bg-cream-50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          
          {/* Left Column: Image & Shapes */}
          <div className="w-full md:w-1/2 relative flex justify-center items-center mb-16 md:mb-0">
            {/* Background Decorative Circle - Red */}
            <div className="absolute top-10 left-10 md:left-20 w-64 h-64 md:w-96 md:h-96 bg-accent-red rounded-full opacity-90 -z-10 translate-y-[-20%] translate-x-[-20%]"></div>
            
            {/* Decorative Elements */}
            <div className="absolute top-0 right-10 w-4 h-4 bg-accent-red rotate-45"></div>
            <div className="absolute bottom-20 left-10 w-3 h-3 border border-accent-red rotate-12"></div>
            <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-black rounded-full"></div>
            
            {/* Main Product Image */}
            <div className="relative z-10 transform hover:-translate-y-2 transition-transform duration-700">
               <div className="w-64 h-80 md:w-80 md:h-96 relative rounded-t-full overflow-hidden shadow-2xl border-4 border-white/40">
                 <img 
                    src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop" 
                    alt="Luxury Perfume" 
                    className="w-full h-full object-cover"
                 />
                 {/* Reflection effect */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none"></div>
              </div>
              
              {/* Shadow */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-4 bg-black/20 blur-xl rounded-full"></div>
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="w-full md:w-1/2 text-center md:text-left md:pl-12">
            <span className="text-gray-500 font-medium tracking-wide text-sm uppercase mb-4 block">
              Women's Dress Store
            </span>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-accent-dark leading-[1.15] mb-8">
              Smell is a word <br/>
              <span className="text-accent-dark">Perfume is</span> <br/>
              <span className="italic">Literature</span>
            </h1>

            <p className="text-gray-500 mb-10 max-w-md mx-auto md:mx-0 leading-relaxed">
              Discover scents that tell your unique story. A curated collection of fragrances designed to evoke memories and emotions.
            </p>

            <a 
              href="#new-collection"
              className="inline-block bg-accent-red text-white px-10 py-4 rounded-sm hover:bg-red-600 transition-all duration-300 shadow-lg shadow-red-200 text-sm font-bold tracking-wider uppercase transform hover:translate-y-px"
            >
              Buy Now
            </a>
            
            {/* Decorative dot on the far right */}
            <div className="absolute right-0 top-1/2 w-4 h-4 bg-accent-red rounded-full translate-x-1/2 hidden lg:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;