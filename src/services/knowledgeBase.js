// Base de conocimiento local (modo sin conexión / sin API key).
// Permite que ANONYMOUS responda en la feria aunque no haya internet o
// no se haya configurado la clave de OpenAI.

const KB = [
  {
    keys: ['que es', 'ingenieria en ciberseguridad', 'carrera', 'de que trata', 'estudia'],
    answer:
      'La Ingeniería en Ciberseguridad es la carrera que forma profesionales capaces de proteger la información, los sistemas y las redes de las organizaciones. Aprenderás a detectar amenazas, defender datos y diseñar sistemas seguros. Es una de las carreras con mayor futuro en el mundo digital.',
  },
  {
    keys: ['que hace', 'profesional', 'trabaja', 'dia a dia', 'funciones'],
    answer:
      'Un profesional en ciberseguridad protege empresas frente a ataques digitales. Analiza riesgos, vigila redes, responde a incidentes y diseña defensas. Es como un guardián digital que mantiene segura la información de millones de personas.',
  },
  {
    keys: ['campo laboral', 'trabajo', 'donde trabajar', 'empleo', 'salida laboral', 'oportunidades'],
    answer:
      'Podrás trabajar en bancos, empresas de tecnología, gobiernos, hospitales y compañías de todo el mundo. Hay roles como analista de seguridad, hacker ético, auditor, arquitecto de seguridad y respuesta a incidentes. Es un campo con alta demanda y excelentes salarios.',
  },
  {
    keys: ['certificacion', 'certificado', 'certificaciones'],
    answer:
      'Algunas certificaciones reconocidas son CompTIA Security Plus, el Hacker Ético Certificado CEH, la OSCP y la CISSP. Estas certificaciones validan tus conocimientos y abren muchas puertas laborales en todo el mundo.',
  },
  {
    keys: ['habilidad', 'habilidades', 'que necesito', 'requisitos', 'aprender'],
    answer:
      'Necesitas curiosidad, lógica, pensamiento analítico y ganas de aprender constantemente. Ayuda conocer redes, sistemas operativos y algo de programación. Pero lo más importante es la pasión por resolver problemas y proteger a los demás.',
  },
  {
    keys: ['futuro', 'tendencia', 'tendencias', 'porvenir'],
    answer:
      'El futuro de la ciberseguridad es enorme. Cada día más dispositivos se conectan a internet y todos necesitan protección. La inteligencia artificial, el internet de las cosas y la nube hacen que se necesiten muchos más expertos. Es una profesión que crecerá durante décadas.',
  },
  {
    keys: ['inteligencia artificial', 'ia', 'relacion con la ia'],
    answer:
      'La inteligencia artificial es una gran aliada de la ciberseguridad. Ayuda a detectar ataques en segundos, analizar millones de datos y predecir amenazas. Los ingenieros en ciberseguridad usan la inteligencia artificial para defender, y también aprenden a protegerla de usos maliciosos.',
  },
  {
    keys: ['hacking etico', 'hacker etico', 'hacker', 'pentesting'],
    answer:
      'El hacking ético consiste en pensar como un atacante, pero con permiso y de forma legal, para encontrar fallos antes que los delincuentes. Los hackers éticos ayudan a las empresas a ser más seguras. Es una de las áreas más emocionantes de la profesión.',
  },
  {
    keys: ['proteccion de datos', 'datos personales', 'privacidad'],
    answer:
      'La protección de datos consiste en cuidar la información personal de las personas, como nombres, contraseñas o datos bancarios. Los ingenieros en ciberseguridad crean defensas para que esa información no sea robada ni mal utilizada.',
  },
  {
    keys: ['internet', 'red', 'redes'],
    answer:
      'Internet conecta a todo el mundo, pero también puede ser usado por atacantes. La ciberseguridad protege esas conexiones para que la información viaje segura. Sin ciberseguridad, no existirían la banca en línea, las compras por internet ni las redes sociales seguras.',
  },
  {
    keys: ['seguridad informatica', 'seguridad digital', 'que es la seguridad'],
    answer:
      'La seguridad informática es el conjunto de técnicas y herramientas para proteger computadoras, sistemas y datos frente a amenazas. Busca tres cosas: que la información sea confidencial, esté íntegra y siempre disponible.',
  },
  {
    keys: ['hola', 'buenas', 'quien eres', 'como te llamas', 'presentate'],
    answer:
      'Hola. Soy Anonymous, tu asistente virtual de Ingeniería en Ciberseguridad. Pregúntame lo que quieras sobre tecnología, seguridad digital y oportunidades profesionales.',
  },
  {
    keys: ['gracias', 'muchas gracias'],
    answer:
      'Con gusto. Recuerda: el futuro digital necesita defensores como tú. La ciberseguridad te está esperando.',
  },
]

const DEFAULT_ANSWER =
  'Esa es una excelente pregunta. La Ingeniería en Ciberseguridad abarca la protección de sistemas, redes y datos frente a amenazas digitales. Es una carrera con gran futuro, donde podrás defender empresas, personas y tecnología. Pregúntame sobre certificaciones, campo laboral, hacking ético o inteligencia artificial.'

function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
}

export function answerFromKnowledgeBase(question) {
  const q = normalize(question)
  let best = null
  let bestScore = 0

  for (const item of KB) {
    let score = 0
    for (const key of item.keys) {
      if (q.includes(normalize(key))) score += key.split(' ').length
    }
    if (score > bestScore) {
      bestScore = score
      best = item
    }
  }

  return best ? best.answer : DEFAULT_ANSWER
}
