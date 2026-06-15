'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { FileText, ArrowRight, Loader2, AlertCircle, CheckCircle2, Award, Users, ShieldAlert, GraduationCap } from 'lucide-react';

export default function AmbassadorPage() {
  const { user } = useAuth();
  
  const [college, setCollege] = useState(user?.college || '');
  const [yearOfStudy, setYearOfStudy] = useState('2nd Year');
  const [whyJoin, setWhyJoin] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const perks = [
    { title: 'Leadership Credentials', desc: 'Receive a verified SPARDHA Campus Ambassador Leadership Certificate upon successful tenure completion.' },
    { title: 'Networking Opportunities', desc: 'Interact directly with corporate executives and student leaders from over 100+ universities nationwide.' },
    { title: 'Performance Stipends', desc: 'Earn referral and performance stipends for coordinating active training events and placements.' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    if (!college || !yearOfStudy || !whyJoin) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'ambassador',
          roleApplied: 'Campus Ambassador',
          college,
          yearOfStudy,
          whyJoin
        })
      });
      
      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
        setWhyJoin('');
      } else {
        setError(data.error || 'Failed to submit application.');
      }
    } catch (err) {
      setError('Connection error. Please check your network.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      {/* Header Banner */}
      <section className="bg-brand-navy py-16 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black">Campus Ambassador Program</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Be the face of SPARDHA on your campus. Direct college events, recruit students, and lead placement networks.</p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Benefits & Perks */}
            <div className="lg:col-span-6 space-y-8">
              <h2 className="text-2xl font-black text-brand-navy">Why Become a SPARDHA Ambassador?</h2>
              
              <div className="space-y-6">
                {perks.map((perk) => (
                  <div key={perk.title} className="p-6 bg-white border border-slate-200/55 rounded-2xl shadow-sm space-y-2">
                    <h3 className="text-lg font-bold text-brand-navy flex items-center gap-2">
                      <Award className="text-brand-orange" size={20} />
                      {perk.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{perk.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Application Form */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 rounded-2xl border border-slate-200/55 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-brand-navy pb-3 border-b border-slate-100">Ambassador Registration</h2>
                
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-start gap-2">
                    <AlertCircle className="shrink-0 mt-0.5" size={16} />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm flex items-start gap-2">
                    <CheckCircle2 className="shrink-0 mt-0.5 text-green-600" size={16} />
                    <span>Your ambassador request has been logged! Track your status on the Student Dashboard.</span>
                  </div>
                )}

                {user ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Applied Position</label>
                      <input
                        type="text"
                        disabled
                        value="Campus Ambassador (SPARDHA Lead)"
                        className="block w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-100 text-slate-500 font-semibold"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">College *</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                            <GraduationCap size={16} />
                          </span>
                          <input
                            type="text"
                            required
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm bg-slate-50 focus:bg-white transition-all"
                            placeholder="College Name"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Year of Study *</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                            <GraduationCap size={16} />
                          </span>
                          <select
                            value={yearOfStudy}
                            onChange={(e) => setYearOfStudy(e.target.value)}
                            className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm bg-slate-50 focus:bg-white transition-all"
                          >
                            <option value="1st Year">1st Year</option>
                            <option value="2nd Year">2nd Year</option>
                            <option value="3rd Year">3rd Year</option>
                            <option value="4th Year">4th Year</option>
                            <option value="Postgraduate">Postgraduate</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Why do you want to represent SPARDHA? *</label>
                      <textarea
                        required
                        rows={5}
                        value={whyJoin}
                        onChange={(e) => setWhyJoin(e.target.value)}
                        className="block w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm bg-slate-50 focus:bg-white transition-all resize-none"
                        placeholder="Explain your motivation. How will you coordinate workshop signups and represent the SPARDHA brand at your college?"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-brand-blue hover:bg-brand-navy disabled:bg-slate-400 text-white font-bold rounded-xl shadow transition-colors cursor-pointer text-sm"
                      >
                        {loading ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          'Submit Registration'
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-4">
                    <Users size={40} className="mx-auto text-slate-300" />
                    <p className="text-slate-600 text-sm font-semibold">Please sign in as a student to register for the Campus Ambassador program.</p>
                    <div className="pt-2">
                      <Link 
                        href="/login"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-bold rounded-xl shadow text-sm"
                      >
                        Sign In to Portal
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
