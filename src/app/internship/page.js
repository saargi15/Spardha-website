'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { FileText, ArrowRight, Loader2, AlertCircle, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';

export default function InternshipPage() {
  const { user } = useAuth();
  
  const [roleApplied, setRoleApplied] = useState('Software Development Intern');
  const [college, setCollege] = useState(user?.college || '');
  const [yearOfStudy, setYearOfStudy] = useState('3rd Year');
  const [resumeLink, setResumeLink] = useState('');
  const [whyJoin, setWhyJoin] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const roles = [
    { title: 'Software Development Intern', duration: '3 - 6 Months', stipend: 'INR 15,000 / month', description: 'Work on live student engagement web portals. Tech stack: React, Next.js, Node.js, and MongoDB. Learn database architecture, API routing, and Tailwind responsive designs.' },
    { title: 'Event Operations Intern', duration: '2 - 4 Months', stipend: 'INR 12,000 / month', description: 'Assist in coordination of SPARDHA national student bootcamps and placement fairs. Manage scheduling, coordinate corporate speaker lines, and run live event operational queues.' },
    { title: 'Corporate Relations Intern', duration: '3 Months', stipend: 'INR 10,000 / month + Incentives', description: 'Engage directly with corporate hiring panels, setup scheduling pipelines, draft formal partnership outreach decks, and manage placement logs.' }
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
          type: 'internship',
          roleApplied,
          college,
          yearOfStudy,
          resumeLink,
          whyJoin
        })
      });
      
      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
        // Reset form
        setWhyJoin('');
        setResumeLink('');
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
          <h1 className="text-3xl sm:text-5xl font-black">SPARDHA Internship Portal</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Kickstart your career with hands-on corporate operations and technical execution roles.</p>
        </div>
      </section>

      {/* Main Grid: Listings + Application Form */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Listings */}
            <div className="lg:col-span-6 space-y-8">
              <h2 className="text-2xl font-black text-brand-navy">Active Internship Openings</h2>
              
              <div className="space-y-6">
                {roles.map((role) => (
                  <div key={role.title} className="p-6 bg-white border border-slate-200/55 rounded-2xl shadow-sm space-y-3">
                    <div className="flex justify-between items-start gap-3 flex-wrap">
                      <h3 className="text-lg font-bold text-brand-navy">{role.title}</h3>
                      <span className="px-2.5 py-1 bg-brand-teal/15 text-brand-teal text-xs font-bold rounded-lg uppercase">
                        {role.duration}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs font-semibold">Stipend: {role.stipend}</p>
                    <p className="text-slate-600 text-sm leading-relaxed">{role.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-6">
              <div className="bg-white p-8 rounded-2xl border border-slate-200/55 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-brand-navy pb-3 border-b border-slate-100">Submit Application</h2>
                
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-start gap-2">
                    <AlertCircle className="shrink-0 mt-0.5" size={16} />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm flex items-start gap-2">
                    <CheckCircle2 className="shrink-0 mt-0.5 text-green-600" size={16} />
                    <span>Your application was submitted successfully! You can review its progress on your Student Dashboard.</span>
                  </div>
                )}

                {user ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Select Internship Role *</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <Briefcase size={16} />
                        </span>
                        <select
                          value={roleApplied}
                          onChange={(e) => setRoleApplied(e.target.value)}
                          className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm bg-slate-50 focus:bg-white transition-all"
                        >
                          {roles.map(r => (
                            <option key={r.title} value={r.title}>{r.title}</option>
                          ))}
                        </select>
                      </div>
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
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Resume / Portfolio Link</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                          <FileText size={16} />
                        </span>
                        <input
                          type="url"
                          value={resumeLink}
                          onChange={(e) => setResumeLink(e.target.value)}
                          className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm bg-slate-50 focus:bg-white transition-all"
                          placeholder="https://drive.google.com/..."
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">Provide a link to your Google Drive or online portfolio (ensure permissions are set to public view).</p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Why do you want to join SPARDHA? *</label>
                      <textarea
                        required
                        rows={4}
                        value={whyJoin}
                        onChange={(e) => setWhyJoin(e.target.value)}
                        className="block w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm bg-slate-50 focus:bg-white transition-all resize-none"
                        placeholder="Detail your goals, past experience, and what you hope to achieve during this internship."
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
                          'Submit Application'
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-8 space-y-4">
                    <FileText size={40} className="mx-auto text-slate-300" />
                    <p className="text-slate-600 text-sm font-semibold">Please sign in as a student to apply for active internships.</p>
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
