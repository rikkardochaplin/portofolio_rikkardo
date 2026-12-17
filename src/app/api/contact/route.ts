import { NextResponse } from "next/server";
import { PORTFOLIO_META } from "@/data/portfolio";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  mode?: string;
  subject?: string;
  message?: string;
  honeypot?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[ch] || ch;
  });
}

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silent pass for bots filling the honeypot
  if (typeof payload.honeypot === "string" && payload.honeypot.trim() !== "") {
    return NextResponse.json({ ok: true, provider: "filtered" });
  }

  const name = String(payload.name ?? "").trim().slice(0, 120);
  const email = String(payload.email ?? "").trim().slice(0, 160);
  const mode = String(payload.mode ?? "Freelance Commission").trim().slice(0, 80);
  const subject = String(payload.subject ?? mode).trim().slice(0, 160);
  const message = String(payload.message ?? "").trim().slice(0, 4000);

  if (name.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please share a short note (at least 10 characters)." },
      { status: 400 }
    );
  }

  const fullSubject = `[Portfolio · ${mode}] ${subject} — ${name}`;
  const recipient = process.env.CONTACT_TO_EMAIL || PORTFOLIO_META.email;

  // Provider 1: Resend API (recommended — instant, reliable, zero captcha/activation)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const fromAddress =
        process.env.RESEND_FROM_EMAIL ||
        "Portfolio Studio <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: email,
          subject: fullSubject,
          text: `New inquiry from ${name} (${email})\nType: ${mode}\nScope: ${subject}\n\n${message}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141210; max-width: 600px;">
              <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #1B3BFA;">Portfolio Studio · ${escapeHtml(mode)}</p>
              <h2 style="margin: 8px 0 16px;">${escapeHtml(subject)}</h2>
              <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
              <hr style="border: 0; border-top: 1px solid #e5dfd4; margin: 16px 0;" />
              <p style="white-space: pre-wrap; line-height: 1.65;">${escapeHtml(message)}</p>
            </div>
          `,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({ ok: true, provider: "resend" });
      }
      const errText = await resendRes.text();
      console.error("Resend delivery failed:", resendRes.status, errText);
    } catch (err) {
      console.error("Resend request error:", err);
    }
  }

  // Provider 2: Web3Forms (optional zero-SMTP fallback if configured)
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (web3formsKey) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          subject: fullSubject,
          inquiry_type: mode,
          message,
        }),
      });
      const w3Data = (await w3Res.json().catch(() => null)) as {
        success?: boolean;
      } | null;
      if (w3Res.ok && w3Data?.success) {
        return NextResponse.json({ ok: true, provider: "web3forms" });
      }
    } catch (err) {
      console.error("Web3Forms request error:", err);
    }
  }

  // Provider 3: Server-side FormSubmit relay (avoids client CORS/CSP/firewall blocks)
  const origin =
    request.headers.get("origin") || PORTFOLIO_META.domain;

  try {
    const fsRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
      {
        method: "POST",
        signal: AbortSignal.timeout(8500),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: `${origin}/contact`,
          "User-Agent": "RikkardoPortfolio/2.0",
        },
        body: JSON.stringify({
          name,
          email,
          inquiry_type: mode,
          _subject: fullSubject,
          message,
          _template: "table",
          _captcha: "false",
        }),
      }
    );

    const rawText = await fsRes.text();
    let parsed: { success?: boolean | string; message?: string } | null = null;
    try {
      parsed = JSON.parse(rawText) as {
        success?: boolean | string;
        message?: string;
      };
    } catch {
      parsed = null;
    }

    const isSuccess =
      fsRes.ok &&
      (parsed?.success === true || parsed?.success === "true");

    if (isSuccess) {
      return NextResponse.json({ ok: true, provider: "formsubmit" });
    }

    const reason =
      parsed?.message || `Email relay responded with status ${fsRes.status}.`;
    const needsActivation = /activation|confirm|activate/i.test(reason);

    return NextResponse.json(
      {
        ok: false,
        needsActivation,
        error: needsActivation
          ? "FormSubmit requires a one-time email confirmation in your inbox (or add RESEND_API_KEY on Vercel for instant delivery)."
          : reason,
      },
      { status: 502 }
    );
  } catch (err) {
    console.error("FormSubmit server relay failed:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email relay timed out right now. You can send this exact note instantly via WhatsApp or your email app below.",
      },
      { status: 504 }
    );
  }
}
