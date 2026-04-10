"use client";

import { useState } from "react";
import { GenerateRequest, EmailSequence } from "@/types";

interface Props {
  onGenerated: (sequence: EmailSequence & { id: string }) => void;
}

export default function ProspectForm({ onGenerated }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<GenerateRequest>({
    prospectUrl: "",
    senderName: "",
    senderCompany: "",
    senderValue: "",
    tone: "professional",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.limitReached) {
          setError("You've reached your sequence limit. Upgrade your plan to generate more.");
        } else {
          setError(data.error || "Failed to generate sequence");
        }
        return;
      }

      onGenerated(data);
      setForm((prev) => ({ ...prev, prospectUrl: "" }));
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-lg font-semibold text-gray-900">Generate Email Sequence</h2>
      <p className="mt-1 text-sm text-gray-500">Paste a prospect&apos;s URL and we&apos;ll craft a personalized outreach sequence.</p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="prospectUrl" className="block text-sm font-medium text-gray-700">
            Prospect URL <span className="text-red-500">*</span>
          </label>
          <input
            id="prospectUrl"
            type="url"
            required
            placeholder="https://linkedin.com/in/janedoe or https://company.com/about"
            className="input mt-1"
            value={form.prospectUrl}
            onChange={(e) => setForm((prev) => ({ ...prev, prospectUrl: e.target.value }))}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="senderName" className="block text-sm font-medium text-gray-700">Your Name</label>
            <input
              id="senderName"
              type="text"
              placeholder="Alex Johnson"
              className="input mt-1"
              value={form.senderName}
              onChange={(e) => setForm((prev) => ({ ...prev, senderName: e.target.value }))}
            />
          </div>
          <div>
            <label htmlFor="senderCompany" className="block text-sm font-medium text-gray-700">Your Company</label>
            <input
              id="senderCompany"
              type="text"
              placeholder="Acme Inc"
              className="input mt-1"
              value={form.senderCompany}
              onChange={(e) => setForm((prev) => ({ ...prev, senderCompany: e.target.value }))}
            />
          </div>
        </div>

        <div>
          <label htmlFor="senderValue" className="block text-sm font-medium text-gray-700">
            What value do you offer?
          </label>
          <input
            id="senderValue"
            type="text"
            placeholder="e.g., We help SaaS companies reduce churn by 30%"
            className="input mt-1"
            value={form.senderValue}
            onChange={(e) => setForm((prev) => ({ ...prev, senderValue: e.target.value }))}
          />
        </div>

        <div>
          <label htmlFor="tone" className="block text-sm font-medium text-gray-700">Tone</label>
          <select
            id="tone"
            className="input mt-1"
            value={form.tone}
            onChange={(e) => setForm((prev) => ({ ...prev, tone: e.target.value as GenerateRequest["tone"] }))}
          >
            <option value="professional">Professional</option>
            <option value="casual">Casual</option>
            <option value="bold">Bold</option>
          </select>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Analyzing prospect & generating emails...
            </span>
          ) : (
            "Generate Sequence"
          )}
        </button>
      </div>
    </form>
  );
}
