'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white mt-auto">
      {/* Upper footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/logo.jpg" 
                alt="SPARDHA Logo" 
                className="h-12 w-auto object-contain rounded-md bg-white p-1"
              />
              <div>
                <span className="text-2xl font-black tracking-wider block">SPARDHA</span>
                <span className="text-[10px] font-semibold text-brand-teal uppercase tracking-widest block -mt-1">Development & Career</span>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Empowering students through structured career advancement workshops, corporate-ready internships, campus leadership programs, and skill credentials.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 hover:bg-brand-teal rounded-full transition-colors flex items-center justify-center w-8 h-8" aria-label="LinkedIn">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 hover:bg-brand-teal rounded-full transition-colors flex items-center justify-center w-8 h-8" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-white/10 hover:bg-brand-teal rounded-full transition-colors flex items-center justify-center w-8 h-8" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="https://spardha.org" target="_blank" rel="noreferrer" className="p-2 bg-white/10 hover:bg-brand-teal rounded-full transition-colors flex items-center justify-center w-8 h-8" aria-label="Website">
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-brand-yellow mb-5 border-b border-white/10 pb-2">Quick Links</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link href="/" className="hover:text-brand-teal transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-brand-teal transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-brand-teal transition-colors">Services</Link></li>
              <li><Link href="/programs" className="hover:text-brand-teal transition-colors">Programs</Link></li>
              <li><Link href="/events" className="hover:text-brand-teal transition-colors">Events & Bootcamps</Link></li>
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h3 className="text-lg font-bold text-brand-yellow mb-5 border-b border-white/10 pb-2">Student Portals</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><Link href="/internship" className="hover:text-brand-teal transition-colors">Internship Portal</Link></li>
              <li><Link href="/ambassador" className="hover:text-brand-teal transition-colors">Campus Ambassador Portal</Link></li>
              <li><Link href="/verify" className="hover:text-brand-teal transition-colors">Verify Certificate</Link></li>
              <li><Link href="/dashboard" className="hover:text-brand-teal transition-colors">Student Dashboard</Link></li>
              <li><Link href="/login" className="hover:text-brand-teal transition-colors">Portal Login</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-lg font-bold text-brand-yellow mb-5 border-b border-white/10 pb-2">Contact Info</h3>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-teal shrink-0 mt-0.5" />
                <span>SPARDHA HQ, Sector 62, Noida, Uttar Pradesh, 201301</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-teal shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-teal shrink-0" />
                <span>info@spardha.org</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Lower Footer */}
      <div className="bg-brand-navy/95 border-t border-white/5 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} SPARDHA Student Development Organization. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <Link href="#" className="hover:underline">Privacy Policy</Link>
            <Link href="#" className="hover:underline">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
