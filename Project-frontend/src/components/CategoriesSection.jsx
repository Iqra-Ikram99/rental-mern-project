// src/components/CategoriesSection.jsx
import { Car, Home, Laptop, Sofa, Wrench, Package } from "lucide-react";
import CategoryCard from "./CategoryCard";

const CategoriesSection = ({ onCategoryClick }) => {
  const categories = [
    { name: "Vehicles", icon: Car, color: "blue" },
    { name: "Property", icon: Home, color: "green" },
    { name: "Electronics", icon: Laptop, color: "purple" },
    { name: "Furniture", icon: Sofa, color: "orange" },
    { name: "Tools & Equipment", icon: Wrench, color: "red" },
    { name: "Others", icon: Package, color: "teal" },
  ];

  return (
    <section className="bg-brand-light dark:bg-slate-900 py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary dark:text-white mb-3">
            Browse by Category
          </h2>
          <p className="text-text-secondary dark:text-slate-400 text-lg">
            Find exactly what you're looking for
          </p>
          <div className="w-24 h-1 bg-[#2A3D25] rounded-full mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, index) => (
            <CategoryCard
              key={cat.name}
              name={cat.name}
              Icon={cat.icon}
              onClick={() => onCategoryClick(cat.name)}
              index={index}
              iconColor={cat.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
