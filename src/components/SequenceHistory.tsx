"use client";

import { GeneratedEmail, SubjectLineVariant } from "@/types";

interface SequenceItem {
  id: string;
  prospectName: string;
  prospectUrl: string;
  emails: GeneratedEmail[];
  subjectLines: SubjectLineVariant[];
  createdAt: string;
}

interface Props {
  sequences: SequenceItem[];
  onSelect: (sequence: SequenceItem) => void;
  activeId?: string;
}

export default function SequenceHistory({ sequences, onSelect, activeId }: Props) {
  if (sequences.length === 0) {
    return (
      <div className="card text-center">
        <p className="text-sm text-gray-500">No sequences yet. Generate your first one above!</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-sm font-semibold text-gray-900">Recent Sequences</h3>
      <div className="mt-3 space-y-2">
        {sequences.map((seq) => (
          <button
            key={seq.id}
            onClick={() => onSelect(seq)}
            className={`w-full rounded-lg border p-3 text-left transition-colors ${
              activeId === seq.id
                ? "border-brand-300 bg-brand-50"
                : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <p className="text-sm font-medium text-gray-900 truncate">{seq.prospectName}</p>
            <p className="mt-0.5 text-xs text-gray-500 truncate">{seq.prospectUrl}</p>
            <p className="mt-1 text-xs text-gray-400">
              {new Date(seq.createdAt).toLocaleDateString()} &middot; {seq.emails.length} emails
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
