import dbConnect from '@/lib/db';
import Application from '@/models/Application';
import { mockDb } from '@/lib/mockDb';
import { getUserFromRequest } from '@/lib/auth';
import { NextResponse } from 'next/server';

// Fetch applications (Student sees their own; Admin sees all)
export async function GET(request) {
  try {
    const sessionUser = getUserFromRequest(request);
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const hasDb = await dbConnect();
    let applications = [];

    if (hasDb) {
      if (sessionUser.role === 'admin') {
        applications = await Application.find({}).sort({ createdAt: -1 });
      } else {
        applications = await Application.find({ userId: sessionUser.userId }).sort({ createdAt: -1 });
      }
    } else {
      applications = mockDb.find('applications');
      if (sessionUser.role !== 'admin') {
        applications = applications.filter(app => app.userId === sessionUser.userId);
      }
      // Sort by date descending
      applications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return NextResponse.json({ success: true, applications });
  } catch (error) {
    console.error("Fetch applications API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// Submit a new application (Student only)
export async function POST(request) {
  try {
    const sessionUser = getUserFromRequest(request);
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized. Please login to apply." }, { status: 401 });
    }

    const { type, roleApplied, college, yearOfStudy, resumeLink, whyJoin } = await request.json();

    if (!type || !roleApplied || !college || !yearOfStudy || !whyJoin) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const appPayload = {
      userId: sessionUser.userId,
      studentName: sessionUser.name,
      email: sessionUser.email,
      type, // 'internship' or 'ambassador'
      roleApplied,
      college,
      yearOfStudy,
      resumeLink: resumeLink || '',
      whyJoin,
      status: 'pending'
    };

    const hasDb = await dbConnect();
    let newApp = null;

    if (hasDb) {
      // Check if already applied for this role/type to prevent spam
      const existingApp = await Application.findOne({
        userId: sessionUser.userId,
        type,
        roleApplied
      });
      if (existingApp) {
        return NextResponse.json({ error: `You have already submitted an application for ${roleApplied}.` }, { status: 400 });
      }

      newApp = await Application.create(appPayload);
    } else {
      const existingApp = mockDb.findOne('applications', app => app.userId === sessionUser.userId && app.type === type && app.roleApplied === roleApplied);
      if (existingApp) {
        return NextResponse.json({ error: `You have already submitted an application for ${roleApplied}.` }, { status: 400 });
      }

      newApp = mockDb.insertOne('applications', appPayload);
    }

    return NextResponse.json({ success: true, application: newApp }, { status: 201 });
  } catch (error) {
    console.error("Submit application API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// Update application status (Admin only)
export async function PUT(request) {
  try {
    const sessionUser = getUserFromRequest(request);
    if (!sessionUser || sessionUser.role !== 'admin') {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const { applicationId, status } = await request.json();

    if (!applicationId || !status || !['pending', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }

    const hasDb = await dbConnect();
    let updatedApp = null;

    if (hasDb) {
      updatedApp = await Application.findByIdAndUpdate(
        applicationId,
        { status },
        { new: true }
      );
    } else {
      updatedApp = mockDb.updateOne('applications', app => app._id === applicationId, { status });
    }

    if (!updatedApp) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, application: updatedApp });
  } catch (error) {
    console.error("Update application status API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
