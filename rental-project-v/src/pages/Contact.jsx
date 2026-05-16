// src/pages/Contact.jsx
import React, { useState, useEffect} from "react";
import { useLocation, Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Headphones } from "lucide-react";

const Contact = () => {
  const location = useLocation();
  
  // Get selected item directly from location state or localStorage without using an Effect
  const getInitialSelectedItem = () => {
    const stateItem = location.state?.item;
    if (stateItem) {
      // Store in localStorage for persistence
      localStorage.setItem('selectedCartItem', JSON.stringify(stateItem));
      return stateItem;
    }
    
    const storedItem = localStorage.getItem('selectedCartItem');
    return storedItem ? JSON.parse(storedItem) : null;
  };

  // Initialize state directly with the value - no Effect needed!
  const [selectedItem] = useState(getInitialSelectedItem);
  
  // Initialize form subject based on selected item
  const getInitialSubject = () => {
    const item = getInitialSelectedItem();
    return item ? `Inquiry about renting ${item.name}` : '';
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: getInitialSubject(),
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Simple effect for cleanup only 
  useEffect(() => {
    // Clean up localStorage when component unmounts 
    return () => {
      localStorage.removeItem('selectedCartItem');
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ 
        name: '', 
        email: '', 
        phone: '', 
        subject: '', 
        message: '' 
      });
      // Clear the selected item after submission
      localStorage.removeItem('selectedCartItem');
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="pt-28 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-white to-brand-light/30 dark:from-primary dark:to-primary-light min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-brand-primary text-sm font-semibold uppercase tracking-wider bg-brand-primary/10 px-4 py-2 rounded-full">
            Get in Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mt-6 mb-4">
            Contact <span className="text-brand-primary">Us</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-brand-primary to-brand-primary-light rounded-full mx-auto mb-6"></div>
          <p className="text-text-secondary dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Have questions about renting or listing items? We're here to help 24/7.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-primary-light rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary dark:text-white mb-2">Email Us</h3>
              <p className="text-text-secondary dark:text-slate-400 text-sm mb-2">For general inquiries</p>
              <a href="mailto:support@grabandgo.pk" className="text-brand-primary hover:underline font-medium">
                support@grabandgo.pk
              </a>
            </div>

            <div className="bg-white dark:bg-primary-light rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary dark:text-white mb-2">Call Us</h3>
              <p className="text-text-secondary dark:text-slate-400 text-sm mb-2">Available 24/7</p>
              <a href="tel:+923001234567" className="text-brand-primary hover:underline font-medium">
                +92 300 1234567
              </a>
            </div>

            <div className="bg-white dark:bg-primary-light rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-primary-light rounded-xl flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary dark:text-white mb-2">Visit Us</h3>
              <p className="text-text-secondary dark:text-slate-400 text-sm">
                Lahore<br />
                Pakistan
              </p>
            </div>

            {/* Support Hours */}
            <div className="bg-gradient-to-r from-brand-primary/10 to-brand-primary/5 rounded-2xl p-6 border border-brand-primary/20">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-5 h-5 text-brand-primary" />
                <h3 className="font-semibold text-text-primary dark:text-white">Support Hours</h3>
              </div>
              <div className="space-y-2 text-sm text-text-secondary dark:text-slate-400">
                <p>Monday - Friday: 9:00 AM - 9:00 PM</p>
                <p>Saturday: 10:00 AM - 6:00 PM</p>
                <p>Sunday: 11:00 AM - 4:00 PM</p>
                <p className="text-brand-primary font-medium mt-2">Emergency support: 24/7</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-primary-light rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-text-primary dark:text-white mb-6">Send us a Message</h2>
              
              {selectedItem && (
                <div className="mb-8 rounded-xl border-2 border-brand-primary/20 bg-brand-primary/5 p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-brand-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Headphones className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-wider text-brand-primary font-semibold">Inquiry About</p>
                      <h3 className="text-xl font-semibold text-text-primary dark:text-white mt-1">{selectedItem.name}</h3>
                      <p className="text-sm text-text-secondary dark:text-slate-400 mt-1">
                        {selectedItem.category} · {selectedItem.condition} · {selectedItem.location}
                      </p>
                      <p className="text-brand-primary font-bold mt-2">Rs {selectedItem.price}/day</p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-text-primary dark:text-white mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-primary px-4 py-3 text-text-primary dark:text-white outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text-primary dark:text-white mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-primary px-4 py-3 text-text-primary dark:text-white outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-text-primary dark:text-white mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="03xx-xxxxxxx"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-primary px-4 py-3 text-text-primary dark:text-white outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-text-primary dark:text-white mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="What is this about?"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-primary px-4 py-3 text-text-primary dark:text-white outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-text-primary dark:text-white mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                    placeholder="Tell us how we can help you..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-primary px-4 py-3 text-text-primary dark:text-white outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white px-6 py-4 rounded-xl text-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>

                {submitted && (
                  <div className="flex items-center gap-3 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                    <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <p className="text-emerald-700 dark:text-emerald-300 font-medium">
                      Thanks! Your message has been sent. We'll get back to you within 24 hours.
                    </p>
                  </div>
                )}
              </form>

              {/* FAQ Quick Links */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                <p className="text-center text-text-secondary dark:text-slate-400 text-sm">
                  Looking for quick answers? Check our{' '}
                  <Link to="/faq" className="text-brand-primary hover:underline font-medium">
                    FAQ page
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <div className="bg-white dark:bg-primary-light rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-text-primary dark:text-white mb-4 text-center">Find Us Here</h3>
            <div className="rounded-xl overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.456789012345!2d67.070123456789!3d24.860123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDUxJzM2LjQiTiA2N8KwMDQnMTIuNCJF!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Grab&Go Office Location"
                className="grayscale hover:grayscale-0 transition-all duration-300"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;