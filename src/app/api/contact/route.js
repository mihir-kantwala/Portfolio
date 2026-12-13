import { Resend } from "resend";
import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const BLOCKED_WORDS = [
  "crypto", "casino", "viagra", "loan", "betting", "gambling", "porn", "sex",
  "escort", "ass",
  // English abuse
  "fuck", "bitch", "asshole", "bastard", "motherfucker", "slut", "whore",
  // Hindi abusive words
  "madarchod", "bhenchod", "behenchod", "bc", "mc", "chutiya", "chutiyo",
  "kutta", "kamina", "harami", "gandu", "lund", "randi", "saala", "saali",
  // Gujarati abusive words
  "bakchod", "lavda", "chodu", "gando", "haramkhor", "bevkoof", "kutro",
  "bhosdike",
];

const error = (message, status) =>
  NextResponse.json({ error: message }, { status });

// Returns an error message, or null if the form data is fine.
function validate({ name, email, message }) {
  if (!name || !email || !message) return "Missing fields";
  if (!EMAIL_REGEX.test(email)) return "Invalid email address";
  if (message.length < 10) return "Message must be at least 10 characters";
  if (message.length > 2000) return "Message is too long";

  const cleaned = message
    .toLowerCase()
    .replace(/[^a-zA-Z0-9\u0900-\u097F\u0A80-\u0AFF\s]/g, "");
  if (BLOCKED_WORDS.some((word) => cleaned.includes(word))) {
    return "Spam or abusive content detected";
  }

  return null;
}

export async function POST(req) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  if (!checkRateLimit(ip)) return error("Too many requests", 429);

  try {
    const { name, email, message } = await req.json();

    const problem = validate({ name, email, message });
    if (problem) return error(problem, 400);

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.EMAIL_TO,
      subject: `New Portfolio Contact — ${name}`,
      replyTo: email,

      html: `
    <div style="
      font-family: Arial, sans-serif;
      background-color: #f4f4f7;
      padding: 40px 20px;
      color: #333;
    ">
      <div style="
        max-width: 600px;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid #e5e7eb;
      ">
        
        <!-- Header -->
        <div style="
          background: #111827;
          padding: 24px;
          text-align: center;
        ">
          <h1 style="
            color: #ffffff;
            margin: 0;
            font-size: 24px;
          ">
            New Contact Message
          </h1>
        </div>

        <!-- Body -->
        <div style="padding: 32px;">
          
          <div style="margin-bottom: 24px;">
            <p style="margin: 0 0 8px;">
              <strong>Name</strong>
            </p>
            <p style="
              margin: 0;
              padding: 12px;
              background: #f9fafb;
              border-radius: 8px;
            ">
              ${name}
            </p>
          </div>

          <div style="margin-bottom: 24px;">
            <p style="margin: 0 0 8px;">
              <strong>Email</strong>
            </p>
            <p style="
              margin: 0;
              padding: 12px;
              background: #f9fafb;
              border-radius: 8px;
            ">
              <a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">
                ${email}
              </a>
            </p>
          </div>

          <div style="margin-bottom: 24px;">
            <p style="margin: 0 0 8px;">
              <strong>Message</strong>
            </p>

            <div style="
              padding: 16px;
              background: #f9fafb;
              border-radius: 8px;
              line-height: 1.6;
              white-space: pre-line;
            ">
              ${message}
            </div>
          </div>

        </div>

        <!-- Footer -->
        <div style="
          border-top: 1px solid #e5e7eb;
          padding: 20px 32px;
          font-size: 12px;
          color: #6b7280;
          text-align: center;
        ">
          Sent from your portfolio contact form
        </div>

      </div>
    </div>
  `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error(err);
    return error("Failed to send email", 500);
  }
}
