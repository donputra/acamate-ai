export async function tryOpenAiResponse({ message, intent, plan, tasks, systemPrompt }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        input: [
          {
            role: 'system',
            content: `${systemPrompt}\n\nIntent terdeteksi: ${intent}\nRencana agent: ${plan.join(' -> ')}\nTugas aktif user: ${JSON.stringify(tasks)}`
          },
          { role: 'user', content: message }
        ],
        temperature: 0.6,
        max_output_tokens: 900
      })
    });

    if (!response.ok) return null;
    const data = await response.json();
    const content = data.output_text || data.output?.flatMap((item) => item.content || []).map((part) => part.text || '').join('\n');
    return content ? { content, provider: 'openai-api' } : null;
  } catch (error) {
    console.warn('OpenAI API fallback aktif:', error.message);
    return null;
  }
}
