import dbConnect from '@/lib/db';
import User from '@/models/User';
import { mockDb } from '@/lib/mockDb';
import { getUserFromRequest } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const sessionUser = getUserFromRequest(request);
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const hasDb = await dbConnect();
    let user = null;

    if (hasDb) {
      user = await User.findById(sessionUser.userId).select('-password');
    } else {
      user = mockDb.findOne('users', u => u._id === sessionUser.userId);
      if (user) {
        // Exclude password
        const { password, ...userWithoutPassword } = user;
        user = userWithoutPassword;
      }
    }

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Standardize id field name
    const formattedUser = {
      id: user._id || user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      college: user.college,
      phone: user.phone,
      skills: user.skills || [],
      registeredEvents: user.registeredEvents || []
    };

    return NextResponse.json({ success: true, user: formattedUser });
  } catch (error) {
    console.error("Auth me API error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
