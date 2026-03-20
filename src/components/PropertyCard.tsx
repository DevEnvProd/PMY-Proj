import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, MapPin, ArrowRight } from 'lucide-react';
import { Property } from '../types';
import { Link } from 'react-router-dom';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white shadow-lg overflow-hidden group border border-gray-100"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-primary text-white text-[10px] uppercase tracking-widest px-3 py-1">
          {property.type}
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex items-center text-white text-xs gap-1">
            <MapPin size={12} className="text-secondary" />
            <span className="uppercase tracking-wider">{property.zone.replace('-', ' ')}</span>
          </div>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-serif text-accent group-hover:text-primary transition-colors">
          {property.title}
        </h3>
        
        <div className="flex justify-between items-end border-b border-gray-100 pb-4">
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Price From</p>
            <p className="text-lg font-montserrat font-bold text-accent">{property.price}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Est. ROI</p>
            <div className="flex items-center gap-1 text-primary font-mono font-bold">
              <TrendingUp size={14} />
              <span>{property.roi}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {property.features.map((feature) => (
            <span key={feature} className="text-[9px] uppercase tracking-widest bg-bg text-gray-500 px-2 py-1">
              {feature}
            </span>
          ))}
        </div>

        <Link
          to={`/properties/${property.id}`}
          className="flex items-center justify-between w-full text-xs uppercase tracking-[0.2em] font-montserrat font-bold text-accent hover:text-secondary transition-colors pt-2"
        >
          View Details
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
