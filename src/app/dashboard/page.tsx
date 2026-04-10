"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import ProspectForm from "@/components/ProspectForm";
import EmailSequenceView from "@/components/EmailSequence";
import SequenceHistory from "@/components/SequenceHistory";
import { EmailSequence, GeneratedEmail, SubjectLineVariant } from "@/types";

interface SequenceItem {
  id: string;
  prospectName: string;
  prospectUrl: string;
  emails: GeneratedEmail[];
  subjectLines: SubjectLineVariant[];
  createdAt: string;
}

interface UsageInfo {
  used: number;
  limit: number;
  plan: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [sequences, setSequences] = useState<SequenceItem[]>([]);
  const [activeSequence, setActiveSequence] = useState<SequenceItem | null>(null);
  const [usage, setUsage] = useState<UsageInfo | null>(null);

  const fetchSequences = useCallback(async () => {
    const res = await fetch("/api/sequences");
    if (res.ok) {
      const data = await res.json();
      setSequences(data.sequences);
      setUsage(data.usage);
    }
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) fetchSequences();
  }, [session, fetchSequences]);

  function handleGenerated(result: EmailSequence & { id: string }) {
    const newItem: SequenceItem = {
      id: result.id,
      prospectName: result.prospectInfo.name,
      prospectUrl: result.prospectInfo.url,
      emails: result.emails,
      subjectLines: result.subjectLines,
      createdAt: new Date().toISOString(),
    };
    setSequences((prev) => [newItem, ...prev]);
    setActiveSequence(newItem);
    if (usage) {
      setUsage({ ...usage, used: usage.used + 1 });
    }
  }

  if (status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-600 border-t-transparent" />
      </div>
    );
  }

  if (!session) return null;

  const isUnlimited = usage && usage.limit > 99999;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Usage bar */}
      {usage && (
        <div className="mb-6 flex items-center justify-between rounded-lg bg-white border border-gray-200 px-4 py-3">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Plan: <span className="font-semibold capitalize text-gray-900">{usage.plan}</span>
            </span>
            <span className="text-sm text-gray-600">
              Sequences:{" "}
              <span className="font-semibold text-gray-900">
                {usage.used} / {isUnlimited ? "Unlimited" : usage.limit}
              </span>
            </span>
          </div>
          {usage.plan === "free" && (
            <a href="/pricing" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              Upgrade
            </a>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column: form + history */}
        <div className="space-y-6 lg:col-span-1">
          <ProspectForm onGenerated={handleGenerated} />
          <SequenceHistory
            sequences={sequences}
            onSelect={setActiveSequence}
            activeId={activeSequence?.id}
          />

          {/* Data & Privacy */}
          <div className="card">
            <h3 className="text-sm font-semibold text-gray-900">Data &amp; Privacy</h3>
            <p className="mt-1 text-xs text-gray-500">
              Export or delete your data per our{" "}
              <a href="/privacy" className="text-brand-600 underline">privacy policy</a>.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={async () => {
                  const res = await fetch("/api/account");
                  if (res.ok) {
                    const blob = await res.blob();
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "emailpilot-data-export.json";
                    a.click();
                    URL.revokeObjectURL(url);
                  }
                }}
                className="btn-secondary text-xs"
              >
                Export Data
              </button>
              <button
                onClick={async () => {
                  if (!confirm("This will permanently delete your account and all sequences. This cannot be undone. Continue?")) return;
                  const res = await fetch("/api/account", { method: "DELETE" });
                  if (res.ok) {
                    signOut({ callbackUrl: "/" });
                  }
                }}
                className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>

        {/* Right column: sequence viewer */}
        <div className="lg:col-span-2">
          {activeSequence ? (
            <EmailSequenceView
              emails={activeSequence.emails}
              subjectLines={activeSequence.subjectLines}
              prospectName={activeSequence.prospectName}
            />
          ) : (
            <div className="card flex min-h-[400px] items-center justify-center">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <p className="mt-3 text-sm text-gray-500">
                  Paste a prospect URL and generate your first sequence
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
