// Diccionario Interactivo Base Inglés ↔ Español (MCER A1–A2)
// Además de estas entradas, la aplicación indexa automáticamente el vocabulario de los 30 días del curso.
window.DICTIONARY_BASE = [
  // Saludos y Cortesía
  { id: "d1", en: "Hello", ipa: "/həˈloʊ/", pron: "je-lóu", es: "Hola", cat: "Saludos y Cortesía", pos: "Expresión", level: "A1", exEn: "Hello! How are you today?", exEs: "¡Hola! ¿Cómo estás hoy?" },
  { id: "d2", en: "Goodbye", ipa: "/ˌɡʊdˈbaɪ/", pron: "gud-bái", es: "Adiós", cat: "Saludos y Cortesía", pos: "Expresión", level: "A1", exEn: "Goodbye! See you tomorrow.", exEs: "¡Adiós! Nos vemos mañana." },
  { id: "d3", en: "Please", ipa: "/pliːz/", pron: "plis", es: "Por favor", cat: "Saludos y Cortesía", pos: "Adverbio", level: "A1", exEn: "One coffee, please.", exEs: "Un café, por favor." },
  { id: "d4", en: "Thank you", ipa: "/ˈθæŋk juː/", pron: "zenk iu", es: "Gracias", cat: "Saludos y Cortesía", pos: "Expresión", level: "A1", exEn: "Thank you for everything.", exEs: "Gracias por todo." },
  { id: "d5", en: "Sorry", ipa: "/ˈsɒri/", pron: "só-ri", es: "Lo siento / Perdón", cat: "Saludos y Cortesía", pos: "Adjetivo", level: "A1", exEn: "I am sorry I am late.", exEs: "Lo siento por llegar tarde." },
  { id: "d6", en: "Welcome", ipa: "/ˈwelkəm/", pron: "uél-kom", es: "Bienvenido/a", cat: "Saludos y Cortesía", pos: "Expresión", level: "A1", exEn: "Welcome to our home!", exEs: "¡Bienvenido a nuestra casa!" },

  // Verbos Esenciales
  { id: "d7", en: "Be", ipa: "/biː/", pron: "bi", es: "Ser / Estar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I want to be happy.", exEs: "Quiero ser feliz." },
  { id: "d8", en: "Have", ipa: "/hæv/", pron: "jav", es: "Tener / Tomar (comida)", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I have a great idea.", exEs: "Tengo una gran idea." },
  { id: "d9", en: "Do", ipa: "/duː/", pron: "du", es: "Hacer", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "What do you do?", exEs: "¿Qué haces / a qué te dedicas?" },
  { id: "d10", en: "Make", ipa: "/meɪk/", pron: "meik", es: "Hacer / Crear / Fabricar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Let's make dinner.", exEs: "Preparemos la cena." },
  { id: "d11", en: "Go", ipa: "/ɡoʊ/", pron: "gou", es: "Ir", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Let's go to the park.", exEs: "Vamos al parque." },
  { id: "d12", en: "Come", ipa: "/kʌm/", pron: "kam", es: "Venir", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Come here, please.", exEs: "Ven aquí, por favor." },
  { id: "d13", en: "See", ipa: "/siː/", pron: "si", es: "Ver", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I see what you mean.", exEs: "Entiendo lo que quieres decir." },
  { id: "d14", en: "Look", ipa: "/lʊk/", pron: "luk", es: "Mirar / Parecer", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Look at the sky!", exEs: "¡Mira el cielo!" },
  { id: "d15", en: "Eat", ipa: "/iːt/", pron: "it", es: "Comer", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I eat healthy food.", exEs: "Como comida saludable." },
  { id: "d16", en: "Drink", ipa: "/drɪŋk/", pron: "drink", es: "Beber / Tomar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Drink plenty of water.", exEs: "Bebe mucha agua." },
  { id: "d17", en: "Sleep", ipa: "/sliːp/", pron: "slip", es: "Dormir", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I sleep eight hours.", exEs: "Duermo ocho horas." },
  { id: "d18", en: "Read", ipa: "/riːd/", pron: "rid", es: "Leer", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Read this sentence aloud.", exEs: "Lee esta oración en voz alta." },
  { id: "d19", en: "Write", ipa: "/raɪt/", pron: "rait", es: "Escribir", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Write down new words.", exEs: "Anota palabras nuevas." },
  { id: "d20", en: "Listen", ipa: "/ˈlɪsən/", pron: "lí-sen", es: "Escuchar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Listen carefully to the audio.", exEs: "Escucha atentamente el audio." },
  { id: "d21", en: "Speak", ipa: "/spiːk/", pron: "spik", es: "Hablar (idiomas/formal)", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "She speaks three languages.", exEs: "Ella habla tres idiomas." },
  { id: "d22", en: "Buy", ipa: "/baɪ/", pron: "bai", es: "Comprar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I want to buy a book.", exEs: "Quiero comprar un libro." },
  { id: "d23", en: "Pay", ipa: "/peɪ/", pron: "pei", es: "Pagar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Where can I pay?", exEs: "¿Dónde puedo pagar?" },
  { id: "d24", en: "Help", ipa: "/help/", pron: "jelp", es: "Ayudar / Ayuda", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Can you help me, please?", exEs: "¿Puedes ayudarme, por favor?" },
  { id: "d25", en: "Learn", ipa: "/lɜːrn/", pron: "lern", es: "Aprender", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Never stop learning.", exEs: "Nunca dejes de aprender." },
  { id: "d26", en: "Think", ipa: "/θɪŋk/", pron: "zink", es: "Pensar / Creer", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I think this is a good idea.", exEs: "Creo que esta es una buena idea." },
  { id: "d27", en: "Find", ipa: "/faɪnd/", pron: "faind", es: "Encontrar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "I can't find my phone.", exEs: "No puedo encontrar mi teléfono." },
  { id: "d28", en: "Give", ipa: "/ɡɪv/", pron: "guiv", es: "Dar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Give me a second, please.", exEs: "Dame un segundo, por favor." },
  { id: "d29", en: "Take", ipa: "/teɪk/", pron: "teik", es: "Tomar / Llevar", cat: "Verbos Esenciales", pos: "Verbo", level: "A1", exEn: "Take the bus at the corner.", exEs: "Toma el bus en la esquina." },
  { id: "d30", en: "Try", ipa: "/traɪ/", pron: "trai", es: "Intentar / Probar", cat: "Verbos Esenciales", pos: "Verbo", level: "A2", exEn: "Always try your best.", exEs: "Siempre intenta dar lo mejor." },
  { id: "d31", en: "Remember", ipa: "/rɪˈmembər/", pron: "ri-mém-ber", es: "Recordar", cat: "Verbos Esenciales", pos: "Verbo", level: "A2", exEn: "I remember that day.", exEs: "Recuerdo ese día." },
  { id: "d32", en: "Forget", ipa: "/fərˈɡet/", pron: "for-guét", es: "Olvidar", cat: "Verbos Esenciales", pos: "Verbo", level: "A2", exEn: "Don't forget your keys!", exEs: "¡No olvides tus llaves!" },

  // Adjetivos Esenciales
  { id: "d33", en: "Good / Bad", ipa: "/ɡʊd / bæd/", pron: "gud / bad", es: "Bueno / Malo", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "That is good news!", exEs: "¡Esa es una buena noticia!" },
  { id: "d34", en: "Big / Small", ipa: "/bɪɡ / smɔːl/", pron: "big / smol", es: "Grande / Pequeño", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "It's a small problem.", exEs: "Es un problema pequeño." },
  { id: "d35", en: "New / Old", ipa: "/njuː / oʊld/", pron: "niu / ould", es: "Nuevo / Viejo", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "I have a new car.", exEs: "Tengo un carro nuevo." },
  { id: "d36", en: "Easy / Difficult", ipa: "/ˈiːzi / ˈdɪfɪkəlt/", pron: "í-si / dí-fi-kolt", es: "Fácil / Difícil", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "English gets easier every day.", exEs: "El inglés se vuelve más fácil cada día." },
  { id: "d37", en: "Fast / Slow", ipa: "/fæst / sloʊ/", pron: "fast / slou", es: "Rápido / Lento", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "This internet connection is fast.", exEs: "Esta conexión a internet es rápida." },
  { id: "d38", en: "Happy / Sad", ipa: "/ˈhæpi / sæd/", pron: "já-pi / sad", es: "Feliz / Triste", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "I am happy to be here.", exEs: "Estoy feliz de estar aquí." },
  { id: "d39", en: "Beautiful", ipa: "/ˈbjuːtɪfəl/", pron: "biú-ti-ful", es: "Hermoso/a", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "What a beautiful sunset!", exEs: "¡Qué atardecer tan hermoso!" },
  { id: "d40", en: "Important", ipa: "/ɪmˈpɔːrtənt/", pron: "im-pór-tant", es: "Importante", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "This meeting is very important.", exEs: "Esta reunión es muy importante." },
  { id: "d41", en: "Ready", ipa: "/ˈredi/", pron: "ré-di", es: "Listo/a", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "Are you ready to start?", exEs: "¿Estás listo para empezar?" },
  { id: "d42", en: "Sure", ipa: "/ʃʊr/", pron: "shur", es: "Seguro / Claro", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "Are you sure about that?", exEs: "¿Estás seguro de eso?" },
  { id: "d43", en: "Clean / Dirty", ipa: "/kliːn / ˈdɜːrti/", pron: "klin / dér-ti", es: "Limpio / Sucio", cat: "Adjetivos", pos: "Adjetivo", level: "A1", exEn: "The room is very clean.", exEs: "La habitación está muy limpia." },
  { id: "d44", en: "Healthy", ipa: "/ˈhelθi/", pron: "jél-zi", es: "Saludable", cat: "Adjetivos", pos: "Adjetivo", level: "A2", exEn: "Walking is a healthy habit.", exEs: "Caminar es un hábito saludable." },

  // Trabajo y Tecnología
  { id: "d45", en: "Meeting", ipa: "/ˈmiːtɪŋ/", pron: "mí-ting", es: "Reunión", cat: "Trabajo y Tecnología", pos: "Sustantivo", level: "A2", exEn: "I have a meeting at 3 p.m.", exEs: "Tengo una reunión a las 3 p.m." },
  { id: "d46", en: "Computer", ipa: "/kəmˈpjuːtər/", pron: "kom-piú-ter", es: "Computadora", cat: "Trabajo y Tecnología", pos: "Sustantivo", level: "A1", exEn: "Turn on the computer.", exEs: "Enciende la computadora." },
  { id: "d47", en: "Password", ipa: "/ˈpæswɜːrd/", pron: "pás-uerd", es: "Contraseña", cat: "Trabajo y Tecnología", pos: "Sustantivo", level: "A2", exEn: "Don't share your password.", exEs: "No compartas tu contraseña." },
  { id: "d48", en: "Team", ipa: "/tiːm/", pron: "tim", es: "Equipo", cat: "Trabajo y Tecnología", pos: "Sustantivo", level: "A1", exEn: "We have a great team.", exEs: "Tenemos un gran equipo." },
  { id: "d49", en: "Project", ipa: "/ˈprɒdʒekt/", pron: "pró-yekt", es: "Proyecto", cat: "Trabajo y Tecnología", pos: "Sustantivo", level: "A2", exEn: "The project is finished.", exEs: "El proyecto está terminado." },
  { id: "d50", en: "Schedule", ipa: "/ˈskedʒuːl/", pron: "ské-yul", es: "Horario / Agenda", cat: "Trabajo y Tecnología", pos: "Sustantivo", level: "A2", exEn: "Let me check my schedule.", exEs: "Déjame revisar mi agenda." },

  // Viajes y Transporte
  { id: "d51", en: "Passport", ipa: "/ˈpæspɔːrt/", pron: "pás-port", es: "Pasaporte", cat: "Viajes y Ciudad", pos: "Sustantivo", level: "A1", exEn: "Here is my passport.", exEs: "Aquí está mi pasaporte." },
  { id: "d52", en: "Ticket", ipa: "/ˈtɪkɪt/", pron: "tí-ket", es: "Boleto / Tiquete", cat: "Viajes y Ciudad", pos: "Sustantivo", level: "A1", exEn: "I booked a round-trip ticket.", exEs: "Reservé un tiquete de ida y vuelta." },
  { id: "d53", en: "Hotel", ipa: "/hoʊˈtel/", pron: "jou-tél", es: "Hotel", cat: "Viajes y Ciudad", pos: "Sustantivo", level: "A1", exEn: "The hotel is near the beach.", exEs: "El hotel está cerca de la playa." },
  { id: "d54", en: "Flight", ipa: "/flaɪt/", pron: "flait", es: "Vuelo", cat: "Viajes y Ciudad", pos: "Sustantivo", level: "A2", exEn: "My flight leaves at 8 a.m.", exEs: "Mi vuelo sale a las 8 a.m." },
  { id: "d55", en: "Luggage", ipa: "/ˈlʌɡɪdʒ/", pron: "lá-guech", es: "Equipaje", cat: "Viajes y Ciudad", pos: "Sustantivo", level: "A2", exEn: "Where is the luggage claim?", exEs: "¿Dónde está el reclamo de equipaje?" },
  { id: "d56", en: "Street", ipa: "/striːt/", pron: "strit", es: "Calle", cat: "Viajes y Ciudad", pos: "Sustantivo", level: "A1", exEn: "Cross the street carefully.", exEs: "Cruza la calle con cuidado." },

  // Conectores y Palabras Clave
  { id: "d57", en: "And", ipa: "/ænd/", pron: "and", es: "Y", cat: "Conectores", pos: "Conjunción", level: "A1", exEn: "Coffee and milk.", exEs: "Café y leche." },
  { id: "d58", en: "But", ipa: "/bʌt/", pron: "bat", es: "Pero", cat: "Conectores", pos: "Conjunción", level: "A1", exEn: "I'm tired, but happy.", exEs: "Estoy cansado, pero feliz." },
  { id: "d59", en: "Or", ipa: "/ɔːr/", pron: "or", es: "O", cat: "Conectores", pos: "Conjunción", level: "A1", exEn: "Tea or coffee?", exEs: "¿Té o café?" },
  { id: "d60", en: "So", ipa: "/soʊ/", pron: "sou", es: "Así que / Entonces", cat: "Conectores", pos: "Conjunción", level: "A1", exEn: "It's raining, so take a taxi.", exEs: "Está lloviendo, así que toma un taxi." },
  { id: "d61", en: "However", ipa: "/haʊˈevər/", pron: "jau-é-ver", es: "Sin embargo", cat: "Conectores", pos: "Adverbio", level: "A2", exEn: "It's hard; however, it's worth it.", exEs: "Es difícil; sin embargo, vale la pena." },
  { id: "d62", en: "Also", ipa: "/ˈɔːlsoʊ/", pron: "ól-sou", es: "También / Además", cat: "Conectores", pos: "Adverbio", level: "A1", exEn: "I also speak Spanish.", exEs: "También hablo español." },

  // Falsos Amigos (Trampas para Hispanohablantes)
  { id: "d63", en: "Actually", ipa: "/ˈæktʃuəli/", pron: "ák-chua-li", es: "En realidad / De hecho (NO actualmente)", cat: "Falsos Amigos", pos: "Adverbio", level: "A2", exEn: "Actually, I live in Bogota.", exEs: "De hecho, vivo en Bogotá." },
  { id: "d64", en: "Embarrassed", ipa: "/ɪmˈbærəst/", pron: "im-bá-rast", es: "Avergonzado/a (NO embarazada)", cat: "Falsos Amigos", pos: "Adjetivo", level: "A2", exEn: "I felt so embarrassed!", exEs: "¡Me sentí tan avergonzado!" },
  { id: "d65", en: "Library", ipa: "/ˈlaɪbreri/", pron: "lái-bre-ri", es: "Biblioteca (NO librería)", cat: "Falsos Amigos", pos: "Sustantivo", level: "A1", exEn: "I study at the public library.", exEs: "Estudio en la biblioteca pública." },
  { id: "d66", en: "Sensible", ipa: "/ˈsensəbəl/", pron: "sén-si-bol", es: "Sensato/a (NO sensible)", cat: "Falsos Amigos", pos: "Adjetivo", level: "A2", exEn: "That is a very sensible decision.", exEs: "Esa es una decisión muy sensata." },
  { id: "d67", en: "Success", ipa: "/səkˈses/", pron: "sak-sés", es: "Éxito (NO suceso)", cat: "Falsos Amigos", pos: "Sustantivo", level: "A2", exEn: "Consistency brings success.", exEs: "La constancia trae éxito." },
  { id: "d68", en: "Realize", ipa: "/ˈriːəlaɪz/", pron: "ría-lais", es: "Darse cuenta (NO realizar)", cat: "Falsos Amigos", pos: "Verbo", level: "A2", exEn: "I didn't realize it was late.", exEs: "No me di cuenta de que era tarde." },
  { id: "d69", en: "Exit", ipa: "/ˈeksɪt/", pron: "ék-sit", es: "Salida (NO éxito)", cat: "Falsos Amigos", pos: "Sustantivo", level: "A1", exEn: "Where is the emergency exit?", exEs: "¿Dónde está la salida de emergencia?" },
  { id: "d70", en: "Assist", ipa: "/əˈsɪst/", pron: "a-síst", es: "Ayudar / Asistir ayudando (NO asistir a un evento → attend)", cat: "Falsos Amigos", pos: "Verbo", level: "A2", exEn: "How may I assist you?", exEs: "¿Cómo puedo ayudarle?" },

  // Tiempo y Fechas
  { id: "d71", en: "Morning", ipa: "/ˈmɔːrnɪŋ/", pron: "mór-ning", es: "Mañana (parte del día)", cat: "Tiempo", pos: "Sustantivo", level: "A1", exEn: "I drink coffee in the morning.", exEs: "Tomo café en la mañana." },
  { id: "d72", en: "Afternoon", ipa: "/ˌæftərˈnuːn/", pron: "áf-ter-nun", es: "Tarde", cat: "Tiempo", pos: "Sustantivo", level: "A1", exEn: "See you this afternoon.", exEs: "Nos vemos esta tarde." },
  { id: "d73", en: "Night", ipa: "/naɪt/", pron: "nait", es: "Noche", cat: "Tiempo", pos: "Sustantivo", level: "A1", exEn: "Good night, sleep well.", exEs: "Buenas noches, duerme bien." },
  { id: "d74", en: "Week", ipa: "/wiːk/", pron: "uik", es: "Semana", cat: "Tiempo", pos: "Sustantivo", level: "A1", exEn: "Have a great week!", exEs: "¡Que tengas una gran semana!" },
  { id: "d75", en: "Month", ipa: "/mʌnθ/", pron: "manz", es: "Mes", cat: "Tiempo", pos: "Sustantivo", level: "A1", exEn: "My birthday is next month.", exEs: "Mi cumpleaños es el próximo mes." },
  { id: "d76", en: "Year", ipa: "/jɪr/", pron: "iír", es: "Año", cat: "Tiempo", pos: "Sustantivo", level: "A1", exEn: "Happy New Year!", exEs: "¡Feliz Año Nuevo!" }
];
