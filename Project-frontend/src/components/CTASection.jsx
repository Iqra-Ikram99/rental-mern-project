// src/components/CTASection.jsx
import { Link } from 'react-router-dom';

const CTASection = ({ isLoggedIn }) => {
  return (
    <section className="py-16 bg-[#2A3D25] text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start renting?</h2>
        <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
          Join thousands of users who are already saving money by renting instead of buying
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link 
            to={isLoggedIn ? "/browse" : "/signup"} 
            className="bg-white text-[#2A3D25] px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all hover:scale-105"
          >
            {isLoggedIn ? "Start Browsing" : "Get Started"}
          </Link>
          <Link 
            to={isLoggedIn ? "/browse" : "/login"} 
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#2A3D25] transition-all hover:scale-105"
          >
            Browse Items
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;