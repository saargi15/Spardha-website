import dbConnect from '@/lib/db';
import User from '@/models/User';
import { mockDb } from '@/lib/mockDb';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, password, role, college, phone } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const hasDb = await dbConnect();

    if (hasDb) {
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return NextResponse.json({ error: "User already exists with this email" }, { status: 400 });
      }

      const newUser = await User.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: role || 'student',
        college: college || '',
        phone: phone || '',
        skills: [],
        registeredEvents: []
      });

      return NextResponse.json({
        success: true,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        }
      }, { status: 201 });
    } else {
      // Fallback to mockDb
      const existingUser = mockDb.findOne('users', u => u.email === email.toLowerCase());
      if (existingUser) {
        return NextResponse.json({ error: "User already exists with this email (Mock DB)" }, { status: 400 });
      }

      const newUser = mockDb.insertOne('users', {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: role || 'student',
        college: college || '',
        phone: phone || '',
        skills: [],
        registeredEvents: []
      });

      return NextResponse.json({
        success: true,
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        }
      }, { status: 201 });
    }
  } catch (error) {
    console.error("Registration API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
