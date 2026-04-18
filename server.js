require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

const NVIDIA_BASE = 'https://integrate.api.nvidia.com/v1';
const NVIDIA_MODEL = 'meta/llama-3.1-70b-instruct';

async function nvidiaChat(messages, systemPrompt) {
  const key = process.env.NVIDIA_API_KEY;
  if (!key) throw new Error('NVIDIA API key not configured in backend.');

  const response = await fetch(`${NVIDIA_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`
    },
    body: JSON.stringify({
      model: NVIDIA_MODEL,
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
      temperature: 0.6,
      max_tokens: 2048,
      top_p: 0.9
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`NVIDIA API Error (${response.status}): ${errorText.slice(0, 200)}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

app.post('/api/chat', async (req, res) => {
  const { messages, systemPrompt } = req.body;
  try {
    const reply = await nvidiaChat(messages, systemPrompt);
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/parse-pdf', async (req, res) => {
  const { rawText } = req.body;
  const sys = `You are a bank statement parser. Extract ALL transactions from the raw text.
Return ONLY a valid JSON array, no markdown, no explanation:
[{"date":"YYYY-MM-DD","description":"string","amount":number,"type":"debit|credit","category":"Food|Transport|Shopping|Health|Utilities|Entertainment|Other"}]
Rules: amount always positive; debit=expense/withdrawal, credit=income/deposit; infer category from description; return [] if none found.`;

  try {
    const reply = await nvidiaChat([{ role: 'user', content: 'Parse these transactions:\n\n' + rawText.slice(0, 8000) }], sys);
    let parsed = [];
    try {
      const cleanReply = reply.replace(/```json|```/g, '').trim();
      parsed = JSON.parse(cleanReply.slice(cleanReply.indexOf('['), cleanReply.lastIndexOf(']') + 1));
    } catch (e) {
      console.error('AI Parse Failed, falling back...', e);
    }
    res.json({ transactions: parsed });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/categorize', async (req, res) => {
  const { description } = req.body;
  const sys = 'You are a financial transaction categorizer. Reply with exactly one word only.';
  const prompt = `Categorize this transaction: "${description}". Reply with ONLY one word from: Food, Transport, Shopping, Health, Utilities, Entertainment, Income, Investment, Other`;

  try {
    const reply = await nvidiaChat([{ role: 'user', content: prompt }], sys);
    const category = reply.trim().split(/\s+/)[0];
    res.json({ category });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`SpendLens Backend running at http://localhost:${PORT}`);
});
