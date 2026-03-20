import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, ShieldCheck, Landmark } from 'lucide-react';

const AboutPage = () => {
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
              Our Legacy
            </span>
            <h1 className="text-5xl md:text-7xl font-serif text-white">About Prime Malaysia</h1>
            <p className="text-gray-400 max-w-2xl font-sans text-lg">
              The authoritative voice in Malaysia's luxury real estate sector, dedicated to bridging the gap between global wealth and premier property assets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-serif text-accent leading-tight">
              A Data-Driven Approach to <br /> Luxury Investment
            </h2>
            <p className="text-gray-600 text-lg font-sans leading-relaxed">
              Founded on the principles of transparency, exclusivity, and deep market intelligence, Prime Malaysia serves as a strategic advisor to institutional and private investors worldwide. We don't just list properties; we curate investment narratives that align with our clients' long-term wealth preservation goals.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-2">
                <h4 className="text-3xl font-mono font-bold text-primary">15+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-montserrat">Years of Excellence</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-3xl font-mono font-bold text-primary">RM 50B+</h4>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-montserrat">Transaction Volume</p>
              </div>
            </div>
          </div>
          <div className="relative h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"
              alt="Office"
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-6 bg-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: ShieldCheck, title: 'Integrity', desc: 'Unwavering commitment to ethical advisory and transparent dealings.' },
              { icon: Award, title: 'Excellence', desc: 'Setting the gold standard in property curation and client service.' },
              { icon: Users, title: 'Exclusivity', desc: 'Providing access to off-market opportunities and premier networks.' },
              { icon: Landmark, title: 'Authority', desc: 'Deep market knowledge backed by rigorous data and analysis.' },
            ].map((value) => (
              <div key={value.title} className="space-y-4">
                <value.icon className="text-secondary" size={32} />
                <h3 className="text-xl font-serif text-accent">{value.title}</h3>
                <p className="text-sm text-gray-500 font-sans leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-serif text-accent">Our Leadership</h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-sans">
              Led by industry veterans with decades of experience in Malaysian and international real estate markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Dato\' Seri Adrian Tan', role: 'Managing Director', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
              { name: 'Sarah Lim', role: 'Head of Investment Strategy', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
              { name: 'Marcus Wong', role: 'Director of Resort Assets', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
            ].map((member) => (
              <div key={member.name} className="space-y-6 group">
                <div className="aspect-[3/4] overflow-hidden bg-bg">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-serif text-accent">{member.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
