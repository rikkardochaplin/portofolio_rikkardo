"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  FileDown,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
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

interface FallbackDraft {
  mailtoHref: string;
  whatsappHref: string;
  plainText: string;
}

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
  const [fallback, setFallback] = useState<FallbackDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const buildFallbackDraft = (
    cleanName: string,
    cleanEmail: string,
    cleanSubject: string,
    cleanMessage: string
  ): FallbackDraft => {
    const modeTitle = MODE_LABELS[mode].title;
    const fullSubject = `[Portfolio · ${modeTitle}] ${cleanSubject}`;
    const plainText = `Hi Rikkardo,\n\nFrom: ${cleanName} (${cleanEmail})\nType: ${modeTitle}\nScope: ${cleanSubject}\n\n${cleanMessage}`;
    return {
      mailtoHref: `mailto:${PORTFOLIO_META.email}?subject=${encodeURIComponent(
        fullSubject
      )}&body=${encodeURIComponent(plainText)}`,
      whatsappHref: `${PORTFOLIO_META.whatsappUrl}?text=${encodeURIComponent(
        plainText
      )}`,
      plainText,
    };
  };

  const handleCopyDraft = async () => {
    if (!fallback) return;
    try {
      await navigator.clipboard.writeText(fallback.plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim() || MODE_LABELS[mode].title;
    const cleanMessage = message.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (cleanName.length < 2) {
      setFallback(null);
      setStatus({
        type: "error",
        text: "Please enter your full name (at least 2 characters).",
      });
      return;
    }
    if (!emailRegex.test(cleanEmail)) {
      setFallback(null);
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }
    if (cleanMessage.length < 10) {
      setFallback(null);
      setStatus({
        type: "error",
        text: "Please share a short note (at least 10 characters).",
      });
      return;
    }

    setSubmitting(true);
    setFallback(null);
    setCopied(false);
    setStatus({ type: "info", text: "Dispatching correspondence..." });

    const draft = buildFallbackDraft(
      cleanName,
      cleanEmail,
      cleanSubject,
      cleanMessage
    );

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          mode: MODE_LABELS[mode].title,
          subject: cleanSubject,
          message: cleanMessage,
          honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        tryClientRelay?: boolean;
        error?: string;
      } | null;

      if (response.ok && data?.ok) {
        setStatus({
          type: "success",
          text: `Thank you, ${cleanName}. Your inquiry has been delivered to ${PORTFOLIO_META.email}.`,
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        return;
      }

      // If no server email key is configured yet, try browser-side FormSubmit (works on normal residential/mobile networks)
      if (data?.tryClientRelay) {
        const fsController = new AbortController();
        const fsTimer = window.setTimeout(() => fsController.abort(), 7000);
        try {
          const fsRes = await fetch(
            `https://formsubmit.co/ajax/${encodeURIComponent(PORTFOLIO_META.email)}`,
            {
              method: "POST",
              signal: fsController.signal,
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
          const fsData = (await fsRes.json().catch(() => null)) as {
            success?: boolean | string;
            message?: string;
          } | null;

          if (
            fsRes.ok &&
            (fsData?.success === true || fsData?.success === "true")
          ) {
            setStatus({
              type: "success",
              text: `Thank you, ${cleanName}. Your inquiry has been delivered to ${PORTFOLIO_META.email}.`,
            });
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
            return;
          }
          throw new Error(
            fsData?.message || "Direct form delivery is blocked on this network."
          );
        } finally {
          window.clearTimeout(fsTimer);
        }
      }

      throw new Error(
        data?.error || `Delivery service returned HTTP ${response.status}.`
      );
    } catch (err) {
      const errMsg =
        err instanceof Error && err.name === "AbortError"
          ? "Direct email delivery timed out on this network."
          : err instanceof Error && err.message
          ? err.message
          : "Direct email delivery is temporarily unavailable.";

      setFallback(draft);
      setStatus({
        type: "error",
        text: `${errMsg} Send your prepared message in one click below:`,
      });
    } finally {
      window.clearTimeout(timeoutId);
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
                      Rikkardo L Tobing — Resume.pdf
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
          <div className="min-w-0 lg:col-span-7">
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
                    className={`border p-4 text-xs leading-relaxed ${
                      status.type === "success"
                        ? "border-verdigris/40 bg-verdigris/10 text-verdigris"
                        : status.type === "error"
                        ? "border-vermilion/40 bg-vermilion/10 text-vermilion"
                        : "border-sumi/20 bg-canvas text-graphite"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {status.type === "success" && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                      )}
                      <span>{status.text}</span>
                    </div>

                    {fallback && (
                      <div className="mt-3.5 flex flex-wrap gap-2">
                        <a
                          href={fallback.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-sumi px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-gesso transition-colors hover:bg-ultramarine"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <a
                          href={fallback.mailtoHref}
                          className="inline-flex items-center gap-1.5 border border-sumi/30 bg-gesso px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sumi transition-colors hover:border-sumi"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex items-center gap-1.5 border border-sumi/25 bg-canvas px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-sumi transition-colors hover:border-sumi cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{copied ? "Copied!" : "Copy Message"}</span>
                        </button>
                      </div>
                    )}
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
