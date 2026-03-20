import React from 'react';
import { motion } from 'framer-motion';
import { Download, TrendingUp, BarChart3, PieChart } from 'lucide-react';
import { MARKET_REPORTS } from '../data';

const MarketReportsPage = () => {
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
              Intelligence & Analysis
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white">Market Reports</h1>
            <p className="text-gray-400 max-w-2xl font-sans text-lg">
              Data-driven insights into Malaysia's luxury property landscape, rental yield trends, and capital appreciation forecasts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Market Highlights */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-bg border border-gray-100 space-y-4">
            <BarChart3 className="text-primary" size={32} />
            <h3 className="text-xl font-serif text-accent">Price Trends</h3>
            <p className="text-sm text-gray-500 font-sans leading-relaxed">
              Luxury residential prices in KLCC have seen a 4.2% year-on-year increase, driven by renewed foreign interest.
            </p>
          </div>
          <div className="p-8 bg-bg border border-gray-100 space-y-4">
            <TrendingUp className="text-primary" size={32} />
            <h3 className="text-xl font-serif text-accent">Yield Analysis</h3>
            <p className="text-sm text-gray-500 font-sans leading-relaxed">
              Integrated resort properties in Genting Highlands continue to outperform, with yields reaching up to 9.2%.
            </p>
          </div>
          <div className="p-8 bg-bg border border-gray-100 space-y-4">
            <PieChart className="text-primary" size={32} />
            <h3 className="text-xl font-serif text-accent">Market Share</h3>
            <p className="text-sm text-gray-500 font-sans leading-relaxed">
              The high-end segment accounts for 15% of total transactions in the Klang Valley, showing strong resilience.
            </p>
          </div>
        </div>
      </section>

      {/* Reports List */}
      <section className="py-20 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-6">
            {MARKET_REPORTS.map((report) => (
              <motion.div
                key={report.id}
                whileHover={{ x: 10 }}
                className="bg-white p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-8"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] uppercase tracking-widest text-secondary font-bold">{report.date}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                    <span className="text-[10px] uppercase tracking-widest text-gray-400">PDF Report</span>
                  </div>
                  <h3 className="text-2xl font-serif text-accent">{report.title}</h3>
                  <p className="text-gray-500 text-sm font-sans max-w-2xl">{report.summary}</p>
                </div>
                <button className="inline-flex items-center gap-3 bg-accent text-white px-8 py-3 text-xs font-montserrat uppercase tracking-widest hover:bg-primary transition-all whitespace-nowrap">
                  <Download size={16} /> Download PDF
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Advisory */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-serif text-accent">Bespoke Advisory Services</h2>
          <p className="text-gray-500 font-sans">
            Need a custom analysis for a specific portfolio or development project? Our research team provides tailored market feasibility studies and investment appraisals.
          </p>
          <button className="border border-primary text-primary px-10 py-4 text-sm font-montserrat uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
            Contact Research Team
          </button>
        </div>
      </section>
    </div>
  );
};

export default MarketReportsPage;
