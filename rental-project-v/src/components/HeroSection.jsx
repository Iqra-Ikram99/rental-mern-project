// src/components/HeroSection.jsx
import { Search } from 'lucide-react';
import hero from '../assets/hero.png';

const HeroSection = ({ onSearch }) => {
  const handleSearch = (term) => {
    if (term && term.trim()) {
      onSearch(term);
    } else {
      onSearch('');
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden -mt-16">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${hero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >

      </div>

      {/* for text readability  */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content Container */}
      <div className="relative z-10 flex items-center min-h-screen pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="w-full lg:w-1/2 xl:w-5/12">
            {/* Heading - Green color for "From Anyone" */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-5 animate-fade-in">
              <span className="text-white">Rent Anything,</span>
              <br />
              <span className="text-[#2A3D25] drop-shadow-lg">
                From Anyone
              </span>
            </h2>
            
            {/* Subheading */}
            <p className="text-base sm:text-lg text-white mb-8 max-w-lg animate-fade-in-up drop-shadow-md">
              Cars, electronics, furniture, tools — find it all on Grab&Go. 
              List your items and start earning today.
            </p>

            {/* Search Bar */}
            <div className="animate-fade-in-up animation-delay-200">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="flex items-center p-1.5">
                  <div className="pl-4">
                    <Search className="w-5 h-5 text-[#2A3D25]" />
                  </div>
                  <input
                    type="text"
                    id="heroSearchInput"
                    placeholder="Search cars, electronics, property..."
                    className="flex-1 py-3.5 px-3 text-gray-700 placeholder:text-gray-400 focus:outline-none rounded-full bg-transparent text-base"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const searchTerm = document.getElementById('heroSearchInput')?.value;
                        handleSearch(searchTerm);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      const searchTerm = document.getElementById('heroSearchInput')?.value;
                      handleSearch(searchTerm);
                    }}
                    className="bg-[#2A3D25] hover:bg-[#1E3D1A] text-white font-semibold py-3 px-6 sm:px-8 rounded-full transition-all duration-300 hover:scale-105 whitespace-nowrap shadow-lg"
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
            
            {/* Popular searches */}
            <div className="mt-6 flex flex-wrap gap-2 animate-fade-in-up animation-delay-300">
              <span className="text-white/80 text-sm drop-shadow-md">Popular:</span>
              {['Car', 'Laptop', 'Apartment', 'Camera', 'Bike'].map((term) => (
                <button
                  key={term}
                  onClick={() => handleSearch(term)}
                  className="text-white hover:text-white text-sm px-3 py-1.5 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm transition-all duration-300"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll-down"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollDown {
          0% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(10px); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(10px); }
        }
        .animate-fade-in { animation: fadeIn 0.6s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out forwards; }
        .animate-scroll-down { animation: scrollDown 1.5s infinite; }
        .animate-bounce { animation: bounce 2s infinite; }
        .animation-delay-200 { animation-delay: 0.2s; opacity: 0; animation-fill-mode: forwards; }
        .animation-delay-300 { animation-delay: 0.3s; opacity: 0; animation-fill-mode: forwards; }
      `}</style>
    </section>
  );
};

export default HeroSection;