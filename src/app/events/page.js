'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { Calendar, MapPin, Clock, Users, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function EventsPage() {
  const { user, setUser } = useAuth();
  
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Track button loadings for specific events
  const [registeringId, setRegisteringId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '', id: null });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/events');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setEvents(data.events);
        }
      } else {
        setError('Failed to fetch events list.');
      }
    } catch (err) {
      console.error(err);
      setError('Network error loading events.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    if (!user) {
      // Prompt logic is handled in the UI by hiding/changing button, but safety check
      return;
    }
    
    setRegisteringId(eventId);
    setMessage({ type: '', text: '', id: null });

    try {
      const res = await fetch('/api/events/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setMessage({ type: 'success', text: 'Successfully registered!', id: eventId });
        
        // Update user state locally
        setUser(prev => ({
          ...prev,
          registeredEvents: [...(prev.registeredEvents || []), eventId]
        }));

        // Increment registeredCount in local list
        setEvents(prev => prev.map(evt => {
          if (evt._id === eventId) {
            return { ...evt, registeredCount: (evt.registeredCount || 0) + 1 };
          }
          return evt;
        }));
      } else {
        setMessage({ type: 'error', text: data.error || 'Registration failed.', id: eventId });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Connection error. Please try again.', id: eventId });
    } finally {
      setRegisteringId(null);
    }
  };

  const isRegistered = (eventId) => {
    return user?.registeredEvents?.includes(eventId);
  };

  return (
    <>
      <Navbar />

      {/* Header Banner */}
      <section className="bg-brand-navy py-16 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-blue/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black">Upcoming Events & Bootcamps</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">Register for certified leadership workshops, resume-building camps, and technical assessments.</p>
        </div>
      </section>

      {/* Events List Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 size={40} className="animate-spin text-brand-teal" />
              <p className="text-slate-500 font-semibold text-sm">Loading active schedules...</p>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-200/60 p-8 space-y-4">
              <Calendar size={48} className="mx-auto text-slate-300" />
              <h3 className="text-xl font-bold text-brand-navy">No Scheduled Events</h3>
              <p className="text-slate-500 text-sm max-w-md mx-auto">
                All batches are currently in-progress. Please check back later or contact your campus placement representative to trigger a drive.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((evt) => (
                <div 
                  key={evt._id} 
                  className="bg-white rounded-2xl border border-slate-200/55 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all group"
                >
                  <div>
                    {/* Header Image */}
                    <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                      <img 
                        src={evt.image} 
                        alt={evt.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 bg-brand-orange text-white text-xs font-bold rounded-full uppercase tracking-wider shadow">
                        {evt.category}
                      </span>
                    </div>

                    {/* Content details */}
                    <div className="p-6 space-y-4">
                      <h2 className="text-lg font-bold text-brand-navy leading-snug min-h-[50px]">
                        {evt.title}
                      </h2>
                      
                      <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed">
                        {evt.description}
                      </p>

                      <hr className="border-slate-100" />

                      {/* Icons Panel */}
                      <div className="space-y-2.5 text-xs font-semibold text-slate-500">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-brand-teal shrink-0" />
                          <span>Date: {evt.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-brand-teal shrink-0" />
                          <span>Time: {evt.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={14} className="text-brand-teal shrink-0" />
                          <span className="truncate">Venue: {evt.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={14} className="text-brand-teal shrink-0" />
                          <span>Capacity: {evt.registeredCount || 0} / {evt.capacity} Registered</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Register actions */}
                  <div className="p-6 pt-0 space-y-4">
                    {/* Status Alert Messages */}
                    {message.id === evt._id && (
                      <div className={`p-2.5 rounded-lg text-xs flex items-center gap-2 font-medium ${
                        message.type === 'success' 
                          ? 'bg-green-50 border border-green-200 text-green-700' 
                          : 'bg-red-50 border border-red-200 text-red-700'
                      }`}>
                        {message.type === 'success' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                        <span>{message.text}</span>
                      </div>
                    )}

                    {isRegistered(evt._id) ? (
                      <div className="w-full flex items-center justify-center gap-1.5 py-3 bg-green-50 text-green-700 font-bold border border-green-200 rounded-xl text-sm">
                        <CheckCircle2 size={16} />
                        Registered
                      </div>
                    ) : (evt.registeredCount >= evt.capacity) ? (
                      <button 
                        disabled
                        className="w-full py-3 bg-slate-100 text-slate-400 font-bold border border-slate-200 rounded-xl text-sm"
                      >
                        Fully Booked
                      </button>
                    ) : user ? (
                      <button
                        onClick={() => handleRegister(evt._id)}
                        disabled={registeringId === evt._id}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-brand-blue hover:bg-brand-navy disabled:bg-slate-400 text-white font-bold rounded-xl shadow transition-colors cursor-pointer text-sm"
                      >
                        {registeringId === evt._id ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            Processing...
                          </>
                        ) : (
                          'Register Now'
                        )}
                      </button>
                    ) : (
                      <Link 
                        href="/login"
                        className="w-full flex items-center justify-center gap-2 py-3 bg-brand-orange hover:bg-brand-orange/95 text-white font-bold rounded-xl text-center text-sm shadow"
                      >
                        Sign In to Register
                        <ArrowRight size={16} />
                      </Link>
                    )}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
