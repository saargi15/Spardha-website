'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Student Mentorship Query');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!name || !email || !message) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    // Simulate sending email/inquiry
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 1200);
  };

  return (
    <>
      <Navbar />

      {/* Header Banner */}
      <section className="bg-brand-navy py-16 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black">Contact Advisory Board</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Get in touch to coordinate placement drives, skill bootcamps, or ask administrative queries.</p>
        </div>
      </section>

      {/* Main Grid Layout */}
      <section className="py-20 bg-slate-50 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Contact details list */}
            <div className="lg:col-span-5 space-y-8">
              <h2 className="text-2xl font-black text-brand-navy">Get In Touch</h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Whether you represent a college placement cell, a hiring partner, or are a student looking for guidance - our support desk is here to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-5 bg-white border border-slate-200/55 rounded-2xl shadow-sm">
                  <MapPin size={24} className="text-brand-blue shrink-0 mt-1" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-brand-navy text-sm">SPARDHA HQ Address</h3>
                    <p className="text-slate-500 text-xs leading-relaxed">Sector 62, Noida, Uttar Pradesh, 201301</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white border border-slate-200/55 rounded-2xl shadow-sm">
                  <Phone size={24} className="text-brand-teal shrink-0 mt-1" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-brand-navy text-sm">Phone Assistance</h3>
                    <p className="text-slate-500 text-xs font-semibold">+91 98765 43210</p>
                    <p className="text-[10px] text-slate-400">Available Mon-Fri, 10:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-white border border-slate-200/55 rounded-2xl shadow-sm">
                  <Mail size={24} className="text-brand-orange shrink-0 mt-1" />
                  <div className="space-y-1">
                    <h3 className="font-bold text-brand-navy text-sm">Email Inquiries</h3>
                    <p className="text-slate-500 text-xs font-semibold">info@spardha.org</p>
                    <p className="text-[10px] text-slate-400">Response within 24-48 Business Hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 rounded-2xl border border-slate-200/55 shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-brand-navy pb-3 border-b border-slate-100">Send Advisory Inquiry</h2>
                
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm flex items-start gap-2">
                    <AlertCircle className="shrink-0 mt-0.5" size={16} />
                    <span>{error}</span>
                  </div>
                )}

                {success && (
                  <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm flex items-start gap-2">
                    <CheckCircle2 className="shrink-0 mt-0.5 text-green-600" size={16} />
                    <span>Inquiry sent successfully! Our academic counseling desk will contact you shortly.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="block w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="block w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Inquiry Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="block w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white"
                    >
                      <option value="Student Mentorship Query">Student Mentorship Query</option>
                      <option value="Campus Placement Partnerships">Campus Placement Partnerships</option>
                      <option value="Campus Ambassador Application Help">Campus Ambassador Application Help</option>
                      <option value="Certificate Verification Assistance">Certificate Verification Assistance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Message Details *</label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="block w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue resize-none"
                      placeholder="Please write details of your query..."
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
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
