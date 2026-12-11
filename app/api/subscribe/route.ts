import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const FILE = path.join(process.cwd(), "data", "subscribers.json");
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Subscriber = { name: string; email: string; at: string };

async function load(): Promise<Subscriber[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, email } = (body ?? {}) as { name?: unknown; email?: unknown };
  if (typeof name !== "string" || typeof email !== "string") {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }
  const n = name.trim().slice(0, 120);
  const e = email.trim().toLowerCase().slice(0, 254);
  if (!n || !EMAIL.test(e)) {
    return NextResponse.json({ error: "Please enter your name and a valid email." }, { status: 422 });
  }

  const list = await load();
  if (!list.some((s) => s.email === e)) {
    list.push({ name: n, email: e, at: new Date().toISOString() });
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(list, null, 2));
  }
  // Same response for new and existing addresses.
  return NextResponse.json({ ok: true });
}
