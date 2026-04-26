import { useState, useCallback } from 'react';
import axios from 'axios';
import Header from './components/Header.jsx';
import StyleControls from './components/StyleControls.jsx';
import TextEditor from './components/TextEditor.jsx';
import OutputPanel from './components/OutputPanel.jsx';
import ComparisonView from './components/ComparisonView.jsx';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [tone, setTone] = useState('professional');
  const [readingLevel, setReadingLevel] = useState('medium');
  const [verbosity, setVerbosity] = useState('balanced');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showComparison, setShowComparison] = useState(false);

  const handleHumanize = useCallback(async () => {
    if (!inputText.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setOutputText('');
    setShowComparison(false);

    try {
      const { data } = await axios.post('/api/humanize', {
        text: inputText,
        tone,
        readingLevel,
        verbosity,
      });
      setOutputText(data.humanizedText);
    } catch (err) {
      const message = err.response?.data?.error || 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, tone, readingLevel, verbosity, isLoading]);

  const canHumanize = inputText.trim().length >= 20 && !isLoading;
  const hasOutput = outputText.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex flex-col gap-4">
        <StyleControls
          tone={tone}
          readingLevel={readingLevel}
          verbosity={verbosity}
          onToneChange={setTone}
          onReadingLevelChange={setReadingLevel}
          onVerbosityChange={setVerbosity}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ minHeight: '420px' }}>
          <TextEditor value={inputText} onChange={setInputText} />
          <OutputPanel text={outputText} isLoading={isLoading} error={error} />
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handleHumanize}
            disabled={!canHumanize}
            className={`px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-150 shadow-sm ${
              canHumanize
                ? 'bg-gradient-to-r from-violet-600 to-purple-700 text-white hover:from-violet-500 hover:to-purple-600 hover:shadow-md active:scale-95'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Humanizing…
              </span>
            ) : (
              'Humanize Text'
            )}
          </button>

          {hasOutput && (
            <button
              onClick={() => setShowComparison((v) => !v)}
              className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-150 border ${
                showComparison
                  ? 'bg-violet-50 text-violet-700 border-violet-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-violet-300 hover:text-violet-600'
              }`}
            >
              {showComparison ? 'Hide Changes' : 'Show Changes'}
            </button>
          )}
        </div>

        {showComparison && hasOutput && (
          <ComparisonView originalText={inputText} humanizedText={outputText} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-400">
        Powered by Claude · Built for humans
      </footer>
    </div>
  );
}
