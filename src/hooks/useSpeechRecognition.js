import { useCallback, useEffect, useRef, useState } from 'react'

// Hook para la Web Speech API (reconocimiento de voz).
// Devuelve transcripción final mediante onResult.
export function useSpeechRecognition({ lang = 'es-ES', onResult, onEnd } = {}) {
  const recognitionRef = useRef(null)
  const [supported, setSupported] = useState(true)
  const [listening, setListening] = useState(false)
  const onResultRef = useRef(onResult)
  const onEndRef = useRef(onEnd)

  useEffect(() => {
    onResultRef.current = onResult
    onEndRef.current = onEnd
  }, [onResult, onEnd])

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setSupported(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = lang
    recognition.continuous = false
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join(' ')
        .trim()
      if (transcript) onResultRef.current?.(transcript)
    }

    recognition.onerror = () => {
      setListening(false)
    }

    recognition.onend = () => {
      setListening(false)
      onEndRef.current?.()
    }

    recognitionRef.current = recognition

    return () => {
      try {
        recognition.onresult = null
        recognition.onerror = null
        recognition.onend = null
        recognition.abort()
      } catch {
        /* noop */
      }
    }
  }, [lang])

  const start = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition || listening) return
    try {
      recognition.start()
      setListening(true)
    } catch {
      /* start() lanza si ya está activo */
    }
  }, [listening])

  const stop = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition) return
    try {
      recognition.stop()
    } catch {
      /* noop */
    }
  }, [])

  return { supported, listening, start, stop }
}
