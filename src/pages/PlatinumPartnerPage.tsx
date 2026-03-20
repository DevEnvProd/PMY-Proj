import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, TrendingUp, ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const PlatinumPartnerPage = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-accent">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&q=80&w=2000"
            alt="Platinum Resort"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-secondary text-sm uppercase tracking-[0.5em] font-montserrat mb-6 block">
              Strategic Partner Spotlight
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight">
              Platinum Resort <br /> Developments
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 font-sans leading-relaxed">
              Redefining luxury living in Malaysia's premier integrated resort zones. Exclusive real estate opportunities adjacent to the world-class Platinum Casino.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif text-accent leading-tight">
              Own a Piece of Genting's <br /> Premier Entertainment District
            </h2>
            <p className="text-gray-600 text-lg font-sans leading-relaxed">
              Platinum Resort Developments is the visionary force behind the most sought-after addresses in Genting Highlands. By integrating high-altitude luxury with the vibrant energy of the Platinum Casino district, they create assets that offer both lifestyle prestige and exceptional financial performance.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <h4 className="text-3xl font-mono font-bold text-primary">RM 8.5B</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-montserrat">Gross Development Value</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-3xl font-mono font-bold text-primary">12,000+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-montserrat">Units Delivered</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000"
              alt="Platinum Property"
              className="w-full h-[500px] object-cover shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-secondary p-10 hidden md:block">
              <Star className="text-white mb-4" size={32} />
              <p className="text-white font-serif text-xl italic">"The Gold Standard of <br /> Resort Living"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Packages */}
      <section className="py-32 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <span className="text-secondary text-xs uppercase tracking-[0.3em] font-montserrat font-bold">
              Exclusive Opportunities
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-accent">Investor Packages</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'The Platinum Suite',
                type: 'Serviced Residence',
                yield: '7.0% Guaranteed',
                benefits: ['Casino VIP Access', 'Complimentary Stays', 'Full Management'],
                price: 'RM 1.5M'
              },
              {
                title: 'Resort Estate',
                type: 'Luxury Villa',
                yield: '8.5% Projected',
                benefits: ['Private Concierge', 'Golf Club Membership', 'High Appreciation'],
                price: 'RM 4.2M'
              },
              {
                title: 'Commercial Hub',
                type: 'Retail Space',
                yield: '9.2% Projected',
                benefits: ['High Footfall', 'Anchor Tenant Support', 'Long-term Lease'],
                price: 'RM 6.8M'
              }
            ].map((pkg) => (
              <div key={pkg.title} className="bg-white p-10 border border-gray-100 shadow-sm flex flex-col">
                <h3 className="text-2xl font-serif text-accent mb-2">{pkg.title}</h3>
                <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-6">{pkg.type}</p>
                
                <div className="bg-bg p-6 mb-8 text-center">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Guaranteed Yield</p>
                  <p className="text-3xl font-mono font-bold text-primary">{pkg.yield}</p>
                </div>

                <ul className="space-y-4 mb-10 flex-1">
                  {pkg.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-xs font-montserrat uppercase tracking-wider text-gray-600">
                      <ShieldCheck size={16} className="text-secondary" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <div className="pt-8 border-t border-gray-100">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Starting From</p>
                  <p className="text-xl font-montserrat font-bold text-accent mb-6">{pkg.price}</p>
                  <Link to="/contact" className="block text-center bg-accent text-white py-4 text-xs font-montserrat uppercase tracking-widest hover:bg-primary transition-colors">
                    Inquire Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-serif">Ready to Invest in Excellence?</h2>
          <p className="text-gray-300 font-sans text-lg">
            Download the Platinum Resort Developments Investor Prospectus for a detailed breakdown of current and upcoming opportunities in the Genting Highlands entertainment district.
          </p>
          <button className="inline-flex items-center gap-3 bg-secondary text-white px-10 py-4 text-sm font-montserrat uppercase tracking-widest hover:bg-opacity-90 transition-all">
            <Download size={18} /> Download Prospectus
          </button>
        </div>
      </section>
    </div>
  );
};

export default PlatinumPartnerPage;
