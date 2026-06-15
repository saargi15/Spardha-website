import dbConnect from '@/lib/db';
import Certificate from '@/models/Certificate';
import { mockDb } from '@/lib/mockDb';
import { getUserFromRequest } from '@/lib/auth';
import { NextResponse } from 'next/server';

// Verify a certificate (Public)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const certificateId = searchParams.get('id');

    if (!certificateId) {
      return NextResponse.json({ error: "Certificate ID is required" }, { status: 400 });
    }

    const hasDb = await dbConnect();
    let certificate = null;

    if (hasDb) {
      certificate = await Certificate.findOne({ certificateId: certificateId.trim() });
    } else {
      certificate = mockDb.findOne('certificates', c => c._id === certificateId.trim() || c.certificateId === certificateId.trim());
    }

    if (!certificate) {
      return NextResponse.json({ error: "Certificate not found. Please verify the ID." }, { status: 404 });
    }

    return NextResponse.json({ success: true, certificate });
  } catch (error) {
    console.error("Verify certificate API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// Issue a new certificate (Admin only)
export async function POST(request) {
  try {
    const sessionUser = getUserFromRequest(request);
    if (!sessionUser || sessionUser.role !== 'admin') {
      return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 403 });
    }

    const { certificateId, studentName, programName, dateIssued, grade } = await request.json();

    if (!certificateId || !studentName || !programName || !dateIssued) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const certPayload = {
      certificateId: certificateId.trim().toUpperCase(),
      studentName: studentName.trim(),
      programName: programName.trim(),
      dateIssued,
      grade: grade || 'Outstanding',
      verifyUrl: `/verify?id=${certificateId.trim().toUpperCase()}`
    };

    const hasDb = await dbConnect();
    let newCert = null;

    if (hasDb) {
      // Check duplicate
      const existingCert = await Certificate.findOne({ certificateId: certPayload.certificateId });
      if (existingCert) {
        return NextResponse.json({ error: "A certificate with this ID already exists." }, { status: 400 });
      }

      newCert = await Certificate.create(certPayload);
    } else {
      const existingCert = mockDb.findOne('certificates', c => c.certificateId === certPayload.certificateId);
      if (existingCert) {
        return NextResponse.json({ error: "A certificate with this ID already exists." }, { status: 400 });
      }

      newCert = mockDb.insertOne('certificates', certPayload);
    }

    return NextResponse.json({ success: true, certificate: newCert }, { status: 201 });
  } catch (error) {
    console.error("Issue certificate API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
