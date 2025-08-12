
import 'server-only';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import type { UserProfile } from './types';
import { NextRequest, NextResponse } from 'next/server';

const secretKey = process.env.SESSION_SECRET;

if (!secretKey) {
    throw new Error('SESSION_SECRET is not set in the environment variables.');
}

const key = new TextEncoder().encode(secretKey);

export async function encrypt(payload: { user: UserProfile, expires: Date }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(payload.expires)
    .sign(key);
}

export async function decrypt(input: string): Promise<{ user: UserProfile } | null> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload as { user: UserProfile };
  } catch (error) {
    // This can happen if the token is expired or invalid
    return null;
  }
}

export async function getSession() {
  const session = cookies().get('session')?.value;
  if (!session) return null;
  return await decrypt(session);
}

export async function updateSession(request: NextRequest) {
  const session = request.cookies.get('session')?.value;
  if (!session) return NextResponse.next();

  const parsed = await decrypt(session);
  if (!parsed) {
    return NextResponse.next();
  }

  const newExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
  const res = NextResponse.next();

  res.cookies.set({
    name: 'session',
    value: await encrypt({ user: parsed.user, expires: newExpires }),
    expires: newExpires,
    httpOnly: true,
  });

  return res;
}
