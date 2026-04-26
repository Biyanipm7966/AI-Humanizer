import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import Anthropic from '@anthropic-ai/sdk';

const app = express();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '50kb' }));

const limiter = rateLimit({
  windowMs: 60_000,
  max: 20,
  message: { error: 'Too many requests. Please wait a minute and try again.' },
});
app.use('/api', limiter);

const TONE_INSTRUCTIONS = {
  casual:
    "Write in a relaxed, conversational tone. Use everyday language, contractions freely, and occasional informal phrases. Sound like you're talking to a knowledgeable friend.",
  professional:
    'Write in a polished but natural professional tone. Avoid stuffy formality while maintaining credibility. Sound like a thoughtful expert speaking to a colleague.',
  academic:
    'Write in a scholarly but genuinely human academic tone. Use domain-appropriate vocabulary, but avoid robotic structures. Sound like a knowledgeable person who thinks critically.',
};

const READING_LEVEL_INSTRUCTIONS = {
  simple: 'Use simple vocabulary accessible to a 6th-grade reader. Prefer short sentences and common everyday words.',
  medium: 'Use standard vocabulary appropriate for a general adult audience (roughly 10th-grade reading level).',
  advanced: 'Use sophisticated vocabulary and complex sentence structures appropriate for college-educated readers.',
};

const VERBOSITY_INSTRUCTIONS = {
  concise: 'Trim the text by 20–30%. Cut redundant phrases, filler qualifiers, and throat-clearing. Be direct and punchy.',
  balanced: "Keep roughly the same length as the original. Rephrase freely but don't significantly expand or shrink the content.",
  detailed: 'Add concrete examples, elaboration, or helpful context where it feels natural. The result can be 20–30% longer.',
};

function buildInstructions({ tone, readingLevel, verbosity }) {
  return `You are a professional text humanizer. Rewrite AI-generated text to sound authentically human-written.

**Style Parameters:**
- Tone: ${TONE_INSTRUCTIONS[tone]}
- Reading Level: ${READING_LEVEL_INSTRUCTIONS[readingLevel]}
- Verbosity: ${VERBOSITY_INSTRUCTIONS[verbosity]}

**Humanization Techniques — apply all of these:**
1. **Sentence variety**: Mix sentence lengths dramatically. Short ones land hard. Longer sentences build rhythm and carry nuanced ideas forward, giving the prose a natural ebb and flow.
2. **Ban AI clichés**: Remove or rephrase these overused phrases: "It is important to note", "Furthermore", "In conclusion", "It should be noted that", "In today's world", "In this day and age", "Delve into", "Navigate", "Leverage", "Utilize" → always prefer "use".
3. **Natural connectors**: Replace mechanical transitions with human ones — "Here's the thing", "The real issue is", "What's interesting", "Look,", sentence-starting "And" or "But" when appropriate.
4. **Contractions**: Use contractions naturally (don't, it's, you'll, there's, we're) — but don't overdo it.
5. **Active voice**: Convert passive constructions to active voice where it sounds natural.
6. **Cut filler**: Remove redundant qualifiers, hedge phrases, and anything that doesn't earn its place.
7. **Personal touch**: Add occasional second-person ("you") or first-person plural ("we") where it feels natural to engage the reader.
8. **Paragraph rhythm**: Vary paragraph length. Don't make every paragraph the same number of sentences.

**CRITICAL**: Return ONLY the rewritten text. No preamble, no explanation, no "Here's the rewritten version:" prefix. Just the humanized text itself.`;
}

app.post('/api/humanize', async (req, res) => {
  const { text, tone = 'professional', readingLevel = 'medium', verbosity = 'balanced' } = req.body;

  if (!text || typeof text !== 'string') {
    return res.status(400).json({ error: 'Text is required.' });
  }
  if (text.trim().length < 20) {
    return res.status(400).json({ error: 'Text is too short. Please provide at least a sentence or two.' });
  }
  if (text.length > 5000) {
    return res.status(400).json({ error: 'Text exceeds the 5,000 character limit.' });
  }

  const validTones = ['casual', 'professional', 'academic'];
  const validLevels = ['simple', 'medium', 'advanced'];
  const validVerbosities = ['concise', 'balanced', 'detailed'];

  if (!validTones.includes(tone) || !validLevels.includes(readingLevel) || !validVerbosities.includes(verbosity)) {
    return res.status(400).json({ error: 'Invalid style parameters.' });
  }

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      system: [
        {
          type: 'text',
          text: buildInstructions({ tone, readingLevel, verbosity }),
          cache_control: { type: 'ephemeral' },
        },
      ],
      messages: [
        {
          role: 'user',
          content: `**Original Text to Humanize:**\n\n${text}`,
        },
      ],
    });

    const humanizedText = message.content[0].text.trim();
    res.json({ humanizedText });
  } catch (err) {
    console.error('Humanization error:', err.message);
    if (err.status === 401) {
      return res.status(500).json({ error: 'Invalid API key. Check your ANTHROPIC_API_KEY.' });
    }
    if (err.status === 429) {
      return res.status(429).json({ error: 'Claude API rate limit reached. Please try again shortly.' });
    }
    res.status(500).json({ error: 'Humanization failed. Please try again.' });
  }
});

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
