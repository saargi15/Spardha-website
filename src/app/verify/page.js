'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search, ShieldCheck, AlertCircle, Calendar, Award, User, BookOpen, Loader2 } from 'lucide-react';

function VerifyContent() {
  const searchParams = useSearchParams();
  const [certId, setCertId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [certificate, setCertificate] = useState(null);

  useEffect(() => {
    const urlId = searchParams.get('id');
    if (urlId) {
      setCertId(urlId);
      performVerification(urlId);
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!certId) return;
    performVerification(certId);
  };

  const performVerification = async (id) => {
    setLoading(true);
    setError('');
    setCertificate(null);

    try {
      const res = await fetch(`/api/certificates?id=${encodeURIComponent(id.trim())}`);
      const data = await res.json();

      if (res.ok && data.success) {
        setCertificate(data.certificate);
      } else {
        setError(data.error || 'Certificate not found. Please double-check the ID.');
      }
    } catch (err) {
      setError('Connection failure. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      {/* Search Input Box */}
      <div className="bg-white border border-slate-200/55 p-8 rounded-2xl shadow-sm text-center space-y-6">
        <div className="inline-flex p-3 bg-brand-blue/10 text-brand-blue rounded-full">
          <ShieldCheck size={36} />
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-brand-navy">Search Certified Credentials</h2>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Enter the unique SPARDHA Certificate ID printed on the bottom of the issued certificate to verify the student achievement records.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-3">
          <div className="relative flex-grow">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search size={18} />
            </span>
            <input
              type="text"
              required
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              className="block w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue text-sm uppercase"
              placeholder="e.g. CERT-SP-2026-001"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-brand-navy hover:bg-brand-blue disabled:bg-slate-400 text-white font-bold rounded-xl text-sm transition-colors cursor-pointer"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : 'Verify'}
          </button>
        </form>
      </div>

      {/* Error Message Box */}
      {error && (
        <div className="mt-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3 max-w-md mx-auto">
          <AlertCircle size={20} className="shrink-0" />
          <span className="text-sm font-semibold">{error}</span>
        </div>
      )}

      {/* Visual Digital Certificate Display */}
      {certificate && (
        <div className="mt-12 bg-white rounded-3xl border-4 border-double border-brand-navy p-8 sm:p-12 shadow-2xl relative overflow-hidden animate-fade-in-up">
          {/* Watermark Background Seal */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
            <img src="/logo.jpg" alt="" className="w-96 h-96 object-contain" />
          </div>

          {/* Top Branding Headers */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 border-b-2 border-slate-100 pb-8 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <img 
                src="/logo.jpg" 
                alt="SPARDHA Logo" 
                className="h-16 w-auto object-contain rounded-md"
              />
              <div>
                <span className="text-2xl font-black text-brand-navy tracking-wider block">SPARDHA</span>
                <span className="text-[10px] font-bold text-brand-teal uppercase tracking-widest block -mt-1">Development & Career Organization</span>
              </div>
            </div>
            <div className="text-right sm:text-right space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full uppercase border border-green-200 shadow-sm">
                ✓ Verified Credential
              </span>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">ID: {certificate.certificateId}</p>
            </div>
          </div>

          {/* Certificate Main Text */}
          <div className="py-12 text-center space-y-8">
            <h3 className="font-serif italic text-2xl text-slate-500">Certificate of Completion</h3>
            <p className="text-slate-500 text-sm max-w-lg mx-auto leading-relaxed">
              This is to officially certify and validate that the career advancement committee of SPARDHA has evaluated the achievements of:
            </p>

            <div className="space-y-2">
              <h4 className="text-3xl font-black text-brand-navy tracking-wide border-b-2 border-brand-teal/20 pb-2 inline-block px-8">
                {certificate.studentName}
              </h4>
            </div>

            <p className="text-slate-500 text-sm max-w-lg mx-auto leading-relaxed">
              for successful participation, completion of syllabus modules, and assessment clearances in:
            </p>

            <div className="space-y-1">
              <h5 className="text-xl font-bold text-brand-blue">{certificate.programName}</h5>
              <p className="text-xs text-slate-400 font-semibold">Issued on: {certificate.dateIssued}</p>
            </div>
          </div>

          {/* Bottom sign block */}
          <div className="border-t-2 border-slate-100 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-left space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <Award className="text-brand-yellow" size={16} />
                <span>Performance Evaluation: {certificate.grade}</span>
              </div>
            </div>
            
            <div className="text-center sm:text-right">
              <div className="font-serif italic text-lg text-slate-700 border-b border-slate-300 pb-1 px-4 inline-block font-semibold">
                Rajesh Nair
              </div>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1">Director, SPARDHA Board</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <>
      <Navbar />

      {/* Header Banner */}
      <section className="bg-brand-navy py-16 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black">Credential Verification</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Validate student achievements and credentials issued by the SPARDHA development board.</p>
        </div>
      </section>

      {/* Verification content wrapper */}
      <section className="py-20 bg-slate-50 flex-grow">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <Loader2 size={40} className="animate-spin text-brand-teal" />
          </div>
        }>
          <VerifyContent />
        </Suspense>
      </section>

      <Footer />
    </>
  );
}
