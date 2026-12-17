"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle, Clock, FileDown, Send } from "lucide-react";
import { PORTFOLIO_META } from "@/data/portfolio";

type InquiryMode = "freelance" | "fulltime" | "advisory";

const MODE_LABELS: Record<InquiryMode, { title: string; placeholder: string }> = {
  freelance: {
    title: "Freelance Commission",
    placeholder: "SaaS MVP / Enterprise WordPress / Automation Tool",
  },
  fulltime: {
    title: "Full-Time Role",
    placeholder: "Full-Stack Engineer / Systems & Tech Ops Role",
  },
  advisory: {
    title: "Collaboration / Studio",
    placeholder: "Technical Audit / Exhibition Infrastructure / Creative Build",
  },
};

export function ContactDesk() {
  const [mode, setMode] = useState<InquiryMode>("freelance");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "info" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim() || MODE_LABELS[mode].title;
    const cleanMessage = message.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (cleanName.length < 2) {
      setStatus({ type: "error", text: "Please enter your full name (at least 2 characters)." });
      return;
    }
    if (!emailRegex.test(cleanEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (cleanMessage.length < 10) {
      setStatus({ type: "error", text: "Please share a short note (at least 10 characters)." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "info", text: "Dispatching correspondence..." });

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PORTFOLIO_META.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            inquiry_type: MODE_LABELS[mode].title,
            _subject: `[Portfolio · ${MODE_LABELS[mode].title}] ${cleanSubject} — ${cleanName}`,
            message: cleanMessage,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus({
        type: "success",
        text: `Thank you, ${cleanName}. Your inquiry has been delivered to ${PORTFOLIO_META.email}.`,
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      const mailSubject = encodeURIComponent(
        `[Portfolio · ${MODE_LABELS[mode].title}] ${cleanSubject}`
      );
      const mailBody = encodeURIComponent(
        `From: ${cleanName} (${cleanEmail})\nType: ${MODE_LABELS[mode].title}\n\n${cleanMessage}`
      );
      setStatus({
        type: "error",
        text: "Direct delivery was unreachable. Opening your default email client instead...",
      });
      window.location.href = `mailto:${PORTFOLIO_META.email}?subject=${mailSubject}&body=${mailBody}`;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-sumi/12 bg-canvas py-24 lg:py-32"
    >
      {/* Subtle geometric studio ornament in top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full border border-ultramarine/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-56 w-56 rounded-full border border-vermilion/25"
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Correspondence Desk */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ultramarine">
              <span className="inline-block h-2 w-6 bg-ultramarine" />
              <span>Studio · Commission &amp; Correspondence</span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(1.75rem,4.2vw,3.4rem)] font-extrabold leading-[0.95] tracking-tight text-sumi">
              Let’s build{" "}
              <span className="font-serif font-normal italic text-vermilion">
                something lasting.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-graphite">
              Available for selected freelance commissions (Next.js SaaS,
              high-traffic WordPress portals, internal tools &amp; AI workflows)
              as well as full-time full-stack or systems engineering roles.
            </p>

            {/* Direct Channels Ledger */}
            <div className="mt-10 divide-y divide-sumi/14 border-y border-sumi/14">
              <a
                href={`mailto:${PORTFOLIO_META.email}`}
                className="group flex items-center justify-between py-4 transition-colors hover:text-ultramarine"
              >
                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 text-vermilion" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                      Direct Email
                    </div>
                    <div className="text-sm font-medium text-sumi group-hover:text-ultramarine">
                      {PORTFOLIO_META.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-graphite transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ultramarine" />
              </a>

              <a
                href={PORTFOLIO_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 transition-colors hover:text-ultramarine"
              >
                <div className="flex items-center gap-3.5">
                  <MessageCircle className="h-4 w-4 text-ultramarine" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                      WhatsApp
                    </div>
                    <div className="text-sm font-medium text-sumi group-hover:text-ultramarine">
                      {PORTFOLIO_META.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-graphite transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ultramarine" />
              </a>

              <a
                href={PORTFOLIO_META.resumeUrl}
                download
                className="group flex items-center justify-between py-4 transition-colors hover:text-ultramarine"
              >
                <div className="flex items-center gap-3.5">
                  <FileDown className="h-4 w-4 text-ochre" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                      Curriculum Vitae
                    </div>
                    <div className="text-sm font-medium text-sumi group-hover:text-ultramarine">
                      Rikkardo L. Tobing — Resume.pdf
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-graphite transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ultramarine" />
              </a>

              <div className="flex items-center gap-3.5 py-4">
                <Clock className="h-4 w-4 text-sumi" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-graphite">
                    Studio Timezone
                  </div>
                  <div className="text-sm font-medium text-sumi">
                    {PORTFOLIO_META.location} ({PORTFOLIO_META.timezone})
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Exhibition Commission Sheet */}
          <div className="lg:col-span-7">
            <div className="gallery-mat pigment-shadow-sumi p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sumi/12 pb-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">
                    Dispatch Sheet
                  </span>
                  <h3 className="mt-1 font-serif text-3xl italic text-sumi">
                    Send a project brief or role note
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 border border-verdigris/30 bg-verdigris/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-verdigris">
                  <span className="h-1.5 w-1.5 rounded-full bg-verdigris" />
                  Responding within 24h
                </span>
              </div>

              {/* Inquiry Mode Selector */}
              <div className="mt-6">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-graphite">
                  Nature of Inquiry
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(["freelance", "fulltime", "advisory"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`border px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                        mode === m
                          ? "border-ultramarine bg-ultramarine text-gesso"
                          : "border-sumi/18 bg-canvas text-sumi hover:border-sumi"
                      }`}
                    >
                      {MODE_LABELS[m].title}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {/* Spam Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="studio-hp">Leave empty</label>
                  <input
                    id="studio-hp"
                    type="text"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-graphite"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full border border-sumi/20 bg-canvas px-4 py-3 text-sm text-sumi placeholder:text-graphite/60 focus:border-ultramarine focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.16em] text-graphite"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 w-full border border-sumi/20 bg-canvas px-4 py-3 text-sm text-sumi placeholder:text-graphite/60 focus:border-ultramarine focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-graphite"
                  >
                    Subject / Scope
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={MODE_LABELS[mode].placeholder}
                    className="mt-2 w-full border border-sumi/20 bg-canvas px-4 py-3 text-sm text-sumi placeholder:text-graphite/60 focus:border-ultramarine focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-graphite"
                  >
                    Details &amp; Timeline *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe the project goals, role, or timeline..."
                    className="mt-2 w-full resize-y border border-sumi/20 bg-canvas px-4 py-3 text-sm text-sumi placeholder:text-graphite/60 focus:border-ultramarine focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 border border-sumi bg-sumi px-6 py-4 font-mono text-xs uppercase tracking-[0.16em] text-gesso transition-colors hover:border-ultramarine hover:bg-ultramarine disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? "Sending..." : "Dispatch Inquiry"}</span>
                </button>

                {status.type !== "idle" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 border p-3.5 text-xs leading-relaxed ${
                      status.type === "success"
                        ? "border-verdigris/40 bg-verdigris/10 text-verdigris"
                        : status.type === "error"
                        ? "border-vermilion/40 bg-vermilion/10 text-vermilion"
                        : "border-sumi/20 bg-canvas text-graphite"
                    }`}
                  >
                    {status.type === "success" && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
