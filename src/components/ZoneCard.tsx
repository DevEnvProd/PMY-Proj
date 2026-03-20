import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Zone } from '../types';

interface ZoneCardProps {
  zone: Zone;
}

const ZoneCard: React.FC<ZoneCardProps> = ({ zone }) => {
  return (
    <Link to={`/zones/${zone.id}`} className="block group">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="relative h-[400px] overflow-hidden shadow-xl"
      >
        <img
          src={zone.image}
          alt={zone.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-accent via-accent/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
        
        <div className="absolute bottom-0 left-0 w-full p-8 space-y-4">
          <h3 className="text-3xl font-serif text-white">{zone.name}</h3>
          <p className="text-gray-300 text-sm line-clamp-2 font-sans leading-relaxed">
            {zone.description}
          </p>
          
          <div className="flex flex-wrap gap-2 pt-2">
            {zone.highlights.slice(0, 3).map((highlight) => (
              <span key={highlight} className="text-[9px] uppercase tracking-widest border border-white/30 text-white px-2 py-1">
                {highlight}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-secondary text-xs uppercase tracking-[0.2em] font-montserrat font-bold pt-4">
            Explore Zone
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ZoneCard;
