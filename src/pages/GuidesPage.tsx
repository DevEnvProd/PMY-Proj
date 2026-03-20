import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ShieldCheck, Landmark, Calculator, Info } from 'lucide-react';
import { GUIDES } from '../data';

const GuidesPage = () => {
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
              Knowledge Base
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white">Investment Guides</h1>
            <p className="text-gray-400 max-w-2xl font-sans text-lg">
              Everything you need to know about navigating the Malaysian property market as a local or international investor.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Landmark, title: 'Legal & Policy', desc: 'Ownership laws, MM2H, and stamp duty.' },
            { icon: Calculator, title: 'Financing', desc: 'Mortgage options and interest rate trends.' },
            { icon: ShieldCheck, title: 'Due Diligence', desc: 'Verifying developers and title searches.' },
            { icon: BookOpen, title: 'Taxation', desc: 'RPGT, income tax on rentals, and incentives.' },
          ].map((cat) => (
            <div key={cat.title} className="p-8 bg-bg border border-gray-100 space-y-4 hover:border-secondary transition-colors">
              <cat.icon className="text-primary" size={32} />
              <h3 className="text-xl font-serif text-accent">{cat.title}</h3>
              <p className="text-sm text-gray-500 font-sans leading-relaxed">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Guides */}
      <section className="py-20 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif text-accent mb-12">Essential Reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {GUIDES.map((guide) => (
              <div key={guide.id} className="bg-white p-10 shadow-sm border border-gray-100 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] uppercase tracking-widest text-secondary font-bold">{guide.category}</span>
                  <div className="bg-bg p-2 text-primary">
                    <BookOpen size={20} />
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-accent mb-4">{guide.title}</h3>
                <p className="text-gray-500 text-sm mb-8 font-sans leading-relaxed flex-1">{guide.description}</p>
                <button className="text-xs uppercase tracking-widest font-bold text-primary hover:text-secondary transition-colors inline-flex items-center gap-2">
                  Read Full Guide <Info size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif text-accent mb-12 text-center">Common Questions</h2>
          <div className="space-y-6">
            {[
              { q: 'Can foreigners buy landed property in Malaysia?', a: 'Yes, but it is subject to state-specific minimum price thresholds, typically starting from RM 1 million to RM 2 million depending on the zone.' },
              { q: 'What is the RPGT (Real Property Gains Tax)?', a: 'It is a tax on the profit from selling property. For foreigners, it is generally 30% if sold within 5 years, and 10% after that.' },
              { q: 'How does the MM2H program affect property ownership?', a: 'The Malaysia My Second Home (MM2H) program often provides lower price thresholds for property purchases in certain states.' },
            ].map((faq, i) => (
              <div key={i} className="p-6 border border-gray-100 bg-bg">
                <h4 className="font-montserrat font-bold text-accent text-sm uppercase tracking-wider mb-2">{faq.q}</h4>
                <p className="text-gray-600 text-sm font-sans leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GuidesPage;
