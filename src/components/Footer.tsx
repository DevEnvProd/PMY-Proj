import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-accent text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="space-y-6">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-serif tracking-widest font-bold text-white">PRIME MALAYSIA</span>
            <span className="text-[10px] uppercase tracking-[0.3em] font-sans text-secondary">Where wealth meets property</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed font-sans">
            Malaysia's premier real estate investment platform, providing exclusive access to luxury properties and high-yield integrated resort developments.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-secondary transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-secondary">Investment Zones</h4>
          <ul className="space-y-3 text-sm text-gray-400 font-sans">
            <li><Link to="/zones/klcc" className="hover:text-white transition-colors">KLCC & City Centre</Link></li>
            <li><Link to="/zones/mont-kiara" className="hover:text-white transition-colors">Mont Kiara & Damansara</Link></li>
            <li><Link to="/zones/penang" className="hover:text-white transition-colors">Penang Island</Link></li>
            <li><Link to="/zones/johor" className="hover:text-white transition-colors">Iskandar Malaysia</Link></li>
            <li><Link to="/zones/genting" className="hover:text-white transition-colors">Genting Highlands</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-secondary">Quick Links</h4>
          <ul className="space-y-3 text-sm text-gray-400 font-sans">
            <li><Link to="/properties" className="hover:text-white transition-colors">Property Listings</Link></li>
            <li><Link to="/market-reports" className="hover:text-white transition-colors">Market Analysis</Link></li>
            <li><Link to="/guides" className="hover:text-white transition-colors">Investment Guides</Link></li>
            <li><Link to="/developers" className="hover:text-white transition-colors">Developer Directory</Link></li>
            <li><Link to="/partners/platinum" className="hover:text-white transition-colors">Platinum Resort Developments</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6 text-secondary">Contact Us</h4>
          <ul className="space-y-4 text-sm text-gray-400 font-sans">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-secondary shrink-0" />
              <span>Level 35, Platinum Tower, KLCC, 50088 Kuala Lumpur, Malaysia</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-secondary shrink-0" />
              <span>+60 3 2166 8888</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-secondary shrink-0" />
              <span>advisory@primemalaysia.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            © 2024 PRIME MALAYSIA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Disclaimer</a>
          </div>
        </div>
        <div className="mt-8 text-[10px] text-gray-600 leading-relaxed text-center italic">
          Disclaimer: The information provided on this platform is for general informational purposes only and does not constitute financial, investment, or legal advice. Real estate investments carry risks, and past performance is not indicative of future results. We recommend consulting with qualified professionals before making any investment decisions.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
