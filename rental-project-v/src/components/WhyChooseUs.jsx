// src/components/WhyChooseUs.jsx
import { Shield, Zap, Users } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Rentals",
      description: "Verified users and secure transactions",
      iconColor: "text-[#2A3D25]"
    },
    {
      icon: Zap,
      title: "Instant Booking",
      description: "Book instantly with trusted hosts",
      iconColor: "text-[#2A3D25]"
    },
    {
      icon: Users,
      title: "Trusted Community",
      description: "Join thousands of happy users",
      iconColor: "text-[#2A3D25]"
    }
  ];

  return (
    <section className="py-20 bg-brand-light dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-text-primary dark:text-white mb-12">Why Choose Grab&Go?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-20 h-20 bg-[#2A3D25]/10 dark:bg-[#2A3D25]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#2A3D25] dark:group-hover:bg-[#2A3D25] transition-all duration-300 group-hover:scale-110">
                <feature.icon className={`w-10 h-10 ${feature.iconColor} dark:text-[#4a6741] group-hover:text-white transition-colors duration-300`} />
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-white mb-2">{feature.title}</h3>
              <p className="text-text-secondary dark:text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;