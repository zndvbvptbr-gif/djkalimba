// Photo booth prints shown on the homepage and the Photo Booths page, in a random order on every visit.
// To add a print:
//   1. Scan or photograph the print and save it in public/images/prints/
//      (WebP or JPG, about 1200px on the long side). Keep its real shape: 2x6 strips are tall and thin.
//   2. Add a line below with its path, size ('2x6' or '4x6') and a short description.
// Only post prints of guests who said it's OK to share them.

export type PrintSize = '2x6' | '4x6';

export interface Print {
  src: string;
  size: PrintSize;
  alt: string;
  /** Spanish description; falls back to `alt` when missing. */
  altEs?: string;
  placeholder?: boolean;
  /** Set for prints that are wider than tall (for example a sideways 4x6). */
  landscape?: boolean;
}

export const prints: Print[] = [
  { src: '/images/prints/xv-daylani-strip-1.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a red gown and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con vestido rojo y diseño dorado' },
  { src: '/images/prints/party-4x6-1.webp', size: '4x6', alt: '4x6 print from a party with guests dressed in red', altEs: 'Impresión 4x6 de una fiesta con invitadas vestidas de rojo' },
  { src: '/images/prints/christmas-strip-1.webp', size: '2x6', alt: '2x6 photo strip from a Christmas 2025 party', altEs: 'Tira de fotos 2x6 de una fiesta de Navidad 2025' },
  { src: '/images/prints/xv-daylani-strip-2.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a red gown and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con vestido rojo y diseño dorado' },
  { src: '/images/prints/party-4x6-2.webp', size: '4x6', alt: '4x6 print from a party with guests dressed in red', altEs: 'Impresión 4x6 de una fiesta con invitadas vestidas de rojo' },
  { src: '/images/prints/christmas-strip-2.webp', size: '2x6', alt: '2x6 photo strip from a Christmas 2025 party', altEs: 'Tira de fotos 2x6 de una fiesta de Navidad 2025' },
  { src: '/images/prints/xv-daylani-strip-3.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a red gown and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con vestido rojo y diseño dorado' },
  { src: '/images/prints/party-4x6-3.webp', size: '4x6', alt: '4x6 print from a party with guests dressed in red', altEs: 'Impresión 4x6 de una fiesta con invitadas vestidas de rojo' },
  { src: '/images/prints/christmas-strip-3.webp', size: '2x6', alt: '2x6 photo strip from a Christmas 2025 party', altEs: 'Tira de fotos 2x6 de una fiesta de Navidad 2025' },
  { src: '/images/prints/xv-strip-1.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a green and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con diseño verde y dorado' },
  { src: '/images/prints/sweet-16-strip-1.webp', size: '2x6', alt: '2x6 photo strip from a Sweet 16 with a pink floral design', altEs: 'Tira de fotos 2x6 de un Sweet 16 con diseño floral rosa' },
  { src: '/images/prints/birthday-4x6-1.webp', size: '4x6', landscape: true, alt: '4x6 print from a themed 14th birthday party', altEs: 'Impresión 4x6 de una fiesta temática de 14 años' },
  { src: '/images/prints/xv-strip-2.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a green and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con diseño verde y dorado' },
  { src: '/images/prints/sweet-16-strip-2.webp', size: '2x6', alt: '2x6 photo strip from a Sweet 16 with a pink floral design', altEs: 'Tira de fotos 2x6 de un Sweet 16 con diseño floral rosa' },
  { src: '/images/prints/xv-strip-3.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a green and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con diseño verde y dorado' },
  { src: '/images/prints/birthday-4x6-2.webp', size: '4x6', landscape: true, alt: '4x6 print from a themed 14th birthday party', altEs: 'Impresión 4x6 de una fiesta temática de 14 años' },
  { src: '/images/prints/sweet-16-strip-3.webp', size: '2x6', alt: '2x6 photo strip from a Sweet 16 with a pink floral design', altEs: 'Tira de fotos 2x6 de un Sweet 16 con diseño floral rosa' },
  { src: '/images/prints/xv-strip-4.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a green and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con diseño verde y dorado' },
  { src: '/images/prints/sweet-16-strip-4.webp', size: '2x6', alt: '2x6 photo strip from a Sweet 16 with a pink floral design', altEs: 'Tira de fotos 2x6 de un Sweet 16 con diseño floral rosa' },
  { src: '/images/prints/xv-strip-5.webp', size: '2x6', alt: '2x6 photo strip from a quinceañera with a green and gold design', altEs: 'Tira de fotos 2x6 de una quinceañera con diseño verde y dorado' },
];
