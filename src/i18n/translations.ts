import type { Lang } from '../consts';

export function localePath(lang: Lang, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'es') {
    return normalized;
  }
  if (normalized === '/') {
    return '/ca/';
  }
  return `/ca${normalized}`;
}

export function switchLocalePath(currentPathname: string, targetLang: Lang): string {
  let base = currentPathname;
  if (base === '/ca' || base === '/ca/') {
    base = '/';
  } else if (base.startsWith('/ca/')) {
    base = base.slice(3);
  }
  return localePath(targetLang, base);
}

/**
 * URLs of the current page in every locale. `alternateHref` overrides the
 * other locale's URL when it does not mirror the current path (e.g. blog slugs).
 */
export function getLocaleHrefs(
  currentPathname: string,
  currentLang: Lang,
  alternateHref?: string,
): Record<Lang, string> {
  const hrefFor = (target: Lang) =>
    target === currentLang
      ? currentPathname
      : (alternateHref ?? switchLocalePath(currentPathname, target));
  return { es: hrefFor('es'), ca: hrefFor('ca') };
}

/** Formats a Date uniformly as DD/MM/YYYY across all locales. */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

export const UI_STRINGS = {
  es: {
    siteSubtitle: 'Meditación Zen en Castellón',
    skipToContent: 'Saltar al contenido principal',
    logoAlt: 'Emblema de Dojo Zen Castelló',
    navAriaLabel: 'Principal',
    langGroupLabel: 'Idioma',
    menuButton: 'Menú',
    nav: {
      home: 'Inicio',
      practice: 'Práctica',
      lineage: 'Linaje',
      resources: 'Recursos',
      gallery: 'Galería',
      blog: 'Blog',
    },
    footerTagline: 'Zazen en Castellón · Escuela Soto Zen',
    footerPrivacy: 'Política de privacidad',
    invitationDefaultHeading: '¿Quieres practicar la meditación en Castellón?',
    invitationDefaultCta: 'Ver detalles',
    readArticle: 'Leer',
    readAboutHidden: 'sobre',
  },
  ca: {
    siteSubtitle: 'Meditació Zen a Castelló',
    skipToContent: 'Salta al contingut principal',
    logoAlt: 'Emblema del Dojo Zen Castelló',
    navAriaLabel: 'Principal',
    langGroupLabel: 'Idioma',
    menuButton: 'Menú',
    nav: {
      home: 'Inici',
      practice: 'Pràctica',
      lineage: 'Llinatge',
      resources: 'Recursos',
      gallery: 'Galeria',
      blog: 'Blog',
    },
    footerTagline: 'Zazen a Castelló · Escola Soto Zen',
    footerPrivacy: 'Política de privacitat',
    invitationDefaultHeading: 'Vols practicar la meditació a Castelló?',
    invitationDefaultCta: 'Veure detalls',
    readArticle: 'Llegir',
    readAboutHidden: 'sobre',
  },
} as const;

export const HOME_CONTENT = {
  es: {
    heroKicker: 'Práctica abierta · Sin compromiso',
    heroTitle: 'Meditación Zen en Castellón',
    heroLead:
      'Tienes la oportunidad de practicar la meditación de la escuela Soto Zen en Castellón según las enseñanzas del maestro Lluís Nansen Salas. Una pausa semanal para calmar la mente y respirar en silencio compartido, abierta a todo el mundo y sin experiencia previa.',
    heroPrimaryCta: '¿Te interesa?',
    heroSecondaryCta: 'Qué hacemos en la práctica',
    heroImgAlt: 'Sala de meditación Zazen con cojines zafu sobre tarima de madera',
    practiceKicker: 'Escuela Soto Zen',
    practiceTitle: 'Sobre la meditación',
    practiceLead:
      'En cada sesión alternamos dos periodos de meditación sentada en silencio (Zazen) con un intervalo de marcha consciente (Kinhin), cultivando la atención plena sin buscar resultados.',
    practiceImgAlt: 'Practicante sentado en Zazen sobre cojín zafu',
    pillars: [
      {
        icon: 'self_improvement',
        title: 'Postura y mudra cósmico',
        body: 'Sentados sobre el zafu frente a la pared, con la columna erguida, la mirada a 45° y las manos sobre el hara.',
      },
      {
        icon: 'air',
        title: 'Respiración y Hishiryo',
        body: 'Respiración abdominal profunda y atención abierta, dejando pasar los pensamientos sin aferrarse ni rechazarlos.',
      },
      {
        icon: 'directions_walk',
        title: 'Kinhin',
        body: 'Caminata lenta en silencio entre las dos sentadas.',
      },
    ],
    practiceFootnote:
      'Solo necesitas ropa cómoda y estar a la hora · Facilitamos zafu y esterilla',
    practiceGuidePrefix: 'Sesiones guiadas por',
    scheduleKicker: 'Dónde y cuándo',
    scheduleTitle: 'Horario y ubicación',
    scheduleLabel: 'Horario semanal',
    venueLabel: 'Lugar de práctica',
    contactCta: 'Apúntate o más información',
    mapAriaLabel:
      'Mapa callejero de ubicación de Yoga Castellón en Calle Barrachina, 75, Castellón de la Plana',
    openMapsCta: 'Abrir en Google Maps',
    contactFormKicker: 'Contacto',
    contactFormTitle: 'Apúntate o pide más información',
    contactWhatsappLead:
      'La vía más rápida para confirmar asistencia o resolver dudas.',
    contactWhatsappBtn: 'Escribir por WhatsApp',
    contactFormLead: 'O envíanos un mensaje por correo:',
    contactNameLabel: 'Nombre',
    contactNameError: 'Escribe tu nombre para saber cómo dirigirnos a ti.',
    contactEmailLabel: 'Correo electrónico',
    contactEmailHint: 'Formato: nombre@ejemplo.com',
    contactEmailError: 'Introduce un correo electrónico válido (ejemplo: nombre@ejemplo.com).',
    contactMessageLabel: 'Mensaje',
    contactMessageError: 'Escribe un mensaje breve de al menos 10 caracteres.',
    contactSubmit: 'Enviar mensaje',
    contactSending: 'Enviando...',
    contactSuccess: 'Mensaje enviado. Gracias por escribirnos, te responderemos pronto por correo.',
    contactError:
      'No se pudo enviar el mensaje en este momento. Inténtalo de nuevo en unos minutos.',
    contactPrivacyPrefix: 'Solo usaremos estos datos para responder a tu consulta. Consulta nuestra',
    contactPrivacyLink: 'política de privacidad',
    contactPrivacyCheckboxBefore: 'He leído y acepto la',
    contactPrivacyCheckboxError: 'Debes aceptar la política de privacidad antes de enviar el mensaje.',
    blogKicker: 'Blog',
    blogTitle: 'Últimas publicaciones',
    blogViewAll: 'Ver todas',
  },
  ca: {
    heroKicker: 'Pràctica oberta · Sense compromís',
    heroTitle: 'Meditació Zen a Castelló',
    heroLead:
      'Tens l’oportunitat de practicar la meditació de l’escola Soto Zen a Castelló segons els ensenyaments del mestre Lluís Nansen Salas. Una pausa setmanal per calmar la ment i respirar en silenci compartit, oberta a tothom i sense experiència prèvia.',
    heroPrimaryCta: 'T’interessa?',
    heroSecondaryCta: 'Què fem a la pràctica',
    heroImgAlt: 'Sala de meditació Zazen amb coixins zafu sobre tarima de fusta',
    practiceKicker: 'Escola Soto Zen',
    practiceTitle: 'Sobre la meditació',
    practiceLead:
      'En cada sessió alternem dos períodes de meditació asseguda en silenci (Zazen) amb un interval de marxa conscient (Kinhin), cultivant l’atenció plena sense cercar resultats.',
    practiceImgAlt: 'Practicant assegut en Zazen sobre coixí zafu',
    pillars: [
      {
        icon: 'self_improvement',
        title: 'Postura i mudra còsmic',
        body: 'Asseguts sobre el zafu davant la paret, amb la columna dreta, la mirada a 45° i les mans sobre l’hara.',
      },
      {
        icon: 'air',
        title: 'Respiració i Hishiryo',
        body: 'Respiració abdominal profunda i atenció oberta, deixant passar els pensaments sense aferrar-s’hi ni rebutjar-los.',
      },
      {
        icon: 'directions_walk',
        title: 'Kinhin',
        body: 'Caminada lenta en silenci entre les dues assegudes.',
      },
    ],
    practiceFootnote:
      'Només necessites roba còmoda i ser-hi a l’hora · Facilitem zafu i estoreta',
    practiceGuidePrefix: 'Sessions guiades per',
    scheduleKicker: 'On i quan',
    scheduleTitle: 'Horari i ubicació',
    scheduleLabel: 'Horari setmanal',
    venueLabel: 'Lloc de pràctica',
    contactCta: 'Apunta’t o més informació',
    mapAriaLabel:
      'Mapa de carrers amb la ubicació de Yoga Castellón al Carrer Barrachina, 75, Castelló de la Plana',
    openMapsCta: 'Obrir a Google Maps',
    contactFormKicker: 'Contacte',
    contactFormTitle: 'Apunta’t o demana més informació',
    contactWhatsappLead:
      'La via més ràpida per confirmar assistència o resoldre dubtes.',
    contactWhatsappBtn: 'Escriure per WhatsApp',
    contactFormLead: 'O envia’ns un missatge per correu:',
    contactNameLabel: 'Nom',
    contactNameError: 'Escriu el teu nom per saber com dirigir-nos a tu.',
    contactEmailLabel: 'Correu electrònic',
    contactEmailHint: 'Format: nom@exemple.com',
    contactEmailError: 'Introdueix un correu electrònic vàlid (exemple: nom@exemple.com).',
    contactMessageLabel: 'Missatge',
    contactMessageError: 'Escriu un missatge breu d’almenys 10 caràcters.',
    contactSubmit: 'Enviar missatge',
    contactSending: 'Enviant...',
    contactSuccess: 'Missatge enviat. Gràcies per escriure’ns, et respondrem prompte per correu.',
    contactError:
      'No s’ha pogut enviar el missatge en aquest moment. Torna-ho a intentar d’aquí a uns minuts.',
    contactPrivacyPrefix: 'Només farem servir aquestes dades per respondre la teua consulta. Consulta la nostra',
    contactPrivacyLink: 'política de privacitat',
    contactPrivacyCheckboxBefore: 'He llegit i accepte la',
    contactPrivacyCheckboxError: 'Has d’acceptar la política de privacitat abans d’enviar el missatge.',
    blogKicker: 'Blog',
    blogTitle: 'Últimes publicacions',
    blogViewAll: 'Veure totes',
  },
} as const;

export const PRACTICA_CONTENT = {
  es: {
    metaTitle: 'Meditación Zazen en Castellón',
    metaDescription:
      'Fundamentos del Zen, la escuela Soto, la meditación sentada (Zazen), la marcha consciente (Kinhin) y la técnica corporal en Dojo Zen Castelló.',
    kicker: 'Fundamentos y técnica · Escuela Soto Zen',
    title: 'Sobre la práctica',
    lead: 'Todo lo que necesitas saber sobre el Zen, la escuela Soto, la meditación sentada (Zazen), la marcha consciente (Kinhin) y la técnica corporal reunido en una sola lectura.',
    jumpAriaLabel: 'Índice de secciones',
    jumpTecnica: 'Técnica',
    zenKicker: '01 · El origen',
    zenTitle: 'Zen',
    zenParagraphs: [
      'El Zen es una escuela del budismo Mahayana que se desarrolló en China (como Chan) y floreció en Japón. Se centra en la meditación sentada (zazen) como vía principal para el despertar (satori o kenshó).',
      'Es una práctica de atención plena que pone el acento en la experiencia directa y no dogmática de la realidad, evitando la dependencia de textos o rituales complejos. En esencia, el Zen busca comprender que la iluminación no es un objetivo futuro, sino la naturaleza presente de nuestra mente.',
    ],
    sotoKicker: '02 · La escuela',
    sotoTitle: 'Soto Zen',
    sotoParagraphs: [
      'El Soto Zen es una de las dos escuelas principales del budismo Zen japonés, conocida como la escuela de la «iluminación silenciosa». Fue introducida en Japón en el siglo XIII por Eihei Dōgen Zenji.',
      'Su práctica central es el Shikantaza, que significa «simplemente sentarse». Esta meditación sentada se realiza sin objetivo ni apego, sin intentar conseguir nada; enfatiza la práctica diaria en todas las actividades y la continuidad a lo largo de la vida con un enfoque gradual y sereno.',
    ],
    zazenKicker: '03 · Meditación sentada',
    zazenTitle: 'Zazen',
    zazenImgAlt: 'Cojín zafu negro y esterilla zabutón sobre tarima de madera',
    zazenParagraphs: [
      'Za significa sentarse y Zen, meditación o absorción. Zazen es una práctica psicofísica que pretende la extinción de la dualidad sujeto-objeto y el regreso a nuestra naturaleza original: sin juzgar, sin elegir.',
      'Durante la práctica tomamos conciencia del presente prestando atención a la respiración —lo que está pasando ahora— y a la postura del cuerpo —lo que hay aquí—. Dejamos pasar los pensamientos irruptivos sin seguirlos ni rechazarlos, observando su impermanencia y vacuidad.',
    ],
    zazenQuote:
      '«Estudiar la Vía del Buda es estudiarse a sí mismo. Estudiarse a sí mismo es olvidarse de sí mismo. Olvidarse de sí mismo es ser iluminado por todas las cosas.» — Eihei Dōgen, Shobogenzo',
    kinhinKicker: '04 · Meditación caminando',
    kinhinTitle: 'Kinhin',
    kinhinImgAlt:
      'Ilustración de la postura shashu de pie y esquema del avance de medio paso en Kinhin',
    kinhinParagraphs: [
      'Kinhin es la palabra japonesa que describe la meditación caminando que se practica como complemento al Zazen. Consiste en caminar muy despacio, en fila, en el sentido de las agujas del reloj y en sincronía con la respiración, manteniendo la columna recta y las manos en shashu (el puño izquierdo cerrado alrededor del pulgar, cubierto por la mano derecha a la altura del pecho).',
      'Durante la inspiración levantamos el pie de atrás y avanzamos medio paso; al espirar apoyamos el pie en el suelo dejando caer el peso sobre la raíz del dedo gordo mientras nos estiramos verticalmente. Así mantenemos el recogimiento interior en el movimiento e integramos la quietud de la mente con el dinamismo del cuerpo.',
    ],
    tecnicaKicker: '05 · Cuerpo, aliento y mente',
    tecnicaTitle: 'Técnica de la práctica',
    tecnicaLead:
      'Desarrollamos esta experiencia trabajando tres áreas: la postura, la respiración y la actitud mental. La respiración hace de puente entre el cuerpo y la mente:',
    tecnicaImgAlt:
      'Esquema lateral de la postura de Zazen: espalda recta, eje vertical, mirada a 45° y respiración abdominal',
    tecnicaPillars: [
      {
        icon: 'self_improvement',
        title: '1. La postura',
        body: 'Sentado sobre el trípode rodillas-coxis, pelvis basculada, hombros relajados hacia atrás, manos sobre el regazo formando el mudra, nuca estirada, mentón recogido, nariz alineada con el ombligo, lengua apoyada en el paladar tras los incisivos y ojos entreabiertos con mirada desenfocada.',
      },
      {
        icon: 'air',
        title: '2. La respiración',
        body: 'La postura correcta lleva a la respiración correcta: una respiración abdominal, lenta y profunda, con predominio de la espiración larga desde el hara, dejando que la inspiración surja de forma natural.',
      },
      {
        icon: 'psychology',
        title: '3. La actitud mental',
        body: 'La respiración correcta lleva a la actitud mental correcta: la atención abierta al presente (Hishiryo), dejando pasar los pensamientos sin alimentarlos ni luchar contra ellos para fundirnos con todas las existencias.',
      },
    ],
  },
  ca: {
    metaTitle: 'Meditació Zazen a Castelló',
    metaDescription:
      'Fonaments del Zen, l’escola Soto, la meditació asseguda (Zazen), la marxa conscient (Kinhin) i la tècnica corporal al Dojo Zen Castelló.',
    kicker: 'Fonaments i tècnica · Escola Soto Zen',
    title: 'Sobre la pràctica',
    lead: 'Tot el que cal saber sobre el Zen, l’escola Soto, la meditació asseguda (Zazen), la marxa conscient (Kinhin) i la tècnica corporal reunit en una sola lectura.',
    jumpAriaLabel: 'Índex de seccions',
    jumpTecnica: 'Tècnica',
    zenKicker: '01 · L’origen',
    zenTitle: 'Zen',
    zenParagraphs: [
      'El Zen és una escola del budisme Mahayana que es va desenvolupar a la Xina (com a Chan) i va florir al Japó. Es centra en el zazen (meditació asseguda) com a via principal per aconseguir la il·luminació (satori o kenshó).',
      'És una pràctica d’atenció plena i despertar que posa l’accent en l’experiència directa i no dogmàtica de la realitat, evitant la dependència de textos o rituals complexos. En essència, el Zen busca la comprensió que la il·luminació no és un objectiu futur, sinó la naturalesa present de la nostra ment.',
    ],
    sotoKicker: '02 · L’escola',
    sotoTitle: 'Soto Zen',
    sotoParagraphs: [
      'El Soto Zen és una de les dues escoles principals del budisme Zen japonès, coneguda com l’escola de la «il·luminació silenciosa». Va ser introduïda al Japó al segle XIII per Dōgen Zenji.',
      'La seva pràctica central és el Shikantaza, que significa «simplement seure». Aquesta meditació asseguda (zazen) es realitza sense objectiu ni aferrament, sense intentar aconseguir res; és la realització de la naturalesa de Buda en si mateixa. Emfatitza la pràctica diària en totes les activitats i la continuïtat al llarg de la vida amb un enfocament gradual i suau.',
    ],
    zazenKicker: '03 · Meditació asseguda',
    zazenTitle: 'Zazen',
    zazenImgAlt: 'Coixí zafu negre i estoreta zabuton sobre tarima de fusta',
    zazenParagraphs: [
      'Za: seure; Zen: meditació, absorció. Zazen és la meditació desenvolupada pel Budisme Zen al Japó. És una pràctica psicofísica que pretén l’experiència de la unió amb el Cosmos, l’extinció de la dualitat subjecte-objecte i la tornada a la nostra naturalesa original: sense jutjar, sense triar.',
      'Durant aquesta pràctica prenem consciència del present fent atenció a la respiració, que és el que està passant ara, i a la postura del cos, que és el que hi ha aquí. Deixem passar els pensaments irruptius, que de tant en tant apareixen, sense seguir-los ni rebutjar-los, observant la seva impermanència i la seva vacuïtat.',
    ],
    zazenQuote:
      '«Estudiar la Via del Buda és estudiar-se a si mateix. Estudiar-se a si mateix és oblidar-se de si mateix. Oblidar-se de si mateix és ser concretat per totes les coses.» — Mestre Dōgen, el Shobogenzo',
    kinhinKicker: '04 · Meditació caminant',
    kinhinTitle: 'Kinhin',
    kinhinImgAlt:
      'Il·lustració de la postura shashu dempeus i esquema de l’avanç de mig pas en Kinhin',
    kinhinParagraphs: [
      'Kinhin és la paraula japonesa que descriu la meditació caminant que es practica com a complement al Zazen. La tècnica consisteix a caminar molt lentament, en fila, en el sentit de les agulles del rellotge, de manera sincronitzada amb la respiració. La columna vertebral es manté recta, el cap dret i les mans col·locades a la posició shashu (el puny esquerre tancat al voltant del polze, cobert per la mà dreta, a l’alçada del pit).',
      'Durant la inspiració aixequem el peu de darrere, l’avancem mig pas, i en espirar recolzem el peu a terra deixant caure tot el pes sobre l’arrel del dit gros, alhora que ens estirem verticalment i premem els dos punys entre si. D’aquesta manera, el recolliment interior es manté en el moviment i s’integra la quietud de la ment amb el dinamisme del cos.',
    ],
    tecnicaKicker: '05 · Cos, alè i ment',
    tecnicaTitle: 'Tècnica de la pràctica',
    tecnicaLead:
      'Aquesta experiència la desenvolupem treballant tres àrees: la postura, la respiració i l’actitud mental. La respiració fa de pont entre la nostra matèria, el cos, i el nostre esperit, la ment:',
    tecnicaImgAlt:
      'Esquema lateral de la postura de Zazen: esquena dreta, eix vertical, mirada a 45° i respiració abdominal',
    tecnicaPillars: [
      {
        icon: 'self_improvement',
        title: '1. La postura',
        body: 'Assegut sobre el trípode genolls-coxis, pelvis basculada, espatlles relaxades cap enrere, mans sobre la falda formant un mudra, clatell estirat, mentó recollit, nas alineat amb el melic, orelles amb les espatlles, llengua enganxada al paladar darrere dels incisius, ulls entreoberts i mirada desenfocada.',
      },
      {
        icon: 'air',
        title: '2. La respiració',
        body: 'La postura correcta porta a la respiració correcta: respiració abdominal, lenta i poderosa, amb predomini de l’espiració, que produeix un massatge als intestins i deixa que la inspiració sorgeixi de manera natural.',
      },
      {
        icon: 'psychology',
        title: '3. L’actitud mental',
        body: 'La respiració correcta porta a l’actitud mental correcta: l’atenció al present (Hishiryo) deixant passar els pensaments sense seguir-los ni rebutjar-los és l’actitud que ens fondrà amb totes les existències.',
      },
    ],
  },
} as const;

export const LINAJE_CONTENT = {
  es: {
    metaTitle: 'Linaje Soto Zen y maestros',
    metaDescription:
      'Cadena histórica de transmisión directa del Soto Zen desde Buda Sakyamuni, Bodhidharma y Eihei Dōgen hasta Taisen Deshimaru, Roland Yuno Rech y Lluís Nansen Salas.',
    kicker: 'Transmisión directa · India · China · Japón · Europa',
    title: 'Linaje Soto Zen',
    lead: 'El Zen se transmite de persona a persona, de maestro a discípulo, a través de la práctica viva de Zazen. Esta es la cadena histórica que une al Buda histórico con nuestro dojo en Castellón.',
    jumpAriaLabel: 'Maestros del linaje',
    masters: [
      {
        id: 'sakyamuni',
        shortName: 'Sakyamuni',
        name: 'Buda Sakyamuni',
        badge: 'El Buda histórico',
        era: 'Siglo VI a.C. · Norte de la India',
        image: '/images/linaje-sakyamuni.webp',
        width: 600,
        height: 600,
        highlighted: false,
        paragraphs: [
          'Nació como el príncipe Siddhartha Gautama en el norte de la India. Tras percibir el sufrimiento de la vejez, la enfermedad y la muerte, renunció a su vida palaciega a los 29 años en busca de la verdad.',
          'Mediante la meditación profunda alcanzó el despertar bajo el árbol Bodhi. Desde entonces dedicó su vida a enseñar el Dharma (las Cuatro Nobles Verdades y el Noble Camino Óctuple) como vía hacia el fin del sufrimiento.',
        ],
      },
      {
        id: 'bodhidharma',
        shortName: 'Bodhidharma',
        name: 'Bodhidharma',
        badge: 'Primer Patriarca del Chan',
        era: 'Siglo VI d.C. · India → China',
        image: '/images/linaje-bodhidharma.gif',
        width: 512,
        height: 512,
        highlighted: false,
        paragraphs: [
          'Monje budista indio (tradicionalmente el 28.º Patriarca) al que se atribuye la introducción del budismo Chan en China, más tarde conocido en Japón como Zen.',
          'Famoso por su encuentro con el Emperador Wu y sus nueve años de meditación «frente a un muro», centró su enseñanza en la realización directa de la mente de Buda sin depender de escrituras ni rituales: «apuntar directamente al corazón del hombre».',
        ],
      },
      {
        id: 'dogen',
        shortName: 'Dōgen',
        name: 'Eihei Dōgen Zenji',
        badge: 'Fundador del Soto Zen',
        era: '1200–1253 · China → Japón',
        image: '/images/linaje-dogen.jpg',
        width: 1200,
        height: 675,
        highlighted: false,
        paragraphs: [
          'Fundador de la escuela Soto Zen en Japón tras viajar a China y recibir allí la transmisión del linaje. Es venerado como uno de los pensadores más profundos de la tradición japonesa.',
          'Su enseñanza clave es el Shikantaza («simplemente sentarse»), un zazen sin objetivo donde la práctica misma es realización. Condensó su obra en el monumental Shōbōgenzō (El Tesoro del Ojo del Dharma Verdadero).',
        ],
      },
      {
        id: 'sawaki',
        shortName: 'Sawaki',
        name: 'Kōdō Sawaki',
        badge: '«Kōdō sin hogar»',
        era: '1880–1965 · Japón',
        image: '/images/linaje-kodo-sawaki.webp',
        width: 640,
        height: 914,
        highlighted: false,
        paragraphs: [
          'Uno de los maestros Soto Zen más influyentes del siglo XX. Conocido como Musei Kōdō («Kōdō sin hogar») porque rechazó instalarse en un templo fijo, dedicó su vida a revitalizar la práctica de Zazen por todo Japón.',
          'Viajó incansablemente organizando retiros (sesshin) para monjes y laicos en universidades y prisiones, situando el Zazen como el eje esencial de la existencia.',
        ],
      },
      {
        id: 'deshimaru',
        shortName: 'Deshimaru',
        name: 'Taisen Deshimaru',
        badge: 'Difusión del Zen en Europa',
        era: '1914–1982 · Japón → París',
        image: '/images/linaje-deshimaru.webp',
        width: 554,
        height: 554,
        highlighted: false,
        paragraphs: [
          'Discípulo de Kōdō Sawaki, recibió de su maestro el encargo de llevar el Zen a Occidente. En 1967 llegó a París y dedicó el resto de su vida a enseñar la práctica del Zazen, al que llamaba la «médula» del Zen.',
          'Fundó numerosos dojos y el primer gran templo Zen europeo (La Gendronnière), conectando la tradición oriental con la vida contemporánea en Europa.',
        ],
      },
      {
        id: 'rech',
        shortName: 'Roland Rech',
        name: 'Roland Yuno Rech',
        badge: 'Templo Gyōbutsuji',
        era: 'París, 1944 · Francia · Europa',
        image: '/images/linaje-roland-rech.jpg',
        width: 445,
        height: 612,
        highlighted: false,
        paragraphs: [
          'Uno de los principales discípulos de Taisen Deshimaru, de quien recibió la ordenación de monje en 1974. Tras el fallecimiento de su maestro recibió la transmisión del Dharma de Niwa Zenji en 1984.',
          'Dirige el templo Zen Gyōbutsuji en Niza y es vicepresidente de la Asociación Zen Internacional (AZI), centrando su labor en la práctica del zazen aplicada a la vida cotidiana.',
        ],
      },
      {
        id: 'nansen',
        shortName: 'Lluís Nansen',
        name: 'Lluís Nansen Salas',
        badge: 'Maestro guía actual',
        era: 'Barcelona, 1965 · Dojo Zen Kannon',
        image: '/images/linaje-lluis-nansen.jpg',
        width: 1200,
        height: 803,
        highlighted: true,
        paragraphs: [
          'Licenciado en Física Teórica, inició la práctica del Zen en 1991 y recibió la ordenación de monje en 1995. En 2016 recibió la transmisión del Dharma de su maestro Roland Yuno Rech.',
          'Es fundador y director del Dojo Zen Barcelona Kannon desde 2008. Su labor hace accesible la Vía de Buda y la práctica de la atención plena en nuestro entorno, guiando también la práctica de nuestro dojo en Castellón (coordinado localmente por el bodhisattva Vicent Gyoko Breva).',
        ],
      },
    ],
  },
  ca: {
    metaTitle: 'Llinatge Soto Zen i mestres',
    metaDescription:
      'Cadena històrica de transmissió directa del Soto Zen des de Buda Sakyamuni, Bodhidharma i Dōgen Zenji fins a Taisen Deshimaru, Roland Yuno Rech i Lluís Nansen Salas.',
    kicker: 'Transmissió directa · Índia · Xina · Japó · Europa',
    title: 'Llinatge Soto Zen',
    lead: 'El Zen es transmet de persona a persona, de mestre a deixeble, a través de la pràctica viva de Zazen. Aquesta és la cadena històrica que uneix el Buda històric amb el nostre dojo a Castelló.',
    jumpAriaLabel: 'Mestres del llinatge',
    masters: [
      {
        id: 'sakyamuni',
        shortName: 'Sakyamuni',
        name: 'Buda Sakyamuni',
        badge: 'El Buda històric',
        era: 'Segle VI aC · Nord de l’Índia',
        image: '/images/linaje-sakyamuni.webp',
        width: 600,
        height: 600,
        highlighted: false,
        paragraphs: [
          'El Buda Śākyamuni és la figura central del budisme, el Buda històric. Va néixer com el príncep Siddhartha Gautama al nord de l’Índia al segle VI aC. Després de viure envoltat de luxe, es va adonar del patiment (vellesa, malaltia i mort) i va renunciar a la seva vida palatina als 29 anys per buscar la veritat.',
          'Mitjançant la meditació profunda, va assolir la Il·luminació (el despertar) sota un arbre Bodhi. A partir d’aquell moment, va ser conegut com el Buda («El Despert») i va dedicar la resta de la seva vida a ensenyar el Dharma (les Quatre Nobles Veritats i el Noble Camí Òctuple) com a camí cap a la fi del patiment.',
        ],
      },
      {
        id: 'bodhidharma',
        shortName: 'Bodhidharma',
        name: 'Bodhidharma',
        badge: 'Primer Patriarca del Chan',
        era: 'Segle VI dC · Índia → Xina',
        image: '/images/linaje-bodhidharma.gif',
        width: 512,
        height: 512,
        highlighted: false,
        paragraphs: [
          'Bodhidharma va ser un monjo budista indi (tradicionalment el 28è Patriarca) al qual se li atribueix la introducció del budisme Chan a la Xina al segle VI dC. El Chan, més tard conegut al Japó com Zen, el considera el seu Primer Patriarca.',
          'La seva figura està envoltada de llegendes; la més famosa explica la trobada amb l’Emperador Wu i la posterior meditació de nou anys «davant un mur». El seu ensenyament es va centrar en la realització directa de la ment de Buda inherent, sense dependre de les escriptures ni rituals, resumint-ho a «apuntar directament al cor de l’home».',
        ],
      },
      {
        id: 'dogen',
        shortName: 'Dōgen',
        name: 'Eihei Dōgen Zenji',
        badge: 'Fundador del Soto Zen',
        era: '1200–1253 · Xina → Japó',
        image: '/images/linaje-dogen.jpg',
        width: 1200,
        height: 675,
        highlighted: false,
        paragraphs: [
          'Dōgen Zenji (1200–1253) és el fundador de l’escola Soto Zen al Japó. Després de qüestionar-se la pràctica budista, va viatjar a la Xina, on va rebre la transmissió del llinatge Soto.',
          'El seu ensenyament clau és el Shikantaza («simplement seure»), la pràctica del zazen sense objectiu, on la pràctica és la realització de la il·luminació en si mateixa. Dōgen va condensar la seva filosofia al monumental Shōbōgenzō (El Tresor de l’Ull del Dharma Veritable), destacant la importància de la pràctica diària en tots els aspectes de la vida.',
        ],
      },
      {
        id: 'sawaki',
        shortName: 'Sawaki',
        name: 'Kōdō Sawaki',
        badge: '«Kōdō sense llar»',
        era: '1880–1965 · Japó',
        image: '/images/linaje-kodo-sawaki.webp',
        width: 640,
        height: 914,
        highlighted: false,
        paragraphs: [
          'Kōdō Sawaki (1880–1965) va ser un influent i carismàtic mestre Zen japonès de l’escola Sōtō, considerat un dels més importants del segle XX. Va dedicar la seva vida a revitalitzar la pràctica de la meditació (Zazen) al Japó.',
          'Se’l coneixia com a «Kōdō sense llar» (Musei Kōdō) perquè va rebutjar instal·lar-se en un temple, preferint viatjar per tot el país organitzant sesshin (retirs de meditació) i ensenyant a monjos i laics, tant a universitats com a presons, emfatitzant el Zazen com l’eix central i essencial de l’existència.',
        ],
      },
      {
        id: 'deshimaru',
        shortName: 'Deshimaru',
        name: 'Taisen Deshimaru',
        badge: 'Difusió del Zen a Europa',
        era: '1914–1982 · Japó → París',
        image: '/images/linaje-deshimaru.webp',
        width: 554,
        height: 554,
        highlighted: false,
        paragraphs: [
          'Taisen Deshimaru (1914–1982) va ser un mestre Zen japonès, reconegut com el principal responsable de la difusió i establiment del Zen Sōtō a Europa durant el segle XX. Deixeble del mestre Kōdō Sawaki, va ser ordenat monjo poc abans de la mort del seu mestre, rebent l’encàrrec d’exportar el Zen a Occident.',
          'El 1967 va arribar a París i va dedicar la resta de la seva vida a ensenyar la pràctica de Zazen, que ell anomenava la «medul·la» del Zen. Va fundar nombrosos dōjōs i el primer gran temple Zen europeu (La Gendronnière), connectant la tradició oriental amb la mentalitat occidental.',
        ],
      },
      {
        id: 'rech',
        shortName: 'Roland Rech',
        name: 'Roland Yuno Rech',
        badge: 'Temple Gyōbutsuji',
        era: 'París, 1944 · França · Europa',
        image: '/images/linaje-roland-rech.jpg',
        width: 445,
        height: 612,
        highlighted: false,
        paragraphs: [
          'Roland Yuno Rech (París, 1944) és un mestre Zen francès pertanyent al llinatge Sōtō. És un dels deixebles principals de Taisen Deshimaru, a qui va conèixer el 1972 i de qui va rebre l’ordenació de monjo el 1974.',
          'Després de la mort de Deshimaru va rebre la transmissió del Dharma del mestre Niwa Zenji el 1984. Dirigeix el temple Zen Gyōbutsuji a Niça i és vicepresident de l’Associació Zen Internacional (AZI), centrant la seva feina en la pràctica de zazen i l’aplicació dels ensenyaments budistes a la vida quotidiana.',
        ],
      },
      {
        id: 'nansen',
        shortName: 'Lluís Nansen',
        name: 'Lluís Nansen Salas',
        badge: 'Mestre guia actual',
        era: 'Barcelona, 1965 · Dojo Zen Kannon',
        image: '/images/linaje-lluis-nansen.jpg',
        width: 1200,
        height: 803,
        highlighted: true,
        paragraphs: [
          'Lluís Nansen Salas (Barcelona, 1965) és un mestre Zen de l’escola Sōtō. Llicenciat en Física Teòrica, combina aquesta formació científica amb la profunditat del Zen en els seus ensenyaments. Va iniciar la pràctica el 1991, va rebre l’ordenació de monjo el 1995 i el 2016 va rebre la transmissió del Dharma del seu mestre Roland Yuno Rech.',
          'És el fundador i director del Dojo Zen Barcelona Kannon des de 2008. La seva tasca se centra a ensenyar la Via de Buda a Occident fent accessible la pràctica de l’atenció plena, guiant també la pràctica del nostre dojo a Castelló (coordinat localment pel bodhisattva Vicent Gyoko Breva).',
        ],
      },
    ],
  },
} as const;

export const RECURSOS_CONTENT = {
  es: {
    metaTitle: 'Textos, sutras y vídeos de Budismo Zen',
    metaDescription:
      'Textos descargables, sutras de la práctica y mediateca audiovisual del Dojo Zen Castelló.',
    kicker: 'Archivo del dojo · Textos · Sutras · Mediateca',
    title: 'Recursos',
    lead: 'Material de estudio y consulta del dojo reunido en una sola página: textos descargables, sutras de la práctica y mediateca audiovisual.',
    jumpAriaLabel: 'Secciones de recursos',
    jumpTextos: 'Textos',
    jumpSutras: 'Sutras',
    jumpMediateca: 'Mediateca',
    openPdf: 'Abrir documento',
    openPdfHiddenPrefix: 'de',
    watchVideo: 'Ver vídeo',
    textosKicker: 'Lecturas y manuales',
    textosTitle: 'Textos',
    textosLead:
      'Documentos de referencia para profundizar en los fundamentos del Zen Soto, la postura y los textos clásicos de la tradición.',
    textos: [
      {
        meta: 'Gudo Nishijima',
        title: 'Introducción al Budismo y Práctica del Zen',
        description: 'Edición en español para quienes se acercan por primera vez al dojo.',
        href: '/docs/ibpz-spanish.pdf',
        featured: true,
      },
      {
        meta: 'Shunryu Suzuki',
        title: 'Mente Zen, Mente de Principiante',
        description: 'Charlas clásicas sobre la actitud abierta y fresca en la práctica diaria.',
        href: '/docs/mente-zen-mente-principiante.pdf',
        featured: true,
      },
      {
        meta: 'OSHO',
        title: 'El libro de la nada',
        description: 'Textos breves sobre la vacuidad y la atención en la vida cotidiana.',
        href: '/docs/el-libro-de-la-nada.pdf',
        featured: false,
      },
      {
        meta: 'Práctica',
        title: 'Manual Zen',
        description:
          'Indicaciones prácticas sobre la postura, el zafu, el kinhin y las formas en el dojo.',
        href: '/docs/manual-zen.pdf',
        featured: false,
      },
      {
        meta: 'Eihei Dōgen',
        title: 'Fukanzazengi — Eihei Kōroku Vol. 8',
        description:
          'Recomendación universal para la práctica de Zazen escrita por el fundador del Soto Zen.',
        href: '/docs/fukanzazengi-eihei-koroku-vol-8.pdf',
        featured: false,
      },
    ],
    sutrasKicker: 'Cantos y recitaciones',
    sutrasTitle: 'Sutras',
    sutrasLead:
      'Los mismos sutras y cantos tradicionales de la práctica Soto Zen (Hannya Shingyo, los cuatro votos, dedicatorias y sutra del kesa) en dos versiones: fonética sino-japonesa y traducción al catalán.',
    sutras: [
      {
        meta: 'Fonética sino-japonesa',
        title: 'Sutras en japonés',
        description:
          'Sutra del Kesa, Maka Hannya Haramita Shingyo, Shiguseiganmon (los cuatro votos) y Eko (dedicatorias).',
        href: '/docs/sutras.pdf',
      },
      {
        meta: 'Traducción al catalán',
        title: 'Sutras en catalán',
        description:
          'Los mismos sutras traducidos al catalán (Zen Kannon): Cant del cor de la Gran Saviesa Perfecta, los cuatro votos, dedicatorias y canto del kesa.',
        href: '/docs/cant-del-cor-gran-saviesa-perfecta.pdf',
      },
    ],
    mediatecaKicker: 'Archivo audiovisual',
    mediatecaTitle: 'Mediateca',
    mediatecaLead:
      'Documentales, cantos y piezas audiovisuales seleccionadas para acompañar el estudio de la tradición Zen.',
    videos: [
      {
        meta: 'Documental · Subtítulos en español',
        title: 'La vida de Dogen',
        description: 'Biografía del fundador de la escuela Soto Zen en Japón.',
        href: 'https://www.youtube.com/watch?v=SuC9oA0AfFc',
      },
      {
        meta: 'Documental · 2005',
        title: 'El canto del dragón',
        description:
          'Centrado en el budismo Zen de la escuela Soto, protagonizado por el maestro Stéphane Thibaut (Kosen) junto a Joel Daguerre.',
        href: 'https://www.youtube.com/watch?v=cPYqA22cvlg',
      },
      {
        meta: 'Cine · Película',
        title: 'Un Buda',
        description: 'Película sobre la búsqueda interior y la práctica meditativa.',
        href: 'https://www.youtube.com/watch?v=P4Xy6dWlqHE',
      },
      {
        meta: 'Fragmento · Cómo cocinar tu vida',
        title: 'Escena de las teteras',
        description:
          'Documental alemán de 2006–2007 dirigido por Doris Dörrie que usa la cocina y el budismo zen como metáfora para hablar de autocuidado, atención plena y convivencia.',
        href: 'https://www.youtube.com/watch?v=09eXjOdO2rI',
      },
    ],
  },
  ca: {
    metaTitle: 'Textos, sutres i vídeos de Budisme Zen',
    metaDescription:
      'Textos descarregables, sutres de la pràctica i mediateca audiovisual del Dojo Zen Castelló.',
    kicker: 'Arxiu del dojo · Textes · Sutres · Mediateca',
    title: 'Recursos',
    lead: 'Material d’estudi i consulta del dojo reunit en una sola pàgina: textos descarregables, sutres de la pràctica i mediateca audiovisual.',
    jumpAriaLabel: 'Seccions de recursos',
    jumpTextos: 'Textes',
    jumpSutras: 'Sutres',
    jumpMediateca: 'Mediateca',
    openPdf: 'Obrir document',
    openPdfHiddenPrefix: 'de',
    watchVideo: 'Veure vídeo',
    textosKicker: 'Lectures i manuals',
    textosTitle: 'Textes',
    textosLead:
      'Documents de referència per aprofundir en els fonaments del Zen Soto, la postura i els textos clàssics de la tradició.',
    textos: [
      {
        meta: 'Gudo Nishijima',
        title: 'Introducció al Budisme i Pràctica del Zen',
        description: 'Edició introductòria per a qui s’acosta per primera vegada al dojo.',
        href: '/docs/ibpz-spanish.pdf',
        featured: true,
      },
      {
        meta: 'Shunryu Suzuki',
        title: 'Mente Zen, Mente de Principiante',
        description: 'Xerrades clàssiques sobre l’actitud oberta i fresca en la pràctica diària.',
        href: '/docs/mente-zen-mente-principiante.pdf',
        featured: true,
      },
      {
        meta: 'OSHO',
        title: 'El libro de la nada',
        description: 'Textos breus sobre la vacuïtat i l’atenció en la vida quotidiana.',
        href: '/docs/el-libro-de-la-nada.pdf',
        featured: false,
      },
      {
        meta: 'Pràctica',
        title: 'Manual Zen',
        description:
          'Indicacions pràctiques sobre la postura, el zafu, el kinhin i les formes al dojo.',
        href: '/docs/manual-zen.pdf',
        featured: false,
      },
      {
        meta: 'Eihei Dōgen',
        title: 'Fukanzazengi — Eihei Kōroku Vol. 8',
        description:
          'Recomanació universal per a la pràctica de Zazen escrita pel fundador del Soto Zen.',
        href: '/docs/fukanzazengi-eihei-koroku-vol-8.pdf',
        featured: false,
      },
    ],
    sutrasKicker: 'Cants i recitacions',
    sutrasTitle: 'Sutres',
    sutrasLead:
      'Els mateixos sutres i cants tradicionals de la pràctica Soto Zen (Hannya Shingyo, els quatre vots, dedicatòries i cant del kesa) en dues versions: fonètica sinojaponesa i traducció al català.',
    sutras: [
      {
        meta: 'Fonètica sinojaponesa',
        title: 'Sutres en japonès',
        description:
          'Sutra del Kesa, Maka Hannya Haramita Shingyo, Shiguseiganmon (els quatre vots) i Eko (dedicatòries).',
        href: '/docs/sutras.pdf',
      },
      {
        meta: 'Traducció al català',
        title: 'Sutres en català',
        description:
          'Els mateixos sutres traduïts al català (Zen Kannon): Cant del cor de la Gran Saviesa Perfecta, els quatre vots, dedicatòries i cant del kesa.',
        href: '/docs/cant-del-cor-gran-saviesa-perfecta.pdf',
      },
    ],
    mediatecaKicker: 'Arxiu audiovisual',
    mediatecaTitle: 'Mediateca',
    mediatecaLead:
      'Documentals, cants i peces audiovisuals seleccionades per acompanyar l’estudi de la tradició Zen.',
    videos: [
      {
        meta: 'Documental · Subtítols en castellà',
        title: 'La vida de Dogen',
        description: 'Biografia del fundador de l’escola Soto Zen al Japó.',
        href: 'https://www.youtube.com/watch?v=SuC9oA0AfFc',
      },
      {
        meta: 'Documental · 2005',
        title: 'El cant del drac',
        description:
          'Centrat en el budisme Zen de l’escola Soto, protagonitzat pel mestre Stéphane Thibaut (Kosen) juntament amb Joel Daguerre.',
        href: 'https://www.youtube.com/watch?v=cPYqA22cvlg',
      },
      {
        meta: 'Cinema · Pel·lícula',
        title: 'Un Buda',
        description: 'Pel·lícula sobre la recerca interior i la pràctica meditativa.',
        href: 'https://www.youtube.com/watch?v=P4Xy6dWlqHE',
      },
      {
        meta: 'Fragment · Com cuinar la teva vida',
        title: 'Escena de les teteres',
        description:
          'Documental alemany de 2006–2007 dirigit per Doris Dörrie que fa servir la cuina i el budisme zen com a metàfora per parlar d’autocura, atenció plena i convivència.',
        href: 'https://www.youtube.com/watch?v=09eXjOdO2rI',
      },
    ],
  },
} as const;

export const GALERIA_CONTENT = {
  es: {
    metaTitle: 'Galería de sesiones en Castellón',
    metaDescription:
      'Imágenes de las sesiones semanales en Yoga Castellón, encuentros de práctica y actividades del Dojo Zen Castelló.',
    kicker: 'Vida del dojo · Encuentros y actividades',
    title: 'Galería',
    lead: 'Imágenes de nuestras sesiones semanales en Yoga Castellón, encuentros de práctica y actividades de la sangha ordenadas por fecha.',
    jumpAriaLabel: 'Álbumes por fecha',
    pillDic: 'Diciembre 2025',
    pillOct: 'Octubre 2025',
    pillAngo: 'Ango 2023',
    dicMeta: '21/12/2025 · 4 fotografías',
    dicTitle: 'Encuentro de práctica de invierno',
    dicLead:
      'Jornada de meditación y convivencia compartida en Castellón para cerrar el año de práctica.',
    dicAlts: [
      'Encuentro de práctica en diciembre de 2025',
      'Practicantes en el encuentro de invierno',
      'Sesión compartida en el dojo',
      'Grupo durante el encuentro de diciembre de 2025',
    ],
    octMeta: '21/10/2025 · 11 fotografías',
    octTitle: 'Sesión de Zazen en Yoga Castellón',
    octLead:
      'Preparación de la sala, práctica semanal de los martes y el espacio de Yoga Castellón en la calle Barrachina, 75.',
    octAlts: [
      'Sesión de octubre de 2025 en Castellón',
      'Práctica de Zazen en grupo',
      'Preparación de los zafus antes de la sentada',
      'Detalle del espacio de meditación',
      'Momento de práctica en el dojo',
      'Asistentes tras la sesión del martes',
      'Detalle de la sala preparada para la sesión',
      'Practicantes durante la sentada de Zazen',
      'Momento de silencio compartido en Yoga Castellón',
      'Recogida y encuentro tras la práctica',
      'Vista del grupo al finalizar la sesión',
    ],
    angoMeta: '2023 · 1 fotografía',
    angoTitle: 'Grupo de Castellón en el Ango',
    angoLead: 'Presencia del grupo de Castellón en el Ango de 2023.',
    angoAlt: 'Grupo de Dojo Zen Castelló durante el Ango 2023',
    lightboxLabel: 'Visor de fotografías',
    lightboxClose: 'Cerrar visor',
    lightboxPrev: 'Foto anterior',
    lightboxNext: 'Foto siguiente',
  },
  ca: {
    metaTitle: 'Galeria de sessions a Castelló',
    metaDescription:
      'Imatges de les sessions setmanals a Yoga Castellón, trobades de pràctica i activitats del Dojo Zen Castelló.',
    kicker: 'Vida del dojo · Trobades i activitats',
    title: 'Galeria',
    lead: 'Imatges de les nostres sessions setmanals a Yoga Castellón, trobades de pràctica i activitats de la sangha ordenades per data.',
    jumpAriaLabel: 'Àlbums per data',
    pillDic: 'Desembre 2025',
    pillOct: 'Octubre 2025',
    pillAngo: 'Ango 2023',
    dicMeta: '21/12/2025 · 4 fotografies',
    dicTitle: 'Trobada de pràctica d’hivern',
    dicLead:
      'Jornada de meditació i convivència compartida a Castelló per tancar l’any de pràctica.',
    dicAlts: [
      'Trobada de pràctica al desembre de 2025',
      'Practicants a la trobada d’hivern',
      'Sessió compartida al dojo',
      'Grup durant la trobada de desembre de 2025',
    ],
    octMeta: '21/10/2025 · 11 fotografies',
    octTitle: 'Sessió de Zazen a Yoga Castellón',
    octLead:
      'Preparació de la sala, pràctica setmanal dels dimarts i l’espai de Yoga Castellón al carrer Barrachina, 75.',
    octAlts: [
      'Sessió d’octubre de 2025 a Castelló',
      'Pràctica de Zazen en grup',
      'Preparació dels zafus abans de l’asseguda',
      'Detall de l’espai de meditació',
      'Moment de pràctica al dojo',
      'Assistents després de la sessió del dimarts',
      'Detall de la sala preparada per a la sessió',
      'Practicants durant l’asseguda de Zazen',
      'Moment de silenci compartit a Yoga Castellón',
      'Recollida i trobada després de la pràctica',
      'Vista del grup en finalitzar la sessió',
    ],
    angoMeta: '2023 · 1 fotografia',
    angoTitle: 'Grup de Castelló a l’Ango',
    angoLead: 'Presència del grup de Castelló a l’Ango de 2023.',
    angoAlt: 'Grup del Dojo Zen Castelló durant l’Ango 2023',
    lightboxLabel: 'Visor de fotografies',
    lightboxClose: 'Tancar visor',
    lightboxPrev: 'Fotografia anterior',
    lightboxNext: 'Fotografia següent',
  },
} as const;

export const BLOG_CONTENT = {
  es: {
    metaTitle: 'Blog de meditación y Budismo Zen',
    metaDescription:
      'Artículos, enseñanzas y reflexiones sobre la práctica de Zazen y la tradición Soto Zen en Dojo Zen Castelló.',
    kicker: 'Artículos y enseñanzas · Escuela Soto Zen',
    title: 'Blog',
    lead: 'Lecturas breves sobre la postura, la respiración, la actitud mental y las raíces históricas de la práctica Zen.',
    countSingular: 'publicación',
    countPlural: 'publicaciones',
    backToBlog: 'Volver al blog',
    prevPost: 'Artículo anterior',
    nextPost: 'Artículo siguiente',
    adjacentAriaLabel: 'Artículos anterior y siguiente',
  },
  ca: {
    metaTitle: 'Blog de meditació i Budisme Zen',
    metaDescription:
      'Articles, ensenyaments i reflexions sobre la pràctica de Zazen i la tradició Soto Zen al Dojo Zen Castelló.',
    kicker: 'Articles i ensenyaments · Escola Soto Zen',
    title: 'Blog',
    lead: 'Lectures breus sobre la postura, la respiració, l’actitud mental i les arrels històriques de la pràctica Zen.',
    countSingular: 'publicació',
    countPlural: 'publicacions',
    backToBlog: 'Tornar al blog',
    prevPost: 'Article anterior',
    nextPost: 'Article següent',
    adjacentAriaLabel: 'Articles anterior i següent',
  },
} as const;

export const PRIVACIDAD_CONTENT = {
  es: {
    metaTitle: 'Política de privacidad',
    metaDescription:
      'Información sobre privacidad y protección de datos del sitio web de Dojo Zen Castelló.',
    kicker: 'Información legal',
    title: 'Política de privacidad',
    intro:
      'Os informamos de que al facilitar vuestros datos de carácter personal de forma libre y voluntaria por correo electrónico, teléfono o a través del formulario de contacto de Dojo Zen Castelló, prestáis vuestro consentimiento libre, inequívoco, específico e informado para el tratamiento de vuestros datos con la finalidad de atender vuestra solicitud.',
    sections: [
      {
        heading: 'Responsable del tratamiento',
        body: 'Los datos personales facilitados de forma voluntaria se encuentran bajo la responsabilidad de Vicent-Julià Breva Salás — Calle Barrachina, 75 · 12006 Castellón. Podéis ejercer vuestros derechos de acceso, rectificación, supresión, limitación, oposición y portabilidad escribiendo a dojozencastello@gmail.com.',
      },
      {
        heading: 'Finalidad y destinatarios',
        body: 'Contar con vuestros datos de contacto (nombre, teléfono o correo electrónico) tiene como única finalidad responder a vuestras consultas y enviaros información relativa a las sesiones y eventos de práctica del dojo. Los envíos del formulario web se procesan a través de Netlify (proveedor de alojamiento del sitio) únicamente para hacernos llegar vuestra consulta; no se contemplan otras cesiones de datos a terceros.',
      },
      {
        heading: 'Enlaces externos y cookies',
        body: 'Este sitio web estático no emplea cookies publicitarias ni rastreadores propios. Contiene enlaces a recursos externos (como Google Maps, WhatsApp o YouTube), cuyas políticas de privacidad dependen de cada proveedor.',
      },
    ],
  },
  ca: {
    metaTitle: 'Política de privacitat',
    metaDescription:
      'Informació sobre privacitat i protecció de dades del lloc web del Dojo Zen Castelló.',
    kicker: 'Informació legal',
    title: 'Política de privacitat',
    intro:
      'Us informem que en facilitar les vostres dades de caràcter personal de forma lliure i voluntària per correu electrònic, telèfon o a través del formulari de contacte del Dojo Zen Castelló, presteu el vostre consentiment lliure, inequívoc, específic i informat per al tractament de les vostres dades amb la finalitat d’atendre la vostra sol·licitud.',
    sections: [
      {
        heading: 'Responsable del tractament',
        body: 'Les dades personals facilitades de forma voluntària es troben sota la responsabilitat de Vicent-Julià Breva Salás — Carrer Barrachina, 75 · 12006 Castelló. Podeu exercir els vostres drets d’accés, rectificació, supressió, limitació, oposició i portabilitat escrivint a dojozencastello@gmail.com.',
      },
      {
        heading: 'Finalitat i destinataris',
        body: 'Comptar amb les vostres dades de contacte (nom, telèfon o correu electrònic) té com a única finalitat respondre a les vostres consultes i enviar-vos informació relativa a les sessions i esdeveniments de pràctica del dojo. Els enviaments del formulari web es processen a través de Netlify (proveïdor d’allotjament del lloc) únicament per fer-nos arribar la vostra consulta; no es contemplen altres cessions de dades a tercers.',
      },
      {
        heading: 'Enllaços externs i galetes',
        body: 'Aquest lloc web estàtic no utilitza galetes publicitàries ni rastrejadors propis. Conté enllaços a recursos externs (com ara Google Maps, WhatsApp o YouTube), les polítiques de privacitat dels quals depenen de cada proveïdor.',
      },
    ],
  },
} as const;

export const VICENT_CONTENT = {
  es: {
    metaTitle: 'Vicent Gyoko Breva',
    metaDescription:
      'Vicent Gyoko Breva, bodhisattva ordenado por Roland Yuno Rech y discípulo de Lluís Nansen Salas, coordina y guía la práctica de meditación zen en Dojo Zen Castelló.',
    kicker: 'Responsable del Dojo · Bodhisattva',
    title: 'Vicent Gyoko Breva',
    subtitle: 'Coordinador y guía de la práctica semanal de Zazen en Castellón',
    imgAlt: 'Retrato de Vicent Gyoko Breva',
    paragraphs: [
      'Practica zen desde el otoño de 2006. Durante sus primeros años conoció a numerosos maestros de distintas líneas, entre ellos Stephan Kosen Thibaut, Roland Yuno Rech, Bárbara Kosen, Berta Meneses, Pedro Secorún, Willigis Jaeger, Alexander Poraj y Lluís Nansen Salas.',
      'Fue ordenado bodhisattva en 2014 por el maestro Roland Yuno Rech y es discípulo del maestro Lluís Nansen Salas desde 2017.',
      'Su práctica se basa en el zazen diario, la meditación semanal en grupo —actualmente en Yoga Castellón— y en los retiros con su maestro, Lluís Nansen Salas, en Can Curtius. Como bodhisattva, su objetivo es ayudar a los demás, aliviando el sufrimiento intrínseco a la existencia.',
    ],
    lineageLinkLabel: 'Conoce nuestro linaje Soto Zen',
    teacher: {
      kicker: 'Maestro guía · Dojo Zen Barcelona Kannon',
      name: 'Lluís Nansen Salas',
      body: 'Lluís Nansen Salas (Barcelona, 1965) es maestro Zen de la escuela Soto, fundador y director del Dojo Zen Barcelona Kannon desde 2008 y discípulo de Roland Yuno Rech, de quien recibió la transmisión del Dharma en 2016. Licenciado en Física Teórica, guía la práctica de nuestro dojo en Castellón.',
      ctaLabel: 'Visitar zenkannon.org',
      ctaHref: 'https://zenkannon.org/',
    },
  },
  ca: {
    metaTitle: 'Vicent Gyoko Breva',
    metaDescription:
      'Vicent Gyoko Breva, bodhisattva ordenat per Roland Yuno Rech i deixeble de Lluís Nansen Salas, coordina i guia la pràctica de meditació zen al Dojo Zen Castelló.',
    kicker: 'Responsable del Dojo · Bodhisattva',
    title: 'Vicent Gyoko Breva',
    subtitle: 'Coordinador i guia de la pràctica setmanal de Zazen a Castelló',
    imgAlt: 'Retrat de Vicent Gyoko Breva',
    paragraphs: [
      'Practica zen des de la tardor de 2006. Durant els primers anys coneix multitud de mestres de distintes línies, entre ells Stephan Kosen Thibaut, Roland Yuno Rech, Bàrbara Kosen, Berta Meneses, Pere Secorun, Willigis Jaeger, Alexander Poraj i Lluís Nansen Salas.',
      'Ordenat bodhisattva el 2014 pel mestre Roland Yuno Rech i deixeble del mestre Lluís Nansen Salas des de 2017.',
      'La seva pràctica es basa en el zazen diari, la meditació setmanal en grup —actualment a Yoga Castellón— i en els retirs amb el seu mestre, Lluís Nansen Salas, a Can Curtius. Com a bodhisattva, el seu objectiu és ajudar els altres, alleujant el patiment intrínsec a l’existència.',
    ],
    lineageLinkLabel: 'Coneix el nostre llinatge Soto Zen',
    teacher: {
      kicker: 'Mestre guia · Dojo Zen Barcelona Kannon',
      name: 'Lluís Nansen Salas',
      body: 'Lluís Nansen Salas (Barcelona, 1965) és mestre Zen de l’escola Soto, fundador i director del Dojo Zen Barcelona Kannon des de 2008 i deixeble de Roland Yuno Rech, de qui va rebre la transmissió del Dharma el 2016. Llicenciat en Física Teòrica, guia la pràctica del nostre dojo a Castelló.',
      ctaLabel: 'Visitar zenkannon.org',
      ctaHref: 'https://zenkannon.org/',
    },
  },
} as const;
