import { useCallback, useEffect, useRef, useState } from 'react'

// Hook para SpeechSynthesis (texto a voz).
export function useSpeechSynthesis({ lang = 'es-ES' } = {}) {
  const [supported] = useState(
    typeof window !== 'undefined' && 'speechSynthesis' in window,
  )
  const [speaking, setSpeaking] = useState(false)
  const voicesRef = useRef([])

  useEffect(() => {
    if (!supported) return
    const loadVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices()
    }
    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
    return () => {
      window.speechSynthesis.onvoiceschanged = null
    }
  }, [supported])

  const pickVoice = useCallback(() => {
    const voices = voicesRef.current
    if (!voices.length) return null
    // Preferimos una voz en español; idealmente masculina/neutra.
    const spanish = voices.filter((v) => v.lang?.toLowerCase().startsWith('es'))
    const preferred =
      spanish.find((v) => /google/i.test(v.name)) ||
      spanish.find((v) => /(jorge|diego|carlos|enrique|microsoft)/i.test(v.name)) ||
      spanish[0]
    return preferred || null
  }, [])

  const speak = useCallback(
    (text) =>
      new Promise((resolve) => {
        if (!supported || !text) {
          resolve()
          return
        }
        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(text)
        const voice = pickVoice()
        if (voice) utterance.voice = voice
        utterance.lang = voice?.lang || lang
        utterance.rate = 1
        utterance.pitch = 0.9
        utterance.volume = 1

        utterance.onstart = () => setSpeaking(true)
        utterance.onend = () => {
          setSpeaking(false)
          resolve()
        }
        utterance.onerror = () => {
          setSpeaking(false)
          resolve()
        }

        window.speechSynthesis.speak(utterance)
      }),
    [supported, lang, pickVoice],
  )

  const cancel = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [supported])

  return { supported, speaking, speak, cancel }
}
