// src/pages/About.jsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Target, Heart, Award, Clock, Shield, Globe, TrendingUp, CheckCircle, ArrowRight, Truck, Home, Smartphone, Sofa, Zap } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: "15,000+", label: "Happy Renters", icon: Users, delay: 0 },
    { number: "2,500+", label: "Items Available", icon: Award, delay: 0.1 },
    { number: "97%", label: "Rental Success Rate", icon: Heart, delay: 0.2 },
    { number: "24/7", label: "Customer Support", icon: Clock, delay: 0.3 },
  ];

  const rentalCategories = [
    { icon: Truck, name: "Vehicles", items: "500+", description: "Cars, bikes, and more" },
    { icon: Home, name: "Property", items: "300+", description: "Homes, apartments, rooms" },
    { icon: Smartphone, name: "Electronics", items: "800+", description: "Gadgets, laptops, cameras" },
    { icon: Sofa, name: "Furniture", items: "400+", description: "Home & office furniture" },
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Safety",
      description: "Verified users, secure payments, and rental protection for every transaction",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Our Mission",
      description: "Making renting accessible, affordable, and hassle-free for everyone in Pakistan",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Heart,
      title: "Community First",
      description: "Building a trusted community of responsible renters and reliable owners",
      color: "from-red-500 to-pink-500"
    },
    {
      icon: Globe,
      title: "Nationwide Reach",
      description: "Serving renters and owners in Karachi, Lahore, Islamabad, and 15+ cities",
      color: "from-purple-500 to-indigo-500"
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-white to-brand-light/30 dark:from-primary dark:to-primary-light overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <span className="text-brand-primary text-sm font-semibold uppercase tracking-wider bg-brand-primary/10 px-4 py-2 rounded-full">
            About Grab&Go
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mt-6 mb-4">
            Pakistan's Leading <span className="text-brand-primary">Rental Marketplace</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-primary to-brand-primary-light rounded-full mx-auto mb-6"></div>
          <p className="text-text-secondary dark:text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            We're transforming how Pakistan rents - making it simple, safe, and affordable to rent anything 
            from anyone, anywhere. Join thousands who are already saving money and earning extra income.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 bg-white dark:bg-primary-light rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${stat.delay}s` }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-brand-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-text-secondary dark:text-slate-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Rental Categories */}
        <div className="mb-20">
          <h2 className={`text-2xl md:text-3xl font-bold text-center text-text-primary dark:text-white mb-12 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            What Can You Rent on Grab&Go?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {rentalCategories.map((category, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-primary-light rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 text-center ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${0.4 + index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-text-primary dark:text-white mb-2">{category.name}</h3>
                <div className="text-2xl font-bold text-brand-primary mb-1">{category.items}</div>
                <p className="text-sm text-text-secondary dark:text-slate-400">{category.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/browse" className="inline-flex items-center gap-2 text-brand-primary hover:text-brand-primary-dark font-semibold">
              Browse All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className={`transition-all duration-1000 delay-300 transform ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary dark:text-white mb-6">
              Why Choose Grab&Go?
            </h2>
            <div className="space-y-4 text-text-secondary dark:text-slate-400 leading-relaxed">
              <p className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" />
                <span><strong className="text-text-primary dark:text-white">Save Money:</strong> Rent items for a fraction of the purchase price - save up to 80% compared to buying new.</span>
              </p>
              <p className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" />
                <span><strong className="text-text-primary dark:text-white">Earn Extra Income:</strong> List your idle items and earn money when they're not in use.</span>
              </p>
              <p className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" />
                <span><strong className="text-text-primary dark:text-white">Secure Transactions:</strong> Our protection plan covers both renters and owners for peace of mind.</span>
              </p>
              <p className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" />
                <span><strong className="text-text-primary dark:text-white">Quality Assured:</strong> Every item is verified and rated by our community.</span>
              </p>
            </div>
            
            <div className="mt-8 bg-gradient-to-r from-brand-primary/5 to-brand-primary/10 rounded-2xl p-6 border border-brand-primary/20">
              <div className="flex items-center gap-3 mb-3">
                <Zap className="w-6 h-6 text-brand-primary" />
                <h3 className="font-semibold text-text-primary dark:text-white">The Smart Choice for Modern Pakistan</h3>
              </div>
              <p className="text-text-secondary dark:text-slate-400 text-sm">
                In just one year, we've helped Pakistanis save over PKR 100M in purchasing costs while 
                enabling owners to earn PKR 50M+ in extra income. Join the sharing economy revolution!
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link 
                to="/signup" 
                className="group bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-primary-dark transition-all duration-300 hover:scale-105 inline-flex items-center gap-2 shadow-lg"
              >
                Start Renting Today
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/add-item" 
                className="group border-2 border-brand-primary text-brand-primary px-8 py-3 rounded-full font-semibold hover:bg-brand-primary hover:text-white transition-all duration-300 inline-flex items-center gap-2"
              >
                List Your Item
              </Link>
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-500 transform ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-100'
          }`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-2xl p-6 text-white transform hover:scale-105 transition-all duration-300 shadow-xl">
                  <div className="text-3xl font-bold mb-2">2,500+</div>
                  <div className="text-sm opacity-90">Items Available to Rent</div>
                </div>
                <div className="bg-white dark:bg-primary-light rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                  <div className="text-2xl font-bold text-brand-primary mb-2">15+ Cities</div>
                  <div className="text-sm text-text-secondary">Nationwide Presence</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white dark:bg-primary-light rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                  <div className="text-2xl font-bold text-brand-primary mb-2">PKR 100M+</div>
                  <div className="text-sm text-text-secondary">Saved by Renters</div>
                </div>
                <div className="bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-2xl p-6 text-white transform hover:scale-105 transition-all duration-300 shadow-xl">
                  <div className="text-3xl font-bold mb-2">PKR 50M+</div>
                  <div className="text-sm opacity-90">Earned by Owners</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mb-16">
          <h2 className={`text-2xl md:text-3xl font-bold text-center text-text-primary dark:text-white mb-12 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-2xl p-6 bg-white dark:bg-primary-light shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${0.8 + index * 0.1}s` }}
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${value.color}`}></div>
                <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center mb-4 shadow-md">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-text-secondary dark:text-slate-400 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className={`bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-3xl p-8 md:p-12 text-center transition-all duration-1000 delay-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-100'
        }`}>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Start Renting or Earning?
          </h2>
          <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
            Join 15,000+ Pakistanis who are already saving money and earning extra income through Grab&Go
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-white text-brand-primary px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all hover:scale-105 inline-flex items-center gap-2"
            >
              Start Renting Today
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/add-item"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-brand-primary transition-all"
            >
              List Your Item & Earn
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;