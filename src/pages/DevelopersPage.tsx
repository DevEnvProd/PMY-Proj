import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Star, ExternalLink } from 'lucide-react';
import { DEVELOPERS } from '../data';

const DevelopersPage = () => {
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
              Industry Leaders
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white">Developer Directory</h1>
            <p className="text-gray-400 max-w-2xl font-sans text-lg">
              We partner with Malaysia's most reputable developers to ensure every investment is backed by quality, integrity, and visionary design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Directory */}
      <section className="py-20 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DEVELOPERS.map((dev) => (
              <div key={dev.id} className="bg-white p-10 border border-gray-100 shadow-sm flex gap-8 items-start">
                <div className="w-24 h-24 bg-bg shrink-0 overflow-hidden border border-gray-100 p-2">
                  <img src={dev.logo} alt={dev.name} className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-serif text-accent">{dev.name}</h3>
                    {dev.featured && (
                      <div className="flex items-center gap-1 bg-secondary/10 text-secondary px-2 py-1 rounded-sm">
                        <Star size={12} fill="currentColor" />
                        <span className="text-[9px] font-bold uppercase tracking-widest">Featured Partner</span>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm font-sans leading-relaxed">{dev.description}</p>
                  <div className="flex gap-6 pt-2">
                    <button className="text-[10px] uppercase tracking-widest font-bold text-primary hover:text-secondary transition-colors flex items-center gap-2">
                      View Projects <Building2 size={14} />
                    </button>
                    <button className="text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-accent transition-colors flex items-center gap-2">
                      Official Site <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner with us */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-serif text-accent">Developer Partnership Program</h2>
          <p className="text-gray-500 font-sans">
            Are you a developer looking to showcase your premium projects to our global network of high-net-worth investors? Join our exclusive directory.
          </p>
          <button className="bg-primary text-white px-10 py-4 text-sm font-montserrat uppercase tracking-widest hover:bg-opacity-90 transition-all">
            Inquire about Partnership
          </button>
        </div>
      </section>
    </div>
  );
};

export default DevelopersPage;
