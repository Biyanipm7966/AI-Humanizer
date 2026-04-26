import { useMemo } from 'react';
import { diffWords } from 'diff';

function computeStats(diffs) {
  let removed = 0;
  let added = 0;
  let unchanged = 0;

  for (const part of diffs) {
    const words = part.value.trim().split(/\s+/).filter(Boolean).length;
    if (part.removed) removed += words;
    else if (part.added) added += words;
    else unchanged += words;
  }

  const total = removed + unchanged;
  const pctChanged = total > 0 ? Math.round(((removed + added) / (2 * total)) * 100) : 0;
  return { removed, added, unchanged, pctChanged };
}

function OriginalPanel({ diffs }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-100">
        <span className="w-2 h-2 rounded-full bg-red-400" />
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Original</span>
        <span className="ml-auto text-xs text-slate-400">Deletions highlighted</span>
      </div>
      <div className="flex-1 px-4 py-3 overflow-y-auto scrollbar-thin text-sm leading-relaxed text-slate-700">
        {diffs
          .filter((part) => !part.added)
          .map((part, i) =>
            part.removed ? (
              <mark
                key={i}
                className="bg-red-100 text-red-700 line-through decoration-red-400 rounded px-0.5"
              >
                {part.value}
              </mark>
            ) : (
              <span key={i}>{part.value}</span>
            )
          )}
      </div>
    </div>
  );
}

function HumanizedPanel({ diffs }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-100">
        <span className="w-2 h-2 rounded-full bg-green-400" />
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Humanized</span>
        <span className="ml-auto text-xs text-slate-400">Additions highlighted</span>
      </div>
      <div className="flex-1 px-4 py-3 overflow-y-auto scrollbar-thin text-sm leading-relaxed text-slate-700">
        {diffs
          .filter((part) => !part.removed)
          .map((part, i) =>
            part.added ? (
              <mark key={i} className="bg-green-100 text-green-700 rounded px-0.5">
                {part.value}
              </mark>
            ) : (
              <span key={i}>{part.value}</span>
            )
          )}
      </div>
    </div>
  );
}

function StatBadge({ label, value, color }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-2 h-2 rounded-full ${color}`} />
      <span className="text-xs text-slate-500">{label}:</span>
      <span className="text-xs font-semibold text-slate-700">{value}</span>
    </div>
  );
}

export default function ComparisonView({ originalText, humanizedText }) {
  const diffs = useMemo(() => diffWords(originalText, humanizedText), [originalText, humanizedText]);
  const stats = useMemo(() => computeStats(diffs), [diffs]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
        <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Change Comparison</span>
        <div className="flex items-center gap-4 flex-wrap">
          <StatBadge label="Removed" value={`${stats.removed} words`} color="bg-red-400" />
          <StatBadge label="Added" value={`${stats.added} words`} color="bg-green-400" />
          <StatBadge label="Changed" value={`~${stats.pctChanged}%`} color="bg-violet-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100" style={{ minHeight: '280px' }}>
        <OriginalPanel diffs={diffs} />
        <HumanizedPanel diffs={diffs} />
      </div>
    </div>
  );
}
