export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white text-lg font-bold shadow-sm">
          H
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900 leading-tight">AI Humanizer</h1>
          <p className="text-xs text-slate-500 leading-tight">Transform AI text into natural, human-sounding prose</p>
        </div>
      </div>
    </header>
  );
}
