import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";

const SESSION_COOKIE = "pathways_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

type Session = {
  id: number;
  email: string;
  name: string;
};

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret && process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET must be configured in production.");
  }
  return secret || "development-only-change-this-secret";
}

let database: DatabaseSync | null = null;

function getDatabase() {
  if (database) return database;

  const directory = path.join(process.cwd(), ".data");
  fs.mkdirSync(directory, { recursive: true });
  database = new DatabaseSync(path.join(directory, "pathways.db"));
  database.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
  return database;
}

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string) {
  const [salt, storedDerived] = stored.split(":");
  if (!salt || !storedDerived) return false;
  const derived = scryptSync(password, salt, 64);
  const storedBuffer = Buffer.from(storedDerived, "hex");
  return storedBuffer.length === derived.length && timingSafeEqual(storedBuffer, derived);
}

export function createUser(name: string, email: string, password: string) {
  const db = getDatabase();
  const normalizedEmail = email.trim().toLowerCase();
  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(normalizedEmail);
  if (existing) throw new Error("An account already exists for this email.");

  const result = db
    .prepare("INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)")
    .run(normalizedEmail, name.trim(), hashPassword(password));
  return { id: Number(result.lastInsertRowid), email: normalizedEmail, name: name.trim() };
}

export function authenticateUser(email: string, password: string) {
  const db = getDatabase();
  const user = db
    .prepare("SELECT id, email, name, password_hash FROM users WHERE email = ?")
    .get(email.trim().toLowerCase()) as
    | { id: number; email: string; name: string; password_hash: string }
    | undefined;
  if (!user || !verifyPassword(password, user.password_hash)) return null;
  return { id: user.id, email: user.email, name: user.name };
}

function sign(value: string) {
  return createHmac("sha256", getSessionSecret()).update(value).digest("base64url");
}

export function createSessionToken(user: Session) {
  const payload = Buffer.from(
    JSON.stringify({ ...user, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || sign(payload) !== signature) return null;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Session & {
      exp: number;
    };
    if (session.exp < Math.floor(Date.now() / 1000)) return null;
    return { id: session.id, email: session.email, name: session.name };
  } catch {
    return null;
  }
}

export async function setSession(user: Session) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
