import dbConnect from '@/lib/db';
import User from '@/models/User';
import { mockDb } from '@/lib/mockDb';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const hasDb = await dbConnect();
    let user = null;

    if (hasDb) {
      user = await User.findOne({ email: email.toLowerCase() });
    } else {
      user = mockDb.findOne('users', u => u.email === email.toLowerCase());
    }

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
    }

    const token = signToken(user);
    const response = NextResponse.json({
      success: true,
      user: {
        id: user._id || user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        college: user.college,
        phone: user.phone,
        skills: user.skills || [],
        registeredEvents: user.registeredEvents || []
      }
    });

    // Set cookie
    response.headers.set('Set-Cookie', `token=${token}; Path=/; HttpOnly; Max-Age=${7 * 24 * 60 * 60}; SameSite=Lax; ${process.env.NODE_ENV === 'production' ? 'Secure' : ''}`);

    return response;
  } catch (error) {
    console.error("Login API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
