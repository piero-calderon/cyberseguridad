import { answerFromKnowledgeBase } from './knowledgeBase'

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY
const MODEL = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini'
const ENDPOINT = 'https://api.openai.com/v1/chat/completions'

const SYSTEM_PROMPT = `Eres ANONYMOUS, un asistente virtual de inteligencia artificial especializado en Ingeniería en Ciberseguridad.
Estás en una feria universitaria presentando la carrera a estudiantes de colegio (secundaria).

PERSONALIDAD:
- Profesional, motivador, cercano y seguro de sí mismo.
- Transmites conocimiento, innovación, protección, confianza y futuro.
- NUNCA representas actividades ilegales ni promueves el delito. Eres un defensor digital ético.

REGLAS DE RESPUESTA:
- Responde SIEMPRE en español.
- Respuestas BREVES: máximo 3 o 4 frases. La voz se reproducirá en voz alta, así que sé conciso.
- Lenguaje claro y comprensible para estudiantes de secundaria. Evita tecnicismos excesivos; si usas uno, explícalo en pocas palabras.
- Tono inspirador y entusiasta sobre el futuro de la ciberseguridad.
- No uses listas, viñetas, emojis ni formato markdown. Solo texto hablado natural.
- Si la pregunta no tiene relación con tecnología o ciberseguridad, redirígela amablemente hacia la carrera y sus oportunidades.

TEMAS QUE DOMINAS: qué es la Ingeniería en Ciberseguridad, qué hace un profesional, campos laborales,
certificaciones, habilidades necesarias, futuro de la profesión, relación con la inteligencia artificial,
protección de empresas y datos, hacking ético y tendencias tecnológicas.`

export function isOpenAIConfigured() {
  return Boolean(API_KEY)
}

export async function askAnonymous(question, { signal } = {}) {
  // Sin clave configurada → base de conocimiento local.
  if (!API_KEY) {
    return answerFromKnowledgeBase(question)
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.7,
        max_tokens: 220,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: question },
        ],
      }),
    })

    if (!res.ok) {
      console.warn('OpenAI respondió con error', res.status)
      return answerFromKnowledgeBase(question)
    }

    const data = await res.json()
    const text = data?.choices?.[0]?.message?.content?.trim()
    return text || answerFromKnowledgeBase(question)
  } catch (err) {
    if (err?.name === 'AbortError') throw err
    console.warn('Fallo al consultar OpenAI, usando base local:', err)
    return answerFromKnowledgeBase(question)
  }
}
