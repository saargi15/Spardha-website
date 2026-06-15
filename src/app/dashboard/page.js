'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  User, LayoutDashboard, FileText, Calendar, ShieldAlert, Award, Plus, 
  Check, X, Loader2, AlertCircle, CheckCircle2, ListFilter, ClipboardCheck, ArrowRight
} from 'lucide-react';

export default function DashboardPage() {
  const { user, loading: sessionLoading } = useAuth();
  const router = useRouter();

  // Student specific states
  const [studentEvents, setStudentEvents] = useState([]);
  const [studentApps, setStudentApps] = useState([]);
  const [studentCerts, setStudentCerts] = useState([]);

  // Admin specific states
  const [allApps, setAllApps] = useState([]);
  const [appFilter, setAppFilter] = useState('all');
  const [stats, setStats] = useState({ totalApps: 0, totalEvents: 0, totalCerts: 0 });

  // Admin forms
  const [eventForm, setEventForm] = useState({
    title: '', date: '', time: '', location: '', description: '', category: 'Workshop', capacity: 100, speakers: '', image: ''
  });
  const [certForm, setCertForm] = useState({
    certificateId: '', studentName: '', programName: '', dateIssued: new Date().toISOString().split('T')[0], grade: 'Outstanding'
  });

  // Global loaders and message boxes
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [eventMessage, setEventMessage] = useState({ type: '', text: '' });
  const [certMessage, setCertMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (!sessionLoading) {
      if (!user) {
        router.push('/login');
      } else {
        loadDashboardData();
      }
    }
  }, [user, sessionLoading, router]);

  const loadDashboardData = async () => {
    setDashboardLoading(true);
    try {
      if (user.role === 'admin') {
        await fetchAdminData();
      } else {
        await fetchStudentData();
      }
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    } finally {
      setDashboardLoading(false);
    }
  };

  const fetchStudentData = async () => {
    try {
      // 1. Fetch events student is registered for
      const eventsRes = await fetch('/api/events');
      if (eventsRes.ok) {
        const data = await eventsRes.json();
        if (data.success) {
          const registered = data.events.filter(evt => user.registeredEvents?.includes(evt._id) || user.registeredEvents?.includes(evt.id));
          setStudentEvents(registered);
        }
      }

      // 2. Fetch applications submitted by student
      const appsRes = await fetch('/api/applications');
      if (appsRes.ok) {
        const data = await appsRes.json();
        if (data.success) {
          setStudentApps(data.applications);
        }
      }

      // 3. Certifications issued to student name (simulated search)
      const certRes = await fetch('/api/certificates');
      // We will search public verification for matched certificate or list
      // For student display, we can fetch all and filter by student name for demo
    } catch (e) {
      console.error(e);
    }
  };

  const fetchAdminData = async () => {
    try {
      // 1. Fetch all applications
      const appsRes = await fetch('/api/applications');
      if (appsRes.ok) {
        const data = await appsRes.json();
        if (data.success) {
          setAllApps(data.applications);
        }
      }

      // 2. Fetch counts
      const eventsRes = await fetch('/api/events');
      let eventCount = 0;
      if (eventsRes.ok) {
        const data = await eventsRes.json();
        if (data.success) eventCount = data.events.length;
      }

      setStats({
        totalApps: allApps.length,
        totalEvents: eventCount,
        totalCerts: 2 // base default certifications
      });
    } catch (e) {
      console.error(e);
    }
  };

  // Admin: Update Application Status
  const handleUpdateAppStatus = async (appId, status) => {
    setActionLoading(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ applicationId: appId, status })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        // Update local state list
        setAllApps(prev => prev.map(app => {
          if (app._id === appId) return { ...app, status };
          return app;
        }));
      } else {
        alert(data.error || 'Failed to update application status.');
      }
    } catch (e) {
      alert('Network error updating application.');
    } finally {
      setActionLoading(false);
    }
  };

  // Admin: Create Event
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setEventMessage({ type: '', text: '' });
    
    if (!eventForm.title || !eventForm.date || !eventForm.time || !eventForm.location || !eventForm.description) {
      setEventMessage({ type: 'error', text: 'Please fill in all required fields.' });
      return;
    }

    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventForm)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setEventMessage({ type: 'success', text: 'Event scheduled successfully!' });
        setEventForm({
          title: '', date: '', time: '', location: '', description: '', category: 'Workshop', capacity: 100, speakers: '', image: ''
        });
        // Reload admin stats
        loadDashboardData();
      } else {
        setEventMessage({ type: 'error', text: data.error || 'Failed to create event.' });
      }
    } catch (err) {
      setEventMessage({ type: 'error', text: 'Network connection failed.' });
    }
  };

  // Admin: Issue Certificate
  const handleIssueCert = async (e) => {
    e.preventDefault();
    setCertMessage({ type: '', text: '' });

    if (!certForm.certificateId || !certForm.studentName || !certForm.programName || !certForm.dateIssued) {
      setCertMessage({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }

    try {
      const res = await fetch('/api/certificates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(certForm)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCertMessage({ type: 'success', text: `Certificate ${certForm.certificateId} issued successfully!` });
        setCertForm({
          certificateId: '', studentName: '', programName: '', dateIssued: new Date().toISOString().split('T')[0], grade: 'Outstanding'
        });
        loadDashboardData();
      } else {
        setCertMessage({ type: 'error', text: data.error || 'Failed to issue certificate.' });
      }
    } catch (err) {
      setCertMessage({ type: 'error', text: 'Network error issuing credential.' });
    }
  };

  if (sessionLoading || dashboardLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
        <Loader2 size={40} className="animate-spin text-brand-teal" />
        <p className="text-slate-500 font-semibold text-sm">Synchronizing security session credentials...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      
      {/* Banner */}
      <section className="bg-brand-navy py-12 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black">
              {user.role === 'admin' ? 'Administration Center' : 'Student Portal Dashboard'}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm">Logged in as: {user.name} ({user.role === 'admin' ? 'System Administrator' : 'Student Candidate'})</p>
          </div>
          <span className="px-3 py-1 bg-white/15 text-white font-bold rounded-lg text-xs tracking-wider uppercase border border-white/15">
            {user.role} Account
          </span>
        </div>
      </section>

      {/* Main dashboard panels */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {user.role === 'student' ? (
          
          /* =========================================================================
             STUDENT DASHBOARD VIEW
             ========================================================================= */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Stats & Profile Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-slate-200/55 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-xl flex items-center justify-center">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy text-lg">{user.name}</h3>
                    <p className="text-slate-400 text-xs font-semibold">{user.email}</p>
                  </div>
                </div>
                <hr className="border-slate-100" />
                <div className="space-y-2 text-xs text-slate-500 font-semibold">
                  <p>Institution: <span className="text-slate-700 font-bold">{user.college || 'N/A'}</span></p>
                  <p>Mobile: <span className="text-slate-700 font-bold">{user.phone || 'N/A'}</span></p>
                </div>
              </div>

              {/* Quick statistics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200/55 p-5 rounded-2xl shadow-sm text-center">
                  <span className="block text-2xl font-black text-brand-blue">{studentEvents.length}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Registered Events</span>
                </div>
                <div className="bg-white border border-slate-200/55 p-5 rounded-2xl shadow-sm text-center">
                  <span className="block text-2xl font-black text-brand-orange">{studentApps.length}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Submitted Applications</span>
                </div>
              </div>
            </div>

            {/* Right Column: Registrations & Applications Lists */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Event Registrations */}
              <div className="bg-white border border-slate-200/55 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-brand-navy flex items-center gap-2 pb-3 border-b border-slate-100">
                  <Calendar size={18} className="text-brand-blue" />
                  My Registered Workshops & Bootcamps
                </h2>
                
                {studentEvents.length === 0 ? (
                  <p className="text-slate-500 text-sm py-4">You have not registered for any upcoming events yet. Browse our schedules and RSVP!</p>
                ) : (
                  <div className="space-y-4">
                    {studentEvents.map(evt => (
                      <div key={evt._id || evt.id} className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex justify-between items-center gap-4 flex-wrap sm:flex-nowrap">
                        <div className="space-y-1">
                          <h4 className="font-bold text-brand-navy text-sm">{evt.title}</h4>
                          <p className="text-xs text-slate-500 font-semibold">{evt.date} • {evt.time} • {evt.location}</p>
                        </div>
                        <span className="px-2.5 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded-lg border border-green-200 uppercase shrink-0">
                          Confirmed RSVP
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Portal Applications */}
              <div className="bg-white border border-slate-200/55 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-brand-navy flex items-center gap-2 pb-3 border-b border-slate-100">
                  <FileText size={18} className="text-brand-orange" />
                  My Portal Application Records
                </h2>

                {studentApps.length === 0 ? (
                  <p className="text-slate-500 text-sm py-4">You have not submitted any internship or campus ambassador applications yet.</p>
                ) : (
                  <div className="space-y-4">
                    {studentApps.map(app => (
                      <div key={app._id || app.id} className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex justify-between items-center gap-4 flex-wrap sm:flex-nowrap">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-brand-navy text-sm">{app.roleApplied}</h4>
                            <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-slate-200 rounded text-slate-600">
                              {app.type}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400 font-medium">Submitted on: {new Date(app.createdAt).toLocaleDateString()}</p>
                        </div>
                        
                        <span className={`px-2.5 py-1 text-[10px] font-bold rounded-lg border uppercase shrink-0 ${
                          app.status === 'approved' 
                            ? 'bg-green-50 border-green-200 text-green-700' 
                            : app.status === 'rejected'
                            ? 'bg-red-50 border-red-200 text-red-700'
                            : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        ) : (
          
          /* =========================================================================
             ADMIN DASHBOARD VIEW
             ========================================================================= */
          <div className="space-y-10">
            {/* Admin Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200/55 p-6 rounded-2xl shadow-sm text-center">
                <span className="block text-3xl font-black text-brand-blue">{allApps.length}</span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Applications Received</span>
              </div>
              <div className="bg-white border border-slate-200/55 p-6 rounded-2xl shadow-sm text-center">
                <span className="block text-3xl font-black text-brand-teal">{stats.totalEvents}</span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Active Events Scheduled</span>
              </div>
              <div className="bg-white border border-slate-200/55 p-6 rounded-2xl shadow-sm text-center">
                <span className="block text-3xl font-black text-brand-orange">{stats.totalCerts}</span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Verifiable Credentials Issued</span>
              </div>
            </div>

            {/* Applications Manager */}
            <div className="bg-white border border-slate-200/55 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center gap-4 flex-wrap pb-3 border-b border-slate-100">
                <h2 className="text-lg font-bold text-brand-navy flex items-center gap-2">
                  <ClipboardCheck size={18} className="text-brand-blue" />
                  Manage Internship & Ambassador Applications
                </h2>
                
                {/* Status filter tabs */}
                <div className="flex gap-2">
                  {['all', 'pending', 'approved', 'rejected'].map(filter => (
                    <button
                      key={filter}
                      onClick={() => setAppFilter(filter)}
                      className={`px-3 py-1 text-xs font-bold rounded-lg uppercase tracking-wider transition-all border ${
                        appFilter === filter 
                          ? 'bg-brand-blue border-brand-blue text-white' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* List */}
              {allApps.filter(app => appFilter === 'all' ? true : app.status === appFilter).length === 0 ? (
                <p className="text-slate-500 text-sm py-4 text-center">No applications found matching filter criteria.</p>
              ) : (
                <div className="space-y-4 overflow-x-auto">
                  {allApps
                    .filter(app => appFilter === 'all' ? true : app.status === appFilter)
                    .map(app => (
                      <div key={app._id || app.id} className="p-5 border border-slate-100 bg-slate-50/50 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-extrabold text-brand-navy text-sm">{app.studentName}</h4>
                            <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 bg-slate-200 text-slate-600 rounded">
                              {app.type}
                            </span>
                            <span className="text-[10px] text-slate-500 font-semibold">{app.email}</span>
                          </div>
                          
                          <div className="text-xs text-slate-600 space-y-1">
                            <p>Applied for: <span className="font-bold text-brand-blue">{app.roleApplied}</span></p>
                            <p>College: <span className="font-semibold text-slate-700">{app.college} ({app.yearOfStudy})</span></p>
                            {app.resumeLink && (
                              <p>Resume: <a href={app.resumeLink} target="_blank" rel="noreferrer" className="text-brand-teal font-bold hover:underline">View Portfolio ↗</a></p>
                            )}
                            <p className="p-3 bg-white border border-slate-100 rounded-lg text-xs italic text-slate-500 mt-1 max-w-2xl leading-relaxed">
                              &quot;{app.whyJoin}&quot;
                            </p>
                          </div>
                        </div>

                        {/* Status controls */}
                        <div className="flex gap-2 shrink-0 self-end md:self-center">
                          {app.status === 'pending' ? (
                            <>
                              <button
                                onClick={() => handleUpdateAppStatus(app._id || app.id, 'approved')}
                                disabled={actionLoading}
                                className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-sm cursor-pointer"
                                title="Approve application"
                              >
                                <Check size={16} />
                              </button>
                              <button
                                onClick={() => handleUpdateAppStatus(app._id || app.id, 'rejected')}
                                disabled={actionLoading}
                                className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-sm cursor-pointer"
                                title="Reject application"
                              >
                                <X size={16} />
                              </button>
                            </>
                          ) : (
                            <span className={`px-3 py-1 text-xs font-bold rounded-lg border uppercase ${
                              app.status === 'approved' 
                                ? 'bg-green-50 border-green-200 text-green-700' 
                                : 'bg-red-50 border-red-200 text-red-700'
                            }`}>
                              {app.status}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>

            {/* Forms Section: Create Event & Issue Certificate */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Add Event Form */}
              <div className="bg-white border border-slate-200/55 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-brand-navy flex items-center gap-2 pb-3 border-b border-slate-100">
                  <Plus size={18} className="text-brand-blue" />
                  Schedule New Event
                </h2>
                
                {eventMessage.text && (
                  <div className={`p-3 rounded-xl text-sm flex items-center gap-2 ${
                    eventMessage.type === 'success' 
                      ? 'bg-green-50 border border-green-200 text-green-700' 
                      : 'bg-red-50 border border-red-200 text-red-700'
                  }`}>
                    {eventMessage.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    <span>{eventMessage.text}</span>
                  </div>
                )}

                <form onSubmit={handleCreateEvent} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Event Title *</label>
                    <input
                      type="text"
                      required
                      value={eventForm.title}
                      onChange={(e) => setEventForm(prev => ({ ...prev, title: e.target.value }))}
                      className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      placeholder="e.g. National Web Development Bootcamp"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Category</label>
                      <select
                        value={eventForm.category}
                        onChange={(e) => setEventForm(prev => ({ ...prev, category: e.target.value }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                      >
                        <option value="Workshop">Workshop</option>
                        <option value="Bootcamp">Bootcamp</option>
                        <option value="Webinar">Webinar</option>
                        <option value="Career Fair">Career Fair</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Max Capacity *</label>
                      <input
                        type="number"
                        required
                        value={eventForm.capacity}
                        onChange={(e) => setEventForm(prev => ({ ...prev, capacity: Number(e.target.value) }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Date *</label>
                      <input
                        type="date"
                        required
                        value={eventForm.date}
                        onChange={(e) => setEventForm(prev => ({ ...prev, date: e.target.value }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Time *</label>
                      <input
                        type="text"
                        required
                        value={eventForm.time}
                        onChange={(e) => setEventForm(prev => ({ ...prev, time: e.target.value }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="e.g. 10:00 AM - 1:00 PM"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Venue / Location *</label>
                      <input
                        type="text"
                        required
                        value={eventForm.location}
                        onChange={(e) => setEventForm(prev => ({ ...prev, location: e.target.value }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="e.g. Online / Seminar Hall"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Speakers (Comma-separated)</label>
                      <input
                        type="text"
                        value={eventForm.speakers}
                        onChange={(e) => setEventForm(prev => ({ ...prev, speakers: e.target.value }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                        placeholder="e.g. Dr. Sen, Amit Varma"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Banner Image URL</label>
                    <input
                      type="url"
                      value={eventForm.image}
                      onChange={(e) => setEventForm(prev => ({ ...prev, image: e.target.value }))}
                      className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      placeholder="e.g. https://images.unsplash.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Description *</label>
                    <textarea
                      required
                      rows={3}
                      value={eventForm.description}
                      onChange={(e) => setEventForm(prev => ({ ...prev, description: e.target.value }))}
                      className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm resize-none"
                      placeholder="Provide a detailed summary of program syllabus..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-brand-blue hover:bg-brand-navy text-white text-sm font-bold rounded-lg cursor-pointer"
                  >
                    Add Schedule Event
                  </button>
                </form>
              </div>

              {/* Issue Certificate Form */}
              <div className="bg-white border border-slate-200/55 rounded-2xl p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-brand-navy flex items-center gap-2 pb-3 border-b border-slate-100">
                  <Award size={18} className="text-brand-orange" />
                  Issue Certified Credential
                </h2>

                {certMessage.text && (
                  <div className={`p-3 rounded-xl text-sm flex items-center gap-2 ${
                    certMessage.type === 'success' 
                      ? 'bg-green-50 border border-green-200 text-green-700' 
                      : 'bg-red-50 border border-red-200 text-red-700'
                  }`}>
                    {certMessage.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    <span>{certMessage.text}</span>
                  </div>
                )}

                <form onSubmit={handleIssueCert} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Unique Certificate ID *</label>
                    <input
                      type="text"
                      required
                      value={certForm.certificateId}
                      onChange={(e) => setCertForm(prev => ({ ...prev, certificateId: e.target.value }))}
                      className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      placeholder="e.g. CERT-SP-2026-999"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Student Full Name *</label>
                    <input
                      type="text"
                      required
                      value={certForm.studentName}
                      onChange={(e) => setCertForm(prev => ({ ...prev, studentName: e.target.value }))}
                      className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      placeholder="e.g. Aarav Mehta"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Program / Event Title *</label>
                    <input
                      type="text"
                      required
                      value={certForm.programName}
                      onChange={(e) => setCertForm(prev => ({ ...prev, programName: e.target.value }))}
                      className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      placeholder="e.g. National Student Leadership Bootcamp"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Date of Issue *</label>
                      <input
                        type="date"
                        required
                        value={certForm.dateIssued}
                        onChange={(e) => setCertForm(prev => ({ ...prev, dateIssued: e.target.value }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Award Grade / Evaluation</label>
                      <select
                        value={certForm.grade}
                        onChange={(e) => setCertForm(prev => ({ ...prev, grade: e.target.value }))}
                        className="block w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                      >
                        <option value="Outstanding">Outstanding</option>
                        <option value="A+">A+ (Grade Point 9-10)</option>
                        <option value="A">A (Grade Point 8-9)</option>
                        <option value="B+">B+ (Grade Point 7-8)</option>
                        <option value="Pass">Pass</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-brand-orange hover:bg-brand-orange/95 text-white text-sm font-bold rounded-lg cursor-pointer"
                  >
                    Issue Verifiable Certificate
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
