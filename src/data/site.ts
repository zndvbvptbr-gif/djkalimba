// Business details used across the whole site. Edit here, not in the pages.
import type { Lang } from '../i18n';

export const site = {
  name: 'DJ Kalimba',
  url: 'https://djkalimba.com',
  serviceArea: {
    en: 'Los Angeles and Southern California, with travel as far as Bakersfield and San Diego',
    es: 'Los Ángeles y el sur de California, con viajes hasta Bakersfield y San Diego',
  } satisfies Record<Lang, string>,
  phone: { display: '661-431-7431', href: 'tel:+16614317431', sms: 'sms:+16614317431' },
  email: { display: 'DJKalimba@icloud.com', href: 'mailto:DJKalimba@icloud.com' },
  // Formspree form that emails quote requests and DJ Chat messages to the address above.
  // Not a secret: it appears in every page. Empty it ('') to fall back to the visitor's email app.
  formEndpoint: 'https://formspree.io/f/xppdeovr',
  instagram: {
    handle: 'DJKalimba_official',
    href: 'https://www.instagram.com/djkalimba_official/',
  },
};

// Menu links (English paths; Spanish pages get /es in front automatically).
export const nav: Record<Lang, { label: string; href: string }[]> = {
  en: [
    { label: 'DJ Services', href: '/dj-services' },
    { label: 'Photo Booths', href: '/photo-booths' },
    { label: 'Experiences', href: '/experiences' },
    { label: 'Contact', href: '/quote#contact' },
  ],
  es: [
    { label: 'Servicios de DJ', href: '/dj-services' },
    { label: 'Cabinas de Fotos', href: '/photo-booths' },
    { label: 'Experiencias', href: '/experiences' },
    { label: 'Contacto', href: '/quote#contact' },
  ],
};
