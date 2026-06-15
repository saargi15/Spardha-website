import dbConnect from '@/lib/db';
import User from '@/models/User';
import Event from '@/models/Event';
import { mockDb } from '@/lib/mockDb';
import { getUserFromRequest } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const sessionUser = getUserFromRequest(request);
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized. Please login to register." }, { status: 401 });
    }

    const { eventId } = await request.json();
    if (!eventId) {
      return NextResponse.json({ error: "Event ID is required" }, { status: 400 });
    }

    const hasDb = await dbConnect();

    if (hasDb) {
      // Find event
      const event = await Event.findById(eventId);
      if (!event) {
        return NextResponse.json({ error: "Event not found" }, { status: 404 });
      }

      // Check capacity
      if (event.registeredCount >= event.capacity) {
        return NextResponse.json({ error: "Event is fully booked" }, { status: 400 });
      }

      // Find user
      const user = await User.findById(sessionUser.userId);
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      // Check duplicate registration
      if (user.registeredEvents?.includes(eventId)) {
        return NextResponse.json({ error: "You are already registered for this event" }, { status: 400 });
      }

      // Update user registeredEvents
      user.registeredEvents.push(eventId);
      await user.save();

      // Update event registeredCount
      event.registeredCount += 1;
      await event.save();

      return NextResponse.json({
        success: true,
        message: "Successfully registered for the event",
        registeredEvents: user.registeredEvents
      });
    } else {
      // Fallback Mock DB
      const event = mockDb.findOne('events', e => e._id === eventId);
      if (!event) {
        return NextResponse.json({ error: "Event not found" }, { status: 404 });
      }

      if (event.registeredCount >= event.capacity) {
        return NextResponse.json({ error: "Event is fully booked" }, { status: 400 });
      }

      const user = mockDb.findOne('users', u => u._id === sessionUser.userId);
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      if (!user.registeredEvents) user.registeredEvents = [];
      if (user.registeredEvents.includes(eventId)) {
        return NextResponse.json({ error: "You are already registered for this event" }, { status: 400 });
      }

      // Update in mock DB
      user.registeredEvents.push(eventId);
      mockDb.updateOne('users', u => u._id === sessionUser.userId, { registeredEvents: user.registeredEvents });

      event.registeredCount = (event.registeredCount || 0) + 1;
      mockDb.updateOne('events', e => e._id === eventId, { registeredCount: event.registeredCount });

      return NextResponse.json({
        success: true,
        message: "Successfully registered for the event (Mock DB)",
        registeredEvents: user.registeredEvents
      });
    }
  } catch (error) {
    console.error("Register event API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
