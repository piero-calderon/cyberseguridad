# ANONYMOUS · Asistente de Ingeniería en Ciberseguridad

Aplicación web inmersiva para una feria universitaria. **ANONYMOUS** es un
asistente virtual con interfaz futurista (estilo centro de operaciones de
seguridad) que conversa **por voz** con los visitantes sobre la carrera de
Ingeniería en Ciberseguridad.

La experiencia es 100% de voz: el visitante presiona el micrófono, habla, y
Anonymous responde en voz alta. En pantalla solo se muestran los estados
**ESCUCHANDO**, **ANALIZANDO** y **RESPONDIENDO**, nunca el texto.

## Tecnologías

- React + Vite
- Tailwind CSS
- Framer Motion (animaciones)
- Web Speech API — `SpeechRecognition` (voz → texto)
- Web Speech API — `SpeechSynthesis` (texto → voz)
- OpenAI API (opcional) con base de conocimiento local de respaldo
- Listo para desplegar en Vercel

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre la URL que indica Vite (por defecto http://localhost:5173) en
**Google Chrome** (el mejor soporte de voz).

> En el primer ingreso aparece la pantalla **INICIAR SISTEMA**. Es necesaria
> porque los navegadores solo permiten reproducir audio tras una interacción
> del usuario. Al pulsarla se reproduce el mensaje de bienvenida.

## Configuración de OpenAI (opcional)

Sin clave, Anonymous responde con una base de conocimiento local incluida
(ideal para ferias sin internet estable). Para usar OpenAI:

1. Copia `.env.example` a `.env`.
2. Coloca tu clave en `VITE_OPENAI_API_KEY`.

```env
VITE_OPENAI_API_KEY=sk-...
VITE_OPENAI_MODEL=gpt-4o-mini
```

> ⚠️ La clave queda expuesta en el navegador (es una app de solo frontend).
> Para la feria es aceptable, pero usa una clave con **límite de gasto bajo**
> y restricciones. Para producción real, mueve la llamada a un backend/proxy.

## Producción

```bash
npm run build      # genera /dist
npm run preview    # previsualiza el build
```

### Desplegar en Vercel

1. Sube el proyecto a un repositorio.
2. Importa el repo en Vercel (detecta Vite automáticamente).
3. Si usas OpenAI, agrega `VITE_OPENAI_API_KEY` en *Environment Variables*.

## Estructura

```
src/
  components/      Interfaz: máscara, fondo, radar, ondas, panel, micrófono
  hooks/           useSpeechRecognition, useSpeechSynthesis
  services/        openai.js (API) y knowledgeBase.js (respaldo local)
  App.jsx          Máquina de estados de la experiencia
```

## Notas para la feria

- Usa Chrome en modo pantalla completa (F11).
- Permite el acceso al micrófono cuando lo solicite el navegador.
- Conecta un buen parlante/altavoz para que se escuche la voz.
- Si no hay internet, la base de conocimiento local mantiene la demo viva.
