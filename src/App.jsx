import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import BackgroundFX from './components/BackgroundFX'
import AnonymousMask from './components/AnonymousMask'
import Radar from './components/Radar'
import AudioWaves from './components/AudioWaves'
import StatusIndicator from './components/StatusIndicator'
import MicButton from './components/MicButton'
import { StatusPanel, SystemReadout } from './components/StatusPanel'

import { useSpeechRecognition } from './hooks/useSpeechRecognition'
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis'
import { askAnonymous } from './services/openai'

const WELCOME =
  'Hola. Soy Anonymous. Asistente virtual especializado en Ingeniería en Ciberseguridad. ' +
  'Puedes realizar cualquier pregunta relacionada con tecnología, seguridad digital y oportunidades profesionales. ' +
  'Presiona el micrófono para comenzar.'

// Estados: 'idle' | 'listening' | 'analyzing' | 'responding'
export default function App() {
  const [started, setStarted] = useState(false)
  const [state, setState] = useState('idle')
  const abortRef = useRef(null)

  const { speak, cancel: cancelSpeech, supported: ttsSupported } =
    useSpeechSynthesis({ lang: 'es-ES' })

  const handleResult = useCallback(
    async (transcript) => {
      setState('analyzing')
      const controller = new AbortController()
      abortRef.current = controller
      try {
        const answer = await askAnonymous(transcript, { signal: controller.signal })
        setState('responding')
        await speak(answer)
      } catch {
        await speak('Lo siento, ocurrió un problema. Intenta nuevamente, por favor.')
      } finally {
        abortRef.current = null
        setState('idle')
      }
    },
    [speak],
  )

  const {
    supported: srSupported,
    listening,
    start: startListening,
  } = useSpeechRecognition({
    lang: 'es-ES',
    onResult: handleResult,
    onEnd: () => {
      // Si terminó de escuchar sin pasar a analizar (sin resultado), volver a idle.
      setState((s) => (s === 'listening' ? 'idle' : s))
    },
  })

  useEffect(() => {
    if (listening) setState('listening')
  }, [listening])

  // Mensaje de bienvenida tras la interacción inicial (desbloquea el audio).
  const handleStart = useCallback(async () => {
    setStarted(true)
    setState('responding')
    await speak(WELCOME)
    setState('idle')
  }, [speak])

  const handleMic = useCallback(() => {
    if (state !== 'idle') return
    cancelSpeech()
    startListening()
  }, [state, cancelSpeech, startListening])

  const unsupported = !srSupported || !ttsSupported

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-deep text-white">
      <BackgroundFX state={state} />

      {/* Marco HUD */}
      <HudFrame state={state} />

      {/* Esquinas informativas */}
      <div className="absolute left-6 top-6 z-20 hidden md:block">
        <StatusPanel />
      </div>
      <div className="absolute right-6 top-6 z-20 hidden md:block">
        <SystemReadout />
      </div>
      <div className="absolute bottom-6 left-6 z-20 hidden lg:block">
        <Radar
          color={state === 'responding' ? '#00FF66' : '#00BFFF'}
          size={150}
        />
      </div>

      {/* Núcleo central */}
      <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-4">
        <AnonymousMask state={state} />

        <div className="mt-10 flex flex-col items-center gap-5">
          <StatusIndicator state={state} />

          <div className="h-16 w-72 sm:w-96">
            <AudioWaves
              active={state === 'responding' || state === 'listening'}
              color={state === 'responding' ? '#00FF66' : '#00BFFF'}
            />
          </div>

          {started && (
            <MicButton state={state} onClick={handleMic} disabled={unsupported} />
          )}
        </div>
      </div>

      {/* Overlay de inicio */}
      <AnimatePresence>
        {!started && (
          <StartOverlay onStart={handleStart} unsupported={unsupported} />
        )}
      </AnimatePresence>

      {/* Aviso de navegador no compatible */}
      {started && unsupported && (
        <div className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-md border border-techred/40 bg-techred/10 px-4 py-2 text-center text-xs text-techred">
          Tu navegador no admite voz por completo. Usa Google Chrome para la
          experiencia total.
        </div>
      )}

      {/* Vías decorativas inferiores */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 gap-8 font-mono text-[10px] tracking-[0.3em] text-white/30 md:flex">
        <span>// ENCRYPTED CHANNEL</span>
        <span>// IA: ANONYMOUS</span>
        <span>// STATUS: {state.toUpperCase()}</span>
      </div>
    </main>
  )
}

function HudFrame({ state }) {
  const color = state === 'responding' ? '#00FF66' : '#00BFFF'
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {['left-4 top-4', 'right-4 top-4', 'left-4 bottom-4', 'right-4 bottom-4'].map(
        (pos, i) => (
          <div
            key={i}
            className={`absolute ${pos} h-12 w-12`}
            style={{
              borderColor: color,
              borderStyle: 'solid',
              borderTopWidth: pos.includes('top') ? 2 : 0,
              borderBottomWidth: pos.includes('bottom') ? 2 : 0,
              borderLeftWidth: pos.includes('left') ? 2 : 0,
              borderRightWidth: pos.includes('right') ? 2 : 0,
              opacity: 0.6,
              boxShadow: `0 0 12px ${color}55`,
              transition: 'border-color 0.6s, box-shadow 0.6s',
            }}
          />
        ),
      )}
    </div>
  )
}

function StartOverlay({ onStart, unsupported }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-deep/85 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-8 px-6 text-center"
      >
        <div className="scale-[0.7] sm:scale-75">
          <AnonymousMask state="idle" />
        </div>

        <div className="space-y-3">
          <h1 className="font-display text-4xl font-black tracking-[0.3em] text-glow-blue text-electric sm:text-5xl">
            ANONYMOUS
          </h1>
          <p className="font-mono text-sm tracking-[0.2em] text-white/60">
            INTELIGENCIA ARTIFICIAL · INGENIERÍA EN CIBERSEGURIDAD
          </p>
        </div>

        <motion.button
          onClick={onStart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="rounded-full border-2 border-neon bg-neon/10 px-10 py-4 font-display text-lg font-bold tracking-[0.3em] text-neon shadow-glow-green"
        >
          INICIAR SISTEMA
        </motion.button>

        <p className="max-w-md font-mono text-xs leading-relaxed text-white/35">
          {unsupported
            ? 'Para la experiencia de voz completa utiliza Google Chrome en computadora.'
            : 'Toca para activar a Anonymous. Se reproducirá un mensaje de bienvenida por voz.'}
        </p>
      </motion.div>
    </motion.div>
  )
}
