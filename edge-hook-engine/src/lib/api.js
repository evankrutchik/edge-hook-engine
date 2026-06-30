// ── Anthropic API bridge ──────────────────────────────────────────
// Calls Claude directly from the browser when an API key is present.
// If no key is configured, completeWithClaude() returns null and the
// app falls back to its built-in hook library (still fully functional).

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;
const MODEL = import.meta.env.VITE_ANTHROPIC_MODEL || 'claude-sonnet-4-5-20250929';

export const hasApiKey = Boolean(API_KEY && API_KEY.trim());

export async function completeWithClaude(prompt) {
  if (!hasApiKey) return null;

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      // allows calling the API directly from the browser (local dev use)
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Anthropic API ${res.status}: ${detail.slice(0, 200)}`);
  }

  const data = await res.json();
  return (data.content || []).map((b) => b.text || '').join('');
}
