import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

const COOKIE_NAME = "edu_session";
const SESSION_VERSION = process.env.SESSION_VERSION || "1";

function getSecret(): Uint8Array {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is required");
  }
  return new TextEncoder().encode(process.env.JWT_SECRET);
}

export type Role = "ADMIN" | "STUDENT" | "PARENT";

export interface SessionPayload {
  uid: string;
  role: Role;
  name: string;
  // profile id (studentId or parentId) when relevant
  pid?: string;
  sv?: string;
  [key: string]: unknown;
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(
  plain: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function createToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload, sv: SESSION_VERSION })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export function sessionVersion(): string {
  return SESSION_VERSION;
}

export async function verifyToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    const session = payload as unknown as SessionPayload;
    if (session.sv !== SESSION_VERSION) return null;
    return session;
  } catch {
    return null;
  }
}

export async function setSession(payload: SessionPayload) {
  const token = await createToken(payload);
  cookies().set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  cookies().set(COOKIE_NAME, "", { path: "/", maxAge: 0 });
}

export async function getSession(): Promise<SessionPayload | null> {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function requireRole(role: Role): Promise<SessionPayload> {
  const session = await getSession();
  if (!session || session.role !== role) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

export const SESSION_COOKIE = COOKIE_NAME;
