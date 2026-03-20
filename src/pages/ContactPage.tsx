import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="pt-20">
      <section className="bg-accent py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <span className="text-secondary text-xs uppercase tracking-[0.5em] font-montserrat block">
              Connect with us
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white">Contact Advisory</h1>
            <p className="text-gray-400 max-w-2xl font-sans text-lg">
              Our specialist advisors are ready to assist you with bespoke property acquisition and investment strategies.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif text-accent">Global Headquarters</h2>
              <p className="text-gray-500 font-sans leading-relaxed">
                Located in the heart of Kuala Lumpur's financial district, our office is open for private consultations by appointment.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-bg flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-montserrat font-bold text-accent text-xs uppercase tracking-widest mb-2">Address</h4>
                  <p className="text-gray-600 text-sm font-sans leading-relaxed">
                    Level 35, Platinum Tower, KLCC,<br />
                    50088 Kuala Lumpur, Malaysia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-bg flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-montserrat font-bold text-accent text-xs uppercase tracking-widest mb-2">Phone</h4>
                  <p className="text-gray-600 text-sm font-sans leading-relaxed">
                    +60 3 2166 8888 (Main Line)<br />
                    +60 12 345 6789 (WhatsApp Advisory)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-bg flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-montserrat font-bold text-accent text-xs uppercase tracking-widest mb-2">Email</h4>
                  <p className="text-gray-600 text-sm font-sans leading-relaxed">
                    advisory@primemalaysia.com<br />
                    media@primemalaysia.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-bg p-10 border border-gray-100 shadow-xl">
            <h3 className="text-2xl font-serif text-accent mb-8">Inquiry Form</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-primary font-sans text-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-primary font-sans text-sm" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Interest Area</label>
                <select className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-primary font-sans text-sm">
                  <option>Luxury Residential</option>
                  <option>Integrated Resort Properties</option>
                  <option>Commercial Investment</option>
                  <option>Market Advisory</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Message</label>
                <textarea rows={5} className="w-full px-4 py-3 border border-gray-200 focus:outline-none focus:border-primary font-sans text-sm" placeholder="Tell us about your investment requirements..."></textarea>
              </div>

              <button className="w-full bg-primary text-white py-4 text-sm font-montserrat uppercase tracking-widest hover:bg-opacity-90 transition-all flex items-center justify-center gap-3">
                Send Inquiry <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-gray-200 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=2000"
          alt="Map Location"
          className="w-full h-full object-cover grayscale opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-6 shadow-2xl border border-gray-100 text-center">
            <MapPin className="text-primary mx-auto mb-2" size={32} />
            <p className="text-xs font-montserrat font-bold uppercase tracking-widest text-accent">Platinum Tower, KLCC</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
