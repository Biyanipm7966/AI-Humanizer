# AI Humanizer

Transform AI-generated text into natural, human-sounding prose. Paste your ChatGPT/Claude output, tune the style, and get back text that reads like a real person wrote it — with a side-by-side diff showing exactly what changed.

![AI Humanizer screenshot placeholder](https://placehold.co/1200x630/f8fafc/6d28d9?text=AI+Humanizer)

---

## Features

- **Humanization engine** — Prompt-engineered instructions that ban AI clichés ("It is important to note", "Leverage", "Delve into"), vary sentence length, enforce contractions, and inject natural conversational flow
- **Style controls** — Mix and match:
  - **Tone**: Casual · Professional · Academic
  - **Reading level**: Simple (6th grade) · Medium · Advanced (college)
  - **Verbosity**: Concise (−20%) · Balanced · Detailed (+20%)
- **Before/after comparison view** — Word-level diff highlights deletions in red and additions in green, side by side
- **Change stats** — Words removed, words added, and overall % changed
- **Copy to clipboard** — One-click copy of the humanized output
- **Rate limiting & input validation** — 20 req/min per IP, 5,000 character input cap

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| AI | Anthropic Claude API (`claude-sonnet-4-6`) |
| Diff | [`diff`](https://www.npmjs.com/package/diff) (word-level) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### 1. Clone the repo

```bash
git clone https://github.com/your-username/AI-Humanizer.git
cd AI-Humanizer
```

### 2. Configure the backend

```bash
cd backend
cp .env.example .env
```

Open `backend/.env` and add your key:

```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
PORT=3001
FRONTEND_URL=http://localhost:5173
```

### 3. Install dependencies

```bash
# Backend
cd backend && npm install

# Frontend (separate terminal)
cd frontend && npm install
```

### 4. Run

```bash
# Terminal 1 — backend
cd backend && npm run dev

# Terminal 2 — frontend
cd frontend && npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## How It Works

### Prompt Engineering

The core of the humanizer is a carefully crafted system prompt passed to Claude. It doesn't just ask the model to "rewrite this" — it gives it specific, actionable rules:

- **Sentence variety** — Mix short punchy sentences with longer flowing ones
- **Banned phrases** — Explicit list of AI clichés to avoid: *"It is important to note"*, *"Furthermore"*, *"In conclusion"*, *"Leverage"*, *"Utilize"*, *"Delve into"*, etc.
- **Natural connectors** — Replace mechanical transitions with human ones: *"Here's the thing"*, *"The real issue is"*, *"And"*/*"But"* to open sentences
- **Contractions** — Use them naturally (don't, it's, you'll)
- **Active voice** — Convert passive constructions
- **Paragraph rhythm** — Vary paragraph lengths so they don't feel algorithmic

The tone, reading level, and verbosity settings each inject additional targeted instructions into the prompt before the request is sent.

### Comparison View

After humanization, clicking **Show Changes** computes a word-level diff using the `diff` library:

- Left panel — original text with removed words in red strikethrough
- Right panel — humanized text with added words in green
- Stats bar — words removed, words added, % of text that changed

### Prompt Caching

The system prompt (which contains all the humanization rules) is tagged with `cache_control: ephemeral` on the Anthropic API call. Claude caches it server-side for 5 minutes, reducing input token costs on repeat requests.

---

## Project Structure

```
AI-Humanizer/
├── backend/
│   ├── server.js          # Express server, Claude API integration, prompt builder
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── App.jsx                        # Main state, API call
    │   └── components/
    │       ├── Header.jsx                 # Logo and tagline
    │       ├── StyleControls.jsx          # Tone / reading level / verbosity toggles
    │       ├── TextEditor.jsx             # Input textarea with char limit bar
    │       ├── OutputPanel.jsx            # Output area with copy button
    │       └── ComparisonView.jsx         # Word-level diff side-by-side view
    ├── vite.config.js      # Dev proxy → backend at :3001
    ├── tailwind.config.js
    └── package.json
```

---

## Extending the Project

Ideas for taking this further:

- **AI detection scoring** — Integrate the [GPTZero API](https://gptzero.me/) to show a "humanness score" before and after
- **Streaming output** — Use Claude's streaming API to show the rewritten text word-by-word as it's generated
- **History** — Save past humanizations to localStorage
- **Export** — Download the humanized text as a `.txt` or `.docx` file
- **Readability metrics** — Show Flesch-Kincaid grade level for both the original and humanized text

---

## License

MIT
