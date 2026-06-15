'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Target, Eye, ShieldAlert, Award, Star, Compass } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { title: 'Growth Mindset', desc: 'Promoting continuous learning, skill refinement, and proactive leadership.', icon: <Compass className="text-brand-teal" size={24} /> },
    { title: 'Corporate Alignment', desc: 'Ensuring all curriculum, workshops, and standards match modern industry criteria.', icon: <Target className="text-brand-blue" size={24} /> },
    { title: 'Inclusivity', desc: 'Providing career advancement pathways to students from all domains and tiers.', icon: <Star className="text-brand-yellow" size={24} /> },
  ];

  const team = [
    { name: 'Rajesh Nair', role: 'Executive Director', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80' },
    { name: 'Dr. Priya Sharma', role: 'Head of Student Development', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80' },
    { name: 'Vikram Sengupta', role: 'Corporate Relations & Partnerships', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80' },
  ];

  return (
    <>
      <Navbar />
      
      {/* Header Banner */}
      <section className="bg-brand-navy py-16 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black">About SPARDHA</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Bridging the distance between academic knowledge and real-world corporate excellence.</p>
        </div>
      </section>

      {/* Mission & Vision Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Mission Card */}
            <div className="p-8 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-xl flex items-center justify-center">
                <Target size={24} />
              </div>
              <h2 className="text-2xl font-bold text-brand-navy">Our Mission</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To equip students with standard leadership skills, commercial acumen, and hands-on operational internship experience. We aim to foster high-performance student communities that inspire professional maturity and career ownership.
              </p>
            </div>

            {/* Vision Card */}
            <div className="p-8 bg-slate-50 border border-slate-100 rounded-2xl space-y-4">
              <div className="w-12 h-12 bg-brand-teal/10 text-brand-teal rounded-xl flex items-center justify-center">
                <Eye size={24} />
              </div>
              <h2 className="text-2xl font-bold text-brand-navy">Our Vision</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To become the primary nationwide launchpad for student careers. We envision a future where every ambitious graduate possesses the confidence, credentials, and capabilities to excel in corporate sectors and startup ecosystems alike.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-wider">What Governs Our Approach</span>
            <h2 className="text-3xl font-black text-brand-navy">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val) => (
              <div key={val.title} className="bg-white p-8 rounded-2xl border border-slate-200/55 space-y-4 text-center md:text-left">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center mx-auto md:mx-0">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-navy">{val.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board & Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-brand-teal text-xs font-bold uppercase tracking-wider font-semibold">The People Behind SPARDHA</span>
            <h2 className="text-3xl font-black text-brand-navy">Our Leadership Team</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {team.map((member) => (
              <div key={member.name} className="text-center space-y-4 p-6 border border-slate-100 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-lg transition-all">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-brand-teal shadow-md"
                />
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">{member.name}</h3>
                  <p className="text-brand-teal text-xs font-semibold uppercase tracking-wider">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
