/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ZonePage from './pages/ZonePage';
import PropertiesPage from './pages/PropertiesPage';
import MarketReportsPage from './pages/MarketReportsPage';
import GuidesPage from './pages/GuidesPage';
import DevelopersPage from './pages/DevelopersPage';
import PlatinumPartnerPage from './pages/PlatinumPartnerPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/zones/:id" element={<ZonePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/market-reports" element={<MarketReportsPage />} />
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/developers" element={<DevelopersPage />} />
            <Route path="/partners/platinum" element={<PlatinumPartnerPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
