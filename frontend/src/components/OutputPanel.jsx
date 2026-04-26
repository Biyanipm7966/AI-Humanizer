import { useState } from 'react';

function CopyIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 text-slate-400 py-16">
      <svg className="w-8 h-8 animate-spin text-violet-500" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
      <p className="text-sm">Humanizing your text…</p>
    </div>
  );
}

export default function OutputPanel({ text, isLoading, error }) {
  const [copied, setCopied] = useState(false);
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback silently
    }
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Humanized Output</span>
        {text && (
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400">{wordCount} words</span>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md font-medium transition-all duration-150 ${
                copied
                  ? 'bg-green-50 text-green-600 border border-green-200'
                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:border-violet-300 hover:text-violet-600'
              }`}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 px-4 py-3 overflow-y-auto scrollbar-thin" style={{ minHeight: '300px' }}>
        {isLoading ? (
          <Spinner />
        ) : error ? (
          <div className="flex items-start gap-2.5 text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm">
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        ) : text ? (
          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{text}</p>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-slate-300 py-16">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-sm">Your humanized text will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}
