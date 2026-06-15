'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { ArrowRight, Award, Briefcase, GraduationCap, CheckCircle2, TrendingUp, Users, Calendar, ShieldCheck } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();

  const partners = [
    { name: 'Tech Solutions', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&h=60&q=80' },
    { name: 'Future Finance', logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aba9?auto=format&fit=crop&w=120&h=60&q=80' },
    { name: 'Apex Consulting', logo: 'https://images.unsplash.com/photo-1516880711640-ef7db81be3e1?auto=format&fit=crop&w=120&h=60&q=80' },
    { name: 'Global Tech', logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=120&h=60&q=80' },
    { name: 'Next Gen Systems', logo: 'https://images.unsplash.com/photo-1551498367-611181f88576?auto=format&fit=crop&w=120&h=60&q=80' },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 pt-16 pb-20 sm:pt-24 lg:pt-32 lg:pb-28">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-brand-teal/5 to-transparent"></div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-teal/10 text-brand-teal text-xs font-bold rounded-full uppercase tracking-wider">
                <CheckCircle2 size={12} /> Empowering Future Leaders
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-navy leading-tight">
                Unlock Your Potential With <span className="text-brand-blue">SPARDHA</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0">
                A premier student development and career advancement platform bridging the gap between classroom education and corporate leadership excellence. Access workshops, apply for real-world internships, and lead as a Campus Ambassador.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  href="/programs"
                  className="flex items-center justify-center gap-2 px-8 py-3 bg-brand-blue hover:bg-brand-navy text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Explore Programs
                  <ArrowRight size={18} />
                </Link>
                <Link 
                  href="/internship"
                  className="flex items-center justify-center px-8 py-3 bg-white hover:bg-slate-50 text-slate-800 font-bold border border-slate-200 rounded-xl shadow-sm transition-all"
                >
                  Apply for Internships
                </Link>
              </div>
            </div>

            {/* Right Hero Image (The SPARDHA logo centerpiece) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative p-6 bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-sm w-full animate-fade-in-up">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-brand-orange rounded-2xl flex items-center justify-center shadow-lg transform -rotate-12">
                  <GraduationCap className="text-white" size={24} />
                </div>
                <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-brand-teal rounded-2xl flex items-center justify-center shadow-lg transform rotate-12">
                  <Award className="text-white" size={24} />
                </div>
                <img 
                  src="/logo.jpg" 
                  alt="SPARDHA Branding" 
                  className="w-full h-auto object-contain rounded-2xl bg-white p-4"
                />
                <div className="text-center mt-4 border-t border-slate-100 pt-4">
                  <h3 className="text-lg font-extrabold text-brand-navy">SPARDHA Portal</h3>
                  <p className="text-xs text-slate-500">Student & Career Development Organization</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Recruiter / Partner Showcase */}
      <section className="bg-white border-y border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Our Placement & Recruitment Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {partners.map((partner) => (
              <div key={partner.name} className="grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Core Values / Services Teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-wider">How We Support Students</span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-navy">Core Career Foundations</h2>
            <p className="text-slate-500 text-sm sm:text-base">
              We design specialized paths, internships, and mentoring workshops built to elevate young talent into corporate professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-blue/20 hover:bg-slate-50/50 transition-all duration-300 group">
              <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-all">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">Structured Programs</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Join our certified bootcamps, masterclasses, and skill development courses built by leading academic and industry professionals.
              </p>
              <Link href="/programs" className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue hover:text-brand-navy">
                Learn More <ArrowRight size={14} />
              </Link>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-teal/20 hover:bg-slate-50/50 transition-all duration-300 group">
              <div className="w-12 h-12 bg-brand-teal/10 text-brand-teal rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all">
                <Briefcase size={24} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">Placement Internships</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Gain hands-on corporate experience. Work on live assignments, build products, and earn placement offers with top partners.
              </p>
              <Link href="/internship" className="inline-flex items-center gap-1 text-sm font-bold text-brand-teal hover:text-brand-navy">
                Explore Roles <ArrowRight size={14} />
              </Link>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-orange/20 hover:bg-slate-50/50 transition-all duration-300 group">
              <div className="w-12 h-12 bg-brand-orange/10 text-brand-orange rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:text-white transition-all">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">Campus Ambassadors</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Represent SPARDHA in your college. Manage campus branding, host workshops, lead teams, and gain direct leadership credentials.
              </p>
              <Link href="/ambassador" className="inline-flex items-center gap-1 text-sm font-bold text-brand-orange hover:text-brand-navy">
                Apply to Lead <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-brand-navy py-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-orange/10 rounded-full blur-2xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <span className="block text-4xl sm:text-5xl font-extrabold text-brand-orange">5,000+</span>
              <span className="text-xs sm:text-sm text-slate-300 font-medium uppercase tracking-widest">Students Trained</span>
            </div>
            <div className="space-y-2">
              <span className="block text-4xl sm:text-5xl font-extrabold text-brand-teal">100+</span>
              <span className="text-xs sm:text-sm text-slate-300 font-medium uppercase tracking-widest">Events Conducted</span>
            </div>
            <div className="space-y-2">
              <span className="block text-4xl sm:text-5xl font-extrabold text-brand-yellow">50+</span>
              <span className="text-xs sm:text-sm text-slate-300 font-medium uppercase tracking-widest">Corporate Partners</span>
            </div>
            <div className="space-y-2">
              <span className="block text-4xl sm:text-5xl font-extrabold text-white">96%</span>
              <span className="text-xs sm:text-sm text-slate-300 font-medium uppercase tracking-widest">Placement Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Verify Certificate Banner Call To Action */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex p-3 bg-brand-blue/10 text-brand-blue rounded-full">
            <ShieldCheck size={36} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">Verify Student Credentials</h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            SPARDHA issued event certificates and internship credentials are tamper-proof and publically verifiable. Recruiter partners can instantly confirm student achievements.
          </p>
          <div className="pt-2">
            <Link 
              href="/verify"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-blue hover:bg-brand-navy text-white font-bold rounded-xl shadow-md transition-colors"
            >
              Verify Certificate ID
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Call To Action */}
      <section className="bg-brand-orange text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black">Ready to advance your student career?</h2>
              <p className="text-orange-100 text-sm sm:text-base">Register with SPARDHA and gain access to premium resources.</p>
            </div>
            <div className="shrink-0">
              <Link 
                href="/register"
                className="px-8 py-4 bg-brand-navy hover:bg-brand-navy/90 text-white font-bold rounded-xl shadow-lg transition-all"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
