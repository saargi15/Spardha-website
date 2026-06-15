'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Sparkles, Calendar, BookOpen, Clipboard, PhoneCall, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
  const serviceCards = [
    {
      title: 'Structured Skill Assessments',
      desc: 'Evaluate your industry preparedness. We host domain-specific coding, management, and aptitude assessments designed to benchmark student skills against top recruiters.',
      icon: <Clipboard className="text-brand-blue" size={32} />,
      benefits: ['Detailed performance diagnostics', 'Benchmarking against tier-1 colleges', 'Direct feedback from corporate panels']
    },
    {
      title: 'Corporate Placement Bridges',
      desc: 'Gain direct visibility with premium recruitment partners. We map students to internships and entry-level positions based on certification scores and project portfolios.',
      icon: <Sparkles className="text-brand-orange" size={32} />,
      benefits: ['Exclusive internship opportunities', 'Direct entry into placement drives', 'High retention pre-placement offers']
    },
    {
      title: 'Professional Resume & Profile Building',
      desc: 'Stand out from the crowd. Our experts review portfolios, resume layouts, and LinkedIn profiles to align them with active hiring search algorithms.',
      icon: <BookOpen className="text-brand-teal" size={32} />,
      benefits: ['ATS-optimized resume formats', 'LinkedIn ranking optimizations', 'Personal portfolio hosting workshops']
    }
  ];

  return (
    <>
      <Navbar />

      {/* Header Banner */}
      <section className="bg-brand-navy py-16 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black">Our Services</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Customized student services to transform campus credentials into corporate readiness.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {serviceCards.map((service, index) => (
              <div 
                key={service.title} 
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                
                {/* Visual Icon Box */}
                <div className={`lg:col-span-5 flex justify-center ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                  <div className="w-48 h-48 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
                    <div className="p-6 bg-white rounded-2xl shadow-md border border-slate-100">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Content Details */}
                <div className="lg:col-span-7 space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-black text-brand-navy">{service.title}</h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{service.desc}</p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                        <CheckCircle className="text-brand-teal shrink-0" size={16} />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA Banner */}
      <section className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex p-3 bg-brand-orange/10 text-brand-orange rounded-full">
            <PhoneCall size={32} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-navy">Looking for Customized Corporate Mentorship?</h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto">
            Our student counseling board is available to advise college career cells and student leadership committees. Get in touch to host corporate drives on your campus.
          </p>
          <div className="pt-2">
            <Link 
              href="/contact"
              className="px-6 py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-bold rounded-xl shadow-md transition-colors"
            >
              Contact Advisory Board
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
