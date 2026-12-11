// Curso completo de Inglés desde cero (30 Días / 5 Módulos • MCER A0–A2)
window.COURSE_DATA = [
  // ==================== MÓDULO 1: PRIMEROS PASOS (Días 1-6) ====================
  {
    day: 1,
    module: 1,
    moduleName: "Módulo 1: Primeros Pasos (A0–A1)",
    level: "A1",
    title: "Saludos, Presentaciones y Verbo 'To Be'",
    objective: "Saludar en distintos momentos del día, decir tu nombre y construir tus primeras oraciones con el verbo ser/estar (to be).",
    grammarTitle: "El Verbo 'To Be' (Ser / Estar) en Afirmativo",
    grammarExplanation: `
      <p>En inglés, el verbo <strong>to be</strong> significa tanto <em>ser</em> como <em>estar</em>. Siempre debes escribir el pronombre (en inglés nunca se omite el sujeto).</p>
      <ul>
        <li><strong>I am</strong> (I'm) — Yo soy / Yo estoy</li>
        <li><strong>You are</strong> (You're) — Tú eres / Ustedes son</li>
        <li><strong>He is / She is / It is</strong> (He's / She's / It's) — Él es / Ella es / Eso es</li>
        <li><strong>We are / They are</strong> (We're / They're) — Nosotros somos / Ellos son</li>
      </ul>`,
    pitfall: "Error típico: decir 'Am Carlos' omitiendo el pronombre. En inglés SIEMPRE debes decir 'I am Carlos' o 'I'm Carlos'.",
    vocab: [
      { en: "Hello / Hi", pron: "je-lóu / jai", es: "Hola", exEn: "Hello! Nice to meet you.", exEs: "¡Hola! Mucho gusto." },
      { en: "Good morning", pron: "gud mór-ning", es: "Buenos días", exEn: "Good morning, everyone.", exEs: "Buenos días a todos." },
      { en: "Good afternoon", pron: "gud áf-ter-nun", es: "Buenas tardes", exEn: "Good afternoon, Mr. Smith.", exEs: "Buenas tardes, Sr. Smith." },
      { en: "Good evening", pron: "gud ív-ning", es: "Buenas noches (al llegar)", exEn: "Good evening! Welcome.", exEs: "¡Buenas noches! Bienvenido." },
      { en: "Nice to meet you", pron: "nais tu mit iu", es: "Mucho gusto", exEn: "I'm Ana. Nice to meet you.", exEs: "Soy Ana. Mucho gusto." },
      { en: "My name is...", pron: "mai neim is", es: "Mi nombre es...", exEn: "My name is Carlos.", exEs: "Mi nombre es Carlos." }
    ],
    dialogue: [
      { speaker: "Ana", en: "Good morning! My name is Ana.", es: "¡Buenos días! Mi nombre es Ana." },
      { speaker: "Mark", en: "Hi Ana! I am Mark. Nice to meet you.", es: "¡Hola Ana! Soy Mark. Mucho gusto." },
      { speaker: "Ana", en: "Nice to meet you too, Mark!", es: "¡Mucho gusto también, Mark!" }
    ],
    cloze: [
      { promptEs: "Yo soy estudiante.", sentenceWithBlank: "I ___ a student.", answer: "am", hint: "Verbo to be para 'I'" },
      { promptEs: "Mi nombre es Luis.", sentenceWithBlank: "My ___ is Luis.", answer: "name", hint: "Nombre en inglés" },
      { promptEs: "Ella es mi amiga.", sentenceWithBlank: "She ___ my friend.", answer: "is", hint: "Verbo to be para 'She'" }
    ],
    builder: [
      { promptEs: "Mucho gusto en conocerte.", sentence: "Nice to meet you" },
      { promptEs: "Mi nombre es Ana.", sentence: "My name is Ana" }
    ]
  },
  {
    day: 2,
    module: 1,
    moduleName: "Módulo 1: Primeros Pasos (A0–A1)",
    level: "A1",
    title: "Países, Nacionalidades y 'To Be' Negativo",
    objective: "Decir de dónde eres, preguntar la procedencia de alguien y negar oraciones con 'to be'.",
    grammarTitle: "Negación y Preguntas con 'To Be'",
    grammarExplanation: `
      <p>Para negar, simplemente agrega <strong>not</strong> después de <em>am / is / are</em>. Para preguntar, invierte el orden y pon el verbo al principio.</p>
      <ul>
        <li><strong>Negativo:</strong> I am not (I'm not) / She is not (She isn't) / They are not (They aren't).</li>
        <li><strong>Pregunta:</strong> <em>Are you from Colombia?</em> → Yes, I am. / No, I'm not.</li>
        <li><strong>Origen:</strong> Usa siempre <strong>from</strong> para países: <em>I am from Mexico.</em></li>
      </ul>`,
    pitfall: "En inglés, los países y las nacionalidades SIEMPRE se escriben con mayúscula inicial: 'Spanish', 'Colombian', 'American' (nunca en minúscula).",
    vocab: [
      { en: "Where are you from?", pron: "wer ar iu from", es: "¿De dónde eres?", exEn: "Where are you from?", exEs: "¿De dónde eres?" },
      { en: "Country", pron: "kán-tri", es: "País", exEn: "It is a beautiful country.", exEs: "Es un país hermoso." },
      { en: "City", pron: "sí-ti", es: "Ciudad", exEn: "Bogota is a big city.", exEs: "Bogotá es una ciudad grande." },
      { en: "Colombian", pron: "ko-lóm-bian", es: "Colombiano/a", exEn: "I am Colombian.", exEs: "Soy colombiano." },
      { en: "Mexican", pron: "mék-si-kan", es: "Mexicano/a", exEn: "She is Mexican.", exEs: "Ella es mexicana." },
      { en: "American", pron: "a-mé-ri-kan", es: "Estadounidense", exEn: "He isn't American.", exEs: "Él no es estadounidense." }
    ],
    dialogue: [
      { speaker: "Sara", en: "Where are you from, David?", es: "¿De dónde eres, David?" },
      { speaker: "David", en: "I'm from Colombia. Are you from Spain?", es: "Soy de Colombia. ¿Eres de España?" },
      { speaker: "Sara", en: "No, I'm not. I'm from Argentina.", es: "No, no lo soy. Soy de Argentina." }
    ],
    cloze: [
      { promptEs: "¿De dónde eres?", sentenceWithBlank: "Where are you ___?", answer: "from", hint: "Preposición de origen" },
      { promptEs: "Él no es de Perú.", sentenceWithBlank: "He ___ not from Peru.", answer: "is", hint: "Verbo to be para 'He'" },
      { promptEs: "¿Eres mexicano?", sentenceWithBlank: "___ you Mexican?", answer: "Are", hint: "Pregunta con 'you'" }
    ],
    builder: [
      { promptEs: "¿De dónde eres tú?", sentence: "Where are you from" },
      { promptEs: "Yo soy de Colombia.", sentence: "I am from Colombia" }
    ]
  },
  {
    day: 3,
    module: 1,
    moduleName: "Módulo 1: Primeros Pasos (A0–A1)",
    level: "A1",
    title: "El Alfabeto, Deletreo y Correo Electrónico",
    objective: "Pronunciar las vocales clave del alfabeto inglés y deletrear tu nombre o correo electrónico sin confusiones.",
    grammarTitle: "Las 5 Vocales Engañosas y Cómo Deletrear",
    grammarExplanation: `
      <p>El mayor reto del alfabeto en inglés son las vocales, porque suenan muy distinto al español:</p>
      <ul>
        <li><strong>A</strong> = /ei/ &nbsp;|&nbsp; <strong>E</strong> = /i/ &nbsp;|&nbsp; <strong>I</strong> = /ai/ &nbsp;|&nbsp; <strong>O</strong> = /ou/ &nbsp;|&nbsp; <strong>U</strong> = /iu/</li>
        <li>Para correos electrónicos: <strong>@</strong> se dice <em>"at"</em>, el punto <strong>.</strong> se dice <em>"dot"</em>, y el guion bajo <strong>_</strong> es <em>"underscore"</em>.</li>
        <li>Pregunta clave: <em>How do you spell that?</em> (¿Cómo se deletrea eso?)</li>
      </ul>`,
    pitfall: "Cuidado con confundir 'E' (se pronuncia /i/) con 'I' (se pronuncia /ai/), y 'G' (/yi/) con 'J' (/yei/).",
    vocab: [
      { en: "How do you spell...?", pron: "jau du iu spel", es: "¿Cómo se deletrea...?", exEn: "How do you spell your last name?", exEs: "¿Cómo se deletrea tu apellido?" },
      { en: "First name", pron: "ferst neim", es: "Primer nombre", exEn: "My first name is Laura.", exEs: "Mi primer nombre es Laura." },
      { en: "Last name", pron: "last neim", es: "Apellido", exEn: "What is your last name?", exEs: "¿Cuál es tu apellido?" },
      { en: "Email address", pron: "í-meil á-dres", es: "Correo electrónico", exEn: "My email address is info@mail.com.", exEs: "Mi correo es info@mail.com." },
      { en: "Dot / At", pron: "dot / at", es: "Punto / Arroba", exEn: "It is juan at gmail dot com.", exEs: "Es juan arroba gmail punto com." },
      { en: "Please repeat", pron: "plis ri-pít", es: "Por favor repite", exEn: "Sorry, please repeat that.", exEs: "Disculpa, por favor repite eso." }
    ],
    dialogue: [
      { speaker: "Recepcionista", en: "What is your last name, please?", es: "¿Cuál es su apellido, por favor?" },
      { speaker: "Cliente", en: "It's Ramirez. R-A-M-I-R-E-Z.", es: "Es Ramírez. R-A-M-I-R-E-Z." },
      { speaker: "Recepcionista", en: "Thank you! And your email address?", es: "¡Gracias! ¿Y su correo electrónico?" }
    ],
    cloze: [
      { promptEs: "¿Cómo se deletrea tu nombre?", sentenceWithBlank: "How do you ___ your name?", answer: "spell", hint: "Verbo deletrear" },
      { promptEs: "Por favor repite.", sentenceWithBlank: "___ repeat.", answer: "Please", hint: "Por favor" }
    ],
    builder: [
      { promptEs: "¿Cuál es tu apellido?", sentence: "What is your last name" },
      { promptEs: "¿Cómo se deletrea eso?", sentence: "How do you spell that" }
    ]
  },
  {
    day: 4,
    module: 1,
    moduleName: "Módulo 1: Primeros Pasos (A0–A1)",
    level: "A1",
    title: "Números (0–100), Edad y Teléfono",
    objective: "Contar del 0 al 100, decir tu edad correctamente en inglés y compartir números de teléfono.",
    grammarTitle: "Números Clave y Cómo Decir la Edad",
    grammarExplanation: `
      <p>En inglés, la edad NO se "tiene" (<em>have</em>), sino que se "es" (<strong>to be</strong>):</p>
      <ul>
        <li><strong>Correcto:</strong> <em>I am 28 years old.</em> (Tengo 28 años).</li>
        <li><strong>Del 13 al 19:</strong> terminan en <strong>-teen</strong> (<em>thirteen, fourteen, fifteen...</em>) con énfasis al final.</li>
        <li><strong>Decenas (20–90):</strong> terminan en <strong>-ty</strong> (<em>twenty, thirty, forty, fifty...</em>) con énfasis al inicio.</li>
        <li>En números de teléfono, el <strong>0</strong> suele decirse <em>"oh"</em> (/ou/) o <em>"zero"</em>.</li>
      </ul>`,
    pitfall: "¡Clásico error! NUNCA digas 'I have 25 years'. Di siempre 'I am 25 years old' o simplemente 'I'm 25'.",
    vocab: [
      { en: "How old are you?", pron: "jau ould ar iu", es: "¿Cuántos años tienes?", exEn: "How old are you?", exEs: "¿Cuántos años tienes?" },
      { en: "Years old", pron: "iírs ould", es: "Años de edad", exEn: "She is thirty years old.", exEs: "Ella tiene treinta años." },
      { en: "Phone number", pron: "foun nám-ber", es: "Número de teléfono", exEn: "What's your phone number?", exEs: "¿Cuál es tu número de teléfono?" },
      { en: "Fifteen / Fifty", pron: "fif-tín / fíf-ti", es: "Quince / Cincuenta", exEn: "It costs fifty dollars.", exEs: "Cuesta cincuenta dólares." },
      { en: "Twenty-five", pron: "tuén-ti faiv", es: "Veinticinco", exEn: "I am twenty-five.", exEs: "Tengo veinticinco." },
      { en: "One hundred", pron: "uan ján-dred", es: "Cien", exEn: "One hundred percent!", exEs: "¡Cien por ciento!" }
    ],
    dialogue: [
      { speaker: "Tom", en: "How old are you, Sofia?", es: "¿Cuántos años tienes, Sofía?" },
      { speaker: "Sofia", en: "I am twenty-six years old. What about you?", es: "Tengo veintiséis años. ¿Y tú?" },
      { speaker: "Tom", en: "I'm thirty. Can I have your phone number?", es: "Tengo treinta. ¿Me das tu número de teléfono?" }
    ],
    cloze: [
      { promptEs: "Tengo 20 años.", sentenceWithBlank: "I ___ twenty years old.", answer: "am", hint: "Verbo to be (¡no uses have!)" },
      { promptEs: "¿Cuántos años tienes?", sentenceWithBlank: "How ___ are you?", answer: "old", hint: "Palabra para edad" }
    ],
    builder: [
      { promptEs: "¿Cuántos años tienes?", sentence: "How old are you" },
      { promptEs: "¿Cuál es tu número de teléfono?", sentence: "What is your phone number" }
    ]
  },
  {
    day: 5,
    module: 1,
    moduleName: "Módulo 1: Primeros Pasos (A0–A1)",
    level: "A1",
    title: "Artículos (A / An / The) y Profesiones",
    objective: "Hablar de profesiones y usar correctamente los artículos 'a', 'an' y 'the'.",
    grammarTitle: "Uso de A, An y The",
    grammarExplanation: `
      <p>En inglés, siempre usamos <strong>a</strong> o <strong>an</strong> antes de una profesión en singular:</p>
      <ul>
        <li><strong>a</strong> antes de sonido consonante: <em>a doctor, a teacher, a university</em> (suena /iu/).</li>
        <li><strong>an</strong> antes de sonido vocal: <em>an engineer, an actor, an hour</em> (la h es muda).</li>
        <li><strong>the</strong> = el, la, los, las (para cosas específicas: <em>the sun, the boss</em>).</li>
      </ul>`,
    pitfall: "En español decimos 'Soy ingeniero' (sin artículo). En inglés es obligatorio ponerlo: 'I am AN engineer'.",
    vocab: [
      { en: "Teacher", pron: "tí-cher", es: "Profesor/a", exEn: "My sister is a teacher.", exEs: "Mi hermana es profesora." },
      { en: "Engineer", pron: "en-yi-nír", es: "Ingeniero/a", exEn: "He is an engineer.", exEs: "Él es ingeniero." },
      { en: "Doctor / Nurse", pron: "dók-tor / ners", es: "Médico / Enfermero/a", exEn: "She is a great doctor.", exEs: "Ella es una gran médica." },
      { en: "Developer", pron: "di-vé-lo-per", es: "Desarrollador/a", exEn: "I am a software developer.", exEs: "Soy desarrollador de software." },
      { en: "Student", pron: "stiú-dent", es: "Estudiante", exEn: "We are English students.", exEs: "Somos estudiantes de inglés." },
      { en: "Job / Work", pron: "yob / uérk", es: "Empleo / Trabajo", exEn: "I love my job.", exEs: "Amo mi trabajo." }
    ],
    dialogue: [
      { speaker: "Alex", en: "What is your job, Elena?", es: "¿Cuál es tu trabajo, Elena?" },
      { speaker: "Elena", en: "I'm an architect. Are you a student?", es: "Soy arquitecta. ¿Eres estudiante?" },
      { speaker: "Alex", en: "No, I'm a teacher.", es: "No, soy profesor." }
    ],
    cloze: [
      { promptEs: "Soy ingeniero.", sentenceWithBlank: "I am ___ engineer.", answer: "an", hint: "Artículo antes de vocal" },
      { promptEs: "Ella es profesora.", sentenceWithBlank: "She is ___ teacher.", answer: "a", hint: "Artículo antes de consonante" }
    ],
    builder: [
      { promptEs: "Él es un gran médico.", sentence: "He is a great doctor" },
      { promptEs: "Yo amo mi trabajo.", sentence: "I love my job" }
    ]
  },
  {
    day: 6,
    module: 1,
    moduleName: "Módulo 1: Primeros Pasos (A0–A1)",
    level: "A1",
    title: "Preguntas Clave (Wh- Questions) y Frases de Supervivencia",
    objective: "Hacer preguntas esenciales (Qué, Quién, Dónde, Cuándo, Por qué, Cómo) y pedir ayuda cuando no entiendes.",
    grammarTitle: "Las 6 Palabras Pregunta (Wh- Questions)",
    grammarExplanation: `
      <ul>
        <li><strong>What</strong> (¿Qué? / ¿Cuál?) — <em>What is this?</em></li>
        <li><strong>Who</strong> (¿Quién?) — <em>Who is she?</em></li>
        <li><strong>Where</strong> (¿Dónde?) — <em>Where is the bathroom?</em></li>
        <li><strong>When</strong> (¿Cuándo?) — <em>When is the class?</em></li>
        <li><strong>Why</strong> (¿Por qué?) — <em>Why are you happy?</em> (Se responde con <strong>Because</strong> = porque).</li>
        <li><strong>How</strong> (¿Cómo?) — <em>How are you?</em></li>
      </ul>`,
    pitfall: "No confundas 'Why' (¿por qué? en pregunta) con 'Because' (porque en respuesta).",
    vocab: [
      { en: "I don't understand", pron: "ai dont an-der-stánd", es: "No entiendo", exEn: "Sorry, I don't understand.", exEs: "Lo siento, no entiendo." },
      { en: "More slowly, please", pron: "mor slóu-li plis", es: "Más despacio, por favor", exEn: "Can you speak more slowly, please?", exEs: "¿Puedes hablar más despacio, por favor?" },
      { en: "Thank you very much", pron: "zenk iu vé-ri mach", es: "Muchas gracias", exEn: "Thank you very much for your help.", exEs: "Muchas gracias por tu ayuda." },
      { en: "You're welcome", pron: "ior uél-kom", es: "De nada", exEn: "Thanks! — You're welcome.", exEs: "¡Gracias! — De nada." },
      { en: "Excuse me", pron: "eks-kiús mi", es: "Disculpe / Con permiso", exEn: "Excuse me, where is the exit?", exEs: "Disculpe, ¿dónde está la salida?" },
      { en: "Because", pron: "bi-kós", es: "Porque (respuesta)", exEn: "Because I want to learn English.", exEs: "Porque quiero aprender inglés." }
    ],
    dialogue: [
      { speaker: "Turista", en: "Excuse me, where is the station?", es: "Disculpe, ¿dónde está la estación?" },
      { speaker: "Local", en: "It's right next to the hotel.", es: "Está justo al lado del hotel." },
      { speaker: "Turista", en: "Thank you very much!", es: "¡Muchas gracias!" }
    ],
    cloze: [
      { promptEs: "¿Dónde está el baño?", sentenceWithBlank: "___ is the bathroom?", answer: "Where", hint: "Palabra pregunta para lugar" },
      { promptEs: "Disculpe, no entiendo.", sentenceWithBlank: "Excuse me, I don't ___.", answer: "understand", hint: "Verbo entender" }
    ],
    builder: [
      { promptEs: "Disculpe, ¿dónde está la salida?", sentence: "Excuse me where is the exit" },
      { promptEs: "Muchas gracias por tu ayuda.", sentence: "Thank you very much for your help" }
    ]
  },

  // ==================== MÓDULO 2: MI MUNDO Y FAMILIA (Días 7-12) ====================
  {
    day: 7,
    module: 2,
    moduleName: "Módulo 2: Mi Mundo y Familia (A1)",
    level: "A1",
    title: "La Familia y Adjetivos Posesivos",
    objective: "Presentar a tu familia y expresar pertenencia usando my, your, his, her, our, their.",
    grammarTitle: "Adjetivos Posesivos",
    grammarExplanation: `
      <p>A diferencia del español (donde "su" sirve para él, ella y ellos), en inglés debes distinguir el género y número del dueño:</p>
      <ul>
        <li><strong>my</strong> (mi/mis) — <em>my brother</em></li>
        <li><strong>your</strong> (tu/tus) — <em>your family</em></li>
        <li><strong>his</strong> (su de él) — <em>his mother</em></li>
        <li><strong>her</strong> (su de ella) — <em>her father</em></li>
        <li><strong>our</strong> (nuestro/a) — <em>our house</em></li>
        <li><strong>their</strong> (su de ellos) — <em>their children</em></li>
      </ul>`,
    pitfall: "Nunca pluralices los posesivos: se dice 'my brothers' (NO 'mys brothers'). Además, 'parents' significa PADRES (papá y mamá), no parientes ('relatives').",
    vocab: [
      { en: "Mother / Mom", pron: "má-der / mam", es: "Madre / Mamá", exEn: "My mother is very kind.", exEs: "Mi madre es muy amable." },
      { en: "Father / Dad", pron: "fá-der / dad", es: "Padre / Papá", exEn: "His father works in a bank.", exEs: "Su padre trabaja en un banco." },
      { en: "Brother / Sister", pron: "brá-der / sís-ter", es: "Hermano / Hermana", exEn: "Her brother is tall.", exEs: "Su hermano es alto." },
      { en: "Parents", pron: "pé-rents", es: "Padres (papá y mamá)", exEn: "My parents live in Cali.", exEs: "Mis padres viven en Cali." },
      { en: "Husband / Wife", pron: "jás-band / uaif", es: "Esposo / Esposa", exEn: "This is my wife, Clara.", exEs: "Esta es mi esposa, Clara." },
      { en: "Children / Kids", pron: "chíl-dren / kids", es: "Hijos / Niños", exEn: "They have two children.", exEs: "Ellos tienen dos hijos." }
    ],
    dialogue: [
      { speaker: "Julia", en: "Who is in this photo?", es: "¿Quién está en esta foto?" },
      { speaker: "Pedro", en: "They are my parents and my sister. Her name is Lucia.", es: "Son mis padres y mi hermana. Su nombre es Lucía." },
      { speaker: "Julia", en: "Your family is lovely!", es: "¡Tu familia es encantadora!" }
    ],
    cloze: [
      { promptEs: "Su nombre (de ella) es Lucía.", sentenceWithBlank: "___ name is Lucia.", answer: "Her", hint: "Posesivo de ella" },
      { promptEs: "Mis padres viven aquí.", sentenceWithBlank: "My ___ live here.", answer: "parents", hint: "Papá y mamá en inglés" }
    ],
    builder: [
      { promptEs: "Mi madre es muy amable.", sentence: "My mother is very kind" },
      { promptEs: "Ellos son mis padres.", sentence: "They are my parents" }
    ]
  },
  {
    day: 8,
    module: 2,
    moduleName: "Módulo 2: Mi Mundo y Familia (A1)",
    level: "A1",
    title: "Objetos Cotidianos y Demostrativos (This / That)",
    objective: "Señalar objetos cercanos y lejanos en singular y plural, y usar el posesivo con apóstrofe ('s).",
    grammarTitle: "This, That, These, Those y el Posesivo 's",
    grammarExplanation: `
      <ul>
        <li><strong>Cerca:</strong> <em>This</em> (este/esta - singular) | <em>These</em> (estos/estas - plural).</li>
        <li><strong>Lejos:</strong> <em>That</em> (ese/aquel - singular) | <em>Those</em> (esos/aquellos - plural).</li>
        <li><strong>Posesivo 's:</strong> Ponemos el dueño primero + <strong>'s</strong> + objeto: <em>Maria's phone</em> (el teléfono de María).</li>
      </ul>`,
    pitfall: "Evita decir 'the phone of Maria'. En inglés natural con personas siempre se usa 'Maria's phone'.",
    vocab: [
      { en: "Keys", pron: "kis", es: "Llaves", exEn: "These are my keys.", exEs: "Estas son mis llaves." },
      { en: "Wallet", pron: "uó-let", es: "Billetera / Cartera", exEn: "That is Carlos's wallet.", exEs: "Esa es la billetera de Carlos." },
      { en: "Phone / Laptop", pron: "foun / láp-top", es: "Teléfono / Portátil", exEn: "This laptop is new.", exEs: "Este portátil es nuevo." },
      { en: "Bag / Backpack", pron: "bag / bák-pak", es: "Bolso / Mochila", exEn: "Whose bag is this?", exEs: "¿De quién es este bolso?" },
      { en: "Glasses", pron: "glá-ses", es: "Gafas / Lentes", exEn: "Where are my glasses?", exEs: "¿Dónde están mis gafas?" },
      { en: "Watch", pron: "uoch", es: "Reloj de pulsera", exEn: "I like your watch.", exEs: "Me gusta tu reloj." }
    ],
    dialogue: [
      { speaker: "Leo", en: "Excuse me, is this your backpack?", es: "Disculpa, ¿es esta tu mochila?" },
      { speaker: "Mia", en: "No, that's John's backpack. Mine is the blue one.", es: "No, esa es la mochila de John. La mía es la azul." },
      { speaker: "Leo", en: "Oh, and are these your keys?", es: "Oh, ¿y estas son tus llaves?" }
    ],
    cloze: [
      { promptEs: "Estas son mis llaves.", sentenceWithBlank: "___ are my keys.", answer: "These", hint: "Plural cercano" },
      { promptEs: "Este es el teléfono de Ana.", sentenceWithBlank: "This is ___ phone.", answer: "Ana's", hint: "Usa el posesivo 's" }
    ],
    builder: [
      { promptEs: "Estas son mis llaves.", sentence: "These are my keys" },
      { promptEs: "Este portátil es nuevo.", sentence: "This laptop is new" }
    ]
  },
  {
    day: 9,
    module: 2,
    moduleName: "Módulo 2: Mi Mundo y Familia (A1)",
    level: "A1",
    title: "Apariencia Física y el Verbo 'Have / Has'",
    objective: "Describir cómo luce una persona (ojos, cabello, estatura) usando el verbo tener (have/has).",
    grammarTitle: "Have / Has y Orden de los Adjetivos",
    grammarExplanation: `
      <p>Para describir posesión o rasgos físicos usamos <strong>have</strong> (I, you, we, they) y <strong>has</strong> (he, she, it).</p>
      <ul>
        <li><em>I have brown eyes.</em> (Tengo ojos cafés).</li>
        <li><em>She has long black hair.</em> (Ella tiene cabello largo y negro).</li>
        <li><strong>Regla de oro:</strong> En inglés, el adjetivo va <strong>ANTES</strong> del sustantivo: <em>blue eyes</em> (NO <em>eyes blue</em>).</li>
      </ul>`,
    pitfall: "Nunca pluralices los adjetivos en inglés: se dice 'blue eyes' (NO 'blues eyes'), 'tall men' (NO 'talls men').",
    vocab: [
      { en: "Tall / Short", pron: "tol / short", es: "Alto / Bajo", exEn: "My brother is very tall.", exEs: "Mi hermano es muy alto." },
      { en: "Young / Old", pron: "iang / ould", es: "Joven / Mayor", exEn: "She looks very young.", exEs: "Ella se ve muy joven." },
      { en: "Long / Short hair", pron: "long / short jer", es: "Cabello largo / corto", exEn: "He has short hair.", exEs: "Él tiene cabello corto." },
      { en: "Brown / Blue eyes", pron: "braun / blu ais", es: "Ojos cafés / azules", exEn: "She has big brown eyes.", exEs: "Ella tiene ojos cafés grandes." },
      { en: "Beard", pron: "bírd", es: "Barba", exEn: "He has a beard.", exEs: "Él tiene barba." },
      { en: "Hair", pron: "jer", es: "Cabello / Pelo", exEn: "Her hair is curly.", exEs: "Su cabello es rizado." }
    ],
    dialogue: [
      { speaker: "Nora", en: "What does your brother look like?", es: "¿Cómo es tu hermano físicamente?" },
      { speaker: "Sam", en: "He is tall and he has short black hair and a beard.", es: "Es alto y tiene cabello negro corto y barba." }
    ],
    cloze: [
      { promptEs: "Ella tiene ojos azules.", sentenceWithBlank: "She ___ blue eyes.", answer: "has", hint: "Verbo tener para 'She'" },
      { promptEs: "Tengo una mochila nueva.", sentenceWithBlank: "I ___ a new backpack.", answer: "have", hint: "Verbo tener para 'I'" }
    ],
    builder: [
      { promptEs: "Ella tiene ojos cafés grandes.", sentence: "She has big brown eyes" },
      { promptEs: "Mi hermano es muy alto.", sentence: "My brother is very tall" }
    ]
  },
  {
    day: 10,
    module: 2,
    moduleName: "Módulo 2: Mi Mundo y Familia (A1)",
    level: "A1",
    title: "Personalidad, Emociones y Adjetivos Comunes",
    objective: "Describir la personalidad de alguien y expresar cómo te sientes hoy.",
    grammarTitle: "Adjetivos con 'To Be' y Estados de Ánimo",
    grammarExplanation: `
      <p>En inglés usamos <strong>to be</strong> para muchos estados que en español usan "tener":</p>
      <ul>
        <li><em>I am hungry</em> (Tengo hambre) | <em>I am thirsty</em> (Tengo sed).</li>
        <li><em>I am cold / hot</em> (Tengo frío / calor) | <em>I am sleepy</em> (Tengo sueño).</li>
        <li><em>I am happy / tired / excited</em> (Estoy feliz / cansado / emocionado).</li>
      </ul>`,
    pitfall: "¡Cuidado! Nunca digas 'I have hungry' ni 'I have cold'. Di siempre 'I am hungry' y 'I am cold'.",
    vocab: [
      { en: "Friendly", pron: "frénd-li", es: "Amigable", exEn: "People here are very friendly.", exEs: "La gente aquí es muy amigable." },
      { en: "Funny", pron: "fá-ni", es: "Divertido / Gracioso", exEn: "My friend is really funny.", exEs: "Mi amigo es muy gracioso." },
      { en: "Tired", pron: "tái-erd", es: "Cansado/a", exEn: "I am tired after work.", exEs: "Estoy cansado después del trabajo." },
      { en: "Hungry / Thirsty", pron: "jáng-gri / zérs-ti", es: "Hambriento / Sediento", exEn: "Are you hungry?", exEs: "¿Tienes hambre?" },
      { en: "Busy", pron: "bí-si", es: "Ocupado/a", exEn: "Today is a busy day.", exEs: "Hoy es un día ocupado." },
      { en: "Kind / Nice", pron: "kaind / nais", es: "Amable / Simpático", exEn: "Thank you, you are very kind.", exEs: "Gracias, eres muy amable." }
    ],
    dialogue: [
      { speaker: "Lina", en: "How are you today, Oscar?", es: "¿Cómo estás hoy, Óscar?" },
      { speaker: "Oscar", en: "I'm a little tired and hungry, but I'm happy!", es: "Estoy un poco cansado y con hambre, ¡pero estoy feliz!" }
    ],
    cloze: [
      { promptEs: "Tengo hambre.", sentenceWithBlank: "I am ___.", answer: "hungry", hint: "Hambriento en inglés" },
      { promptEs: "Hoy es un día ocupado.", sentenceWithBlank: "Today is a ___ day.", answer: "busy", hint: "Ocupado en inglés" }
    ],
    builder: [
      { promptEs: "Estoy cansado después del trabajo.", sentence: "I am tired after work" },
      { promptEs: "La gente aquí es muy amigable.", sentence: "People here are very friendly" }
    ]
  },
  {
    day: 11,
    module: 2,
    moduleName: "Módulo 2: Mi Mundo y Familia (A1)",
    level: "A1",
    title: "La Casa, Habitaciones y 'There is / There are'",
    objective: "Describir tu casa o apartamento diciendo qué habitaciones y muebles hay.",
    grammarTitle: "There is (Hay singular) y There are (Hay plural)",
    grammarExplanation: `
      <p>En español solo existe "hay". En inglés debes diferenciar si hablas de una sola cosa o de varias:</p>
      <ul>
        <li><strong>There is</strong> (singular): <em>There is a bed in my bedroom.</em></li>
        <li><strong>There are</strong> (plural): <em>There are two chairs in the kitchen.</em></li>
        <li><strong>Negativo:</strong> <em>There isn't a TV.</em> / <em>There aren't any windows.</em></li>
        <li><strong>Pregunta:</strong> <em>Is there a bathroom?</em> / <em>Are there two beds?</em></li>
      </ul>`,
    pitfall: "Nunca traduzcas 'hay' como 'have' (ej. 'In my house have 2 rooms' ❌). Usa siempre 'There are 2 rooms in my house' ✅.",
    vocab: [
      { en: "Kitchen", pron: "kí-chen", es: "Cocina", exEn: "The kitchen is clean.", exEs: "La cocina está limpia." },
      { en: "Bedroom", pron: "béd-rum", es: "Habitación / Dormitorio", exEn: "There are two bedrooms.", exEs: "Hay dos habitaciones." },
      { en: "Living room", pron: "lí-ving rum", es: "Sala de estar", exEn: "There is a sofa in the living room.", exEs: "Hay un sofá en la sala." },
      { en: "Bathroom", pron: "báz-rum", es: "Baño", exEn: "Is there a bathroom upstairs?", exEs: "¿Hay un baño arriba?" },
      { en: "Table / Chair", pron: "téi-bol / cher", es: "Mesa / Silla", exEn: "There are four chairs around the table.", exEs: "Hay cuatro sillas alrededor de la mesa." },
      { en: "Window / Door", pron: "uín-dou / dor", es: "Ventana / Puerta", exEn: "Please open the window.", exEs: "Por favor abre la ventana." }
    ],
    dialogue: [
      { speaker: "Agent", en: "This is the apartment. There is a big living room.", es: "Este es el apartamento. Hay una sala grande." },
      { speaker: "Client", en: "Nice! Are there two bedrooms?", es: "¡Genial! ¿Hay dos habitaciones?" },
      { speaker: "Agent", en: "Yes, there are, and there is a modern kitchen.", es: "Sí, las hay, y hay una cocina moderna." }
    ],
    cloze: [
      { promptEs: "Hay una cama en la habitación.", sentenceWithBlank: "There ___ a bed in the bedroom.", answer: "is", hint: "Singular" },
      { promptEs: "Hay dos sillas en la cocina.", sentenceWithBlank: "There ___ two chairs in the kitchen.", answer: "are", hint: "Plural" }
    ],
    builder: [
      { promptEs: "Hay una cocina moderna.", sentence: "There is a modern kitchen" },
      { promptEs: "Por favor abre la ventana.", sentence: "Please open the window" }
    ]
  },
  {
    day: 12,
    module: 2,
    moduleName: "Módulo 2: Mi Mundo y Familia (A1)",
    level: "A1",
    title: "Preposiciones de Lugar (In, On, Under, Next to)",
    objective: "Indicar exactamente dónde están ubicados los objetos o lugares.",
    grammarTitle: "Ubicando Cosas en el Espacio",
    grammarExplanation: `
      <ul>
        <li><strong>in</strong> (dentro de): <em>The keys are in my bag.</em></li>
        <li><strong>on</strong> (encima de / tocando superficie): <em>The phone is on the table.</em></li>
        <li><strong>under</strong> (debajo de): <em>The cat is under the bed.</em></li>
        <li><strong>next to</strong> (al lado de): <em>The lamp is next to the sofa.</em></li>
        <li><strong>behind / in front of / between</strong> (detrás / enfrente / entre).</li>
      </ul>`,
    pitfall: "En español usamos 'en' para todo. En inglés distingue: 'in' (adentro), 'on' (sobre una superficie) y 'at' (un punto específico como 'at home', 'at work').",
    vocab: [
      { en: "In / Inside", pron: "in / in-sáid", es: "En / Dentro de", exEn: "The milk is in the fridge.", exEs: "La leche está en la nevera." },
      { en: "On", pron: "on", es: "Sobre / Encima de", exEn: "The book is on the desk.", exEs: "El libro está sobre el escritorio." },
      { en: "Under", pron: "án-der", es: "Debajo de", exEn: "My shoes are under the bed.", exEs: "Mis zapatos están debajo de la cama." },
      { en: "Next to", pron: "nekst tu", es: "Al lado de", exEn: "Sit next to me.", exEs: "Siéntate a mi lado." },
      { en: "Behind", pron: "bi-jáind", es: "Detrás de", exEn: "The park is behind the school.", exEs: "El parque está detrás de la escuela." },
      { en: "Between", pron: "bi-tuín", es: "Entre (dos cosas)", exEn: "The bank is between the café and the pharmacy.", exEs: "El banco está entre el café y la farmacia." }
    ],
    dialogue: [
      { speaker: "Eva", en: "Where are my glasses? I can't find them!", es: "¿Dónde están mis gafas? ¡No las encuentro!" },
      { speaker: "Dan", en: "Look on the table, next to your laptop.", es: "Mira sobre la mesa, al lado de tu portátil." }
    ],
    cloze: [
      { promptEs: "El libro está sobre el escritorio.", sentenceWithBlank: "The book is ___ the desk.", answer: "on", hint: "Encima de una superficie" },
      { promptEs: "Mis zapatos están debajo de la cama.", sentenceWithBlank: "My shoes are ___ the bed.", answer: "under", hint: "Debajo de" }
    ],
    builder: [
      { promptEs: "La leche está en la nevera.", sentence: "The milk is in the fridge" },
      { promptEs: "Siéntate a mi lado.", sentence: "Sit next to me" }
    ]
  },

  // ==================== MÓDULO 3: RUTINA Y TIEMPO (Días 13-18) ====================
  {
    day: 13,
    module: 3,
    moduleName: "Módulo 3: Rutina y Tiempo (A1)",
    level: "A1",
    title: "Días de la Semana, Meses y La Hora",
    objective: "Decir la hora, hablar de fechas y usar las preposiciones de tiempo (at, on, in).",
    grammarTitle: "Preposiciones de Tiempo: AT, ON, IN",
    grammarExplanation: `
      <p>La regla de la pirámide (de lo más específico a lo más general):</p>
      <ul>
        <li><strong>AT</strong> para horas exactas y 'night': <em>at 7:00, at noon, at night.</em></li>
        <li><strong>ON</strong> para días y fechas: <em>on Monday, on my birthday, on July 4th.</em></li>
        <li><strong>IN</strong> para meses, años y partes del día: <em>in January, in 2026, in the morning.</em></li>
      </ul>`,
    pitfall: "Los días de la semana y los meses SIEMPRE van con mayúscula en inglés: Monday, Tuesday, January.",
    vocab: [
      { en: "What time is it?", pron: "uat taim is it", es: "¿Qué hora es?", exEn: "Excuse me, what time is it?", exEs: "Disculpe, ¿qué hora es?" },
      { en: "O'clock", pron: "o-klók", es: "En punto", exEn: "It is eight o'clock.", exEs: "Son las ocho en punto." },
      { en: "Monday to Friday", pron: "mán-dei tu frái-dei", es: "De lunes a viernes", exEn: "I work from Monday to Friday.", exEs: "Trabajo de lunes a viernes." },
      { en: "Weekend", pron: "uík-end", es: "Fin de semana", exEn: "See you on the weekend!", exEs: "¡Nos vemos el fin de semana!" },
      { en: "Today / Tomorrow", pron: "tu-déi / tu-mó-rou", es: "Hoy / Mañana", exEn: "The meeting is tomorrow at 10.", exEs: "La reunión es mañana a las 10." },
      { en: "Early / Late", pron: "ér-li / leit", es: "Temprano / Tarde", exEn: "I wake up early.", exEs: "Me despierto temprano." }
    ],
    dialogue: [
      { speaker: "Boss", en: "When is our meeting?", es: "¿Cuándo es nuestra reunión?" },
      { speaker: "Ana", en: "It's on Wednesday at 9 o'clock in the morning.", es: "Es el miércoles a las 9 en punto de la mañana." }
    ],
    cloze: [
      { promptEs: "La clase es el lunes.", sentenceWithBlank: "The class is ___ Monday.", answer: "on", hint: "Preposición para días" },
      { promptEs: "Nos vemos a las 8 en punto.", sentenceWithBlank: "See you ___ 8 o'clock.", answer: "at", hint: "Preposición para horas" }
    ],
    builder: [
      { promptEs: "Son las ocho en punto.", sentence: "It is eight o'clock" },
      { promptEs: "Trabajo de lunes a viernes.", sentence: "I work from Monday to Friday" }
    ]
  },
  {
    day: 14,
    module: 3,
    moduleName: "Módulo 3: Rutina y Tiempo (A1)",
    level: "A1",
    title: "Rutina Diaria y Presente Simple (I / You / We / They)",
    objective: "Describir tu rutina diaria desde que te levantas hasta que te acuestas usando el Presente Simple.",
    grammarTitle: "Presente Simple para Hábitos y Rutinas",
    grammarExplanation: `
      <p>Con <strong>I, you, we, they</strong> el verbo se queda en su forma base, ¡sin conjugaciones complicadas!</p>
      <ul>
        <li><em>I wake up at 6:30.</em> (Me despierto a las 6:30).</li>
        <li><em>We drink coffee in the morning.</em> (Tomamos café en la mañana).</li>
        <li><em>They study English every day.</em> (Ellos estudian inglés todos los días).</li>
      </ul>`,
    pitfall: "En inglés no digas 'I take breakfast'. La expresión natural es 'I have breakfast / lunch / dinner'.",
    vocab: [
      { en: "Wake up", pron: "ueik ap", es: "Despertarse", exEn: "I wake up at 6 a.m.", exEs: "Me despierto a las 6 a.m." },
      { en: "Take a shower", pron: "teik a sháu-er", es: "Ducharse / Bañarse", exEn: "I take a shower every morning.", exEs: "Me ducho cada mañana." },
      { en: "Have breakfast", pron: "jav brék-fast", es: "Desayunar", exEn: "We have breakfast together.", exEs: "Desayunamos juntos." },
      { en: "Go to work", pron: "gou tu uérk", es: "Ir al trabajo", exEn: "I go to work by bus.", exEs: "Voy al trabajo en bus." },
      { en: "Study", pron: "stá-di", es: "Estudiar", exEn: "I study English for 20 minutes.", exEs: "Estudio inglés por 20 minutos." },
      { en: "Go to sleep", pron: "gou tu slip", es: "Ir a dormir", exEn: "I go to sleep at 11 p.m.", exEs: "Me voy a dormir a las 11 p.m." }
    ],
    dialogue: [
      { speaker: "Chris", en: "What is your morning routine?", es: "¿Cuál es tu rutina de la mañana?" },
      { speaker: "Wilmar", en: "I wake up at 6, take a shower, have breakfast, and start working.", es: "Me despierto a las 6, me ducho, desayuno y empiezo a trabajar." }
    ],
    cloze: [
      { promptEs: "Desayuno a las 7.", sentenceWithBlank: "I ___ breakfast at 7.", answer: "have", hint: "Verbo natural para comidas" },
      { promptEs: "Estudio inglés todos los días.", sentenceWithBlank: "I ___ English every day.", answer: "study", hint: "Verbo estudiar" }
    ],
    builder: [
      { promptEs: "Me despierto a las seis.", sentence: "I wake up at six" },
      { promptEs: "Estudio inglés todos los días.", sentence: "I study English every day" }
    ]
  },
  {
    day: 15,
    module: 3,
    moduleName: "Módulo 3: Rutina y Tiempo (A1)",
    level: "A1",
    title: "Tercera Persona (He / She / It) y Negativos (Don't / Doesn't)",
    objective: "Hablar de la rutina de otras personas (él/ella) y decir qué cosas NO haces.",
    grammarTitle: "La Regla de la '-S' y los Auxiliares Don't / Doesn't",
    grammarExplanation: `
      <ul>
        <li><strong>Afirmativo con He/She/It:</strong> Agrega <strong>-s</strong> o <strong>-es</strong> al verbo: <em>She works, He watches TV, He goes.</em></li>
        <li><strong>Negativo con I/You/We/They:</strong> usa <strong>don't</strong> + verbo normal: <em>I don't drink soda.</em></li>
        <li><strong>Negativo con He/She/It:</strong> usa <strong>doesn't</strong> + verbo SIN 's': <em>She doesn't work on Sunday.</em></li>
      </ul>`,
    pitfall: "Cuando usas 'doesn't', el verbo principal PIERDE la 's': 'She doesn't work' ✅ (NO 'She doesn't works' ❌).",
    vocab: [
      { en: "Works", pron: "uérks", es: "Trabaja (él/ella)", exEn: "He works from home.", exEs: "Él trabaja desde casa." },
      { en: "Lives", pron: "livs", es: "Vive (él/ella)", exEn: "She lives near the park.", exEs: "Ella vive cerca del parque." },
      { en: "Watches", pron: "uó-ches", es: "Mira / Ve (TV, películas)", exEn: "He watches movies at night.", exEs: "Él ve películas en la noche." },
      { en: "Cooks", pron: "kuks", es: "Cocina (él/ella)", exEn: "My dad cooks very well.", exEs: "Mi papá cocina muy bien." },
      { en: "Doesn't like", pron: "dá-sent laik", es: "No le gusta (a él/ella)", exEn: "She doesn't like coffee.", exEs: "A ella no le gusta el café." },
      { en: "Don't know", pron: "dont nou", es: "No sé / No sabemos", exEn: "Sorry, I don't know.", exEs: "Lo siento, no sé." }
    ],
    dialogue: [
      { speaker: "Maya", en: "Does your brother live with you?", es: "¿Tu hermano vive contigo?" },
      { speaker: "Luis", en: "No, he doesn't. He lives in Medellin and works in tech.", es: "No. Él vive en Medellín y trabaja en tecnología." }
    ],
    cloze: [
      { promptEs: "Él trabaja desde casa.", sentenceWithBlank: "He ___ from home.", answer: "works", hint: "Recuerda la -s de tercera persona" },
      { promptEs: "A ella no le gusta el café.", sentenceWithBlank: "She ___ like coffee.", answer: "doesn't", hint: "Negativo para 'She'" }
    ],
    builder: [
      { promptEs: "Él trabaja desde casa.", sentence: "He works from home" },
      { promptEs: "A ella no le gusta el café.", sentence: "She doesn't like coffee" }
    ]
  },
  {
    day: 16,
    module: 3,
    moduleName: "Módulo 3: Rutina y Tiempo (A1)",
    level: "A1",
    title: "Preguntas en Presente Simple (Do / Does)",
    objective: "Hacer preguntas sobre gustos, rutinas y hábitos usando los auxiliares Do y Does.",
    grammarTitle: "Fórmula para Preguntar: (Wh-) + Do/Does + Sujeto + Verbo",
    grammarExplanation: `
      <p>En inglés, casi todas las preguntas en presente necesitan el auxiliar <strong>Do</strong> o <strong>Does</strong> al principio (no se traduce, solo anuncia que es pregunta):</p>
      <ul>
        <li><strong>Do</strong> + I/you/we/they: <em>Do you speak English?</em> → Yes, I do. / No, I don't.</li>
        <li><strong>Does</strong> + he/she/it: <em>Does she play tennis?</em> → Yes, she does.</li>
        <li>Con Wh-: <em>What do you do?</em> / <em>Where does he live?</em></li>
      </ul>`,
    pitfall: "Error muy común: 'You speak English?' (sin auxiliar). Lo correcto y profesional es 'Do you speak English?'.",
    vocab: [
      { en: "Do you speak...?", pron: "du iu spik", es: "¿Hablas...?", exEn: "Do you speak Spanish?", exEs: "¿Hablas español?" },
      { en: "Do you like...?", pron: "du iu laik", es: "¿Te gusta...?", exEn: "Do you like music?", exEs: "¿Te gusta la música?" },
      { en: "What do you do?", pron: "uat du iu du", es: "¿A qué te dedicas?", exEn: "What do you do for a living?", exEs: "¿A qué te dedicas?" },
      { en: "Need", pron: "nid", es: "Necesitar", exEn: "Do you need help?", exEs: "¿Necesitas ayuda?" },
      { en: "Want", pron: "uont", es: "Querer", exEn: "What do you want to eat?", exEs: "¿Qué quieres comer?" },
      { en: "Know", pron: "nou", es: "Saber / Conocer", exEn: "Do you know this song?", exEs: "¿Conoces esta canción?" }
    ],
    dialogue: [
      { speaker: "Emma", en: "Do you like traveling?", es: "¿Te gusta viajar?" },
      { speaker: "Mateo", en: "Yes, I do! I love visiting new cities.", es: "¡Sí! Me encanta visitar nuevas ciudades." }
    ],
    cloze: [
      { promptEs: "¿Hablas inglés?", sentenceWithBlank: "___ you speak English?", answer: "Do", hint: "Auxiliar para 'you'" },
      { promptEs: "¿Dónde vive ella?", sentenceWithBlank: "Where ___ she live?", answer: "does", hint: "Auxiliar para 'she'" }
    ],
    builder: [
      { promptEs: "¿Necesitas ayuda?", sentence: "Do you need help" },
      { promptEs: "¿Te gusta la música?", sentence: "Do you like music" }
    ]
  },
  {
    day: 17,
    module: 3,
    moduleName: "Módulo 3: Rutina y Tiempo (A1)",
    level: "A1",
    title: "Adverbios de Frecuencia (Always, Sometimes, Never)",
    objective: "Expresar con qué frecuencia haces actividades cotidianas.",
    grammarTitle: "Posición de los Adverbios de Frecuencia",
    grammarExplanation: `
      <p>Escala: <strong>Always</strong> (100%) → <strong>Usually</strong> (80%) → <strong>Often</strong> (60%) → <strong>Sometimes</strong> (40%) → <strong>Rarely</strong> (15%) → <strong>Never</strong> (0%).</p>
      <ul>
        <li>Van <strong>ANTES</strong> del verbo principal: <em>I <strong>always</strong> drink water.</em></li>
        <li>Van <strong>DESPUÉS</strong> del verbo <em>to be</em>: <em>She is <strong>never</strong> late.</em></li>
      </ul>`,
    pitfall: "Nunca uses doble negación con 'never'. Di 'I never smoke' ✅ (NO 'I don't never smoke' ❌).",
    vocab: [
      { en: "Always", pron: "ól-ueis", es: "Siempre", exEn: "I always brush my teeth.", exEs: "Siempre me cepillo los dientes." },
      { en: "Usually", pron: "iú-shua-li", es: "Usualmente", exEn: "I usually go to the gym.", exEs: "Usualmente voy al gimnasio." },
      { en: "Often", pron: "ó-fen", es: "A menudo", exEn: "We often cook at home.", exEs: "A menudo cocinamos en casa." },
      { en: "Sometimes", pron: "sám-taims", es: "A veces", exEn: "Sometimes I read before bed.", exEs: "A veces leo antes de dormir." },
      { en: "Never", pron: "né-ver", es: "Nunca", exEn: "He is never angry.", exEs: "Él nunca está enojado." },
      { en: "Every day", pron: "év-ri dei", es: "Todos los días", exEn: "Practice English every day.", exEs: "Practica inglés todos los días." }
    ],
    dialogue: [
      { speaker: "Kim", en: "How often do you exercise?", es: "¿Con qué frecuencia haces ejercicio?" },
      { speaker: "Leo", en: "I usually run three times a week, and I never skip stretching.", es: "Usualmente corro tres veces a la semana y nunca me salto el estiramiento." }
    ],
    cloze: [
      { promptEs: "Ella nunca llega tarde.", sentenceWithBlank: "She is ___ late.", answer: "never", hint: "0% de frecuencia" },
      { promptEs: "Siempre bebo agua.", sentenceWithBlank: "I ___ drink water.", answer: "always", hint: "100% de frecuencia" }
    ],
    builder: [
      { promptEs: "Practica inglés todos los días.", sentence: "Practice English every day" },
      { promptEs: "Ella nunca está enojada.", sentence: "She is never angry" }
    ]
  },
  {
    day: 18,
    module: 3,
    moduleName: "Módulo 3: Rutina y Tiempo (A1)",
    level: "A1",
    title: "Tiempo Libre, Hobbies y Gustos (Like / Love + -ing)",
    objective: "Hablar de tus pasatiempos favoritos y usar verbos con -ing después de like, love y hate.",
    grammarTitle: "Like / Love / Hate + Verbo con -ING",
    grammarExplanation: `
      <p>Cuando expresas que te gusta o encanta hacer una actividad, el siguiente verbo suele llevar <strong>-ing</strong>:</p>
      <ul>
        <li><em>I love <strong>listening</strong> to music.</em> (Me encanta escuchar música).</li>
        <li><em>I like <strong>reading</strong> books.</em> (Me gusta leer libros).</li>
        <li><em>I hate <strong>waiting</strong> in line.</em> (Odio esperar en fila).</li>
      </ul>`,
    pitfall: "Recuerda que 'listen' siempre lleva 'to' cuando mencionas qué escuchas: 'listen TO music' (NO 'listen music').",
    vocab: [
      { en: "Listen to music", pron: "lí-sen tu miú-sik", es: "Escuchar música", exEn: "I love listening to music.", exEs: "Me encanta escuchar música." },
      { en: "Watch movies", pron: "uoch mú-vis", es: "Ver películas", exEn: "We like watching movies.", exEs: "Nos gusta ver películas." },
      { en: "Read books", pron: "rid buks", es: "Leer libros", exEn: "She enjoys reading books.", exEs: "Ella disfruta leer libros." },
      { en: "Play sports", pron: "plei sports", es: "Practicar deportes", exEn: "He likes playing soccer.", exEs: "A él le gusta jugar fútbol." },
      { en: "Travel", pron: "trá-vel", es: "Viajar", exEn: "I love traveling with friends.", exEs: "Me encanta viajar con amigos." },
      { en: "Cook", pron: "kuk", es: "Cocinar", exEn: "Do you like cooking?", exEs: "¿Te gusta cocinar?" }
    ],
    dialogue: [
      { speaker: "Sofi", en: "What do you like doing in your free time?", es: "¿Qué te gusta hacer en tu tiempo libre?" },
      { speaker: "Dani", en: "I love cooking and watching series in English.", es: "Me encanta cocinar y ver series en inglés." }
    ],
    cloze: [
      { promptEs: "Me encanta escuchar música.", sentenceWithBlank: "I love listening ___ music.", answer: "to", hint: "Preposición obligatoria con listen" },
      { promptEs: "¿Te gusta cocinar?", sentenceWithBlank: "Do you like ___?", answer: "cooking", hint: "Cook + ing" }
    ],
    builder: [
      { promptEs: "Me encanta escuchar música.", sentence: "I love listening to music" },
      { promptEs: "Nos gusta ver películas.", sentence: "We like watching movies" }
    ]
  },

  // ==================== MÓDULO 4: SUPERVIVENCIA EN LA VIDA REAL (Días 19-24) ====================
  {
    day: 19,
    module: 4,
    moduleName: "Módulo 4: Supervivencia Real (A1+)",
    level: "A1",
    title: "Comida, Bebida y Contables / Incontables (Some / Any)",
    objective: "Nombrar alimentos básicos y usar correctamente some, any, much y many.",
    grammarTitle: "Some vs. Any (Contables e Incontables)",
    grammarExplanation: `
      <ul>
        <li><strong>Contables</strong> (se pueden contar): <em>an apple, two eggs, three sandwiches.</em></li>
        <li><strong>Incontables</strong> (líquidos, masas, granos): <em>water, milk, rice, bread, coffee</em> (no tienen plural).</li>
        <li><strong>Some</strong> se usa en afirmativas y ofrecimientos: <em>I have some rice. Would you like some coffee?</em></li>
        <li><strong>Any</strong> se usa en negativas y preguntas: <em>I don't have any milk. Is there any bread?</em></li>
      </ul>`,
    pitfall: "'Bread' (pan) y 'water' (agua) son incontables: NO digas 'two breads', di 'two pieces of bread' o 'some bread'.",
    vocab: [
      { en: "Bread", pron: "bred", es: "Pan", exEn: "We need some bread.", exEs: "Necesitamos algo de pan." },
      { en: "Chicken / Meat", pron: "chí-ken / mit", es: "Pollo / Carne", exEn: "I eat chicken and rice.", exEs: "Como pollo con arroz." },
      { en: "Vegetables / Fruit", pron: "véch-ta-bols / frut", es: "Verduras / Fruta", exEn: "Eat fresh vegetables every day.", exEs: "Come verduras frescas todos los días." },
      { en: "Water / Juice", pron: "uó-ter / yus", es: "Agua / Jugo", exEn: "Can I have some water?", exEs: "¿Me puedes dar algo de agua?" },
      { en: "Coffee / Tea", pron: "kó-fi / ti", es: "Café / Té", exEn: "I drink black coffee.", exEs: "Tomo café negro." },
      { en: "Delicious", pron: "di-lí-shus", es: "Delicioso", exEn: "This food is delicious!", exEs: "¡Esta comida está deliciosa!" }
    ],
    dialogue: [
      { speaker: "Ana", en: "Do we have any milk in the fridge?", es: "¿Tenemos leche en la nevera?" },
      { speaker: "Luis", en: "No, we don't have any milk, but we have some orange juice.", es: "No, no tenemos leche, pero tenemos jugo de naranja." }
    ],
    cloze: [
      { promptEs: "No tenemos nada de leche.", sentenceWithBlank: "We don't have ___ milk.", answer: "any", hint: "Se usa en oraciones negativas" },
      { promptEs: "Necesitamos algo de pan.", sentenceWithBlank: "We need ___ bread.", answer: "some", hint: "Se usa en oraciones afirmativas" }
    ],
    builder: [
      { promptEs: "Esta comida está deliciosa.", sentence: "This food is delicious" },
      { promptEs: "Necesitamos algo de pan.", sentence: "We need some bread" }
    ]
  },
  {
    day: 20,
    module: 4,
    moduleName: "Módulo 4: Supervivencia Real (A1+)",
    level: "A1",
    title: "Pedir en un Café o Restaurante",
    objective: "Ordenar comida y bebida de manera educada, pedir la cuenta y entender al mesero.",
    grammarTitle: "Peticiones Educadas: I'd like... / Can I have...?",
    grammarExplanation: `
      <p>En inglés, decir "I want..." a un mesero suena un poco brusco. Usa siempre fórmulas corteses:</p>
      <ul>
        <li><strong>I would like... / I'd like...</strong> (Me gustaría...): <em>I'd like a cappuccino, please.</em></li>
        <li><strong>Can I have...?</strong> (¿Me podría dar...?): <em>Can I have the menu, please?</em></li>
        <li><strong>Could we have the bill/check?</strong> (¿Nos trae la cuenta?).</li>
      </ul>`,
    pitfall: "Nunca digas 'Give me a coffee'. Usa 'Can I have a coffee, please?' o 'I'd like a coffee, please'.",
    vocab: [
      { en: "I'd like...", pron: "aid laik", es: "Me gustaría...", exEn: "I'd like a salad, please.", exEs: "Me gustaría una ensalada, por favor." },
      { en: "The menu", pron: "de mé-niu", es: "El menú / La carta", exEn: "Can I see the menu?", exEs: "¿Puedo ver el menú?" },
      { en: "The bill / The check", pron: "de bil / de chek", es: "La cuenta", exEn: "Can we have the check, please?", exEs: "¿Nos trae la cuenta, por favor?" },
      { en: "For here or to go?", pron: "for jír or tu gou", es: "¿Para aquí o para llevar?", exEn: "To go, please.", exEs: "Para llevar, por favor." },
      { en: "Table for two", pron: "téi-bol for tu", es: "Mesa para dos", exEn: "A table for two, please.", exEs: "Una mesa para dos, por favor." },
      { en: "Waiter / Waitress", pron: "uéi-ter / uéi-tres", es: "Mesero / Mesera", exEn: "The waiter is very polite.", exEs: "El mesero es muy educado." }
    ],
    dialogue: [
      { speaker: "Mesero", en: "Hello! Are you ready to order?", es: "¡Hola! ¿Están listos para ordenar?" },
      { speaker: "Cliente", en: "Yes, I'd like the grilled chicken and a glass of water, please.", es: "Sí, me gustaría el pollo a la plancha y un vaso de agua, por favor." },
      { speaker: "Mesero", en: "Great! Anything else?", es: "¡Excelente! ¿Algo más?" }
    ],
    cloze: [
      { promptEs: "Me gustaría un café, por favor.", sentenceWithBlank: "I'd ___ a coffee, please.", answer: "like", hint: "I would ___" },
      { promptEs: "¿Nos trae la cuenta, por favor?", sentenceWithBlank: "Can we have the ___, please?", answer: "check", hint: "Cuenta (check o bill)" }
    ],
    builder: [
      { promptEs: "Una mesa para dos por favor.", sentence: "A table for two please" },
      { promptEs: "Me gustaría una ensalada por favor.", sentence: "I'd like a salad please" }
    ]
  },
  {
    day: 21,
    module: 4,
    moduleName: "Módulo 4: Supervivencia Real (A1+)",
    level: "A1",
    title: "De Compras: Ropa, Colores y Precios",
    objective: "Preguntar precios, tallas, colores y comprar ropa en una tienda.",
    grammarTitle: "Preguntar Precios: How much is / How much are?",
    grammarExplanation: `
      <ul>
        <li><strong>Singular:</strong> <em>How much <strong>is</strong> this shirt?</em> → It's 25 dollars.</li>
        <li><strong>Plural:</strong> <em>How much <strong>are</strong> these shoes?</em> → They're 60 dollars.</li>
        <li><strong>Probarse ropa:</strong> <em>Can I try this on?</em> (¿Me puedo probar esto?)</li>
        <li><strong>Tallas:</strong> Small (S), Medium (M), Large (L), Extra Large (XL).</li>
      </ul>`,
    pitfall: "'Pants' (pantalones), 'jeans' y 'shoes' siempre son plurales en inglés: 'How much ARE these pants?' (NO 'is').",
    vocab: [
      { en: "How much is this?", pron: "jau mach is dis", es: "¿Cuánto cuesta esto?", exEn: "Excuse me, how much is this jacket?", exEs: "Disculpe, ¿cuánto cuesta esta chaqueta?" },
      { en: "Shirt / T-shirt", pron: "shert / tí-shert", es: "Camisa / Camiseta", exEn: "I like this blue t-shirt.", exEs: "Me gusta esta camiseta azul." },
      { en: "Shoes / Sneakers", pron: "shus / sní-kers", es: "Zapatos / Tenis", exEn: "These sneakers are comfortable.", exEs: "Estos tenis son cómodos." },
      { en: "Cheap / Expensive", pron: "chip / eks-pén-siv", es: "Barato / Caro", exEn: "That watch is too expensive.", exEs: "Ese reloj es demasiado caro." },
      { en: "Try it on", pron: "trai it on", es: "Probárselo", exEn: "Can I try it on?", exEs: "¿Me lo puedo probar?" },
      { en: "Credit card / Cash", pron: "kré-dit kard / kash", es: "Tarjeta de crédito / Efectivo", exEn: "Can I pay by credit card?", exEs: "¿Puedo pagar con tarjeta?" }
    ],
    dialogue: [
      { speaker: "Cliente", en: "How much is this jacket?", es: "¿Cuánto cuesta esta chaqueta?" },
      { speaker: "Vendedor", en: "It's 45 dollars. Would you like to try it on?", es: "Cuesta 45 dólares. ¿Te gustaría probártela?" },
      { speaker: "Cliente", en: "Yes, please! Do you have it in medium?", es: "¡Sí, por favor! ¿La tienen en talla mediana?" }
    ],
    cloze: [
      { promptEs: "¿Cuánto cuesta esta chaqueta?", sentenceWithBlank: "How ___ is this jacket?", answer: "much", hint: "Cuánto para precios" },
      { promptEs: "¿Puedo pagar con efectivo?", sentenceWithBlank: "Can I pay in ___?", answer: "cash", hint: "Dinero en efectivo" }
    ],
    builder: [
      { promptEs: "¿Cuánto cuesta esta chaqueta?", sentence: "How much is this jacket" },
      { promptEs: "Estos tenis son cómodos.", sentence: "These sneakers are comfortable" }
    ]
  },
  {
    day: 22,
    module: 4,
    moduleName: "Módulo 4: Supervivencia Real (A1+)",
    level: "A1",
    title: "Lugares de la Ciudad y Dar Direcciones",
    objective: "Preguntar cómo llegar a un sitio y entender indicaciones básicas en la calle.",
    grammarTitle: "Imperativos para Direcciones",
    grammarExplanation: `
      <p>Para dar instrucciones usamos el verbo directo al inicio (sin sujeto):</p>
      <ul>
        <li><strong>Go straight</strong> (Sigue derecho / recto).</li>
        <li><strong>Turn left / Turn right</strong> (Gira a la izquierda / derecha).</li>
        <li><strong>Cross the street</strong> (Cruza la calle).</li>
        <li><strong>It's on your left / right</strong> (Está a tu izquierda / derecha).</li>
      </ul>`,
    pitfall: "'Library' significa BIBLIOTECA (donde prestan libros), NO librería (esa es 'bookstore').",
    vocab: [
      { en: "Go straight", pron: "gou streit", es: "Sigue derecho", exEn: "Go straight for two blocks.", exEs: "Sigue derecho por dos cuadras." },
      { en: "Turn left / right", pron: "tern left / rait", es: "Gira a la izquierda / derecha", exEn: "Turn right at the corner.", exEs: "Gira a la derecha en la esquina." },
      { en: "Supermarket", pron: "sú-per-mar-ket", es: "Supermercado", exEn: "Where is the nearest supermarket?", exEs: "¿Dónde está el supermercado más cercano?" },
      { en: "Pharmacy", pron: "fár-ma-si", es: "Farmacia", exEn: "There is a pharmacy across the street.", exEs: "Hay una farmacia cruzando la calle." },
      { en: "Airport / Station", pron: "ér-port / stéi-shon", es: "Aeropuerto / Estación", exEn: "How do I get to the airport?", exEs: "¿Cómo llego al aeropuerto?" },
      { en: "Corner / Block", pron: "kór-ner / blok", es: "Esquina / Cuadra", exEn: "The bank is on the corner.", exEs: "El banco está en la esquina." }
    ],
    dialogue: [
      { speaker: "Viajero", en: "Excuse me, how do I get to the museum?", es: "Disculpe, ¿cómo llego al museo?" },
      { speaker: "Local", en: "Go straight two blocks and turn left. It's on your right.", es: "Sigue derecho dos cuadras y gira a la izquierda. Está a tu derecha." }
    ],
    cloze: [
      { promptEs: "Sigue derecho dos cuadras.", sentenceWithBlank: "Go ___ two blocks.", answer: "straight", hint: "Derecho / recto" },
      { promptEs: "Gira a la derecha en la esquina.", sentenceWithBlank: "Turn ___ at the corner.", answer: "right", hint: "Derecha" }
    ],
    builder: [
      { promptEs: "El banco está en la esquina.", sentence: "The bank is on the corner" },
      { promptEs: "Sigue derecho y gira a la izquierda.", sentence: "Go straight and turn left" }
    ]
  },
  {
    day: 23,
    module: 4,
    moduleName: "Módulo 4: Supervivencia Real (A1+)",
    level: "A1",
    title: "El Clima y las Estaciones del Año",
    objective: "Hablar del tiempo atmosférico (charla casual o 'small talk') y las estaciones.",
    grammarTitle: "Hablar del Clima con 'It is...'",
    grammarExplanation: `
      <p>En inglés el clima SIEMPRE usa el sujeto <strong>It</strong>:</p>
      <ul>
        <li><em>It is sunny / cloudy / windy / rainy.</em> (Está soleado / nublado / ventoso / lluvioso).</li>
        <li><em>It is hot / cold / warm.</em> (Hace calor / frío / está templado).</li>
        <li><em>It is raining / snowing.</em> (Está lloviendo / nevando).</li>
      </ul>`,
    pitfall: "Nunca digas 'Makes cold' o 'Is sunny' sin sujeto. Di siempre 'It is cold' / 'It's sunny'.",
    vocab: [
      { en: "Sunny", pron: "sá-ni", es: "Soleado", exEn: "It's a beautiful sunny day.", exEs: "Es un hermoso día soleado." },
      { en: "Raining / Rainy", pron: "réi-ning / réi-ni", es: "Lloviendo / Lluvioso", exEn: "Take an umbrella, it's raining.", exEs: "Lleva sombrilla, está lloviendo." },
      { en: "Cloudy", pron: "kláu-di", es: "Nublado", exEn: "Today is cloudy.", exEs: "Hoy está nublado." },
      { en: "Hot / Warm / Cold", pron: "jot / uorm / kould", es: "Caluroso / Templado / Frío", exEn: "It's very hot in summer.", exEs: "Hace mucho calor en verano." },
      { en: "Summer / Winter", pron: "sá-mer / uín-ter", es: "Verano / Invierno", exEn: "Winter is very cold here.", exEs: "El invierno es muy frío aquí." },
      { en: "Weather", pron: "ué-der", es: "Clima / Tiempo", exEn: "What's the weather like today?", exEs: "¿Cómo está el clima hoy?" }
    ],
    dialogue: [
      { speaker: "Paul", en: "What's the weather like in your city?", es: "¿Cómo está el clima en tu ciudad?" },
      { speaker: "Laura", en: "It's warm and sunny today, perfect for a walk!", es: "Está templado y soleado hoy, ¡perfecto para caminar!" }
    ],
    cloze: [
      { promptEs: "Está lloviendo afuera.", sentenceWithBlank: "It is ___ outside.", answer: "raining", hint: "Lloviendo" },
      { promptEs: "¿Cómo está el clima hoy?", sentenceWithBlank: "What's the ___ like today?", answer: "weather", hint: "Clima en inglés" }
    ],
    builder: [
      { promptEs: "Es un hermoso día soleado.", sentence: "It is a beautiful sunny day" },
      { promptEs: "Lleva sombrilla está lloviendo.", sentence: "Take an umbrella it is raining" }
    ]
  },
  {
    day: 24,
    module: 4,
    moduleName: "Módulo 4: Supervivencia Real (A1+)",
    level: "A1",
    title: "Salud, el Cuerpo y Dar Consejos (Should)",
    objective: "Expresar dolores o malestares básicos y dar recomendaciones con 'should'.",
    grammarTitle: "Expresar Malestar y Usar 'Should' (Deberías)",
    grammarExplanation: `
      <ul>
        <li>Usa <strong>I have a...</strong> para síntomas: <em>I have a headache</em> (dolor de cabeza), <em>a fever</em> (fiebre), <em>a cold</em> (resfriado).</li>
        <li>Usa <strong>should / shouldn't</strong> para aconsejar: <em>You should rest. You shouldn't drink cold water.</em></li>
      </ul>`,
    pitfall: "Fíjate en el artículo 'a': 'I have A headache', 'I have A fever'.",
    vocab: [
      { en: "Headache", pron: "jé-deik", es: "Dolor de cabeza", exEn: "I have a terrible headache.", exEs: "Tengo un dolor de cabeza terrible." },
      { en: "Stomachache", pron: "stá-ma-keik", es: "Dolor de estómago", exEn: "He has a stomachache.", exEs: "Él tiene dolor de estómago." },
      { en: "Fever / Cold", pron: "fí-ver / kould", es: "Fiebre / Resfriado", exEn: "She has a mild fever.", exEs: "Ella tiene un poco de fiebre." },
      { en: "Medicine", pron: "mé-di-sin", es: "Medicina", exEn: "Take this medicine twice a day.", exEs: "Toma esta medicina dos veces al día." },
      { en: "Rest", pron: "rest", es: "Descansar", exEn: "You should rest today.", exEs: "Deberías descansar hoy." },
      { en: "Feel better", pron: "fil bé-ter", es: "Sentirse mejor", exEn: "I hope you feel better soon!", exEs: "¡Espero que te sientas mejor pronto!" }
    ],
    dialogue: [
      { speaker: "Marta", en: "Are you okay? You look tired.", es: "¿Estás bien? Te ves cansado." },
      { speaker: "Jorge", en: "I have a headache and a cold.", es: "Tengo dolor de cabeza y un resfriado." },
      { speaker: "Marta", en: "You should drink tea and rest. Feel better soon!", es: "Deberías tomar té y descansar. ¡Mejórate pronto!" }
    ],
    cloze: [
      { promptEs: "Deberías descansar hoy.", sentenceWithBlank: "You ___ rest today.", answer: "should", hint: "Verbo modal para consejo" },
      { promptEs: "Tengo dolor de cabeza.", sentenceWithBlank: "I have a ___.", answer: "headache", hint: "Head + ache" }
    ],
    builder: [
      { promptEs: "Deberías descansar hoy.", sentence: "You should rest today" },
      { promptEs: "Espero que te sientas mejor pronto.", sentence: "I hope you feel better soon" }
    ]
  },

  // ==================== MÓDULO 5: HACIA LA FLUIDEZ (Días 25-30) ====================
  {
    day: 25,
    module: 5,
    moduleName: "Módulo 5: Hacia la Fluidez (A2 Inicial)",
    level: "A2",
    title: "Presente Continuo: Lo Que Pasa Ahora Mismo (-ing)",
    objective: "Describir acciones que están ocurriendo en este preciso instante.",
    grammarTitle: "Sujeto + am/is/are + Verbo-ING",
    grammarExplanation: `
      <p>Usa el Presente Continuo para lo que sucede <strong>ahora mismo</strong> (<em>now, right now, at the moment</em>):</p>
      <ul>
        <li><strong>Afirmativo:</strong> <em>I am learning English right now.</em></li>
        <li><strong>Negativo:</strong> <em>He isn't sleeping; he is working.</em></li>
        <li><strong>Pregunta:</strong> <em>What are you doing?</em> (¿Qué estás haciendo?)</li>
      </ul>`,
    pitfall: "No olvides el verbo 'to be'! Decir 'I working now' ❌ es incorrecto. Siempre es 'I AM working now' ✅.",
    vocab: [
      { en: "Right now", pron: "rait nau", es: "Ahora mismo", exEn: "I am busy right now.", exEs: "Estoy ocupado ahora mismo." },
      { en: "What are you doing?", pron: "uat ar iu dú-ing", es: "¿Qué estás haciendo?", exEn: "Hey, what are you doing?", exEs: "Oye, ¿qué estás haciendo?" },
      { en: "Learning", pron: "lér-ning", es: "Aprendiendo", exEn: "I am learning English fast.", exEs: "Estoy aprendiendo inglés rápido." },
      { en: "Waiting", pron: "uéi-ting", es: "Esperando", exEn: "We are waiting for the bus.", exEs: "Estamos esperando el bus." },
      { en: "Working", pron: "uér-king", es: "Trabajando", exEn: "She is working on a project.", exEs: "Ella está trabajando en un proyecto." },
      { en: "Cooking", pron: "kú-king", es: "Cocinando", exEn: "He is cooking dinner.", exEs: "Él está cocinando la cena." }
    ],
    dialogue: [
      { speaker: "Clara", en: "Hi! What are you doing right now?", es: "¡Hola! ¿Qué estás haciendo ahora mismo?" },
      { speaker: "Wilmar", en: "I'm studying English with my new app!", es: "¡Estoy estudiando inglés con mi nueva aplicación!" }
    ],
    cloze: [
      { promptEs: "Estoy aprendiendo inglés ahora.", sentenceWithBlank: "I am ___ English now.", answer: "learning", hint: "Learn + ing" },
      { promptEs: "¿Qué estás haciendo?", sentenceWithBlank: "What ___ you doing?", answer: "are", hint: "Verbo to be para 'you'" }
    ],
    builder: [
      { promptEs: "Estoy aprendiendo inglés rápido.", sentence: "I am learning English fast" },
      { promptEs: "Estamos esperando el bus.", sentence: "We are waiting for the bus" }
    ]
  },
  {
    day: 26,
    module: 5,
    moduleName: "Módulo 5: Hacia la Fluidez (A2 Inicial)",
    level: "A2",
    title: "Habilidades y Permisos con 'Can / Can't'",
    objective: "Hablar de lo que sabes hacer, tus habilidades y pedir favores con 'Can'.",
    grammarTitle: "El Verbo Modal 'Can'",
    grammarExplanation: `
      <p><strong>Can</strong> (poder / saber hacer) es facilísimo: es igual para todas las personas y nunca lleva 'to' después:</p>
      <ul>
        <li><strong>Afirmativo:</strong> <em>I can swim. / She can drive.</em></li>
        <li><strong>Negativo:</strong> <em>I can't (cannot) fly.</em></li>
        <li><strong>Pregunta:</strong> <em>Can you help me?</em> → Yes, I can. / No, I can't.</li>
      </ul>`,
    pitfall: "Nunca pongas 'to' después de 'can': di 'I can speak English' ✅ (NO 'I can to speak English' ❌).",
    vocab: [
      { en: "Can you help me?", pron: "kan iu jelp mi", es: "¿Me puedes ayudar?", exEn: "Excuse me, can you help me?", exEs: "Disculpe, ¿me puede ayudar?" },
      { en: "Drive", pron: "draiv", es: "Conducir / Manejar", exEn: "Can you drive a car?", exEs: "¿Sabes conducir un carro?" },
      { en: "Swim", pron: "suim", es: "Nadar", exEn: "He can swim very well.", exEs: "Él sabe nadar muy bien." },
      { en: "Speak", pron: "spik", es: "Hablar (un idioma)", exEn: "I can speak basic English.", exEs: "Puedo hablar inglés básico." },
      { en: "Play the guitar", pron: "plei de gui-tár", es: "Tocar la guitarra", exEn: "She can play the guitar.", exEs: "Ella sabe tocar la guitarra." },
      { en: "Of course!", pron: "ov kors", es: "¡Por supuesto!", exEn: "Can you open this? — Of course!", exEs: "¿Puedes abrir esto? — ¡Por supuesto!" }
    ],
    dialogue: [
      { speaker: "Recruiter", en: "Can you speak English?", es: "¿Puedes hablar inglés?" },
      { speaker: "Candidate", en: "Yes, I can! I can read, write, and hold basic conversations.", es: "¡Sí puedo! Puedo leer, escribir y mantener conversaciones básicas." }
    ],
    cloze: [
      { promptEs: "¿Me puedes ayudar?", sentenceWithBlank: "___ you help me?", answer: "Can", hint: "Verbo modal poder" },
      { promptEs: "Puedo hablar inglés básico.", sentenceWithBlank: "I can ___ basic English.", answer: "speak", hint: "Hablar idiomas" }
    ],
    builder: [
      { promptEs: "Puedo hablar inglés básico.", sentence: "I can speak basic English" },
      { promptEs: "Disculpe ¿me puede ayudar?", sentence: "Excuse me can you help me" }
    ]
  },
  {
    day: 27,
    module: 5,
    moduleName: "Módulo 5: Hacia la Fluidez (A2 Inicial)",
    level: "A2",
    title: "Pasado Simple: Was / Were y Verbos Regulares (-ed)",
    objective: "Contar qué hiciste ayer o el fin de semana pasado.",
    grammarTitle: "Pasado de 'To Be' y Verbos Regulares",
    grammarExplanation: `
      <ul>
        <li><strong>Was / Were:</strong> <em>I/He/She/It <strong>was</strong></em> | <em>You/We/They <strong>were</strong></em>. Ej: <em>Yesterday was great!</em></li>
        <li><strong>Verbos regulares:</strong> agrega <strong>-ed</strong> al final: <em>worked, played, studied, watched.</em></li>
        <li><strong>Negativo y Pregunta:</strong> usa <strong>didn't</strong> o <strong>Did</strong> + verbo normal: <em>Did you work yesterday? I didn't watch TV.</em></li>
      </ul>`,
    pitfall: "Con 'did' o 'didn't', el verbo vuelve a su forma normal: 'Did you play?' ✅ (NO 'Did you played?' ❌).",
    vocab: [
      { en: "Yesterday", pron: "iés-ter-dei", es: "Ayer", exEn: "Yesterday was a busy day.", exEs: "Ayer fue un día ocupado." },
      { en: "Last week", pron: "last uik", es: "La semana pasada", exEn: "We visited Bogota last week.", exEs: "Visitamos Bogotá la semana pasada." },
      { en: "Worked", pron: "uérkt", es: "Trabajé / Trabajó", exEn: "I worked until 6 p.m.", exEs: "Trabajé hasta las 6 p.m." },
      { en: "Studied", pron: "stá-did", es: "Estudié / Estudió", exEn: "She studied for the exam.", exEs: "Ella estudió para el examen." },
      { en: "Watched", pron: "uocht", es: "Vi / Vio (TV/película)", exEn: "We watched a great movie.", exEs: "Vimos una gran película." },
      { en: "Enjoyed", pron: "en-yóid", es: "Disfruté / Disfrutó", exEn: "I really enjoyed the trip.", exEs: "Realmente disfruté el viaje." }
    ],
    dialogue: [
      { speaker: "Ana", en: "How was your weekend?", es: "¿Cómo estuvo tu fin de semana?" },
      { speaker: "Marco", en: "It was great! I visited my family and watched a movie.", es: "¡Estuvo genial! Visité a mi familia y vi una película." }
    ],
    cloze: [
      { promptEs: "Ayer fue un día ocupado.", sentenceWithBlank: "Yesterday ___ a busy day.", answer: "was", hint: "Pasado de 'is'" },
      { promptEs: "¿Trabajaste ayer?", sentenceWithBlank: "___ you work yesterday?", answer: "Did", hint: "Auxiliar de pregunta en pasado" }
    ],
    builder: [
      { promptEs: "Vimos una gran película.", sentence: "We watched a great movie" },
      { promptEs: "Realmente disfruté el viaje.", sentence: "I really enjoyed the trip" }
    ]
  },
  {
    day: 28,
    module: 5,
    moduleName: "Módulo 5: Hacia la Fluidez (A2 Inicial)",
    level: "A2",
    title: "Los Verbos Irregulares Más Usados en Pasado",
    objective: "Dominar el pasado de los verbos más frecuentes del inglés (go, have, eat, see, buy, make).",
    grammarTitle: "Top 8 Verbos Irregulares del Día a Día",
    grammarExplanation: `
      <p>Los verbos más usados del inglés no terminan en -ed, cambian de forma. Apréndelos en contexto:</p>
      <ul>
        <li><strong>go → went</strong> (ir/fui) | <strong>have → had</strong> (tener/tuve)</li>
        <li><strong>eat → ate</strong> (comer/comí) | <strong>drink → drank</strong> (beber/bebí)</li>
        <li><strong>see → saw</strong> (ver/vi) | <strong>buy → bought</strong> (comprar/compré)</li>
        <li><strong>make → made</strong> (hacer/hice) | <strong>get → got</strong> (obtener/llegar)</li>
      </ul>`,
    pitfall: "No intentes memorizar listas de 200 verbos irregulares al inicio. Estos 8 cubren la mayoría de tus conversaciones diarias en pasado.",
    vocab: [
      { en: "Went (go)", pron: "uent", es: "Fui / Fue", exEn: "I went to the beach.", exEs: "Fui a la playa." },
      { en: "Had (have)", pron: "jad", es: "Tuve / Comí", exEn: "We had a wonderful time.", exEs: "Pasamos un tiempo maravilloso." },
      { en: "Ate (eat)", pron: "eit", es: "Comí / Comió", exEn: "I ate pasta for lunch.", exEs: "Comí pasta en el almuerzo." },
      { en: "Saw (see)", pron: "so", es: "Vi / Vio", exEn: "I saw your friend yesterday.", exEs: "Vi a tu amigo ayer." },
      { en: "Bought (buy)", pron: "bot", es: "Compré / Compró", exEn: "She bought new shoes.", exEs: "Ella compró zapatos nuevos." },
      { en: "Made (make)", pron: "meid", es: "Hice / Preparé", exEn: "He made coffee for everyone.", exEs: "Él preparó café para todos." }
    ],
    dialogue: [
      { speaker: "Lina", en: "What did you do last night?", es: "¿Qué hiciste anoche?" },
      { speaker: "Tom", en: "I went to an Italian restaurant and ate pizza!", es: "¡Fui a un restaurante italiano y comí pizza!" }
    ],
    cloze: [
      { promptEs: "Fui a la playa.", sentenceWithBlank: "I ___ to the beach.", answer: "went", hint: "Pasado de 'go'" },
      { promptEs: "Ella compró zapatos nuevos.", sentenceWithBlank: "She ___ new shoes.", answer: "bought", hint: "Pasado de 'buy'" }
    ],
    builder: [
      { promptEs: "Comí pasta en el almuerzo.", sentence: "I ate pasta for lunch" },
      { promptEs: "Pasamos un tiempo maravilloso.", sentence: "We had a wonderful time" }
    ]
  },
  {
    day: 29,
    module: 5,
    moduleName: "Módulo 5: Hacia la Fluidez (A2 Inicial)",
    level: "A2",
    title: "Hablar del Futuro: 'Going to' y 'Will'",
    objective: "Hablar de tus planes, metas y decisiones futuras en inglés.",
    grammarTitle: "Going to (Planes) vs. Will (Decisiones / Promesas)",
    grammarExplanation: `
      <ul>
        <li><strong>am/is/are + going to + verbo:</strong> Para planes ya decididos: <em>I am going to travel next year.</em></li>
        <li><strong>will ('ll) + verbo:</strong> Para promesas, predicciones o decisiones del momento: <em>I will call you tomorrow. I'll help you!</em></li>
        <li><strong>Negativo de will:</strong> <strong>won't</strong> (<em>I won't forget</em> = No lo olvidaré).</li>
      </ul>`,
    pitfall: "En conversación rápida, 'going to' suele sonar como 'gonna' (/gó-na/), pero al escribir formalmente usa siempre 'going to'.",
    vocab: [
      { en: "Next week / year", pron: "nekst uik / iír", es: "La próxima semana / año", exEn: "Next year I'm going to visit London.", exEs: "El próximo año voy a visitar Londres." },
      { en: "Going to", pron: "góu-ing tu", es: "Ir a (planes)", exEn: "I'm going to practice every day.", exEs: "Voy a practicar todos los días." },
      { en: "I will / I'll", pron: "ai uil / ail", es: "Lo haré (futuro)", exEn: "I'll send you the message tonight.", exEs: "Te enviaré el mensaje esta noche." },
      { en: "Goal / Plan", pron: "goul / plan", es: "Meta / Plan", exEn: "My goal is to speak fluently.", exEs: "Mi meta es hablar con fluidez." },
      { en: "Soon", pron: "sun", es: "Pronto", exEn: "See you soon!", exEs: "¡Nos vemos pronto!" },
      { en: "Promise", pron: "pró-mis", es: "Prometer", exEn: "I promise I won't be late.", exEs: "Prometo que no llegaré tarde." }
    ],
    dialogue: [
      { speaker: "Sara", en: "What are you going to do this weekend?", es: "¿Qué vas a hacer este fin de semana?" },
      { speaker: "David", en: "I'm going to relax and review my English lessons. I'll call you on Sunday!", es: "Voy a relajarme y repasar mis lecciones de inglés. ¡Te llamo el domingo!" }
    ],
    cloze: [
      { promptEs: "Voy a practicar todos los días.", sentenceWithBlank: "I am ___ to practice every day.", answer: "going", hint: "Plan futuro" },
      { promptEs: "Te llamaré mañana.", sentenceWithBlank: "I ___ call you tomorrow.", answer: "will", hint: "Futuro / promesa" }
    ],
    builder: [
      { promptEs: "Mi meta es hablar con fluidez.", sentence: "My goal is to speak fluently" },
      { promptEs: "Te llamaré el domingo.", sentence: "I will call you on Sunday" }
    ]
  },
  {
    day: 30,
    module: 5,
    moduleName: "Módulo 5: Hacia la Fluidez (A2 Inicial)",
    level: "A2",
    title: "Falsos Amigos y Conversación Real (Graduación A1–A2)",
    objective: "Evitar los falsos amigos más peligrosos entre español e inglés y sostener una conversación completa.",
    grammarTitle: "Los Falsos Amigos (False Friends) Que Debes Conocer",
    grammarExplanation: `
      <p>Son palabras que se parecen al español pero significan algo totalmente distinto:</p>
      <ul>
        <li><strong>Actually</strong> = En realidad / De hecho (NO actualmente → <em>currently</em>).</li>
        <li><strong>Embarrassed</strong> = Avergonzado/a (NO embarazada → <em>pregnant</em>).</li>
        <li><strong>Sensible</strong> = Sensato/a (NO sensible → <em>sensitive</em>).</li>
        <li><strong>Success</strong> = Éxito (NO suceso → <em>event</em>).</li>
        <li><strong>Library</strong> = Biblioteca (NO librería → <em>bookstore</em>).</li>
      </ul>`,
    pitfall: "¡Felicidades por llegar al Día 30! El secreto ahora es mantener el hábito: 15 minutos diarios de repaso SRS, escuchar audio en inglés y hablar en voz alta.",
    vocab: [
      { en: "Actually", pron: "ák-chua-li", es: "En realidad / De hecho", exEn: "Actually, I love learning languages.", exEs: "De hecho, me encanta aprender idiomas." },
      { en: "Currently", pron: "ká-rent-li", es: "Actualmente", exEn: "I am currently learning English.", exEs: "Actualmente estoy aprendiendo inglés." },
      { en: "Success", pron: "sak-sés", es: "Éxito", exEn: "Daily practice is the key to success.", exEs: "La práctica diaria es la clave del éxito." },
      { en: "Proud", pron: "praud", es: "Orgulloso/a", exEn: "I am proud of my progress.", exEs: "Estoy orgulloso de mi progreso." },
      { en: "Fluently", pron: "flú-ent-li", es: "Con fluidez", exEn: "One day I will speak English fluently.", exEs: "Un día hablaré inglés con fluidez." },
      { en: "Keep going!", pron: "kip góu-ing", es: "¡Sigue adelante!", exEn: "Great job, keep going!", exEs: "¡Gran trabajo, sigue adelante!" }
    ],
    dialogue: [
      { speaker: "Coach", en: "Congratulations! You completed the 30-day English foundation course!", es: "¡Felicidades! ¡Completaste el curso base de inglés de 30 días!" },
      { speaker: "Tú", en: "Thank you! Actually, I feel much more confident now. I'm going to keep going!", es: "¡Gracias! De hecho, me siento mucho más seguro ahora. ¡Voy a seguir adelante!" }
    ],
    cloze: [
      { promptEs: "De hecho, me encanta aprender idiomas.", sentenceWithBlank: "___, I love learning languages.", answer: "Actually", hint: "Falso amigo de 'actualmente'" },
      { promptEs: "Estoy orgulloso de mi progreso.", sentenceWithBlank: "I am ___ of my progress.", answer: "proud", hint: "Orgulloso en inglés" }
    ],
    builder: [
      { promptEs: "La práctica diaria es la clave del éxito.", sentence: "Daily practice is the key to success" },
      { promptEs: "Estoy orgulloso de mi progreso.", sentence: "I am proud of my progress" }
    ]
  }
];
const facebookVideoLesson = {
  id: "fb-video-1LAC6t3W8d",
  title: "Lección con Video de Facebook",
  videoUrl: "https://www.facebook.com/share/v/1LAC6t3W8d/",
  description: "Practica siguiendo el orden exacto del video con escucha, shadowing y recuerdo activo.",
  steps: [
    {
      order: 1,
      timeRange: "00:00 - 00:20", // Ajustar según el video
      sectionTitle: "Paso 1: [Tema de la parte 1 del video]",
      english: "[Frase o estructura #1 en orden del video]",
      spanish: "[Traducción o explicación #1]",
      tip: "[Nota rápida de uso o pronunciación]",
      quizPrompt: "[Frase con _____ para completar]",
      quizAnswer: "[palabra_clave]"
    },
    {
      order: 2,
      timeRange: "00:20 - 00:45", // Ajustar según el video
      sectionTitle: "Paso 2: [Tema de la parte 2 del video]",
      english: "[Frase o estructura #2 en orden del video]",
      spanish: "[Traducción o explicación #2]",
      tip: "[Nota rápida de uso o pronunciación]",
      quizPrompt: "[Frase con _____ para completar]",
      quizAnswer: "[palabra_clave]"
    }
  ]
};
