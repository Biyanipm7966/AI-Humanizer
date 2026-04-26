const TONE_OPTIONS = [
  { value: 'casual', label: 'Casual', description: 'Conversational & relaxed' },
  { value: 'professional', label: 'Professional', description: 'Polished but natural' },
  { value: 'academic', label: 'Academic', description: 'Scholarly & thoughtful' },
];

const READING_LEVEL_OPTIONS = [
  { value: 'simple', label: 'Simple', description: '6th grade' },
  { value: 'medium', label: 'Medium', description: 'General audience' },
  { value: 'advanced', label: 'Advanced', description: 'College level' },
];

const VERBOSITY_OPTIONS = [
  { value: 'concise', label: 'Concise', description: '~20% shorter' },
  { value: 'balanced', label: 'Balanced', description: 'Similar length' },
  { value: 'detailed', label: 'Detailed', description: '~20% longer' },
];

function OptionGroup({ label, options, value, onChange }) {
  return (
    <div className="flex-1 min-w-[180px]">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{label}</p>
      <div className="flex gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            title={opt.description}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 border ${
              value === opt.value
                ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:border-violet-300 hover:text-violet-600'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function StyleControls({ tone, readingLevel, verbosity, onToneChange, onReadingLevelChange, onVerbosityChange }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap gap-4">
      <OptionGroup
        label="Tone"
        options={TONE_OPTIONS}
        value={tone}
        onChange={onToneChange}
      />
      <div className="w-px bg-slate-100 self-stretch hidden sm:block" />
      <OptionGroup
        label="Reading Level"
        options={READING_LEVEL_OPTIONS}
        value={readingLevel}
        onChange={onReadingLevelChange}
      />
      <div className="w-px bg-slate-100 self-stretch hidden sm:block" />
      <OptionGroup
        label="Verbosity"
        options={VERBOSITY_OPTIONS}
        value={verbosity}
        onChange={onVerbosityChange}
      />
    </div>
  );
}
