// app/api/contact/route.ts

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/* ───────────────── RATE LIMITER ───────────────── */

type RateEntry = {
  count: number;
  ts: number;
  lastMessage?: string;
};

const RATE_MAP = new Map<string, RateEntry>();

const RATE_LIMIT = 5;
const RATE_WINDOW = 5 * 60_000;
const COOLDOWN = 15_000;

function getClientKey(ip: string, email?: string) {
  return `${ip}:${email || "anon"}`;
}

function isRateLimited(
  key: string,
  message?: string
): { blocked: boolean; reason?: string } {
  const now = Date.now();
  const entry = RATE_MAP.get(key);

  if (!entry || now - entry.ts > RATE_WINDOW) {
    RATE_MAP.set(key, {
      count: 1,
      ts: now,
      lastMessage: message,
    });
    return { blocked: false };
  }

  if (now - entry.ts < COOLDOWN) {
    return {
      blocked: true,
      reason: "Please wait a few seconds before sending again.",
    };
  }

  if (entry.lastMessage === message) {
    return {
      blocked: true,
      reason: "Duplicate message detected.",
    };
  }

  if (entry.count >= RATE_LIMIT) {
    return {
      blocked: true,
      reason: "Too many requests. Please try again later.",
    };
  }

  entry.count++;
  entry.ts = now;
  entry.lastMessage = message;

  return { blocked: false };
}

/* ───────────────── EMAIL SETUP ───────────────── */

function createTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

function sanitise(str: string): string {
  return String(str).trim().slice(0, 2000);
}

/* ───────────────── POST HANDLER ───────────────── */

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  let body: {
    name?: string;
    email?: string;
    message?: string;
    website?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  /* Honeypot spam trap */
  if (body.website) {
    return NextResponse.json(
      { error: "Spam detected." },
      { status: 400 }
    );
  }

  const name = sanitise(body.name ?? "");
  const email = sanitise(body.email ?? "");
  const message = sanitise(body.message ?? "");

  /* Rate limit */
  const key = getClientKey(ip, email);
  const rateCheck = isRateLimited(key, message);

  if (rateCheck.blocked) {
    return NextResponse.json(
      { error: rateCheck.reason },
      {
        status: 429,
        headers: {
          "Retry-After": "60",
        },
      }
    );
  }

  /* Validation */
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "All fields are required." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Invalid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: "Message is too short." },
      { status: 400 }
    );
  }

  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS ||
    !process.env.EMAIL_TO
  ) {
    console.error("[contact] Missing env variables.");

    return NextResponse.json(
      {
        error:
          "Email service is not configured. Please contact me directly.",
      },
      { status: 503 }
    );
  }

  const transporter = createTransporter();

  /* Owner email */
  const ownerHtml = `
<!DOCTYPE html>
<html>
<body style="font-family:Arial;background:#111;color:#fff;padding:30px;">
  <h2 style="color:#f59e0b;">New Portfolio Contact</h2>
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Message:</strong></p>
  <div style="background:#222;padding:15px;border-radius:8px;">
    ${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
  </div>
</body>
</html>`;

  /* Sender confirmation */
  const senderHtml = `
<!DOCTYPE html>
<html>
<body style="font-family:Arial;background:#111;color:#fff;padding:30px;">
  <h2 style="color:#f59e0b;">Hey ${name}, got your message!</h2>
  <p>Thanks for reaching out.</p>
  <p>I'll get back to you within 24 hours.</p>
</body>
</html>`;

  try {
    await Promise.all([
      transporter.sendMail({
        from: `${name} <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO,
        replyTo: email,
        subject: `[Portfolio] New message from ${name}`,
        html: ownerHtml,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),

      transporter.sendMail({
        from: `Akshat Singh <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Got your message!",
        html: senderHtml,
        text: `Hey ${name}, thanks for reaching out.`,
      }),
    ]);

    return NextResponse.json(
      { ok: true },
      { status: 200 }
    );
  } catch (err) {
    console.error("[contact] Email error:", err);

    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}