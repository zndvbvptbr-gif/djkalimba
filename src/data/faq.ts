// Questions and answers in the "DJ Chat" bubble (bottom corner of every page). No AI: visitors pick a question
// and see the answer written here. Answers may contain simple links.
// Only add answers that are true for every event. Questions like deposits, booking lead time or how much
// space a booth needs belong here once you decide the real answers.
import type { Lang } from '../i18n';

export interface Faq {
  q: string;
  a: string;
}

export const faq: Record<Lang, Faq[]> = {
  en: [
    {
      q: 'How much does it cost?',
      a: 'Every event is different, so we don’t list fixed prices. <a href="/quote">Request a quote</a>, or call or text <a href="tel:+16614317431">661-431-7431</a>, and we’ll send you personalized pricing.',
    },
    {
      q: 'Do you travel outside Los Angeles?',
      a: 'Yes. We’re based in Los Angeles and have done events as far as Bakersfield and San Diego. Travel is decided event by event, so tell us where your celebration is.',
    },
    {
      q: 'What services do you offer?',
      a: 'DJ entertainment; photo booths (360° Aerial, 360° Glass Floor with a 360° Dome add-on, Selfie and Inflatable); and experiences: Dancing on the Clouds, Sparks, and XV or Mr. &amp; Mrs. marquee letters.',
    },
    {
      q: 'Do guests get prints?',
      a: 'Yes. Our selfie photo booth gives guests 2×6 photo strips or 4×6 prints, printed and digital. The 360° booths create videos to share.',
    },
    {
      q: 'Can we choose the photo booth backdrop?',
      a: 'Yes. Pick your background when you book. <a href="/photo-booths#backgrounds">See the backgrounds</a>.',
    },
    {
      q: 'How do I check if my date is available?',
      a: 'Send a <a href="/quote">quote request</a> with your date, or call or text <a href="tel:+16614317431">661-431-7431</a>.',
    },
  ],
  es: [
    {
      q: '¿Cuánto cuesta?',
      a: 'Cada evento es diferente, por eso no publicamos precios fijos. <a href="/es/quote">Solicita una cotización</a>, o llama o envía un mensaje al <a href="tel:+16614317431">661-431-7431</a>, y te enviaremos un precio personalizado.',
    },
    {
      q: '¿Viajan fuera de Los Ángeles?',
      a: 'Sí. Estamos en Los Ángeles y hemos hecho eventos hasta Bakersfield y San Diego. Los viajes se deciden según cada evento, así que cuéntanos dónde será tu celebración.',
    },
    {
      q: '¿Qué servicios ofrecen?',
      a: 'Entretenimiento de DJ; cabinas de fotos (Aérea 360°, 360° con Piso de Cristal y el Domo 360° como complemento, Selfie e Inflable); y experiencias: Baile en las Nubes, Chispas y letras luminosas XV o Mr. &amp; Mrs.',
    },
    {
      q: '¿Los invitados reciben impresiones?',
      a: 'Sí. Nuestra cabina selfie da a tus invitados tiras de fotos de 2×6 o impresiones de 4×6, impresas y digitales. Las cabinas 360° crean videos para compartir.',
    },
    {
      q: '¿Podemos elegir el fondo de la cabina?',
      a: 'Sí. Escoge tu fondo al reservar. <a href="/es/photo-booths#backgrounds">Ver los fondos</a>.',
    },
    {
      q: '¿Cómo sé si mi fecha está disponible?',
      a: 'Envía una <a href="/es/quote">solicitud de cotización</a> con tu fecha, o llama o envía un mensaje al <a href="tel:+16614317431">661-431-7431</a>.',
    },
  ],
};
