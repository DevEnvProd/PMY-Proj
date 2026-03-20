import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, ShieldCheck, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROPERTIES, ZONES, MARKET_REPORTS } from '../data';
import PropertyCard from '../components/PropertyCard';
import ZoneCard from '../components/ZoneCard';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=2000"
            alt="Kuala Lumpur Skyline"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-accent/60 mix-blend-multiply" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary text-sm uppercase tracking-[0.5em] font-montserrat mb-6 block">
              Excellence in Malaysian Real Estate
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight">
              Where Wealth <br /> Meets Property
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 font-sans leading-relaxed">
              Curating the most exclusive investment opportunities across Malaysia's premier economic zones and integrated resort districts.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/properties"
                className="bg-secondary text-white px-10 py-4 text-sm font-montserrat uppercase tracking-[0.2em] hover:bg-opacity-90 transition-all w-full sm:w-auto"
              >
                View Properties
              </Link>
              <Link
                to="/zones"
                className="border border-white text-white px-10 py-4 text-sm font-montserrat uppercase tracking-[0.2em] hover:bg-white hover:text-accent transition-all w-full sm:w-auto"
              >
                Explore Zones
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-20 px-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center text-primary">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-4xl font-mono font-bold text-accent">7.5% - 12%</h3>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-montserrat">Average Annual Yield</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center text-primary">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-4xl font-mono font-bold text-accent">RM 25B+</h3>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-montserrat">Assets Under Advisory</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-bg rounded-full flex items-center justify-center text-primary">
              <Globe size={32} />
            </div>
            <h3 className="text-4xl font-mono font-bold text-accent">45+</h3>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-montserrat">Global Partner Networks</p>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-secondary text-xs uppercase tracking-[0.3em] font-montserrat font-bold">
                Curated Selection
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-accent">Featured Properties</h2>
            </div>
            <Link to="/properties" className="flex items-center gap-2 text-primary text-xs uppercase tracking-widest font-bold hover:gap-4 transition-all">
              View All Listings <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROPERTIES.slice(0, 3).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Investment Zones */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <span className="text-secondary text-xs uppercase tracking-[0.3em] font-montserrat font-bold">
              Strategic Locations
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-accent">Investment Zones</h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-sans">
              From the high-altitude luxury of Genting Highlands to the southern gateway of Johor, we cover Malaysia's most lucrative property corridors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ZONES.map((zone) => (
              <ZoneCard key={zone.id} zone={zone} />
            ))}
          </div>
        </div>
      </section>

      {/* Partner Spotlight */}
      <section className="relative py-32 px-6 overflow-hidden bg-accent text-white">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&q=80&w=1000"
            alt="Resort"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="lg:w-1/2 space-y-8">
            <span className="text-secondary text-xs uppercase tracking-[0.3em] font-montserrat font-bold">
              Partner Spotlight
            </span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              Platinum Resort <br /> Developments
            </h2>
            <p className="text-gray-400 text-lg font-sans leading-relaxed">
              Own a piece of Genting's premier entertainment district. We partner with Platinum Resort Developments to offer exclusive investment packages with guaranteed rental returns in Malaysia's most visited integrated resort zones.
            </p>
            <ul className="space-y-4">
              {['Platinum Casino Adjacent Properties', 'Guaranteed 7% Rental Yield', 'Full Management Services', 'Exclusive Investor Benefits'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-montserrat uppercase tracking-widest text-gray-300">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/partners/platinum"
              className="inline-block bg-secondary text-white px-10 py-4 text-sm font-montserrat uppercase tracking-[0.2em] hover:bg-opacity-90 transition-all mt-6"
            >
              Explore Partnership
            </Link>
          </div>
        </div>
      </section>

      {/* Market Reports */}
      <section className="py-32 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <span className="text-secondary text-xs uppercase tracking-[0.3em] font-montserrat font-bold">
                Data-Driven Insights
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-accent">Market Reports</h2>
            </div>
            <Link to="/market-reports" className="flex items-center gap-2 text-primary text-xs uppercase tracking-widest font-bold hover:gap-4 transition-all">
              All Reports <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MARKET_REPORTS.map((report) => (
              <div key={report.id} className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] uppercase tracking-widest text-secondary font-bold">{report.date}</span>
                  <div className="bg-bg p-2 text-primary">
                    <TrendingUp size={20} />
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-accent mb-4">{report.title}</h3>
                <p className="text-gray-500 text-sm mb-8 font-sans leading-relaxed">{report.summary}</p>
                <Link to={report.downloadUrl} className="text-xs uppercase tracking-widest font-bold text-primary hover:text-secondary transition-colors">
                  Download Report
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6 bg-white border-y border-gray-100">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-serif text-accent">Prime Property Brief</h2>
          <p className="text-gray-500 font-sans">
            Subscribe to our weekly newsletter for exclusive off-market listings, policy updates, and expert market analysis.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Your professional email"
              className="flex-1 px-6 py-4 border border-gray-200 focus:outline-none focus:border-primary font-sans text-sm"
            />
            <button className="bg-primary text-white px-10 py-4 text-sm font-montserrat uppercase tracking-widest hover:bg-opacity-90 transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
