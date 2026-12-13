/** Textos de la home y datos del sitio. Lo marcado PENDIENTE requiere confirmación del cliente. */

export const SITE = {
  name: "CIMARA",
  url: "https://cimara.ai",
  email: "hola@cimara.ai", // PENDIENTE: confirmar buzón real
  linkedin: "https://www.linkedin.com/company/cimara", // PENDIENTE: confirmar URL
  claim: "De los datos a la decisión.",
  description:
    "Consultoría de IA para pymes en España. Te decimos dónde la IA aporta valor, diseñamos el plan, elegimos contigo a los proveedores y dirigimos el proyecto hasta que da resultados.",
};

export const NAV = [
  { href: "/servicios", label: "Servicios" },
  { href: "/#metodo", label: "Método" },
  { href: "/sobre-cimara", label: "Sobre CIMARA" },
];

export const PROBLEMS = [
  {
    title: "Tareas repetitivas",
    text: "Copiar, pegar, revisar, repetir. Horas de tu equipo cada semana en trabajo que no necesita criterio.",
  },
  {
    title: "Datos dispersos",
    text: "Información repartida entre hojas de cálculo, correos y herramientas que no se hablan entre sí.",
  },
  {
    title: "Procesos lentos",
    text: "Aprobaciones, informes y respuestas que esperan a una persona. Cada cuello de botella cuesta tiempo y clientes.",
  },
];

/** `text`: resumen para la home. `lead`, `includes` y `examples`: detalle en /servicios. */
export const SERVICES = [
  {
    slug: "diagnostico",
    title: "Diagnóstico de IA",
    text: "Analizamos tus procesos y tus datos y te decimos dónde la IA aporta valor y dónde no merece la pena.",
    lead: "Antes de invertir en IA, hay que saber dónde compensa. Revisamos cómo trabaja tu equipo, qué datos tienes y dónde se pierde el tiempo, y te entregamos un informe claro con las oportunidades priorizadas.",
    includes: [
      "Mapa de procesos y de dónde se pierde el tiempo",
      "Revisión del estado y la calidad de tus datos",
      "Oportunidades priorizadas por impacto y esfuerzo",
      "Qué no merece la pena, y por qué",
    ],
    examples: ["Diagnóstico del área de administración", "Revisión de la atención al cliente", "Estado de los datos comerciales"],
  },
  {
    slug: "estrategia",
    title: "Estrategia y hoja de ruta",
    text: "Convertimos el diagnóstico en un plan por fases, con inversión, plazos e indicadores para cada una.",
    lead: "Un plan que tu dirección puede aprobar y tu equipo puede seguir. Definimos qué hacer primero, cuánto cuesta, qué resultado esperar y cómo lo vamos a medir.",
    includes: [
      "Plan por fases con prioridades y dependencias",
      "Estimación de inversión y retorno de cada fase",
      "Indicadores y línea base para medir el impacto",
      "Riesgos, cumplimiento del RGPD y uso responsable de la IA",
    ],
    examples: ["Hoja de ruta de IA a 12 meses", "Caso de negocio para la dirección", "Plan de ayudas y subvenciones disponibles"],
  },
  {
    slug: "proveedores",
    title: "Selección de herramientas y proveedores",
    text: "Elegimos contigo la tecnología y el socio adecuados. Sin comisiones y sin casarnos con ninguna marca.",
    lead: "El mercado de la IA está lleno de promesas. Traducimos tus necesidades a requisitos, comparamos opciones y te ayudamos a elegir con criterio, siempre con independencia: no cobramos de ningún proveedor.",
    includes: [
      "Requisitos técnicos y funcionales del proyecto",
      "Comparativa de herramientas y proveedores",
      "Revisión de propuestas, presupuestos y contratos",
      "Evaluación de privacidad y seguridad de cada opción",
    ],
    examples: ["Elegir un asistente de atención al cliente", "Comparar proveedores de automatización", "Revisar una propuesta que ya tienes"],
  },
  {
    slug: "direccion",
    title: "Dirección de proyecto",
    text: "Coordinamos a quien implanta en tu nombre: plazos, calidad y resultados, hasta que el sistema funciona.",
    lead: "No construimos los sistemas: dirigimos a quien los construye. Somos tu interlocutor técnico frente a los proveedores, para que el proyecto cumpla lo acordado sin que tengas que entender cada detalle.",
    includes: [
      "Seguimiento de plazos, presupuesto y alcance",
      "Validación de cada entrega frente a los requisitos",
      "Interlocución técnica con proveedores e integradores",
      "Medición del impacto frente a la línea base",
    ],
    examples: ["Supervisar la automatización de la facturación", "Coordinar la integración con tu ERP", "Validar un piloto antes de extenderlo"],
  },
  {
    slug: "formacion",
    title: "Formación y acompañamiento",
    text: "Formamos a tu equipo para usar la IA con criterio y seguimos a tu lado para que siga rindiendo.",
    lead: "La IA solo funciona si tu equipo la adopta. Formamos a cada perfil en lo que necesita y revisamos periódicamente los resultados para proponer ajustes y nuevos pasos.",
    includes: [
      "Formación práctica por perfiles y departamentos",
      "Guías de uso y buenas prácticas internas",
      "Revisión periódica de indicadores",
      "Propuestas de mejora y siguientes pasos",
    ],
    examples: ["Taller de IA para el equipo directivo", "Formación en herramientas para administración", "Revisión trimestral de resultados"],
  },
];

export const METHOD = [
  {
    title: "Diagnóstico",
    text: "Analizamos tus procesos y tus datos. Detectamos dónde se pierde el tiempo y dónde la IA compensa.",
  },
  {
    title: "Diseño",
    text: "Definimos el plan, la inversión, el impacto esperado y cómo lo vamos a medir. Antes de contratar nada.",
  },
  {
    title: "Dirección",
    text: "Elegimos contigo al proveedor y dirigimos la implantación en tu nombre. Por fases, sin parar la operación.",
  },
  {
    title: "Optimización",
    text: "Medimos los resultados, formamos a tu equipo y proponemos los siguientes pasos. Hasta que seáis autónomos.",
  },
];

/** CIMARA trabaja solo con pymes. */
export const AUDIENCE = {
  title: "Pymes",
  text: "Sin departamento técnico propio ni tiempo que perder. Soluciones concretas, con retorno claro y sin proyectos interminables.",
  points: [
    "Empezamos por un proceso concreto",
    "Con independencia de cualquier proveedor",
    "Sin necesidad de equipo técnico",
    "Un interlocutor directo de principio a fin",
  ],
};

/**
 * Valores orientativos de un proyecto de IA en una pyme.
 * PENDIENTE: sustituir por medias reales de proyectos en cuanto existan (publicidad veraz).
 * `value: null` muestra un marcador visible.
 */
export const METRICS: { value: number | null; suffix: string; label: string }[] = [
  { value: 40, suffix: "h", label: "recuperadas al mes por equipo" },
  { value: 60, suffix: "%", label: "de tareas repetitivas automatizadas" },
  { value: 70, suffix: "%", label: "menos tiempo de respuesta" },
  { value: 6, suffix: "meses", label: "para recuperar la inversión" },
];

export const FAQS = [
  {
    q: "¿Necesito tener los datos ordenados para empezar?",
    a: "No. Ordenarlos suele ser parte del diagnóstico. Partimos de lo que tienes y te decimos qué hace falta y qué no.",
  },
  {
    q: "¿Tengo que cambiar mis herramientas actuales?",
    a: "Casi nunca. Priorizamos soluciones que trabajen con el software que ya usáis: ERP, CRM, correo, documentos y hojas de cálculo.",
  },
  {
    q: "¿Qué pasa con la privacidad de mis datos?",
    a: "Exigimos que cada solución cumpla el RGPD. Al elegir proveedores comprobamos que no usan tus datos para entrenar modelos y te explicamos dónde se alojan.",
  },
  {
    q: "¿Cuánto tarda un proyecto?",
    a: "Depende del alcance. Tras el diagnóstico tendrás un plan por fases, con plazos y costes para cada una.",
  },
  {
    q: "¿La IA va a sustituir a mi equipo?",
    a: "Nuestro objetivo es quitarle trabajo repetitivo, no personas. Las decisiones importantes siguen en manos de tu equipo.",
  },
  {
    q: "¿Cómo sé si merece la pena?",
    a: "Antes de invertir acordamos qué vamos a medir y qué resultado esperamos. Si no compensa, te lo decimos.",
  },
  {
    q: "¿Vosotros desarrolláis los sistemas?",
    a: "No. Somos consultores: diagnosticamos, diseñamos el plan, te ayudamos a elegir proveedor y dirigimos el proyecto. Así nuestra recomendación es independiente.",
  },
];

export const COMPANY_SIZES = ["1–10 personas", "11–50 personas", "51–250 personas", "Más de 250 personas"];
