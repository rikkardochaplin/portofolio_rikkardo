"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { PORTFOLIO_META } from "@/data/portfolio";

export function CopyEmailButton({
  className = "",
  label = PORTFOLIO_META.email,
}: {
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy email address ${PORTFOLIO_META.email}`}
      className={`inline-flex items-center gap-1.5 cursor-pointer transition-colors ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-verdigris" />
          <span className="text-verdigris">Copied email</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
