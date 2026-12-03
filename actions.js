/**
 * Bolívar Bilingual Arena — Modular Application Engine
 * Architecture:
 *  1. I18N (Bilingual UI localization ES/EN)
 *  2. CURRICULUM (CEFR A1-B2 bilingual dataset across 4 pedagogical modes)
 *  3. AudioEngine (Web Audio API SFX + Web Speech API pronunciation)
 *  4. Store (Persistent learner profile, stats & Review Vault via localStorage)
 *  5. ArenaEngine (Session lifecycle, timer, scoring, combos, keyboard shortcuts)
 *  6. UI (DOM controller, views, flashcards & leaderboard rendering)
 */

(() => {
  "use strict";

  /* =========================================================================
     1. I18N MODULE
     ========================================================================= */
  const I18N = {
    es: {
      brandSubtitle: "Centro de Entrenamiento ES ↔ EN",
      navLobby: "Arena",
      navVault: "Bitácora",
      navRanks: "Clasificación",
      heroTag: "Aprendizaje Activo • Español ↔ Inglés",
      heroTitle: "Domina ambos idiomas compitiendo contra tus propios límites",
      heroDesc:
        "Entrena vocabulario en contexto, construye oraciones sin errores de sintaxis, detecta falsos cognados y escucha pronunciación nativa en sesiones cortas de alto impacto.",
      directionLabel: "Dirección:",
      dirMixed: "🔄 Mixto",
      nextLevel: "Siguiente rango",
      statAccuracy: "Precisión",
      statSessions: "Sesiones",
      statBestStreak: "Mejor racha",
      filterLevel: "Nivel CEFR:",
      levelAll: "Todos",
      filterTopic: "Eje temático:",
      topicAll: "Todos",
      topicDaily: "Vida Cotidiana",
      topicCulture: "Cultura e Historia",
      topicStem: "Ciencia y Tech",
      topicAcademic: "Académico y Falsos Amigos",
      chooseMode: "Elige tu modalidad de arena",
      timedChallenge: "Modo contrarreloj (+XP)",
      skillVocab: "Vocabulario y Modismos",
      skillSyntax: "Sintaxis y Gramática",
      skillContext: "Contexto y Falsos Cognados",
      skillMemory: "Agilidad Léxica",
      modeDuelTitle: "Duelo Relámpago",
      modeDuelDesc: "Responde traducciones contextuales y expresiones idiomáticas antes de que termine el tiempo.",
      modeForgeTitle: "Forja de Oraciones",
      modeForgeDesc: "Ordena bloques de palabras para construir enunciados naturales sin calcos literales.",
      modeClozeTitle: "Completa el Contexto",
      modeClozeDesc: "Elige la palabra exacta según la intención comunicativa y evita trampas entre español e inglés.",
      modeMatchTitle: "Parejas Bilingües",
      modeMatchDesc: "Conecta términos equivalentes ES ↔ EN en cadena para multiplicar tu puntaje de combo.",
      startBtn: "Entrar a la Arena",
      exitArena: "← Salir",
      listenBtn: "Escuchar",
      hintBtn: "Pista",
      forgePlaceholder: "Haz clic en las palabras de abajo para construir la oración...",
      clearBtn: "Limpiar",
      checkBtn: "Comprobar",
      nextBtn: "Continuar →",
      playAgain: "Jugar otra ronda",
      reviewMistakes: "Repasar Bitácora",
      backLobby: "Volver al inicio",
      vaultTitle: "Bitácora de Repaso Bilingüe",
      vaultDesc: "Aquí se guardan tus errores recientes y tarjetas clave para reforzar la retención a largo plazo.",
      loadStarterCards: "Cargar tarjetas esenciales",
      clearMastered: "Limpiar dominadas",
      vaultEmptyTitle: "Tu bitácora está limpia",
      vaultEmptyDesc: "Completa retos en la Arena o carga las tarjetas esenciales para practicar pronunciación y falsos cognados.",
      ranksTitle: "Tabla de Honor — Bolívar Arena",
      ranksDesc: "Clasificación local comparada con referentes académicos bilingües.",
      resetProgress: "Reiniciar progreso",
      colLearner: "Estudiante",
      colRank: "Rango",
      colAccuracy: "Precisión",
      footerNote: "Diseño educativo modular (HTML5 + CSS3 + ES6) · Pronunciación Web Speech API",
      shortcutsHint: "Atajos en Arena: [1–4] Elegir · [R] Escuchar · [H] Pista · [Enter] Continuar",
      promptDuelEn: "Traduce al inglés la expresión equivalente:",
      promptDuelEs: "Traduce al español la expresión equivalente:",
      promptForgeEn: "Construye en inglés la siguiente oración:",
      promptForgeEs: "Construye en español la siguiente oración:",
      promptCloze: "Selecciona la opción correcta para completar la oración:",
      promptMatch: "Empareja los 5 pares español ↔ inglés sin equivocarte:",
      correctMsg: "¡Excelente respuesta!",
      wrongMsg: "Casi lo logras — revisa la clave:",
      timeoutMsg: "¡Tiempo agotado!",
      masteredBtn: "Dominada ✓",
      markMasteredBtn: "Marcar dominada",
      soundOnTitle: "Sonido activado (clic para silenciar)",
      soundOffTitle: "Sonido silenciado (clic para activar)",
      soundOnAria: "Desactivar efectos de sonido",
      soundOffAria: "Activar efectos de sonido"
    },
    en: {
      brandSubtitle: "ES ↔ EN Training Hub",
      navLobby: "Arena",
      navVault: "Study Vault",
      navRanks: "Leaderboard",
      heroTag: "Active Learning • Spanish ↔ English",
      heroTitle: "Master both languages by challenging your own limits",
      heroDesc:
        "Train contextual vocabulary, build natural sentences free of syntax errors, spot false cognates, and hear native pronunciation in focused micro-sessions.",
      directionLabel: "Direction:",
      dirMixed: "🔄 Mixed",
      nextLevel: "Next rank",
      statAccuracy: "Accuracy",
      statSessions: "Sessions",
      statBestStreak: "Best streak",
      filterLevel: "CEFR Level:",
      levelAll: "All",
      filterTopic: "Topic:",
      topicAll: "All",
      topicDaily: "Daily Life",
      topicCulture: "Culture & History",
      topicStem: "Science & Tech",
      topicAcademic: "Academic & False Friends",
      chooseMode: "Choose your arena mode",
      timedChallenge: "Timed challenge (+XP)",
      skillVocab: "Vocabulary & Idioms",
      skillSyntax: "Syntax & Grammar",
      skillContext: "Context & False Cognates",
      skillMemory: "Lexical Agility",
      modeDuelTitle: "Rapid Duel",
      modeDuelDesc: "Answer contextual translations and idiomatic expressions before the countdown runs out.",
      modeForgeTitle: "Sentence Forge",
      modeForgeDesc: "Arrange word tiles to build natural sentences without literal translation traps.",
      modeClozeTitle: "Context Cloze",
      modeClozeDesc: "Pick the exact word for the communicative context and dodge Spanish-English false friends.",
      modeMatchTitle: "Bilingual Match",
      modeMatchDesc: "Link matching ES ↔ EN pairs in sequence to multiply your combo score.",
      startBtn: "Enter Arena",
      exitArena: "← Exit",
      listenBtn: "Listen",
      hintBtn: "Hint",
      forgePlaceholder: "Click words below to build the sentence...",
      clearBtn: "Clear",
      checkBtn: "Check",
      nextBtn: "Continue →",
      playAgain: "Play another round",
      reviewMistakes: "Open Study Vault",
      backLobby: "Back to Lobby",
      vaultTitle: "Bilingual Study Vault",
      vaultDesc: "Recent mistakes and essential flashcards are stored here for long-term retention.",
      loadStarterCards: "Load essential cards",
      clearMastered: "Clear mastered",
      vaultEmptyTitle: "Your study vault is empty",
      vaultEmptyDesc: "Complete challenges in the Arena or load essential cards to practice pronunciation and false cognates.",
      ranksTitle: "Hall of Honor — Bolívar Arena",
      ranksDesc: "Local leaderboard alongside bilingual academic benchmarks.",
      resetProgress: "Reset progress",
      colLearner: "Learner",
      colRank: "Rank",
      colAccuracy: "Accuracy",
      footerNote: "Modular educational design (HTML5 + CSS3 + ES6) · Web Speech API pronunciation",
      shortcutsHint: "Arena shortcuts: [1–4] Pick · [R] Listen · [H] Hint · [Enter] Continue",
      promptDuelEn: "Choose the natural English equivalent:",
      promptDuelEs: "Choose the natural Spanish equivalent:",
      promptForgeEn: "Build the sentence in English:",
      promptForgeEs: "Build the sentence in Spanish:",
      promptCloze: "Select the word that fits the context:",
      promptMatch: "Match all 5 Spanish ↔ English pairs:",
      correctMsg: "Spot on!",
      wrongMsg: "Good try — review the takeaway:",
      timeoutMsg: "Time's up!",
      masteredBtn: "Mastered ✓",
      markMasteredBtn: "Mark mastered",
      soundOnTitle: "Sound enabled (click to mute)",
      soundOffTitle: "Sound muted (click to unmute)",
      soundOnAria: "Mute sound effects",
      soundOffAria: "Unmute sound effects"
    }
  };

  /* =========================================================================
     2. CURRICULUM MODULE
     ========================================================================= */
  const TOPIC_LABELS = {
    daily: { es: "Vida Cotidiana", en: "Daily Life" },
    culture: { es: "Cultura e Historia", en: "Culture & History" },
    stem: { es: "Ciencia y Tech", en: "Science & Tech" },
    academic: { es: "Académico y Falsos Amigos", en: "Academic & False Friends" }
  };

  const DUEL_BANK = [
    {
      id: "duel-1",
      level: "A1-A2",
      topic: "daily",
      es: "No te preocupes, todo saldrá bien.",
      en: "Don't worry, everything will turn out fine.",
      enDistractors: ["Don't occupy, everything goes good.", "No worry, all will exit well.", "Don't bother, nothing turns bad."],
      esDistractors: ["No te ocupes, todo sale bueno.", "No te molestes, nada gira mal.", "Sin preocupación, todo entra bien."],
      hintEs: "'Turn out' expresa cómo resulta una situación al final.",
      hintEn: "'No te preocupes' uses the reflexive verb preocuparse.",
      noteEs: "En inglés se usa el phrasal verb 'turn out fine' en lugar de traducir 'saldrá' literalmente como 'exit'.",
      noteEn: "In Spanish, 'todo saldrá bien' uses the future tense of salir (saldrá) idiomatically."
    },
    {
      id: "duel-2",
      level: "A1-A2",
      topic: "daily",
      es: "Tengo mucha hambre después de clase.",
      en: "I'm really hungry after class.",
      enDistractors: ["I have a lot of hunger after class.", "I am with many hungry after class.", "I make much hunger after class."],
      esDistractors: ["Estoy muy hambriento después de aula.", "Hago mucha hambre luego del clase.", "Soy muy hambre tras la clase."],
      hintEs: "En inglés se usa el verbo 'to be' + adjetivo, no 'have'.",
      hintEn: "Spanish expresses hunger with 'tener + hambre' (literally 'to have hunger').",
      noteEs: "Evita el calco 'I have hunger': el inglés utiliza 'to be hungry / thirsty / sleepy'.",
      noteEn: "Spanish uses 'tener hambre / sed / sueño' instead of 'estar' + adjective."
    },
    {
      id: "duel-3",
      level: "B1",
      topic: "culture",
      es: "El legado histórico une a nuestras regiones.",
      en: "The historical legacy brings our regions together.",
      enDistractors: ["The historic legend puts our regions aside.", "The history legacy divides our regions.", "The legacy historical joins to regions."],
      esDistractors: ["La leyenda histórica separa nuestras regiones.", "El historial legado junta sin regiones.", "La historia legada parte las regiones."],
      hintEs: "'Bring together' significa unir o congregar.",
      hintEn: "'Legado' translates as 'legacy', and adjectives precede nouns in English.",
      noteEs: "'Bring ... together' es una colocación muy natural para hablar de unión cultural o social.",
      noteEn: "Notice noun-adjective order: 'el legado histórico' vs. 'the historical legacy'."
    },
    {
      id: "duel-4",
      level: "B1",
      topic: "culture",
      es: "Cartagena conserva murallas coloniales frente al mar.",
      en: "Cartagena preserves colonial walls facing the sea.",
      enDistractors: ["Cartagena conserves colony murals front of sea.", "Cartagena keeps colonized fences under the sea.", "Cartagena saves colonial roofs near ocean."],
      esDistractors: ["Cartagena guarda murales de colonia bajo el mar.", "Cartagena salva techos coloniales sin mar.", "Cartagena conserva cercas del océano."],
      hintEs: "'Facing' indica orientación espacial hacia algo.",
      hintEn: "'Murallas' refers to fortified city walls.",
      noteEs: "'Facing the sea' equivale a 'frente al mar' con mayor fluidez que 'in front of the sea'.",
      noteEn: "'Frente al mar' is a concise prepositional phrase for waterfront architecture."
    },
    {
      id: "duel-5",
      level: "B1",
      topic: "stem",
      es: "Debemos respaldar los datos antes de actualizar.",
      en: "We must back up the data before updating.",
      enDistractors: ["We must support the dates before actualizing.", "We should push back the data after update.", "We have to stand up the data before upgrade."],
      esDistractors: ["Debemos apoyar las fechas antes de actualizar.", "Tenemos que levantar los datos tras renovar.", "Debemos empujar los archivos al actualizar."],
      hintEs: "En tecnología, 'respaldar' es el phrasal verb 'back up'.",
      hintEn: "'Datos' means 'data', not 'dates' (fechas).",
      noteEs: "Cuidado con dos trampas: 'datos' = data (no dates) y 'actualizar' = update (no actualize).",
      noteEn: "In Spanish tech contexts, 'respaldar' means making a backup copy."
    },
    {
      id: "duel-6",
      level: "B2",
      topic: "academic",
      es: "En realidad, la biblioteca cierra temprano hoy.",
      en: "Actually, the library closes early today.",
      enDistractors: ["In reality, the bookstore closes soon today.", "Currently, the library shuts fast today.", "Actually, the bookshop locks early today."],
      esDistractors: ["Actualmente, la librería cierra temprano hoy.", "En actualidad, la tienda cierra rápido hoy.", "Realmente, la carpeta cierra pronto hoy."],
      hintEs: "'Actually' = en realidad; 'Library' = biblioteca.",
      hintEn: "Watch out for two classic false cognates: 'actually' and 'library'.",
      noteEs: "Doble falso amigo: 'actually' significa 'en realidad' (no 'actualmente' = currently) y 'library' es 'biblioteca' (no 'librería' = bookstore).",
      noteEn: "Double false friend: 'en realidad' = actually, whereas 'actualmente' = currently."
    },
    {
      id: "duel-7",
      level: "B2",
      topic: "stem",
      es: "El algoritmo optimiza el consumo energético en tiempo real.",
      en: "The algorithm optimizes energy consumption in real time.",
      enDistractors: ["The algorithm spends energetic consume in true time.", "The logarithm improves energy buying in real hour.", "The algorithm delays power usage at time."],
      esDistractors: ["El logaritmo gasta consumo de energía en hora real.", "El algoritmo frena la compra eléctrica a tiempo.", "El cálculo retrasa el uso energético actual."],
      hintEs: "'Consumption' es el sustantivo técnico de 'consume'.",
      hintEn: "'En tiempo real' maps directly to 'in real time'.",
      noteEs: "'Energy consumption' es la colocación estándar en artículos científicos y de ingeniería.",
      noteEn: "'Consumo energético' pairs a noun with an adjective ending in -ico."
    },
    {
      id: "duel-8",
      level: "B2",
      topic: "academic",
      es: "A pesar de los obstáculos, mantuvieron una postura sensata.",
      en: "Despite the obstacles, they maintained a sensible stance.",
      enDistractors: ["In spite of obstacles, they kept a sensitive pose.", "Although the obstacles, they hold a sensory posture.", "Despite obstacles, they stayed a sentimental stance."],
      esDistractors: ["A pesar de los obstáculos, mantuvieron una postura sensible.", "Aunque los obstáculos, sostuvieron una pose sensorial.", "Pese a obstáculos, guardaron una postura emotiva."],
      hintEs: "'Sensible' en inglés significa 'sensato/razonable', no 'sensible'.",
      hintEn: "'Despite' is followed directly by a noun phrase (no 'of').",
      noteEs: "Falso cognado clásico: 'sensible' (EN) = sensato (ES), mientras que 'sensitive' (EN) = sensible (ES).",
      noteEn: "Classic false friend: 'sensato' = sensible; 'sensible' (ES) = sensitive (EN)."
    },
    {
      id: "duel-9",
      level: "A1-A2",
      topic: "culture",
      es: "El café colombiano se cultiva en laderas andinas.",
      en: "Colombian coffee is grown on Andean slopes.",
      enDistractors: ["Colombian coffee grows himself in Andes rivers.", "Coffee of Colombia is cooked on Andean valleys.", "Colombian cafe is planted inside Andean snow."],
      esDistractors: ["El café colombiano se cocina en ríos andinos.", "La cafetería colombiana crece en nieve andina.", "El café de Colombia se planta dentro del mar."],
      hintEs: "Se usa voz pasiva: 'is grown' (se cultiva).",
      hintEn: "'Laderas' translates to mountain 'slopes' or 'hillsides'.",
      noteEs: "La voz pasiva impersonal en español ('se cultiva') suele traducirse al inglés con 'is + past participle'.",
      noteEn: "Spanish reflexive passive 'se cultiva' conveys general agricultural production."
    },
    {
      id: "duel-10",
      level: "B1",
      topic: "academic",
      es: "Me dio mucha pena interrumpir la reunión.",
      en: "I felt really embarrassed to interrupt the meeting.",
      enDistractors: ["It gave me much pain to break the reunion.", "I was really pregnant to interrupt the meeting.", "It made me sorrow for interrupting the meet."],
      esDistractors: ["Me dio mucho dolor romper la reunión.", "Estuve muy embarazado por cortar la junta.", "Me dio lástima física detener el encuentro."],
      hintEs: "'Embarrassed' = apenado/avergonzado; 'meeting' = reunión.",
      hintEn: "In Colombian/Latin American Spanish, 'dar pena' often means feeling shy or embarrassed.",
      noteEs: "Evita traducir 'embarrassed' como 'embarazada' (= pregnant). En Colombia, 'pena' equivale a vergüenza o timidez.",
      noteEn: "'Me dio pena' is an idiomatic Colombian/Spanish way to express embarrassment."
    }
  ];

  const FORGE_BANK = [
    {
      id: "forge-1",
      level: "A1-A2",
      topic: "daily",
      esPrompt: "Siempre practicamos inglés por la mañana.",
      enTokens: ["We", "always", "practice", "English", "in", "the", "morning."],
      enDistractors: ["alwaysly", "at"],
      enPrompt: "We always practice English in the morning.",
      esTokens: ["Nosotros", "siempre", "practicamos", "inglés", "por", "la", "mañana."],
      esDistractors: ["en", "las"],
      hintEs: "En inglés, los adverbios de frecuencia ('always') van antes del verbo principal.",
      hintEn: "Time of day uses 'por la mañana' in Spanish.",
      noteEs: "Orden natural: Sujeto + adverbio de frecuencia + verbo + complemento + 'in the morning'.",
      noteEn: "Adverb placement in Spanish is flexible, and 'por la mañana' means in the morning."
    },
    {
      id: "forge-2",
      level: "B1",
      topic: "culture",
      esPrompt: "Bolívar soñó con una América Latina unida y libre.",
      enTokens: ["Bolívar", "dreamed", "of", "a", "united", "and", "free", "Latin", "America."],
      enDistractors: ["with", "freedom"],
      enPrompt: "Bolívar dreamed of a united and free Latin America.",
      esTokens: ["Bolívar", "soñó", "con", "una", "América", "Latina", "unida", "y", "libre."],
      esDistractors: ["de", "unido"],
      hintEs: "En inglés se dice 'dream of / about', NO 'dream with'.",
      hintEn: "In Spanish, 'soñar' takes the preposition 'con', and adjectives agree in gender ('unida').",
      noteEs: "Preposición clave: 'soñar con' se traduce como 'dream of' o 'dream about', nunca 'dream with'.",
      noteEn: "Notice gender agreement: 'América Latina' is feminine, so we use 'unida'."
    },
    {
      id: "forge-3",
      level: "B1",
      topic: "stem",
      esPrompt: "La inteligencia artificial ayuda a analizar textos complejos.",
      enTokens: ["Artificial", "intelligence", "helps", "analyze", "complex", "texts."],
      enDistractors: ["for", "complexe"],
      enPrompt: "Artificial intelligence helps analyze complex texts.",
      esTokens: ["La", "inteligencia", "artificial", "ayuda", "a", "analizar", "textos", "complejos."],
      esDistractors: ["para", "complejo"],
      hintEs: "El adjetivo va antes del sustantivo ('Artificial intelligence', 'complex texts').",
      hintEn: "Spanish uses the definite article 'La' for abstract concepts and 'ayudar a + infinitivo'.",
      noteEs: "En inglés los adjetivos no tienen plural ('complex texts', nunca 'complexes').",
      noteEn: "In Spanish, 'complejos' agrees in plural masculine with 'textos'."
    },
    {
      id: "forge-4",
      level: "B2",
      topic: "academic",
      esPrompt: "Aunque llovió fuerte, asistimos a la conferencia.",
      enTokens: ["Although", "it", "rained", "heavily,", "we", "attended", "the", "conference."],
      enDistractors: ["assisted", "to"],
      enPrompt: "Although it rained heavily, we attended the conference.",
      esTokens: ["Aunque", "llovió", "fuerte,", "asistimos", "a", "la", "conferencia."],
      esDistractors: ["atendimos", "en"],
      hintEs: "'Asistir a' = 'attend' (sin preposición 'to'). 'Assist' significa ayudar.",
      hintEn: "Spanish weather verbs ('llovió') do not take a dummy subject like 'it'.",
      noteEs: "Doble detalle: 'it' obligatorio en inglés para el clima ('it rained'), y 'attend' directo sin 'to'.",
      noteEn: "'Asistir a' requires the preposition 'a' in Spanish."
    },
    {
      id: "forge-5",
      level: "B2",
      topic: "daily",
      esPrompt: "Ojalá hubiéramos llegado diez minutos antes.",
      enTokens: ["I", "wish", "we", "had", "arrived", "ten", "minutes", "earlier."],
      enDistractors: ["have", "before"],
      enPrompt: "I wish we had arrived ten minutes earlier.",
      esTokens: ["Ojalá", "hubiéramos", "llegado", "diez", "minutos", "antes."],
      esDistractors: ["hemos", "temprano"],
      hintEs: "Para arrepentimientos pasados, 'I wish' usa Past Perfect ('had arrived').",
      hintEn: "'Ojalá' triggers the past perfect subjunctive ('hubiéramos llegado').",
      noteEs: "Estructura de deseo pasado: 'I wish + sujeto + had + participio'.",
      noteEn: "'Ojalá' expresses counterfactual wishes using the subjunctive mood."
    },
    {
      id: "forge-6",
      level: "A1-A2",
      topic: "daily",
      esPrompt: "¿Podrías hablar un poco más despacio, por favor?",
      enTokens: ["Could", "you", "speak", "a", "little", "slower,", "please?"],
      enDistractors: ["can", "more"],
      enPrompt: "Could you speak a little slower, please?",
      esTokens: ["¿Podrías", "hablar", "un", "poco", "más", "despacio,", "por", "favor?"],
      esDistractors: ["lento", "para"],
      hintEs: "'Could you...' es la forma cortés de pedir algo.",
      hintEn: "'Un poco más despacio' asks the speaker to slow down politely.",
      noteEs: "En inglés 'slower' ya lleva el comparativo (-er), así que no se combina con 'more'.",
      noteEn: "Spanish uses 'más despacio' because adverbs do not take -er endings."
    }
  ];

  const CLOZE_BANK = [
    {
      id: "cloze-1",
      level: "B1",
      topic: "academic",
      lang: "en",
      sentenceBefore: "I need to borrow three history books from the university ",
      sentenceAfter: " before Friday.",
      answer: "library",
      options: ["library", "bookstore", "librarian", "agenda"],
      hint: "En español es 'biblioteca' (donde prestan libros), no 'librería'.",
      explanation: "'Library' es biblioteca (préstamo gratuito); 'bookstore' es librería (tienda donde compras libros)."
    },
    {
      id: "cloze-2",
      level: "B2",
      topic: "academic",
      lang: "en",
      sentenceBefore: "Everyone thought the exam was easy; ",
      sentenceAfter: ", it required deep critical reading.",
      answer: "actually",
      options: ["actually", "currently", "eventually", "presently"],
      hint: "Buscas un conector que signifique 'en realidad / de hecho'.",
      explanation: "'Actually' significa 'en realidad'. 'Currently' significa 'actualmente' y 'eventually' significa 'con el tiempo / finalmente'."
    },
    {
      id: "cloze-3",
      level: "B1",
      topic: "stem",
      lang: "en",
      sentenceBefore: "Please ",
      sentenceAfter: " your code changes to the shared repository before testing.",
      answer: "upload",
      options: ["upload", "charge", "carry", "introduce"],
      hint: "En español decimos 'subir' archivos o código a la nube.",
      explanation: "'Upload' significa subir datos a un servidor o repositorio; 'charge' es cobrar o cargar batería."
    },
    {
      id: "cloze-4",
      level: "A1-A2",
      topic: "daily",
      lang: "es",
      sentenceBefore: "Mañana tenemos que entregar el proyecto, así que debemos trabajar ",
      sentenceAfter: " equipo.",
      answer: "en",
      options: ["en", "por", "sobre", "hacia"],
      hint: "Colocación fija en español para colaboración.",
      explanation: "En español la expresión fija es 'trabajar en equipo' (work as a team)."
    },
    {
      id: "cloze-5",
      level: "B1",
      topic: "culture",
      lang: "es",
      sentenceBefore: "El Congreso de Angostura marcó un hito decisivo en la ",
      sentenceAfter: " republicana.",
      answer: "historia",
      options: ["historia", "fábula", "librería", "carpeta"],
      hint: "Se refiere al desarrollo de hechos reales del pasado.",
      explanation: "'Historia' corresponde a hechos históricos (history), a diferencia de un relato breve o ficción (story)."
    },
    {
      id: "cloze-6",
      level: "B2",
      topic: "academic",
      lang: "en",
      sentenceBefore: "Thanks to her ",
      sentenceAfter: " decision, the team avoided unnecessary expenses.",
      answer: "sensible",
      options: ["sensible", "sensitive", "sensed", "sentimental"],
      hint: "Significa 'prudente o sensata'.",
      explanation: "'Sensible' significa sensato/razonable. 'Sensitive' significa sensible o susceptible."
    }
  ];

  const MATCH_BANK = [
    {
      id: "match-1",
      level: "A1-A2",
      topic: "daily",
      pairs: [
        { es: "Madrugar", en: "To wake up early", note: "Verbo muy usado para iniciar el día temprano." },
        { es: "A propósito", en: "By the way", note: "Conector conversacional para cambiar o añadir un tema." },
        { es: "Ponerse al día", en: "To catch up", note: "Phrasal verb esencial para actualizarse con alguien o con tareas." },
        { es: "Tener sentido", en: "To make sense", note: "En inglés se usa 'make sense', nunca 'have sense'." },
        { es: "Dar un paseo", en: "To go for a walk", note: "Colocación natural para caminar por recreación." }
      ]
    },
    {
      id: "match-2",
      level: "B1",
      topic: "culture",
      pairs: [
        { es: "Patrimonio cultural", en: "Cultural heritage", note: "'Heritage' traduce patrimonio histórico o cultural." },
        { es: "Soberanía", en: "Sovereignty", note: "Término clave en historia política y cívica." },
        { es: "Cordillera", en: "Mountain range", note: "Cadena montañosa como los Andes." },
        { es: "Artesanía", en: "Handicraft", note: "Objetos hechos a mano con identidad regional." },
        { es: "Ciudadanía", en: "Citizenship", note: "Condición y derechos de quienes integran una comunidad." }
      ]
    },
    {
      id: "match-3",
      level: "B2",
      topic: "academic",
      pairs: [
        { es: "Actualmente", en: "Currently", note: "Evita confundirlo con 'actually' (en realidad)." },
        { es: "Asistir a un evento", en: "To attend an event", note: "'To assist' significa ayudar, no asistir." },
        { es: "Carpeta", en: "Folder", note: "'Carpet' en inglés significa alfombra." },
        { es: "Éxito", en: "Success", note: "'Exit' significa salida, no éxito." },
        { es: "Decepcionado", en: "Disappointed", note: "'Deceived' significa engañado, no decepcionado." }
      ]
    },
    {
      id: "match-4",
      level: "B1",
      topic: "stem",
      pairs: [
        { es: "Ancho de banda", en: "Bandwidth", note: "Capacidad de transmisión de una red." },
        { es: "Base de datos", en: "Database", note: "Sistema organizado de almacenamiento de información." },
        { es: "Fuente abierta", en: "Open source", note: "Software cuyo código es accesible y modificable." },
        { es: "Huella de carbono", en: "Carbon footprint", note: "Medida de emisiones de gases de efecto invernadero." },
        { es: "Depurar código", en: "To debug code", note: "Identificar y corregir errores en un programa." }
      ]
    }
  ];

  const STARTER_VAULT_CARDS = [
    {
      id: "starter-actually",
      prompt: "Actually vs. Currently",
      answer: "Actually = En realidad | Currently = Actualmente",
      note: "Falso cognado #1: 'Actually, I'm learning English' = En realidad, estoy aprendiendo inglés.",
      lang: "en-US",
      speakText: "Actually, I am currently studying in the library.",
      topic: "academic",
      mastered: false
    },
    {
      id: "starter-library",
      prompt: "Library vs. Bookstore",
      answer: "Library = Biblioteca | Bookstore = Librería",
      note: "En una 'library' pides libros prestados; en una 'bookstore' los compras.",
      lang: "en-US",
      speakText: "Let's meet at the university library.",
      topic: "academic",
      mastered: false
    },
    {
      id: "starter-make-sense",
      prompt: "Tener sentido",
      answer: "To make sense",
      note: "No digas 'it has sense'. La colocación correcta es 'That makes a lot of sense'.",
      lang: "en-US",
      speakText: "That explanation makes complete sense.",
      topic: "daily",
      mastered: false
    },
    {
      id: "starter-attend",
      prompt: "Asistir a una clase",
      answer: "To attend a class",
      note: "'Attend' no lleva 'to' después. 'Assist' significa ayudar o apoyar.",
      lang: "en-US",
      speakText: "All students will attend the bilingual workshop.",
      topic: "culture",
      mastered: false
    }
  ];

  const AVATARS = ["🦅", "🦁", "🦉", "🧭", "⚡", "🎓", "🌎", "🚀"];

  const RANKS = [
    { minXp: 0, titleEs: "Aprendiz", titleEn: "Apprentice" },
    { minXp: 150, titleEs: "Explorador", titleEn: "Explorer" },
    { minXp: 350, titleEs: "Estratega", titleEn: "Strategist" },
    { minXp: 650, titleEs: "Embajador", titleEn: "Ambassador" },
    { minXp: 1000, titleEs: "Libertador Bilingüe", titleEn: "Bilingual Champion" }
  ];

  const BENCHMARK_PEERS = [
    { name: "Policarpa Salavarrieta", avatar: "🦉", xp: 940, accuracy: 95 },
    { name: "Simón Bolívar", avatar: "🦅", xp: 780, accuracy: 91 },
    { name: "Gabriel García Márquez", avatar: "🌎", xp: 560, accuracy: 89 },
    { name: "Diana Trujillo", avatar: "🚀", xp: 320, accuracy: 87 },
    { name: "Manuela Sáenz", avatar: "🧭", xp: 180, accuracy: 84 }
  ];

  /* =========================================================================
     3. AUDIO ENGINE (Web Audio SFX + Web Speech API)
     ========================================================================= */
  const AudioEngine = (() => {
    let ctx = null;

    function getContext() {
      if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        ctx = new AudioCtx();
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, duration, type = "sine", delay = 0, gainVal = 0.08, endFreq = null) {
      if (!Store.state.sound) return;
      const audioCtx = getContext();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const startTime = audioCtx.currentTime + delay;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      if (endFreq && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
      }

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    }

    return {
      correct() {
        playTone(523.25, 0.11, "triangle", 0, 0.09);
        playTone(659.25, 0.12, "triangle", 0.08, 0.09);
        playTone(783.99, 0.18, "sine", 0.16, 0.08);
      },
      wrong() {
        playTone(220, 0.15, "sawtooth", 0, 0.055, 196);
        playTone(174.61, 0.24, "sawtooth", 0.12, 0.055, 138.59);
      },
      timeout() {
        playTone(587.33, 0.09, "square", 0, 0.04);
        playTone(440, 0.09, "square", 0.12, 0.04);
        playTone(329.63, 0.28, "sawtooth", 0.24, 0.05, 196);
      },
      victory() {
        playTone(523.25, 0.12, "triangle", 0, 0.09);
        playTone(659.25, 0.12, "triangle", 0.1, 0.09);
        playTone(783.99, 0.14, "triangle", 0.2, 0.09);
        playTone(1046.5, 0.34, "triangle", 0.31, 0.1);
        playTone(783.99, 0.34, "sine", 0.31, 0.05);
      },
      toggleOn() {
        playTone(659.25, 0.09, "sine", 0, 0.06);
        playTone(880, 0.11, "sine", 0.06, 0.05);
      },
      stopSpeech() {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      },
      speak(text, lang = "en-US", rate = 1.0) {
        if (!Store.state.sound) return;
        if (!("speechSynthesis" in window) || !text) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = rate;
        window.speechSynthesis.speak(utterance);
      }
    };
  })();

  /* =========================================================================
     4. PERSISTENT STORE
     ========================================================================= */
  const STORAGE_KEY = "bolivar_bilingual_arena_v1";

  const DEFAULT_STATE = {
    name: "Estudiante Bolívar",
    avatarIdx: 0,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    sessions: 0,
    theme: "light",
    uiLang: "es",
    sound: true,
    direction: "es-en",
    levelFilter: "all",
    topicFilter: "all",
    timed: true,
    vault: []
  };

  const Store = {
    state: { ...DEFAULT_STATE },

    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          this.state = { ...DEFAULT_STATE, ...parsed };
          if (!Array.isArray(this.state.vault)) this.state.vault = [];
        }
      } catch {
        this.state = { ...DEFAULT_STATE };
      }
    },

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch {
        // Ignore storage quota issues safely
      }
    },

    getRankInfo(xp = this.state.xp) {
      let currentIdx = 0;
      for (let i = 0; i < RANKS.length; i++) {
        if (xp >= RANKS[i].minXp) currentIdx = i;
      }
      const current = RANKS[currentIdx];
      const next = RANKS[currentIdx + 1] || null;
      return {
        level: currentIdx + 1,
        title: this.state.uiLang === "en" ? current.titleEn : current.titleEs,
        currentFloor: current.minXp,
        nextFloor: next ? next.minXp : current.minXp
      };
    },

    addToVault(card) {
      if (!card || !card.id) return false;
      const exists = this.state.vault.some((item) => item.id === card.id);
      if (!exists) {
        this.state.vault.unshift({ ...card, mastered: false });
        this.save();
        return true;
      }
      return false;
    },

    reset() {
      const keptTheme = this.state.theme;
      const keptLang = this.state.uiLang;
      this.state = { ...DEFAULT_STATE, theme: keptTheme, uiLang: keptLang };
      this.save();
    }
  };

  /* =========================================================================
     5. UTILITY HELPERS
     ========================================================================= */
  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function filterDataset(items, count) {
    const { levelFilter, topicFilter } = Store.state;
    const exact = items.filter((item) => {
      const lvlOk = levelFilter === "all" || item.level === levelFilter;
      const topOk = topicFilter === "all" || item.topic === topicFilter;
      return lvlOk && topOk;
    });

    if (exact.length >= count) {
      return shuffle(exact).slice(0, count);
    }

    // Supplement with level-matching or general items so every round feels complete
    const seen = new Set(exact.map((x) => x.id));
    const partial = items.filter((x) => !seen.has(x.id) && (levelFilter === "all" || x.level === levelFilter));
    const combined = [...shuffle(exact), ...shuffle(partial)];
    for (const item of shuffle(items)) {
      if (combined.length >= count) break;
      if (!combined.some((x) => x.id === item.id)) combined.push(item);
    }
    return combined.slice(0, Math.min(count, combined.length));
  }

  function resolveDirection(itemDirection = Store.state.direction) {
    if (itemDirection === "mixed") {
      return Math.random() < 0.5 ? "es-en" : "en-es";
    }
    return itemDirection;
  }

  /* =========================================================================
     6. ARENA SESSION ENGINE
     ========================================================================= */
  const Arena = {
    mode: "duel",
    challenges: [],
    index: 0,
    score: 0,
    correctCount: 0,
    combo: 1,
    maxCombo: 1,
    savedToVault: 0,
    answered: false,
    timerId: null,
    timeLeft: 0,
    currentSpeech: { text: "", lang: "en-US" },
    forgeSelectedIndices: [],
    forgeBankTokens: [],
    matchState: { leftSelected: null, rightSelected: null, matchedCount: 0, mistakes: 0 },

    start(mode) {
      this.mode = mode;
      this.index = 0;
      this.score = 0;
      this.correctCount = 0;
      this.combo = 1;
      this.maxCombo = 1;
      this.savedToVault = 0;
      this.stopTimer();

      if (mode === "duel") {
        this.challenges = filterDataset(DUEL_BANK, 6).map((item) => this.buildDuelChallenge(item));
      } else if (mode === "forge") {
        this.challenges = filterDataset(FORGE_BANK, 5).map((item) => this.buildForgeChallenge(item));
      } else if (mode === "cloze") {
        this.challenges = filterDataset(CLOZE_BANK, 5).map((item) => this.buildClozeChallenge(item));
      } else if (mode === "match") {
        this.challenges = filterDataset(MATCH_BANK, 3).map((item) => this.buildMatchChallenge(item));
      }

      UI.showView("arena");
      document.getElementById("arena-stage").hidden = false;
      document.getElementById("arena-summary").hidden = true;

      const modeTitles = {
        duel: I18N[Store.state.uiLang].modeDuelTitle,
        forge: I18N[Store.state.uiLang].modeForgeTitle,
        cloze: I18N[Store.state.uiLang].modeClozeTitle,
        match: I18N[Store.state.uiLang].modeMatchTitle
      };
      document.getElementById("arena-mode-title").textContent = modeTitles[mode];
      document.getElementById("arena-mode-badge").textContent = mode.toUpperCase();

      this.renderCurrent();
    },

    buildDuelChallenge(item) {
      const dir = resolveDirection();
      const isEsToEn = dir === "es-en";
      const promptText = isEsToEn ? item.es : item.en;
      const correctText = isEsToEn ? item.en : item.es;
      const distractors = isEsToEn ? item.enDistractors : item.esDistractors;

      return {
        type: "duel",
        id: item.id,
        level: item.level,
        topic: item.topic,
        instruction: isEsToEn ? I18N[Store.state.uiLang].promptDuelEn : I18N[Store.state.uiLang].promptDuelEs,
        promptText,
        correctText,
        options: shuffle([correctText, ...distractors]),
        hint: Store.state.uiLang === "en" ? item.hintEn : item.hintEs,
        note: Store.state.uiLang === "en" ? item.noteEn : item.noteEs,
        speakText: isEsToEn ? item.en : item.es,
        speakLang: isEsToEn ? "en-US" : "es-CO",
        promptLang: isEsToEn ? "es-CO" : "en-US"
      };
    },

    buildForgeChallenge(item) {
      const dir = resolveDirection();
      const isEsToEn = dir === "es-en";
      const promptText = isEsToEn ? item.esPrompt : item.enPrompt;
      const targetTokens = isEsToEn ? item.enTokens : item.esTokens;
      const distractors = isEsToEn ? item.enDistractors : item.esDistractors;

      return {
        type: "forge",
        id: item.id,
        level: item.level,
        topic: item.topic,
        instruction: isEsToEn ? I18N[Store.state.uiLang].promptForgeEn : I18N[Store.state.uiLang].promptForgeEs,
        promptText,
        targetTokens,
        bankTokens: shuffle([...targetTokens, ...distractors]),
        correctText: targetTokens.join(" "),
        hint: Store.state.uiLang === "en" ? item.hintEn : item.hintEs,
        note: Store.state.uiLang === "en" ? item.noteEn : item.noteEs,
        speakText: targetTokens.join(" "),
        speakLang: isEsToEn ? "en-US" : "es-CO"
      };
    },

    buildClozeChallenge(item) {
      return {
        type: "cloze",
        id: item.id,
        level: item.level,
        topic: item.topic,
        instruction: I18N[Store.state.uiLang].promptCloze,
        sentenceBefore: item.sentenceBefore,
        sentenceAfter: item.sentenceAfter,
        correctText: item.answer,
        options: shuffle(item.options),
        hint: item.hint,
        note: item.explanation,
        speakText: `${item.sentenceBefore}${item.answer}${item.sentenceAfter}`,
        speakLang: item.lang === "en" ? "en-US" : "es-CO"
      };
    },

    buildMatchChallenge(item) {
      return {
        type: "match",
        id: item.id,
        level: item.level,
        topic: item.topic,
        instruction: I18N[Store.state.uiLang].promptMatch,
        pairs: item.pairs,
        hint: "Busca primero los sustantivos técnicos o conectores reconocibles.",
        note: item.pairs.map((p) => `${p.es} = ${p.en}`).join(" · "),
        speakText: item.pairs[0].en,
        speakLang: "en-US"
      };
    },

    renderCurrent() {
      this.answered = false;
      this.stopTimer();

      const ch = this.challenges[this.index];
      const total = this.challenges.length;

      // Topbar progress
      document.getElementById("arena-step-counter").textContent = `${this.index + 1} / ${total}`;
      document.getElementById("arena-progress-fill").style.width = `${(this.index / total) * 100}%`;
      document.getElementById("arena-score").textContent = this.score;
      document.getElementById("arena-combo").textContent = `x${this.combo}`;

      // Metadata pills
      document.getElementById("challenge-cefr").textContent = ch.level;
      const topicObj = TOPIC_LABELS[ch.topic] || { es: ch.topic, en: ch.topic };
      document.getElementById("challenge-topic").textContent = topicObj[Store.state.uiLang];

      // Reset shared panels
      document.getElementById("hint-banner").hidden = true;
      document.getElementById("feedback-panel").hidden = true;
      document.getElementById("interactive-options").hidden = true;
      document.getElementById("interactive-forge").hidden = true;
      document.getElementById("interactive-match").hidden = true;

      // Prompt display
      document.getElementById("prompt-instruction").textContent = ch.instruction;
      const promptMain = document.getElementById("prompt-main");
      const promptSub = document.getElementById("prompt-sub");
      promptSub.textContent = "";

      this.currentSpeech = { text: ch.speakText, lang: ch.speakLang };

      if (ch.type === "cloze") {
        promptMain.innerHTML = "";
        promptMain.append(
          document.createTextNode(ch.sentenceBefore),
          Object.assign(document.createElement("span"), {
            className: "cloze-blank",
            id: "cloze-blank-slot",
            textContent: "_____"
          }),
          document.createTextNode(ch.sentenceAfter)
        );
      } else if (ch.type === "match") {
        promptMain.textContent = Store.state.uiLang === "en" ? "Bilingual Pair Board" : "Tablero de Parejas";
      } else {
        promptMain.textContent = ch.promptText;
      }

      // Render interactive mode area
      if (ch.type === "duel" || ch.type === "cloze") {
        this.renderOptions(ch);
      } else if (ch.type === "forge") {
        this.renderForge(ch);
      } else if (ch.type === "match") {
        this.renderMatch(ch);
      }

      // Timer setup
      const timerPill = document.getElementById("arena-timer-pill");
      if (Store.state.timed) {
        timerPill.hidden = false;
        this.timeLeft = ch.type === "match" ? 40 : ch.type === "forge" ? 30 : 20;
        this.startTimer();
      } else {
        timerPill.hidden = true;
      }
    },

    renderOptions(ch) {
      const container = document.getElementById("interactive-options");
      container.hidden = false;
      container.innerHTML = "";

      ch.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.dataset.option = opt;

        const keyBadge = document.createElement("span");
        keyBadge.className = "option-key";
        keyBadge.textContent = String(idx + 1);

        const label = document.createElement("span");
        label.textContent = opt;

        btn.append(keyBadge, label);
        btn.addEventListener("click", () => this.handleOptionPick(opt, btn));
        container.appendChild(btn);
      });
    },

    handleOptionPick(selected, btnElement) {
      if (this.answered) return;
      this.answered = true;
      this.stopTimer();

      const ch = this.challenges[this.index];
      const isCorrect = selected === ch.correctText;

      if (ch.type === "cloze") {
        const slot = document.getElementById("cloze-blank-slot");
        if (slot) slot.textContent = ch.correctText;
      }

      const buttons = document.querySelectorAll("#interactive-options .option-btn");
      buttons.forEach((b) => {
        b.disabled = true;
        if (b.dataset.option === ch.correctText) {
          b.classList.add("correct");
        }
      });

      if (!isCorrect && btnElement) {
        btnElement.classList.add("wrong");
      }

      this.finalizeChallenge(isCorrect);
    },

    renderForge(ch) {
      const wrap = document.getElementById("interactive-forge");
      wrap.hidden = false;
      this.forgeSelectedIndices = [];
      this.forgeBankTokens = ch.bankTokens;
      document.getElementById("btn-forge-check").disabled = false;
      document.getElementById("btn-forge-clear").disabled = false;
      this.syncForgeDom();
    },

    syncForgeDom() {
      const zone = document.getElementById("forge-answer-zone");
      const bank = document.getElementById("forge-word-bank");
      const placeholderText = I18N[Store.state.uiLang].forgePlaceholder;

      zone.innerHTML = "";
      if (this.forgeSelectedIndices.length === 0) {
        const span = document.createElement("span");
        span.className = "forge-placeholder";
        span.textContent = placeholderText;
        zone.appendChild(span);
      } else {
        this.forgeSelectedIndices.forEach((bankIdx, pos) => {
          const tile = document.createElement("button");
          tile.type = "button";
          tile.className = "word-tile";
          tile.textContent = this.forgeBankTokens[bankIdx];
          tile.disabled = this.answered;
          tile.addEventListener("click", () => {
            if (this.answered) return;
            this.forgeSelectedIndices.splice(pos, 1);
            this.syncForgeDom();
          });
          zone.appendChild(tile);
        });
      }

      bank.innerHTML = "";
      this.forgeBankTokens.forEach((token, idx) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "word-tile";
        if (this.forgeSelectedIndices.includes(idx)) tile.classList.add("used");
        tile.textContent = token;
        tile.disabled = this.answered;
        tile.addEventListener("click", () => {
          if (this.answered || this.forgeSelectedIndices.includes(idx)) return;
          this.forgeSelectedIndices.push(idx);
          this.syncForgeDom();
        });
        bank.appendChild(tile);
      });
    },

    checkForge() {
      if (this.answered || this.forgeSelectedIndices.length === 0) return;
      this.answered = true;
      this.stopTimer();

      const ch = this.challenges[this.index];
      const built = this.forgeSelectedIndices.map((i) => this.forgeBankTokens[i]).join(" ");
      const isCorrect = built.trim() === ch.correctText.trim();

      document.getElementById("btn-forge-check").disabled = true;
      document.getElementById("btn-forge-clear").disabled = true;
      this.syncForgeDom();
      this.finalizeChallenge(isCorrect);
    },

    renderMatch(ch) {
      const wrap = document.getElementById("interactive-match");
      wrap.hidden = false;

      const leftCol = document.getElementById("match-col-left");
      const rightCol = document.getElementById("match-col-right");
      leftCol.innerHTML = "";
      rightCol.innerHTML = "";

      this.matchState = {
        leftSelected: null,
        rightSelected: null,
        matchedCount: 0,
        mistakes: 0
      };

      const leftItems = shuffle(ch.pairs.map((p, idx) => ({ idx, text: p.es })));
      const rightItems = shuffle(ch.pairs.map((p, idx) => ({ idx, text: p.en })));

      leftItems.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "match-card";
        btn.dataset.pairIdx = String(item.idx);
        btn.textContent = item.text;
        btn.addEventListener("click", () => this.selectMatchCard("left", btn));
        leftCol.appendChild(btn);
      });

      rightItems.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "match-card";
        btn.dataset.pairIdx = String(item.idx);
        btn.textContent = item.text;
        btn.addEventListener("click", () => this.selectMatchCard("right", btn));
        rightCol.appendChild(btn);
      });
    },

    selectMatchCard(side, btn) {
      if (this.answered || btn.classList.contains("matched")) return;

      const key = side === "left" ? "leftSelected" : "rightSelected";
      const prev = this.matchState[key];
      if (prev) prev.classList.remove("selected");

      this.matchState[key] = btn;
      btn.classList.add("selected");

      const { leftSelected, rightSelected } = this.matchState;
      if (!leftSelected || !rightSelected) return;

      const isPair = leftSelected.dataset.pairIdx === rightSelected.dataset.pairIdx;
      const ch = this.challenges[this.index];

      if (isPair) {
        leftSelected.classList.remove("selected");
        rightSelected.classList.remove("selected");
        leftSelected.classList.add("matched");
        rightSelected.classList.add("matched");
        leftSelected.disabled = true;
        rightSelected.disabled = true;

        AudioEngine.correct();
        AudioEngine.speak(rightSelected.textContent, "en-US", 1.0);

        this.matchState.leftSelected = null;
        this.matchState.rightSelected = null;
        this.matchState.matchedCount += 1;

        if (this.matchState.matchedCount === ch.pairs.length) {
          this.answered = true;
          this.stopTimer();
          this.finalizeChallenge(this.matchState.mistakes === 0, true);
        }
      } else {
        this.matchState.mistakes += 1;
        AudioEngine.wrong();
        const l = leftSelected;
        const r = rightSelected;
        l.classList.add("mismatch");
        r.classList.add("mismatch");
        this.matchState.leftSelected = null;
        this.matchState.rightSelected = null;
        setTimeout(() => {
          l.classList.remove("selected", "mismatch");
          r.classList.remove("selected", "mismatch");
        }, 320);
      }
    },

    finalizeChallenge(isCorrect, timedOutOrBoard = false) {
      const ch = this.challenges[this.index];
      const dict = I18N[Store.state.uiLang];

      Store.state.totalAnswered += 1;

      if (isCorrect) {
        this.correctCount += 1;
        Store.state.totalCorrect += 1;
        Store.state.streak += 1;
        if (Store.state.streak > Store.state.bestStreak) {
          Store.state.bestStreak = Store.state.streak;
        }

        const baseXp = Store.state.timed ? 25 : 18;
        const gained = baseXp * this.combo;
        this.score += gained;
        this.combo = Math.min(4, this.combo + 1);
        this.maxCombo = Math.max(this.maxCombo, this.combo);

        if (!timedOutOrBoard) {
          AudioEngine.correct();
          AudioEngine.speak(ch.speakText, ch.speakLang, 1.0);
        }
      } else {
        this.combo = 1;
        Store.state.streak = 0;

        if (!timedOutOrBoard) {
          AudioEngine.wrong();
        }

        // Save missed challenge to Study Vault
        const cardPrompt = ch.type === "cloze"
          ? `${ch.sentenceBefore} ___ ${ch.sentenceAfter}`
          : ch.type === "match"
            ? "Parejas Bilingües"
            : ch.promptText;

        const added = Store.addToVault({
          id: `vault-${ch.id}`,
          prompt: cardPrompt,
          answer: ch.correctText || ch.note,
          note: ch.note,
          lang: ch.speakLang,
          speakText: ch.speakText,
          topic: ch.topic
        });
        if (added) this.savedToVault += 1;
      }

      document.getElementById("arena-score").textContent = this.score;
      document.getElementById("arena-combo").textContent = `x${this.combo}`;
      Store.save();
      UI.updateHeaderStats();

      // Feedback banner
      const panel = document.getElementById("feedback-panel");
      const icon = document.getElementById("feedback-icon");
      const title = document.getElementById("feedback-title");
      const explanation = document.getElementById("feedback-explanation");

      panel.hidden = false;
      panel.classList.remove("is-correct", "is-wrong");
      panel.classList.add(isCorrect ? "is-correct" : "is-wrong");

      icon.textContent = isCorrect ? "✅" : "📘";
      title.textContent = isCorrect
        ? dict.correctMsg
        : `${dict.wrongMsg} ${ch.correctText ? ch.correctText : ""}`;
      explanation.textContent = ch.note;

      document.getElementById("btn-next-challenge").focus();
    },

    next() {
      if (this.index + 1 < this.challenges.length) {
        this.index += 1;
        this.renderCurrent();
      } else {
        this.finishRound();
      }
    },

    finishRound() {
      this.stopTimer();
      document.getElementById("arena-progress-fill").style.width = "100%";
      document.getElementById("arena-stage").hidden = true;
      document.getElementById("arena-summary").hidden = false;

      const accuracy = Math.round((this.correctCount / this.challenges.length) * 100);
      Store.state.xp += this.score;
      Store.state.sessions += 1;
      Store.save();

      document.getElementById("sum-score").textContent = `+${this.score}`;
      document.getElementById("sum-accuracy").textContent = `${accuracy}%`;
      document.getElementById("sum-combo").textContent = `x${this.maxCombo}`;
      document.getElementById("sum-saved").textContent = String(this.savedToVault);
      document.getElementById("summary-trophy").textContent = accuracy >= 80 ? "🏆" : accuracy >= 50 ? "🌟" : "💪";

      AudioEngine.victory();
      UI.refreshAll();
    },

    startTimer() {
      const timerEl = document.getElementById("arena-timer");
      const pill = document.getElementById("arena-timer-pill");
      pill.classList.remove("danger");
      timerEl.textContent = `${this.timeLeft}s`;

      this.timerId = setInterval(() => {
        this.timeLeft -= 1;
        timerEl.textContent = `${Math.max(0, this.timeLeft)}s`;
        if (this.timeLeft <= 5) pill.classList.add("danger");

        if (this.timeLeft <= 0) {
          this.stopTimer();
          if (!this.answered) {
            this.answered = true;
            const ch = this.challenges[this.index];
            if (ch.type === "duel" || ch.type === "cloze") {
              document.querySelectorAll("#interactive-options .option-btn").forEach((b) => {
                b.disabled = true;
                if (b.dataset.option === ch.correctText) b.classList.add("correct");
              });
            } else if (ch.type === "forge") {
              document.getElementById("btn-forge-check").disabled = true;
              document.getElementById("btn-forge-clear").disabled = true;
              this.syncForgeDom();
            }
            AudioEngine.timeout();
            this.finalizeChallenge(false, true);
            document.getElementById("feedback-title").textContent = `${I18N[Store.state.uiLang].timeoutMsg} ${ch.correctText || ""}`;
          }
        }
      }, 1000);
    },

    stopTimer() {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
    }
  };

  /* =========================================================================
     7. UI CONTROLLER
     ========================================================================= */
  const UI = {
    activeView: "lobby",

    init() {
      Store.load();
      this.bindEvents();
      this.applyTheme();
      this.applyLanguage();
      this.refreshAll();
      this.showView("lobby");
    },

    bindEvents() {
      // Navigation
      document.querySelectorAll(".nav-pill").forEach((btn) => {
        btn.addEventListener("click", () => this.showView(btn.dataset.view));
      });
      document.getElementById("btn-home").addEventListener("click", () => this.showView("lobby"));

      // Theme, Sound, UI Language
      document.getElementById("btn-theme").addEventListener("click", () => {
        Store.state.theme = Store.state.theme === "light" ? "dark" : "light";
        Store.save();
        this.applyTheme();
      });

      document.getElementById("btn-sound").addEventListener("click", () => {
        Store.state.sound = !Store.state.sound;
        Store.save();
        this.updateControlIcons();
        if (Store.state.sound) {
          AudioEngine.toggleOn();
        } else {
          AudioEngine.stopSpeech();
        }
      });

      document.getElementById("btn-ui-lang").addEventListener("click", () => {
        Store.state.uiLang = Store.state.uiLang === "es" ? "en" : "es";
        Store.save();
        this.applyLanguage();
        this.refreshAll();
      });

      // Player Profile
      document.getElementById("btn-avatar").addEventListener("click", () => {
        Store.state.avatarIdx = (Store.state.avatarIdx + 1) % AVATARS.length;
        Store.save();
        this.refreshProfile();
      });

      const nameInput = document.getElementById("player-name-input");
      nameInput.addEventListener("change", () => {
        const clean = nameInput.value.trim() || "Estudiante Bolívar";
        Store.state.name = clean;
        nameInput.value = clean;
        Store.save();
        this.renderLeaderboard();
      });

      // Direction selector
      document.querySelectorAll(".dir-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          Store.state.direction = btn.dataset.dir;
          Store.save();
          this.syncFilterChips();
        });
      });

      // Level & Topic Filters
      document.querySelectorAll("#level-chips .filter-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          Store.state.levelFilter = btn.dataset.level;
          Store.save();
          this.syncFilterChips();
        });
      });

      document.querySelectorAll("#topic-chips .filter-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          Store.state.topicFilter = btn.dataset.topic;
          Store.save();
          this.syncFilterChips();
        });
      });

      // Timer toggle
      const timerToggle = document.getElementById("toggle-timer");
      timerToggle.addEventListener("change", () => {
        Store.state.timed = timerToggle.checked;
        Store.save();
      });

      // Start Mode Buttons
      document.querySelectorAll(".start-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => Arena.start(btn.dataset.mode));
      });

      // Arena Stage Controls
      document.getElementById("btn-exit-arena").addEventListener("click", () => {
        Arena.stopTimer();
        this.showView("lobby");
      });

      document.getElementById("btn-speak").addEventListener("click", () => {
        AudioEngine.speak(Arena.currentSpeech.text, Arena.currentSpeech.lang, 1.0);
      });

      document.getElementById("btn-speak-slow").addEventListener("click", () => {
        AudioEngine.speak(Arena.currentSpeech.text, Arena.currentSpeech.lang, 0.75);
      });

      document.getElementById("btn-hint").addEventListener("click", () => {
        const ch = Arena.challenges[Arena.index];
        if (!ch) return;
        document.getElementById("hint-text").textContent = ch.hint;
        document.getElementById("hint-banner").hidden = false;
      });

      document.getElementById("btn-forge-clear").addEventListener("click", () => {
        if (Arena.answered) return;
        Arena.forgeSelectedIndices = [];
        Arena.syncForgeDom();
      });

      document.getElementById("btn-forge-check").addEventListener("click", () => Arena.checkForge());
      document.getElementById("btn-next-challenge").addEventListener("click", () => Arena.next());

      // Summary Buttons
      document.getElementById("btn-play-again").addEventListener("click", () => Arena.start(Arena.mode));
      document.getElementById("btn-go-vault").addEventListener("click", () => this.showView("vault"));
      document.getElementById("btn-back-lobby").addEventListener("click", () => this.showView("lobby"));

      // Vault Buttons
      document.getElementById("btn-add-starter-cards").addEventListener("click", () => {
        STARTER_VAULT_CARDS.forEach((card) => Store.addToVault(card));
        this.renderVault();
        this.updateHeaderStats();
      });

      document.getElementById("btn-clear-mastered").addEventListener("click", () => {
        Store.state.vault = Store.state.vault.filter((c) => !c.mastered);
        Store.save();
        this.renderVault();
        this.updateHeaderStats();
      });

      // Reset Progress
      document.getElementById("btn-reset-progress").addEventListener("click", () => {
        const msg = Store.state.uiLang === "en"
          ? "Reset all XP, streaks, and your Study Vault?"
          : "¿Reiniciar todo tu XP, rachas y Bitácora de Repaso?";
        if (window.confirm(msg)) {
          Store.reset();
          this.refreshAll();
        }
      });

      // Keyboard Shortcuts inside Arena
      document.addEventListener("keydown", (e) => {
        if (this.activeView !== "arena") return;
        if (e.target.tagName === "INPUT") return;

        const key = e.key.toLowerCase();
        if (["1", "2", "3", "4"].includes(key) && !Arena.answered) {
          const btns = document.querySelectorAll("#interactive-options .option-btn");
          const target = btns[Number(key) - 1];
          if (target) target.click();
        } else if (key === "r") {
          AudioEngine.speak(Arena.currentSpeech.text, Arena.currentSpeech.lang, 1.0);
        } else if (key === "h") {
          document.getElementById("btn-hint").click();
        } else if (key === "enter" && Arena.answered) {
          e.preventDefault();
          Arena.next();
        }
      });
    },

    showView(viewName) {
      if (this.activeView === "arena" && viewName !== "arena") {
        Arena.stopTimer();
      }
      this.activeView = viewName;

      document.querySelectorAll(".view").forEach((v) => {
        v.hidden = v.id !== `view-${viewName}`;
        v.classList.toggle("active", v.id === `view-${viewName}`);
      });

      document.querySelectorAll(".nav-pill").forEach((pill) => {
        pill.classList.toggle("active", pill.dataset.view === viewName);
      });

      if (viewName === "vault") this.renderVault();
      if (viewName === "leaderboard") this.renderLeaderboard();
    },

    applyTheme() {
      document.documentElement.setAttribute("data-theme", Store.state.theme);
      document.getElementById("theme-icon").textContent = Store.state.theme === "dark" ? "☀️" : "🌙";
    },

    applyLanguage() {
      const lang = Store.state.uiLang;
      document.documentElement.lang = lang;
      document.getElementById("ui-lang-label").textContent = lang.toUpperCase();
      const dict = I18N[lang];
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });
    },

    updateControlIcons() {
      const btn = document.getElementById("btn-sound");
      const dict = I18N[Store.state.uiLang];
      const enabled = Boolean(Store.state.sound);
      document.getElementById("sound-icon").textContent = enabled ? "🔊" : "🔇";
      document.getElementById("sound-state-label").textContent = enabled ? "ON" : "OFF";
      btn.classList.toggle("is-muted", !enabled);
      btn.setAttribute("aria-pressed", String(enabled));
      btn.setAttribute("aria-label", enabled ? dict.soundOnAria : dict.soundOffAria);
      btn.setAttribute("title", enabled ? dict.soundOnTitle : dict.soundOffTitle);
    },

    updateHeaderStats() {
      document.getElementById("hud-xp").textContent = Store.state.xp;
      document.getElementById("hud-streak").textContent = Store.state.streak;
      const pendingVault = Store.state.vault.filter((c) => !c.mastered).length;
      document.getElementById("vault-badge").textContent = pendingVault;
    },

    refreshProfile() {
      const s = Store.state;
      const rank = Store.getRankInfo(s.xp);
      document.getElementById("player-avatar").textContent = AVATARS[s.avatarIdx] || AVATARS[0];
      document.getElementById("player-name-input").value = s.name;
      document.getElementById("player-rank").textContent = rank.title;
      document.getElementById("player-level").textContent = `${s.uiLang === "en" ? "Level" : "Nivel"} ${rank.level}`;

      const span = Math.max(1, rank.nextFloor - rank.currentFloor);
      const pct = rank.nextFloor === rank.currentFloor
        ? 100
        : Math.min(100, Math.round(((s.xp - rank.currentFloor) / span) * 100));

      document.getElementById("xp-progress-text").textContent =
        rank.nextFloor === rank.currentFloor ? `${s.xp} XP (MAX)` : `${s.xp} / ${rank.nextFloor} XP`;
      document.getElementById("xp-progress-fill").style.width = `${pct}%`;
      document.getElementById("xp-progressbar").setAttribute("aria-valuenow", String(pct));

      const acc = s.totalAnswered > 0 ? Math.round((s.totalCorrect / s.totalAnswered) * 100) : 0;
      document.getElementById("stat-accuracy").textContent = `${acc}%`;
      document.getElementById("stat-rounds").textContent = s.sessions;
      document.getElementById("stat-best-streak").textContent = s.bestStreak;
    },

    syncFilterChips() {
      const s = Store.state;
      document.querySelectorAll(".dir-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.dir === s.direction);
      });
      document.querySelectorAll("#level-chips .filter-chip").forEach((b) => {
        b.classList.toggle("active", b.dataset.level === s.levelFilter);
      });
      document.querySelectorAll("#topic-chips .filter-chip").forEach((b) => {
        b.classList.toggle("active", b.dataset.topic === s.topicFilter);
      });
      document.getElementById("toggle-timer").checked = s.timed;
    },

    renderVault() {
      const grid = document.getElementById("vault-grid");
      const empty = document.getElementById("vault-empty");
      grid.innerHTML = "";

      if (Store.state.vault.length === 0) {
        empty.hidden = false;
        return;
      }
      empty.hidden = true;

      Store.state.vault.forEach((card) => {
        const el = document.createElement("article");
        el.className = `card flashcard${card.mastered ? " mastered" : ""}`;

        const top = document.createElement("div");
        top.className = "fc-top";

        const topicTag = document.createElement("span");
        topicTag.className = "topic-pill";
        const tObj = TOPIC_LABELS[card.topic] || { es: "General", en: "General" };
        topicTag.textContent = tObj[Store.state.uiLang];

        const speakBtn = document.createElement("button");
        speakBtn.type = "button";
        speakBtn.className = "tool-btn";
        speakBtn.textContent = "🔊";
        speakBtn.setAttribute("aria-label", "Escuchar tarjeta");
        speakBtn.addEventListener("click", () => {
          AudioEngine.speak(card.speakText || card.answer, card.lang || "en-US", 1.0);
        });

        top.append(topicTag, speakBtn);

        const body = document.createElement("div");
        const term = document.createElement("h3");
        term.className = "fc-term";
        term.textContent = card.prompt;

        const ans = document.createElement("p");
        ans.className = "fc-translation";
        ans.textContent = card.answer;

        const note = document.createElement("p");
        note.className = "fc-note";
        note.textContent = card.note;

        body.append(term, ans, note);

        const actions = document.createElement("div");
        actions.className = "fc-actions";

        const masterBtn = document.createElement("button");
        masterBtn.type = "button";
        masterBtn.className = card.mastered ? "btn-primary" : "btn-secondary";
        masterBtn.textContent = card.mastered
          ? I18N[Store.state.uiLang].masteredBtn
          : I18N[Store.state.uiLang].markMasteredBtn;
        masterBtn.addEventListener("click", () => {
          card.mastered = !card.mastered;
          Store.save();
          this.renderVault();
          this.updateHeaderStats();
        });

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn-ghost";
        delBtn.textContent = "🗑️";
        delBtn.setAttribute("aria-label", "Eliminar tarjeta");
        delBtn.addEventListener("click", () => {
          Store.state.vault = Store.state.vault.filter((c) => c.id !== card.id);
          Store.save();
          this.renderVault();
          this.updateHeaderStats();
        });

        actions.append(masterBtn, delBtn);
        el.append(top, body, actions);
        grid.appendChild(el);
      });
    },

    renderLeaderboard() {
      const tbody = document.getElementById("leaderboard-body");
      tbody.innerHTML = "";

      const s = Store.state;
      const playerAcc = s.totalAnswered > 0 ? Math.round((s.totalCorrect / s.totalAnswered) * 100) : 0;

      const rows = [
        ...BENCHMARK_PEERS.map((p) => ({ ...p, isPlayer: false })),
        {
          name: s.name,
          avatar: AVATARS[s.avatarIdx] || AVATARS[0],
          xp: s.xp,
          accuracy: playerAcc,
          isPlayer: true
        }
      ].sort((a, b) => b.xp - a.xp);

      rows.forEach((row, idx) => {
        const tr = document.createElement("tr");
        if (row.isPlayer) tr.className = "is-player";

        const rankCell = document.createElement("td");
        rankCell.textContent = idx === 0 ? "🥇 1" : idx === 1 ? "🥈 2" : idx === 2 ? "🥉 3" : String(idx + 1);

        const learnerCell = document.createElement("td");
        const wrap = document.createElement("div");
        wrap.className = "learner-cell";
        const av = document.createElement("span");
        av.textContent = row.avatar;
        const nm = document.createElement("span");
        nm.textContent = row.isPlayer ? `${row.name} (${s.uiLang === "en" ? "You" : "Tú"})` : row.name;
        wrap.append(av, nm);
        learnerCell.appendChild(wrap);

        const titleCell = document.createElement("td");
        titleCell.textContent = Store.getRankInfo(row.xp).title;

        const accCell = document.createElement("td");
        accCell.textContent = `${row.accuracy}%`;

        const xpCell = document.createElement("td");
        xpCell.textContent = `${row.xp} XP`;

        tr.append(rankCell, learnerCell, titleCell, accCell, xpCell);
        tbody.appendChild(tr);
      });
    },

    refreshAll() {
      this.updateControlIcons();
      this.updateHeaderStats();
      this.refreshProfile();
      this.syncFilterChips();
      this.renderVault();
      this.renderLeaderboard();
    }
  };

  document.addEventListener("DOMContentLoaded", () => UI.init());
})();
