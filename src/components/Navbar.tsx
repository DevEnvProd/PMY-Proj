import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'Zones', 
      path: '/zones',
      dropdown: [
        { name: 'KLCC', path: '/zones/klcc' },
        { name: 'Mont Kiara', path: '/zones/mont-kiara' },
        { name: 'Penang', path: '/zones/penang' },
        { name: 'Johor', path: '/zones/johor' },
        { name: 'Genting Highlands', path: '/zones/genting' },
      ]
    },
    { name: 'Properties', path: '/properties' },
    { name: 'Market Reports', path: '/market-reports' },
    { name: 'Guides', path: '/guides' },
    { name: 'Platinum Partner', path: '/partners/platinum' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className={cn(
      "fixed w-full z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white shadow-md py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex flex-col">
          <span className={cn(
            "text-2xl font-serif tracking-widest font-bold",
            scrolled ? "text-primary" : "text-white"
          )}>PRIME MALAYSIA</span>
          <span className={cn(
            "text-[10px] uppercase tracking-[0.3em] font-sans",
            scrolled ? "text-secondary" : "text-secondary"
          )}>Where wealth meets property</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              <Link
                to={link.path}
                className={cn(
                  "text-sm font-montserrat uppercase tracking-wider transition-colors hover:text-secondary flex items-center gap-1",
                  scrolled ? "text-text" : "text-white",
                  location.pathname === link.path && "text-secondary"
                )}
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} />}
              </Link>
              
              {link.dropdown && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="block px-4 py-3 text-xs font-montserrat uppercase tracking-widest text-text hover:bg-bg hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link 
            to="/contact" 
            className="bg-secondary text-white px-6 py-2 text-sm font-montserrat uppercase tracking-widest hover:bg-opacity-90 transition-all"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <X className={scrolled ? "text-text" : "text-white"} />
          ) : (
            <Menu className={scrolled ? "text-text" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white absolute top-full left-0 w-full shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-montserrat uppercase tracking-wider text-text block py-2"
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="pl-4 space-y-2 mt-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={() => setIsOpen(false)}
                          className="text-xs font-montserrat uppercase tracking-widest text-gray-500 block py-1"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-primary text-white text-center py-3 text-sm font-montserrat uppercase tracking-widest"
              >
                Contact
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
