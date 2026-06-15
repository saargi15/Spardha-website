import dbConnect from '@/lib/db';
import Event from '@/models/Event';
import { mockDb } from '@/lib/mockDb';
import { getUserFromRequest } from '@/lib/auth';
import { NextResponse } from 'next/server';

// Get all events
export async function GET() {
  try {
    const hasDb = await dbConnect();
    let events = [];

    if (hasDb) {
      events = await Event.find({}).sort({ date: 1 });
    } else {
      events = mockDb.find('events');
      // Sort by date ascending
      events.sort((a, b) => new Date(a.date) - new Date(b.date));
    }

    return NextResponse.json({ success: true, events });
  } catch (error) {
    console.error("Fetch events API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// Create event (Admin only)
export async function POST(request) {
  try {
    const sessionUser = getUserFromRequest(request);
    if (!sessionUser || sessionUser.role !== 'admin') {
      return NextResponse.json({ error: "Unauthorized. Admin privileges required." }, { status: 403 });
    }

    const { title, date, time, location, description, category, capacity, speakers, image } = await request.json();

    if (!title || !date || !time || !location || !description || !category || !capacity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const hasDb = await dbConnect();
    let newEvent = null;

    const eventPayload = {
      title,
      date,
      time,
      location,
      description,
      category,
      capacity: Number(capacity),
      speakers: Array.isArray(speakers) ? speakers : (speakers ? speakers.split(',').map(s => s.trim()) : []),
      image: image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      registeredCount: 0
    };

    if (hasDb) {
      newEvent = await Event.create(eventPayload);
    } else {
      newEvent = mockDb.insertOne('events', eventPayload);
    }

    return NextResponse.json({ success: true, event: newEvent }, { status: 201 });
  } catch (error) {
    console.error("Create event API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
