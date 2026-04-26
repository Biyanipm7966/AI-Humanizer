const CHAR_LIMIT = 5000;

const PLACEHOLDER = `Paste your AI-generated text here...

Example: "It is important to note that artificial intelligence has significantly transformed the landscape of modern technology. Furthermore, it should be noted that the utilization of machine learning algorithms has enabled organizations to leverage data-driven insights to navigate complex challenges in today's rapidly evolving digital ecosystem."`;

export default function TextEditor({ value, onChange }) {
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const pct = (charCount / CHAR_LIMIT) * 100;

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Original Text</span>
        <span className="text-xs text-slate-400">{wordCount} words</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={PLACEHOLDER}
        maxLength={CHAR_LIMIT}
        className="flex-1 px-4 py-3 text-sm text-slate-700 leading-relaxed placeholder:text-slate-300 scrollbar-thin"
        style={{ minHeight: '300px' }}
      />
      <div className="px-4 py-2 border-t border-slate-100 flex items-center gap-2">
        <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-200 ${
              pct > 90 ? 'bg-red-400' : pct > 70 ? 'bg-amber-400' : 'bg-violet-400'
            }`}
            style={{ width: `${Math.min(pct, 100)}%` }}
          />
        </div>
        <span className={`text-xs tabular-nums ${charCount > CHAR_LIMIT * 0.9 ? 'text-red-500' : 'text-slate-400'}`}>
          {charCount.toLocaleString()} / {CHAR_LIMIT.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
