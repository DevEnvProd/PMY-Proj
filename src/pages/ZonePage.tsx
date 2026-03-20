import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, TrendingUp, Info } from 'lucide-react';
import { ZONES, PROPERTIES } from '../data';
import PropertyCard from '../components/PropertyCard';

const ZonePage = () => {
  const { id } = useParams<{ id: string }>();
  const zone = ZONES.find((z) => z.id === id);
  const zoneProperties = PROPERTIES.filter((p) => p.zone === id);

  if (!zone) return <div className="pt-32 text-center">Zone not found</div>;

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={zone.image}
            alt={zone.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-accent/50" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to="/zones" className="inline-flex items-center gap-2 text-secondary text-xs uppercase tracking-widest font-bold mb-6 hover:text-white transition-colors">
              <ArrowLeft size={14} /> All Zones
            </Link>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">{zone.name}</h1>
            <div className="flex items-center justify-center gap-2 text-gray-300 text-sm uppercase tracking-widest">
              <MapPin size={16} className="text-secondary" />
              <span>Investment Zone Profile</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl font-serif text-accent">Zone Overview</h2>
            <p className="text-gray-600 text-lg font-sans leading-relaxed">
              {zone.description}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
              {zone.highlights.map((highlight) => (
                <div key={highlight} className="flex items-center gap-4 p-4 bg-bg border-l-4 border-secondary">
                  <span className="text-sm font-montserrat uppercase tracking-widest text-accent font-bold">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-bg p-8 space-y-8 h-fit border border-gray-100">
            <h3 className="text-xl font-serif text-accent border-b border-gray-200 pb-4">Investment Metrics</h3>
            <div className="space-y-6">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Average Rental Yield</p>
                <div className="flex items-center gap-2 text-2xl font-mono font-bold text-primary">
                  <TrendingUp size={20} />
                  <span>{id === 'genting' ? '7.5% - 9.0%' : '4.2% - 5.8%'}</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Capital Appreciation</p>
                <p className="text-2xl font-mono font-bold text-accent">3.5% p.a.</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Foreign Ownership</p>
                <p className="text-sm font-montserrat font-bold text-accent">ELIGIBLE (MM2H Friendly)</p>
              </div>
            </div>
            
            {id === 'genting' && (
              <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-sm">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Info size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Resort Zone Insight</span>
                </div>
                <p className="text-xs text-gray-600 font-sans leading-relaxed">
                  Properties adjacent to the Platinum Casino entertainment district benefit from high short-term rental demand and managed hospitality services.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Properties */}
      <section className="py-20 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-serif text-accent mb-2">Available Opportunities</h2>
            <p className="text-gray-500 text-sm font-sans">Exclusive listings within the {zone.name} corridor.</p>
          </div>

          {zoneProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {zoneProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-20 text-center border border-gray-100">
              <p className="text-gray-400 font-serif text-xl italic">New listings arriving soon for this zone.</p>
              <Link to="/contact" className="text-primary text-xs uppercase tracking-widest font-bold mt-4 inline-block hover:text-secondary">
                Inquire about off-market properties
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ZonePage;
