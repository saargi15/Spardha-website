'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BookOpen, Clock, BarChart, Trophy, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ProgramsPage() {
  const tracks = [
    {
      title: 'Software Engineering Placement Track',
      level: 'Intermediate to Advanced',
      duration: '12 Weeks (Online/Hybrid)',
      modules: ['Data Structures & Algorithms', 'Full Stack Project Architecture', 'System Design & Scalability', 'Mock Placement Assessments'],
      stats: '96% Placement Success Rate',
      icon: <BookOpen className="text-brand-blue" size={24} />,
      colorBorder: 'border-brand-blue/20',
      colorBg: 'bg-brand-blue/5'
    },
    {
      title: 'Executive Management & Leadership Track',
      level: 'Beginner to Intermediate',
      duration: '8 Weeks (Hybrid)',
      modules: ['Strategic Management', 'Effective Communication & Negotiation', 'Operational Execution & Project Planning', 'Case Study Simulations'],
      stats: '500+ Student Leaders Trained',
      icon: <Trophy className="text-brand-orange" size={24} />,
      colorBorder: 'border-brand-orange/20',
      colorBg: 'bg-brand-orange/5'
    },
    {
      title: 'Digital Marketing & Growth Strategy',
      level: 'All Levels',
      duration: '6 Weeks (Online)',
      modules: ['Brand Identity & Messaging', 'SEO, SEM & Performance Ads', 'Data Analytics & Reporting', 'Real-world Campaign Budgets'],
      stats: 'Recruiting Partnerships with Top Agencies',
      icon: <BarChart className="text-brand-teal" size={24} />,
      colorBorder: 'border-brand-teal/20',
      colorBg: 'bg-brand-teal/5'
    }
  ];

  return (
    <>
      <Navbar />

      {/* Header Banner */}
      <section className="bg-brand-navy py-16 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black">Our Programs</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Certified career tracks and mentorship curriculum built in synergy with corporate hiring requirements.</p>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {tracks.map((track) => (
              <div 
                key={track.title} 
                className={`bg-white rounded-2xl border ${track.colorBorder} p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all group`}
              >
                <div className="space-y-6">
                  {/* Icon & Details */}
                  <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 ${track.colorBg} rounded-xl flex items-center justify-center`}>
                      {track.icon}
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{track.level}</span>
                  </div>

                  <h2 className="text-xl font-bold text-brand-navy group-hover:text-brand-blue transition-colors">{track.title}</h2>
                  
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Clock size={14} className="text-brand-teal" />
                    <span>{track.duration}</span>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Modules */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Key Syllabus Modules:</h3>
                    <ul className="space-y-2">
                      {track.modules.map((mod) => (
                        <li key={mod} className="text-sm text-slate-600 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-brand-teal rounded-full mt-2 shrink-0"></span>
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 space-y-4">
                  <div className="text-xs font-bold text-brand-navy py-2 px-3 bg-slate-50 rounded-lg text-center border border-slate-100">
                    🏆 {track.stats}
                  </div>
                  <Link 
                    href="/events"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-brand-navy group-hover:bg-brand-blue text-white font-bold rounded-xl transition-all"
                  >
                    View Active Batches
                    <ArrowRight size={16} />
                  </Link>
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
