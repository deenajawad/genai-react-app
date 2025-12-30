// src/api/openai.js
const OPENAI_BASE = 'https://api.openai.com/v1';

function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`
  };
}

// Regular chat completion (non-stream)
export async function callChatCompletion({ model = 'gpt-3.5-turbo', messages = [], max_tokens = 500, temperature = 0.7 }) {
  const res = await fetch(`${OPENAI_BASE}/chat/completions`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      model,
      messages,
      max_tokens,
      temperature
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI error: ${res.status} ${errText}`);
  }

  const data = await res.json();
  return data; // caller extracts choices
}

// Streaming chat completion - returns an async iterator that yields fragments
// This implementation expects the API to stream "data: " SSE lines containing JSON with delta content (OpenAI chat-completions streaming).
export async function streamChatCompletion({ model = 'gpt-3.5-turbo', messages = [] }) {
  const res = await fetch(`${OPENAI_BASE}/chat/completions`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      model,
      messages,
      stream: true
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI stream error: ${res.status} ${errText}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  return {
    // async iterator-like interface: call .readChunk repeatedly until done
    readChunk: async () => {
      while (true) {
        const { done, value } = await reader.read();
        if (done) return { done: true, value: null };

        buffer += decoder.decode(value, { stream: true });
        // process lines
        const lines = buffer.split('\n');
        buffer = lines.pop(); // keep last partial
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          if (!trimmed.startsWith('data:')) continue;
          const payload = trimmed.replace(/^data:\s*/, '');
          if (payload === '[DONE]') return { done: true, value: null };
          try {
            const parsed = JSON.parse(payload);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) return { done: false, value: delta };
          } catch (e) {
            // ignore parse errors for other control messages
            console.warn('Stream parse err', e);
          }
        }
      }
    },
    cancel: () => reader.cancel()
  };
}
