// Todo el texto del sitio vive aquí, en español e inglés.
// Lo que va entre [[dobles corchetes]] es un dato PENDIENTE: se muestra resaltado
// en el sitio para que lo veas. Reemplázalo por el dato real (sin corchetes)
// o borra la frase antes de publicar.

export type Lang = 'es' | 'en';

export const links = {
  email: 'mell.carbajalr@pucp.edu.pe',
  linkedin: 'https://www.linkedin.com/in/mell-carbajal',
  github: 'https://github.com/mellcr',
  cv: '/cv-mell-carbajal.pdf', // [[sube tu CV en PDF a /public con este nombre]]
  thesisRepo: '', // [[enlace al repo de la tesis, solo si tu asesor aprueba hacerlo público]]
};

const es = {
  meta: {
    title: 'Mell Carbajal · AI Engineer',
    description:
      'Ingeniera Informática PUCP. Construyo agentes de IA y pipelines de datos que muestran de dónde sale cada número.',
  },
  nav: {
    demo: 'Demo',
    experience: 'Experiencia',
    project: 'Proyectos',
    credentials: 'Formación',
    contact: 'Contacto',
    otherLang: 'EN',
    otherLangLabel: 'Read in English',
    skip: 'Ir al contenido',
  },
  hero: {
    name: 'Mell Carbajal',
    role: 'Data & AI Engineering',
    claim: 'Construyo agentes de IA y sistemas de datos en los que se puede confiar.',
    intro:
      'Ingeniera Informática de la PUCP. Más de un año en Yape, de análisis de usuarios a pipelines de datos con trazabilidad y asistentes con IA generativa para equipos de producto. Me interesa el punto donde la ingeniería de software, los datos y el negocio se cruzan.',
    ctaPrimary: 'Escríbeme',
    ctaSecondary: 'Descargar CV',
    location: 'Lima, Perú',
    tags: ['Agentes de IA', 'Ingeniería de datos', 'Backend con Python'],
    available: 'Abierta a roles de AI y Data Engineer',
    badge: 'Ing. Informática PUCP · Egreso 2026-2',
  },
  demo: {
    title: 'Pruébalo',
    lead:
      'Así responde Quipu una pregunta de negocio. Cada etapa es una cuerda; cada nudo, una pieza de evidencia.',
    disclaimer:
      'Recreación del flujo con datos sintéticos de una fintech ficticia. No es la app en vivo ni datos reales.',
    question:
      '¿Cómo les fue a las transferencias P2P frente a las ventas del marketplace el último trimestre? ¿Llegamos a la meta?',
    run: 'Ver cómo responde',
    replay: 'Repetir',
    stages: [
      {
        key: 'plan',
        name: 'Planificador',
        detail: 'Convierte la pregunta en un plan validado: 2 métricas, 2 productos, 1 periodo, comparación contra meta.',
      },
      {
        key: 'semantic',
        name: 'Capa semántica',
        detail: 'Resuelve cada métrica contra su definición y su regla de cálculo, no contra un nombre de columna.',
      },
      {
        key: 'clarify',
        name: 'Aclaración',
        detail: '“Último trimestre” es ambiguo. En vez de adivinar, Quipu pregunta.',
      },
      {
        key: 'evidence',
        name: 'Orquestador',
        detail: 'Elige las fuentes y reúne la evidencia con herramientas registradas. El modelo propone, el código decide.',
      },
      {
        key: 'answer',
        name: 'Respuesta',
        detail: 'Integra la evidencia y escribe la respuesta. Cada número lleva su cita.',
      },
    ],
    clarifyQuestion: '¿Qué periodo quieres decir con “último trimestre”?',
    clarifyOptions: ['Q3 2026 (jul – sep)', 'Últimos 90 días'],
    answerParts: {
      a: 'En Q3 2026 las transferencias P2P crecieron 12% frente a Q2',
      b: ', mientras que las ventas del marketplace cayeron 4%',
      c: '. P2P superó su meta trimestral (104%); el marketplace quedó en 91% de la suya',
      d: '.',
    },
    answerAlt: 'Usando los últimos 90 días: ',
    sources: [
      'Métrica p2p_tpv · regla de cálculo trimestral',
      'Métrica marketplace_gmv · fuente de ventas',
      'Catálogo de metas de negocio 2026',
    ],
    sourcesTitle: 'Fuentes citadas',
  },
  summary: {
    title: 'resumen.mell',
    note: 'Cada dato enlaza a la sección que lo respalda.',
    rows: [
      { k: 'rol', v: 'Assistant, Process & Data · Yape', href: '#experiencia' },
      { k: 'experiencia', v: '1 año y medio en Yape (jun. 2025 – hoy)', href: '#experiencia' },
      { k: 'formación', v: 'Ing. Informática, PUCP · tercio superior', href: '#formacion' },
      { k: 'tesis', v: 'Quipu: agente analítico con LLMs', href: '#proyectos' },
      { k: 'certificaciones', v: 'En curso: AWS Agentic AI · Advanced MCP · Databricks AI Agents', href: '#formacion' },
      { k: 'idiomas', v: 'Español nativo · Inglés avanzado', href: '#formacion' },
      { k: 'ubicación', v: 'Lima, Perú', href: '#contacto' },
    ],
    ready: 'listo · baja para ver el detalle',
  },
  marquee: 'Tecnologías con las que trabajo',
  field: {
    caption: 'El fondo es el flujo de un agente de IA: cada pregunta viaja por plan, herramientas y evidencia hasta la respuesta. Pregúntale algo a la ficha y míralo trabajar.',
    layers: ['pregunta', 'plan', 'herramientas', 'evidencia', 'respuesta'],
  },
  ask: {
    label: 'Pregúntale a la ficha',
    placeholder: 'escribe: proyectos, stack, contacto…',
    hint: 'Tab completa · ↑ ↓ historial · Esc limpia',
    suggestions: ['experiencia', 'proyectos', 'stack', 'certificaciones', 'contacto', 'fondo'],
    unknown: 'No tengo ese dato todavía. Prueba con: ',
    commands: [
      { keys: ['ayuda', 'help', '?'], answer: 'Puedes preguntar por: experiencia, proyectos, tesis, stack, certificaciones, idiomas, contacto, cv o fondo. También “limpiar”.', href: '', link: '' },
      { keys: ['fondo', 'agente', 'luces', 'red'], answer: 'El fondo es el flujo de un agente de IA, como el de mi tesis: la pregunta pasa por un plan, herramientas y evidencia antes de llegar a la respuesta. Cada vez que me preguntas algo aquí, lo ves recorrer la red.', href: '#proyectos', link: 'Ver mi agente' },
      { keys: ['experiencia', 'experience', 'yape', 'trabajo'], answer: 'Desde jun. 2025 en Yape: primero datos de Yape Market y hoy Assistant en Process & Data, con pipelines trazables, dashboards en Sigma y asistentes con IA generativa.', href: '#experiencia', link: 'Ver experiencia' },
      { keys: ['proyectos', 'projects', 'portafolio'], answer: 'Quipu (mi tesis, agente analítico con LLMs), MoraPack (simulador logístico con metaheurísticas) y fine-tuning de Stable Diffusion con LoRA.', href: '#proyectos', link: 'Ver proyectos' },
      { keys: ['tesis', 'quipu', 'thesis'], answer: 'Quipu responde preguntas de negocio entre productos y cita la fuente de cada número. Si la pregunta es ambigua, pregunta en vez de adivinar.', href: '#proyectos', link: 'Probar la demo' },
      { keys: ['stack', 'tecnologias', 'tecnologías', 'skills', 'habilidades'], answer: 'Python, SQL, FastAPI, Pydantic, Databricks, Docker, AWS y LLMs (OpenAI, Bedrock, Gemini, Ollama).', href: '#stack', link: 'Ver stack completo' },
      { keys: ['certificaciones', 'certificados', 'certs', 'aws', 'mcp'], answer: 'En curso: AWS Agentic AI Demonstrated, AWS Databases for Agentic AI Demonstrated, Advanced MCP Topics (Anthropic), Databricks AI Agent Fundamentals y Strategic Communication (PUCP).', href: '#formacion', link: 'Ver formación' },
      { keys: ['formacion', 'formación', 'pucp', 'universidad', 'educacion', 'educación'], answer: 'Ingeniería Informática en la PUCP, becada y en el tercio superior. Egreso 2026-2.', href: '#formacion', link: 'Ver formación' },
      { keys: ['idiomas', 'ingles', 'inglés', 'languages'], answer: 'Español nativo e inglés avanzado.', href: '#formacion', link: 'Ver formación' },
      { keys: ['contacto', 'contact', 'email', 'correo', 'linkedin'], answer: 'Escríbeme a mell.carbajalr@pucp.edu.pe o por LinkedIn.', href: '#contacto', link: 'Ir a contacto' },
      { keys: ['cv', 'resume', 'curriculum', 'currículum'], answer: 'Puedes descargar mi CV en PDF desde el botón “Descargar CV”.', href: '#contacto', link: 'Ir a descargar' },
    ],
    clearKeys: ['limpiar', 'clear', 'cls'],
  },
  experience: {
    title: 'Experiencia',
    lead: 'En Yape desde junio de 2025, primero en datos de Yape Market y hoy en el equipo que planifica el trabajo de producto.',
    company: 'Yape (Credicorp)',
    roles: [
      {
        title: 'Assistant, Central Product · Process & Data',
        period: 'dic. 2026 – hoy',
        note: 'Promovida desde practicante del mismo equipo (ago. – nov. 2026).',
        points: [
          'Construí el pipeline que extrae datos de performance desde la API de Trello y genera tablas con trazabilidad para la planificación y las dependencias de [[N]] equipos de producto, con Python y Databricks, más alertas automáticas en Power Automate.',
          'Desarrollé un dashboard de performance en Sigma que usan [[N personas o áreas]] y que reemplazó [[X horas de reporte manual por semana]].',
          'Diseñé asistentes con IA generativa (GPTs en ChatGPT Enterprise y plugins) para que [[N]] equipos resuelvan sus dudas sobre el proceso de planificación sin depender de Process & Data.',
        ],
        tags: ['Python', 'Databricks', 'Trello API', 'Sigma', 'Power Automate', 'ChatGPT Enterprise'],
      },
      {
        title: 'Practicante, Data Commerce · Yape Market',
        period: 'jun. 2025 – jul. 2026',
        note: '',
        points: [
          'Generé insights sobre el comportamiento de usuarios de Yape Market con Databricks (SQL y Python) y dashboards en Sigma, [[que apoyaron qué decisión]].',
          '[[Un logro concreto con número: un análisis que cambió una decisión o un reporte que automatizaste.]]',
        ],
        tags: ['SQL', 'Python', 'Databricks', 'Sigma'],
      },
    ],
  },
  project: {
    sectionTitle: 'Proyectos',
    sectionLead: 'Proyectos de la universidad y personales, del más reciente al más antiguo.',
    plannedLabel: 'En construcción',
    others: [
      {
        name: 'MoraPack Logistics Simulator',
        line: 'Plataforma que optimiza y simula la distribución internacional de carga aérea con algoritmos metaheurísticos: planifica rutas, monitorea entregas y mide el cumplimiento de SLA.',
        context: '[[Curso, equipo y año]]',
        role: '[[Tu rol en el proyecto]]',
        stack: ['Java', 'Metaheurísticas', 'Simulación'],
        images: [] as string[],
        imagesAlt: [] as string[],
        repo: '',
      },
      {
        name: 'Fine-tuning de Stable Diffusion con LoRA',
        line: 'Ajuste fino de Stable Diffusion v1-4 con LoRA para generar imágenes de comida más realistas, evaluado con FID y comparación antes y después.',
        context: 'Proyecto de curso, equipo de 4 · [[año]]',
        role: 'Mi rol: implementación del modelo.',
        stack: ['Python', 'PyTorch', 'Diffusers', 'PEFT / LoRA', 'Food-101'],
        images: ['/projects/sd-before.webp', '/projects/sd-after.webp'],
        imagesAlt: ['Antes: modelo base', 'Después: con LoRA'],
        repo: '',
      },
    ],
    planned: [
      { name: 'Servidor MCP de datos del BCRP', line: 'Conecta asistentes de IA con las series económicas públicas del Perú y cita la serie de cada dato. [[Confirma si lo harás]]', stack: [] as string[] },
    ],
    title: 'Quipu',
    subtitle: 'Un agente analítico que responde preguntas entre productos con evidencia trazable.',
    context: 'Tesis de pregrado, Ingeniería Informática PUCP · nov. 2025 – hoy',
    why: {
      title: 'Por qué es difícil',
      body:
        'Una pregunta de un product manager suele cruzar varias métricas, productos, periodos y fuentes a la vez. Un bot de texto a SQL no basta: hay que entender qué se pregunta antes de tocar datos, saber qué significa cada métrica y combinar evidencia sin perder de dónde salió cada cifra.',
    },
    principle: 'El modelo propone, el código decide.',
    principleBody:
      'El LLM nunca entrega directamente un número al usuario. Toda cifra viene de evidencia recuperada y la valida el código.',
    caseToggle: 'Ver el caso completo: retos, ingeniería y resultados',
    highlightsTitle: 'Ingeniería',
    highlights: [
      'Capa de LLM agnóstica al proveedor: adaptadores para OpenAI, AWS Bedrock, Gemini y Ollama detrás de una sola interfaz.',
      'Backend en FastAPI con sesiones, trazas por turno y feedback; despliegue con Docker y nginx en AWS EC2.',
      '~30 mil líneas de Python y más de 1,600 pruebas automatizadas que corren sin red.',
      'Evaluación rigurosa: experimentos pre-registrados, test sets congelados, evaluador verificado con inyección de errores y LLM-as-judge.',
      'Decisiones documentadas en ADRs y diagramas C4. Desarrollo asistido por IA (Claude Code) guiado por especificaciones.',
    ],
    resultsTitle: 'Resultados',
    resultsNote: '[[Confirma que puedes defender estas cifras en una entrevista.]]',
    results: [
      { value: '29/29', label: 'casos de la capa semántica resueltos con la definición y regla correctas (test congelado)' },
      { value: '89.6%', label: 'de comprensión de paráfrasis en un set de estrés de vocabulario pre-registrado' },
      { value: '22/24', label: 'veces el detector de ambigüedad se negó a seguir ante métricas que no existen' },
      { value: '0.99', label: 'de trazabilidad: afirmaciones respaldadas por evidencia (set de desarrollo)' },
    ],
    honest:
      'También reporto lo que no funcionó: la exactitud del planificador en datos nuevos todavía es baja y la ambigüedad en métricas vagas sigue sin resolverse. Saber dónde falla un sistema es parte de construirlo.',
    stack: ['Python', 'FastAPI', 'Pydantic v2', 'Structured Outputs', 'AWS Bedrock', 'OpenAI', 'Gemini', 'Ollama', 'Docker', 'AWS EC2', 'pytest'],
    repo: 'Ver el código',
    repoPending: '[[Repo privado por ahora: enlaza aquí si tu asesor aprueba publicarlo]]',
    mediaPending: '[[Agrega aquí el GIF de 20 s de la demo y el diagrama del pipeline]]',
  },
  skills: {
    title: 'Con qué trabajo',
    groups: [
      { name: 'IA generativa', items: ['LLMs (OpenAI, AWS Bedrock, Gemini, Ollama)', 'Orquestación de agentes', 'Tool use', 'Structured Outputs', 'LLM-as-judge', 'Prompt engineering'] },
      { name: 'Lenguajes', items: ['Python', 'SQL avanzado', 'Java'] },
      { name: 'Datos', items: ['Databricks', 'Pipelines de datos', 'Pandas', 'MySQL', 'Oracle'] },
      { name: 'Backend', items: ['FastAPI', 'Pydantic', 'APIs REST'] },
      { name: 'BI y automatización', items: ['Sigma', 'Power BI', 'Power Automate', 'Power Query', 'BPMN (Bizagi)'] },
      { name: 'Herramientas', items: ['Git y GitHub', 'Docker', 'AWS (EC2, RDS)', 'Claude Code', 'ChatGPT Enterprise'] },
    ],
  },
  credentials: {
    title: 'Formación',
    educationTitle: 'Educación',
    education: [
      { name: 'Ingeniería Informática', org: 'Pontificia Universidad Católica del Perú', period: '2021 – 2026', note: 'Becada · Tercio superior · Egreso 2026-2' },
      { name: 'Especialización Back-End, G8', org: 'Oracle Next Education (Alura Latam)', period: '2025', note: '' },
    ],
    certsTitle: 'Certificaciones',
    certs: [
      // status: 'done' = obtenida (muestra fecha y enlace) · 'progress' = en curso
      { name: 'AWS Agentic AI Demonstrated', org: 'Amazon Web Services', date: '', status: 'progress', url: '' },
      { name: 'AWS Databases for Agentic AI Demonstrated', org: 'Amazon Web Services', date: '', status: 'progress', url: '' },
      { name: 'Advanced MCP Topics', org: 'Anthropic', date: '', status: 'progress', url: '' },
      { name: 'Databricks AI Agent Fundamentals', org: 'Databricks', date: '', status: 'progress', url: '' },
      { name: 'Strategic Communication', org: 'PUCP', date: '', status: 'progress', url: '' },
    ],
    inProgress: 'En curso',
    viewCredential: 'Ver credencial',
    stackTitle: 'Stack',
    communityTitle: 'Comunidad',
    community: [
      { name: 'Miembro, Área de Proyectos', org: 'IEEE Computer Society PUCP', period: '2025 – hoy' },
      { name: 'Codirectora de Publicidad', org: 'AAII PUCP', period: '2025 – hoy' },
    ],
    languages: 'Español nativo · Inglés avanzado',
  },
  contact: {
    title: '¿Hablamos?',
    body: 'Busco roles de AI Engineer y Data Engineer, en Perú o remotos. Si construyes productos con LLMs y te importa que las respuestas sean verificables, me encantará conversar.',
    email: 'Correo',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: 'Hecho con Astro. Sin cookies ni rastreadores.',
  pendingLegend: 'Borrador: lo resaltado así son datos que aún faltan.',
};

const en: typeof es = {
  meta: {
    title: 'Mell Carbajal · AI Engineer',
    description:
      'Computer Engineer from PUCP. I build AI agents and data pipelines that show where every number comes from.',
  },
  nav: {
    demo: 'Demo',
    experience: 'Experience',
    project: 'Projects',
    credentials: 'Education',
    contact: 'Contact',
    otherLang: 'ES',
    otherLangLabel: 'Leer en español',
    skip: 'Skip to content',
  },
  hero: {
    name: 'Mell Carbajal',
    role: 'Data & AI Engineering',
    claim: 'I build AI agents and data systems people can trust.',
    intro:
      'Computer Engineer from PUCP. Over a year at Yape, Credicorp’s digital wallet in Peru, moving from user analytics to traceable data pipelines and generative AI assistants for product teams. I work where software engineering, data and business meet.',
    ctaPrimary: 'Email me',
    ctaSecondary: 'Download CV',
    location: 'Lima, Peru',
    tags: ['AI agents', 'Data engineering', 'Python backend'],
    available: 'Open to AI and Data Engineer roles',
    badge: 'Computer Engineering, PUCP · Class of 2026',
  },
  demo: {
    title: 'Try it',
    lead: 'This is how Quipu answers a business question. Each stage is a cord; each knot, a piece of evidence.',
    disclaimer: 'A recreation of the flow with synthetic data from a fictional fintech. Not the live app or real data.',
    question: 'How did P2P transfers compare to marketplace sales last quarter, and did we hit the target?',
    run: 'See how it answers',
    replay: 'Replay',
    stages: [
      { key: 'plan', name: 'Planner', detail: 'Turns the question into a validated plan: 2 metrics, 2 products, 1 period, compared against target.' },
      { key: 'semantic', name: 'Semantic layer', detail: 'Resolves each metric against its definition and calculation rule, not a column name.' },
      { key: 'clarify', name: 'Clarification', detail: '“Last quarter” is ambiguous. Instead of guessing, Quipu asks.' },
      { key: 'evidence', name: 'Orchestrator', detail: 'Selects sources and gathers evidence through registered tools. The model proposes, the code decides.' },
      { key: 'answer', name: 'Answer', detail: 'Merges the evidence and writes the answer. Every number carries its citation.' },
    ],
    clarifyQuestion: 'Which period do you mean by “last quarter”?',
    clarifyOptions: ['Q3 2026 (Jul – Sep)', 'Last 90 days'],
    answerParts: {
      a: 'In Q3 2026, P2P transfers grew 12% over Q2',
      b: ', while marketplace sales fell 4%',
      c: '. P2P beat its quarterly target (104%); marketplace reached 91% of its own',
      d: '.',
    },
    answerAlt: 'Using the last 90 days: ',
    sources: [
      'Metric p2p_tpv · quarterly calculation rule',
      'Metric marketplace_gmv · sales source',
      'Business targets catalog 2026',
    ],
    sourcesTitle: 'Cited sources',
  },
  summary: {
    title: 'summary.mell',
    note: 'Every line links to the section that backs it.',
    rows: [
      { k: 'role', v: 'Assistant, Process & Data · Yape', href: '#experiencia' },
      { k: 'experience', v: '1.5 years at Yape (Jun 2025 – present)', href: '#experiencia' },
      { k: 'education', v: 'Computer Engineering, PUCP · top third', href: '#formacion' },
      { k: 'thesis', v: 'Quipu: an LLM analytical agent', href: '#proyectos' },
      { k: 'certifications', v: 'In progress: AWS Agentic AI · Advanced MCP · Databricks AI Agents', href: '#formacion' },
      { k: 'languages', v: 'Spanish (native) · English (advanced)', href: '#formacion' },
      { k: 'location', v: 'Lima, Peru', href: '#contacto' },
    ],
    ready: 'ready · scroll for the details',
  },
  marquee: 'Technologies I work with',
  field: {
    caption: 'The background is an AI agent’s flow: each question travels through plan, tools and evidence to the answer. Ask the summary something and watch it work.',
    layers: ['question', 'plan', 'tools', 'evidence', 'answer'],
  },
  ask: {
    label: 'Ask the summary',
    placeholder: 'type: projects, stack, contact…',
    hint: 'Tab completes · ↑ ↓ history · Esc clears',
    suggestions: ['experience', 'projects', 'stack', 'certifications', 'contact', 'background'],
    unknown: 'I don’t have that yet. Try: ',
    commands: [
      { keys: ['help', 'ayuda', '?'], answer: 'You can ask about: experience, projects, thesis, stack, certifications, languages, contact, cv or background. Also “clear”.', href: '', link: '' },
      { keys: ['background', 'agent', 'lights', 'network'], answer: 'The background is an AI agent’s flow, like the one in my thesis: the question goes through a plan, tools and evidence before reaching the answer. Every time you ask something here, you see it travel through the network.', href: '#proyectos', link: 'See my agent' },
      { keys: ['experience', 'experiencia', 'yape', 'work'], answer: 'At Yape since Jun 2025: first Yape Market data, now Assistant in Process & Data, building traceable pipelines, Sigma dashboards and generative AI assistants.', href: '#experiencia', link: 'See experience' },
      { keys: ['projects', 'proyectos', 'portfolio'], answer: 'Quipu (my thesis, an LLM analytical agent), MoraPack (logistics simulator with metaheuristics) and Stable Diffusion fine-tuning with LoRA.', href: '#proyectos', link: 'See projects' },
      { keys: ['thesis', 'tesis', 'quipu'], answer: 'Quipu answers cross-product business questions and cites the source of every number. When a question is ambiguous, it asks instead of guessing.', href: '#proyectos', link: 'Try the demo' },
      { keys: ['stack', 'skills', 'tech', 'technologies'], answer: 'Python, SQL, FastAPI, Pydantic, Databricks, Docker, AWS and LLMs (OpenAI, Bedrock, Gemini, Ollama).', href: '#stack', link: 'See full stack' },
      { keys: ['certifications', 'certificaciones', 'certs', 'aws', 'mcp'], answer: 'In progress: AWS Agentic AI Demonstrated, AWS Databases for Agentic AI Demonstrated, Advanced MCP Topics (Anthropic), Databricks AI Agent Fundamentals and Strategic Communication (PUCP).', href: '#formacion', link: 'See education' },
      { keys: ['education', 'pucp', 'university', 'degree'], answer: 'Computer Engineering at PUCP, on scholarship and in the top third. Graduating 2026-2.', href: '#formacion', link: 'See education' },
      { keys: ['languages', 'idiomas', 'english'], answer: 'Spanish (native) and English (advanced).', href: '#formacion', link: 'See education' },
      { keys: ['contact', 'contacto', 'email', 'linkedin'], answer: 'Email me at mell.carbajalr@pucp.edu.pe or reach out on LinkedIn.', href: '#contacto', link: 'Go to contact' },
      { keys: ['cv', 'resume'], answer: 'You can download my CV as a PDF from the “Download CV” button.', href: '#contacto', link: 'Go to download' },
    ],
    clearKeys: ['clear', 'limpiar', 'cls'],
  },
  experience: {
    title: 'Experience',
    lead: 'At Yape since June 2025, first in Yape Market data and now on the team that plans product work.',
    company: 'Yape (Credicorp)',
    roles: [
      {
        title: 'Assistant, Central Product · Process & Data',
        period: 'Dec 2026 – present',
        note: 'Promoted from intern on the same team (Aug – Nov 2026).',
        points: [
          'Built the pipeline that pulls performance data from the Trello API into traceable tables for the planning and dependencies of [[N]] product teams, using Python and Databricks, with automated alerts in Power Automate.',
          'Built a performance dashboard in Sigma used by [[N people or areas]], replacing [[X hours of manual reporting per week]].',
          'Designed generative AI assistants (custom GPTs in ChatGPT Enterprise and plugins) so [[N]] teams can answer planning-process questions without depending on Process & Data.',
        ],
        tags: ['Python', 'Databricks', 'Trello API', 'Sigma', 'Power Automate', 'ChatGPT Enterprise'],
      },
      {
        title: 'Intern, Data Commerce · Yape Market',
        period: 'Jun 2025 – Jul 2026',
        note: '',
        points: [
          'Produced user-behavior insights for Yape Market products with Databricks (SQL and Python) and Sigma dashboards, [[which supported which decision]].',
          '[[One concrete achievement with a number: an analysis that changed a decision, or a report you automated.]]',
        ],
        tags: ['SQL', 'Python', 'Databricks', 'Sigma'],
      },
    ],
  },
  project: {
    sectionTitle: 'Projects',
    sectionLead: 'University and personal projects, newest first.',
    plannedLabel: 'In progress',
    others: [
      {
        name: 'MoraPack Logistics Simulator',
        line: 'A platform that optimizes and simulates international air cargo distribution with metaheuristic algorithms: it plans routes, monitors deliveries and tracks SLA performance.',
        context: '[[Course, team and year]]',
        role: '[[Your role in the project]]',
        stack: ['Java', 'Metaheuristics', 'Simulation'],
        images: [] as string[],
        imagesAlt: [] as string[],
        repo: '',
      },
      {
        name: 'Fine-tuning Stable Diffusion with LoRA',
        line: 'Fine-tuned Stable Diffusion v1-4 with LoRA to generate more realistic food images, evaluated with FID and before-and-after comparison.',
        context: 'Course project, team of 4 · [[year]]',
        role: 'My role: model implementation.',
        stack: ['Python', 'PyTorch', 'Diffusers', 'PEFT / LoRA', 'Food-101'],
        images: ['/projects/sd-before.webp', '/projects/sd-after.webp'],
        imagesAlt: ['Before: base model', 'After: with LoRA'],
        repo: '',
      },
    ],
    planned: [
      { name: 'MCP server for Peru’s central bank data', line: 'Connects AI assistants to Peru’s public economic series and cites the series behind every figure. [[Confirm you will build it]]', stack: [] as string[] },
    ],
    title: 'Quipu',
    subtitle: 'An analytical agent that answers cross-product questions with traceable evidence.',
    context: 'Undergraduate thesis, Computer Engineering, PUCP · Nov 2025 – present',
    why: {
      title: 'Why this is hard',
      body:
        'A product manager’s question usually spans several metrics, products, periods and sources at once. A text-to-SQL bot is not enough: you need to understand the question before touching data, know what each metric means, and combine evidence without losing where each figure came from.',
    },
    principle: 'The model proposes, the code decides.',
    principleBody: 'The LLM never hands a number straight to the user. Every figure comes from retrieved evidence and is validated by code.',
    caseToggle: 'Read the full case: challenges, engineering and results',
    highlightsTitle: 'Engineering',
    highlights: [
      'Provider-agnostic LLM layer: adapters for OpenAI, AWS Bedrock, Gemini and Ollama behind one interface.',
      'FastAPI backend with sessions, per-turn traces and feedback; deployed with Docker and nginx on AWS EC2.',
      '~30k lines of Python and 1,600+ automated tests that run fully offline.',
      'Rigorous evaluation: pre-registered experiments, frozen test sets, an evaluator verified by error injection, and LLM-as-judge.',
      'Decisions documented in ADRs and C4 diagrams. AI-assisted, spec-driven development with Claude Code.',
    ],
    resultsTitle: 'Results',
    resultsNote: '[[Confirm you can defend these numbers in an interview.]]',
    results: [
      { value: '29/29', label: 'semantic-layer cases resolved with the right definition and rule (frozen test)' },
      { value: '89.6%', label: 'paraphrase understanding on a pre-registered vocabulary stress set' },
      { value: '22/24', label: 'times the ambiguity detector refused to continue on non-existent metrics' },
      { value: '0.99', label: 'traceability: claims backed by evidence (dev set)' },
    ],
    honest:
      'I also report what did not work: planner accuracy on held-out data is still low, and vague-metric ambiguity remains unsolved. Knowing where a system fails is part of building it.',
    stack: es.project.stack,
    repo: 'View the code',
    repoPending: '[[Private repo for now: link it here if your advisor approves making it public]]',
    mediaPending: '[[Add the 20-second demo GIF and the pipeline diagram here]]',
  },
  skills: {
    title: 'What I work with',
    groups: [
      { name: 'Generative AI', items: ['LLMs (OpenAI, AWS Bedrock, Gemini, Ollama)', 'Agent orchestration', 'Tool use', 'Structured Outputs', 'LLM-as-judge', 'Prompt engineering'] },
      { name: 'Languages', items: ['Python', 'Advanced SQL', 'Java'] },
      { name: 'Data', items: ['Databricks', 'Data pipelines', 'Pandas', 'MySQL', 'Oracle'] },
      { name: 'Backend', items: ['FastAPI', 'Pydantic', 'REST APIs'] },
      { name: 'BI & automation', items: ['Sigma', 'Power BI', 'Power Automate', 'Power Query', 'BPMN (Bizagi)'] },
      { name: 'Tools', items: ['Git & GitHub', 'Docker', 'AWS (EC2, RDS)', 'Claude Code', 'ChatGPT Enterprise'] },
    ],
  },
  credentials: {
    title: 'Education',
    educationTitle: 'Degrees',
    education: [
      { name: 'B.S. Computer Engineering', org: 'Pontificia Universidad Católica del Perú', period: '2021 – 2026', note: 'Scholarship · Top third of class · Graduating 2026-2' },
      { name: 'Back-End Specialization, G8', org: 'Oracle Next Education (Alura Latam)', period: '2025', note: '' },
    ],
    certsTitle: 'Certifications',
    certs: [
      { name: 'AWS Agentic AI Demonstrated', org: 'Amazon Web Services', date: '', status: 'progress', url: '' },
      { name: 'AWS Databases for Agentic AI Demonstrated', org: 'Amazon Web Services', date: '', status: 'progress', url: '' },
      { name: 'Advanced MCP Topics', org: 'Anthropic', date: '', status: 'progress', url: '' },
      { name: 'Databricks AI Agent Fundamentals', org: 'Databricks', date: '', status: 'progress', url: '' },
      { name: 'Strategic Communication', org: 'PUCP', date: '', status: 'progress', url: '' },
    ],
    inProgress: 'In progress',
    viewCredential: 'View credential',
    stackTitle: 'Stack',
    communityTitle: 'Community',
    community: [
      { name: 'Member, Projects Area', org: 'IEEE Computer Society PUCP', period: '2025 – present' },
      { name: 'Co-director of Publicity', org: 'AAII PUCP', period: '2025 – present' },
    ],
    languages: 'Spanish (native) · English (advanced)',
  },
  contact: {
    title: 'Let’s talk',
    body: 'I’m looking for AI Engineer and Data Engineer roles, in Peru or remote. If you build products with LLMs and care about answers people can verify, I’d love to hear from you.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: 'Built with Astro. No cookies, no trackers.',
  pendingLegend: 'Draft: highlighted items are details still missing.',
};

export const content = { es, en };

/** Escapa HTML y convierte [[texto]] en una marca visible de pendiente. */
export function rich(s: string): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\[\[(.+?)\]\]/g, '<mark class="pending">$1</mark>');
}
export const isPending = (s: string) => /\[\[.+?\]\]/.test(s);
