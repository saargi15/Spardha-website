import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'spardha_super_secret_session_key_2026';

export function signToken(payload) {
  // Exclude sensitive details before signing
  const tokenData = {
    userId: payload._id || payload.id,
    email: payload.email,
    name: payload.name,
    role: payload.role || 'student'
  };
  return jwt.sign(tokenData, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    console.error("JWT Verification error:", error.message);
    return null;
  }
}

export function getUserFromRequest(request) {
  try {
    // Attempt to extract cookie from the request headers
    const cookieHeader = request.headers.get('cookie') || '';
    const cookies = Object.fromEntries(
      cookieHeader.split(';').map(c => {
        const parts = c.trim().split('=');
        return [parts[0], parts.slice(1).join('=')];
      })
    );

    const token = cookies.token;
    if (!token) return null;

    return verifyToken(token);
  } catch (error) {
    console.error("Error getting user from request:", error);
    return null;
  }
}
