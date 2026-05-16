// src/components/FeaturedListings.jsx
import ItemCard from './ItemCard';

const FeaturedListings = ({ items, onViewDetails, onAddToCart, onViewAll }) => {
  return (
    <section className="py-20 bg-white dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-text-primary dark:text-white">Featured Listings</h2>
            <p className="text-text-secondary dark:text-slate-400 mt-2">Handpicked items just for you</p>
          </div>
          <button 
            onClick={onViewAll}
            className="text-[#2A3D25] dark:text-[#4a6741] font-medium hover:text-[#1E3D1A] dark:hover:text-[#5a7751] transition-colors flex items-center gap-2"
          >
            View all →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ItemCard
                item={{
                  id: item.id,
                  title: item.name,
                  image: item.image,
                  price: item.price,
                  category: item.category,
                  location: item.location,
                }}
                onViewDetails={() => onViewDetails(item)}
                onAddToCart={() => onAddToCart(item)}
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default FeaturedListings;