"use client";

import { useState } from "react";
import { GeneratedEmail, SubjectLineVariant } from "@/types";

interface Props {
  emails: GeneratedEmail[];
  subjectLines: SubjectLineVariant[];
  prospectName: string;
}

const TYPE_LABELS: Record<string, string> = {
  initial: "Initial Outreach",
  follow_up_1: "Follow-up #1",
  follow_up_2: "Follow-up #2",
  follow_up_3: "Follow-up #3",
  breakup: "Breakup Email",
};

const TYPE_COLORS: Record<string, string> = {
  initial: "bg-brand-100 text-brand-700",
  follow_up_1: "bg-amber-100 text-amber-700",
  follow_up_2: "bg-emerald-100 text-emerald-700",
  follow_up_3: "bg-purple-100 text-purple-700",
  breakup: "bg-gray-100 text-gray-700",
};

export default function EmailSequenceView({ emails, subjectLines, prospectName }: Props) {
  const [activeEmail, setActiveEmail] = useState(0);
  const [subjectVariant, setSubjectVariant] = useState<Record<number, "A" | "B">>({});
  const [copied, setCopied] = useState<string | null>(null);

  const currentEmail = emails[activeEmail];
  const currentSubject = subjectLines.find((s) => s.emailId === currentEmail?.id);

  function getActiveSubject(): string {
    if (!currentSubject) return currentEmail?.subject || "";
    const variant = subjectVariant[currentEmail.id] || "A";
    return variant === "A" ? currentSubject.variantA : currentSubject.variantB;
  }

  async function copyToClipboard(text: string, label: string) {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }

  function copyFullEmail() {
    const subject = getActiveSubject();
    const full = `Subject: ${subject}\n\n${currentEmail.body}`;
    copyToClipboard(full, "email");
  }

  if (!currentEmail) return null;

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Sequence for {prospectName}
        </h2>
        <button onClick={copyFullEmail} className="btn-secondary text-xs">
          {copied === "email" ? "Copied!" : "Copy Email"}
        </button>
      </div>

      {/* Email tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {emails.map((email, idx) => (
          <button
            key={email.id}
            onClick={() => setActiveEmail(idx)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              activeEmail === idx
                ? "bg-brand-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Day {email.sendDay}
          </button>
        ))}
      </div>

      {/* Active email */}
      <div className="mt-5">
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${TYPE_COLORS[currentEmail.type] || ""}`}>
            {TYPE_LABELS[currentEmail.type] || currentEmail.type}
          </span>
          <span className="text-xs text-gray-400">Send on Day {currentEmail.sendDay}</span>
        </div>

        {/* Subject line with A/B toggle */}
        {currentSubject && (
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium uppercase tracking-wide text-gray-500">Subject Line</label>
              <div className="flex gap-1">
                {(["A", "B"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setSubjectVariant((prev) => ({ ...prev, [currentEmail.id]: v }))}
                    className={`rounded px-2 py-0.5 text-xs font-medium transition-colors ${
                      (subjectVariant[currentEmail.id] || "A") === v
                        ? "bg-brand-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <p className="flex-1 rounded-lg bg-gray-50 px-3 py-2 text-sm font-medium text-gray-900">
                {getActiveSubject()}
              </p>
              <button
                onClick={() => copyToClipboard(getActiveSubject(), "subject")}
                className="shrink-0 text-xs text-brand-600 hover:text-brand-700"
              >
                {copied === "subject" ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        )}

        {/* Email body */}
        <div className="mt-4">
          <label className="text-xs font-medium uppercase tracking-wide text-gray-500">Email Body</label>
          <div className="mt-1.5 rounded-lg bg-gray-50 p-4">
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800">
              {currentEmail.body}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
