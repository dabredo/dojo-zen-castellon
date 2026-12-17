export type Lang = 'es' | 'ca';

export const SITE_TITLE = 'Dojo Zen Castelló';

export const SITE_DESCRIPTIONS: Record<Lang, string> = {
  es: 'Practica meditación de la escuela Soto Zen en Castellón según las enseñanzas del maestro Lluís Nansen Salas. Sesiones semanales abiertas y sin experiencia previa.',
  ca: 'Practica meditació de l’escola Soto Zen a Castelló segons els ensenyaments del mestre Lluís Nansen Salas. Sessions setmanals obertes i sense experiència prèvia.',
};

const WHATSAPP_PHONE = '34609116097';

export const DOJO_INFO = {
  venueName: 'Yoga Castellón',
  mapsUrl: 'https://goo.gl/maps/sBYVnCA3H7fCfazV8',
  contactPerson: 'Vicent Gyoko Breva',
  es: {
    scheduleShort: 'Martes · 20:00 h',
    scheduleNote: 'Llegar a las 19:50 h (10 min de antelación).',
    address: 'C/ Barrachina, 75 · 12006 Castellón',
    whatsappUrl: `https://wa.me/${WHATSAPP_PHONE}?text=Hola%2C%20me%20gustar%C3%ADa%20apuntarme%20a%20una%20sesi%C3%B3n%20o%20recibir%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20pr%C3%A1ctica%20en%20Dojo%20Zen%20Castell%C3%B3.`,
  },
  ca: {
    scheduleShort: 'Dimarts · 20:00 h',
    scheduleNote: 'Arribar a les 19:50 h (10 min d’antelació).',
    address: 'Carrer Barrachina, 75 · 12006 Castelló',
    whatsappUrl: `https://wa.me/${WHATSAPP_PHONE}?text=Hola%2C%20m%E2%80%99agradaria%20apuntar-me%20a%20una%20sessi%C3%B3%20o%20rebre%20m%C3%A9s%20informaci%C3%B3%20sobre%20la%20pr%C3%A0ctica%20al%20Dojo%20Zen%20Castell%C3%B3.`,
  },
} as const;
