import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin } from 'lucide-react';
import { PROPERTIES } from '../data';
import PropertyCard from '../components/PropertyCard';

const PropertiesPage = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-accent py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <span className="text-secondary text-xs uppercase tracking-[0.5em] font-montserrat block">
              Exclusive Portfolio
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white">Property Listings</h1>
            <p className="text-gray-400 max-w-2xl font-sans text-lg">
              Explore our curated selection of luxury condominiums, landed estates, and high-yield integrated resort properties across Malaysia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-gray-100 sticky top-20 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by location or property name..."
              className="w-full pl-12 pr-4 py-3 bg-bg border border-gray-200 focus:outline-none focus:border-primary font-sans text-sm"
            />
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <select className="flex-1 md:w-48 px-4 py-3 bg-bg border border-gray-200 font-sans text-sm focus:outline-none">
              <option>All Zones</option>
              <option>KLCC</option>
              <option>Mont Kiara</option>
              <option>Penang</option>
              <option>Johor</option>
              <option>Genting Highlands</option>
            </select>
            <select className="flex-1 md:w-48 px-4 py-3 bg-bg border border-gray-200 font-sans text-sm focus:outline-none">
              <option>Property Type</option>
              <option>Condominium</option>
              <option>Villa</option>
              <option>Commercial</option>
              <option>Resort Property</option>
            </select>
            <button className="bg-bg p-3 border border-gray-200 text-accent hover:bg-gray-100 transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROPERTIES.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <button className="border border-accent text-accent px-10 py-4 text-sm font-montserrat uppercase tracking-widest hover:bg-accent hover:text-white transition-all">
              Load More Listings
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PropertiesPage;
