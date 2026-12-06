import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rateLimit";
import { connectDb, isDbConfigured } from "@/lib/mongodb";
import { Enquiry } from "@/lib/models/Enquiry";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rl = rateLimit(ip);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    );
  }

  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > 20_000) return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again.", fields: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { website: _honeypot, ...data } = parsed.data;

  if (!isDbConfigured()) {
    // Never pretend an enquiry was received when nothing can store it.
    return NextResponse.json(
      { ok: false, error: "Enquiries are temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  try {
    await connectDb();
    await Enquiry.create({ ...data, ip });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Enquiry save failed", err);
    return NextResponse.json(
      { ok: false, error: "We couldn’t save your enquiry. Please try again." },
      { status: 500 },
    );
  }
}
