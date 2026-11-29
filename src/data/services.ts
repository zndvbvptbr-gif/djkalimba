// Services, photo booths and experiences shown on the site, in English (en) and Spanish (es).
// To change a picture, replace the file in public/images (same name) or point
// `image` at your new file in both languages.
import type { IconName } from '../components/icons';
import type { Lang } from '../i18n';

export interface EventType {
  name: string;
  icon: IconName;
}

export interface Offering {
  id: string;
  name: string;
  tagline: string;
  text: string;
  image: string;
  alt: string;
  accent: string;
  /** Optional muted looping clip; `image` is its still frame. */
  video?: string;
  /** Tall photo shown whole and centered (clips always are). */
  portrait?: boolean;
}

type ByLang<T> = Record<Lang, T>;

export const eventTypes: ByLang<EventType[]> = {
  en: [
    { name: 'Quinceañeras', icon: 'crown' },
    { name: 'Sweet 16', icon: 'sparkles' },
    { name: 'Weddings', icon: 'heart' },
    { name: 'Birthday Parties', icon: 'cake' },
    { name: 'Private Parties', icon: 'party' },
    { name: 'Corporate Events', icon: 'briefcase' },
    { name: 'Any Celebration', icon: 'music' },
  ],
  es: [
    { name: 'Quinceañeras', icon: 'crown' },
    { name: 'Sweet 16', icon: 'sparkles' },
    { name: 'Bodas', icon: 'heart' },
    { name: 'Fiestas de Cumpleaños', icon: 'cake' },
    { name: 'Fiestas Privadas', icon: 'party' },
    { name: 'Eventos Corporativos', icon: 'briefcase' },
    { name: 'Cualquier Celebración', icon: 'music' },
  ],
};

export const djHighlights: ByLang<{ title: string; icon: IconName; text: string }[]> = {
  en: [
    { title: 'Professional music', icon: 'music', text: 'Sets built around your event, your guests and the moments that matter most to you.' },
    { title: 'Crowd engagement', icon: 'users', text: 'We read the room and keep your guests on their feet and part of the celebration.' },
    { title: 'High-quality sound', icon: 'speaker', text: 'Clear, powerful audio so every song, toast and announcement sounds its best.' },
    { title: 'Unforgettable memories', icon: 'sparkles', text: 'Entertainment designed so you and your guests remember the night for years.' },
  ],
  es: [
    { title: 'Música profesional', icon: 'music', text: 'Sets creados alrededor de tu evento, tus invitados y los momentos que más te importan.' },
    { title: 'Conexión con tus invitados', icon: 'users', text: 'Leemos el ambiente y mantenemos a tus invitados de pie y participando en la celebración.' },
    { title: 'Sonido de alta calidad', icon: 'speaker', text: 'Audio claro y potente para que cada canción, brindis y anuncio se escuche de lo mejor.' },
    { title: 'Recuerdos inolvidables', icon: 'sparkles', text: 'Entretenimiento pensado para que tú y tus invitados recuerden la noche por años.' },
  ],
};

const img = {
  aerial: '/images/photo-booths/360-aerial-photo-booth.webp',
  glass: '/images/photo-booths/360-glass-floor-booth.webp',
  dome: '/images/photo-booths/360-dome-experience.webp',
  inflatable: '/images/photo-booths/inflatable-photo-booth.svg',
  selfie: '/images/photo-booths/selfie-photo-booth.webp',
  clouds: '/images/experiences/dancing-on-the-clouds.webp',
  xv: '/images/experiences/xv-letters.webp',
  mrMrs: '/images/experiences/mr-and-mrs-letters.svg',
  sparks: '/images/experiences/sparks-effect.svg',
};

export const photoBooths: ByLang<Offering[]> = {
  en: [
    { id: '360-aerial-photo-booth', name: '360° Aerial Photo Booth', tagline: 'Our standard 360° experience', text: 'Guests pose on the platform while the camera moves around and above them, capturing a dynamic 360° video from angles a regular photo booth can’t reach — ready to share.', image: img.aerial, video: '/videos/360-aerial-photo-booth.mp4', alt: 'Guests in props and party glasses on the DJ Kalimba 360° Aerial Photo Booth', accent: 'magenta' },
    { id: '360-glass-floor-booth', name: '360° Photo Booth with Glass Floor', tagline: 'A separate glass-floor experience', text: 'A different 360° experience built around a glass floor. Guests pose on the glass as the camera circles them — a premium showpiece look, separate from our standard 360° Aerial Photo Booth.', image: img.glass, video: '/videos/360-glass-floor-booth.mp4', alt: 'Guests in colorful hats dancing on the DJ Kalimba 360° photo booth at a birthday party', accent: 'cyan' },
    { id: '360-dome-experience', name: '360° Dome Experience', tagline: 'Add-on for your 360° booth', text: 'Add the dome to your 360° photo booth: a dome setup with lighting surrounds the booth and turns every 360° video into an immersive, glowing scene.', image: img.dome, video: '/videos/360-dome-experience.mp4', alt: 'Guests in crowns inside the lit 360° dome around the DJ Kalimba photo booth', accent: 'violet' },
    { id: 'selfie-photo-booth', name: 'Selfie Photo Booth', tagline: 'Photo strips and prints', text: 'A sleek ring-light photo booth with a screen customized for your event. Guests strike a pose and get 2×6 photo strips or 4×6 prints, printed and digital.', image: img.selfie, video: '/videos/selfie-photo-booth.mp4', alt: 'DJ Kalimba ring-light selfie photo booth showing a custom birthday screen', accent: 'gold' },
    { id: 'inflatable-photo-booth', name: 'Inflatable Photo Booth', tagline: 'Add it to your event', text: 'An additional photo booth experience you can add to your event: a colorful inflatable booth that guests step inside for photos. Separate from our 360° photo booths.', image: img.inflatable, alt: 'Illustration of a colorful inflatable photo booth', accent: 'orange' },
  ],
  es: [
    { id: '360-aerial-photo-booth', name: 'Cabina de Fotos Aérea 360°', tagline: 'Nuestra experiencia 360° estándar', text: 'Tus invitados posan en la plataforma mientras la cámara se mueve alrededor y por encima de ellos, capturando un video 360° dinámico desde ángulos que una cabina normal no alcanza, listo para compartir.', image: img.aerial, video: '/videos/360-aerial-photo-booth.mp4', alt: 'Invitados con accesorios y lentes de fiesta en la Cabina de Fotos Aérea 360° de DJ Kalimba', accent: 'magenta' },
    { id: '360-glass-floor-booth', name: 'Cabina de Fotos 360° con Piso de Cristal', tagline: 'Una experiencia aparte con piso de cristal', text: 'Una experiencia 360° distinta, creada alrededor de un piso de cristal. Los invitados posan sobre el cristal mientras la cámara gira a su alrededor: un look premium y espectacular, diferente de nuestra Cabina de Fotos Aérea 360° estándar.', image: img.glass, video: '/videos/360-glass-floor-booth.mp4', alt: 'Invitadas con sombreros de colores bailando en la cabina 360° de DJ Kalimba en una fiesta de cumpleaños', accent: 'cyan' },
    { id: '360-dome-experience', name: 'Experiencia Domo 360°', tagline: 'Complemento para tu cabina 360°', text: 'Agrega el domo a tu cabina de fotos 360°: un domo con iluminación rodea la cabina y convierte cada video 360° en una escena envolvente y luminosa.', image: img.dome, video: '/videos/360-dome-experience.mp4', alt: 'Invitados con coronas dentro del domo 360° iluminado alrededor de la cabina de fotos de DJ Kalimba', accent: 'violet' },
    { id: 'selfie-photo-booth', name: 'Cabina de Fotos Selfie', tagline: 'Tiras de fotos e impresiones', text: 'Una elegante cabina de fotos con aro de luz y una pantalla personalizada para tu evento. Tus invitados posan y reciben tiras de fotos de 2×6 o impresiones de 4×6, impresas y digitales.', image: img.selfie, video: '/videos/selfie-photo-booth.mp4', alt: 'Cabina de fotos selfie con aro de luz de DJ Kalimba mostrando una pantalla de cumpleaños personalizada', accent: 'gold' },
    { id: 'inflatable-photo-booth', name: 'Cabina de Fotos Inflable', tagline: 'Agrégala a tu evento', text: 'Una experiencia de cabina de fotos adicional que puedes agregar a tu evento: una cabina inflable y colorida a la que los invitados entran para tomarse fotos. Es independiente de nuestras cabinas 360°.', image: img.inflatable, alt: 'Ilustración de una cabina de fotos inflable y colorida', accent: 'orange' },
  ],
};

export const experiences: ByLang<Offering[]> = {
  en: [
    { id: 'dancing-on-the-clouds', name: 'Dancing on the Clouds', tagline: 'A floor of soft clouds', text: 'A beautiful low-lying cloud effect for special moments like a couple’s first dance, a father-daughter dance or a quinceañera waltz.', image: img.clouds, video: '/videos/dancing-on-the-clouds.mp4', alt: 'Quinceañera dancing her waltz on a floor of low-lying clouds', accent: 'violet' },
    { id: 'sparks-effect', name: 'Sparks Effect', tagline: 'A dramatic moment', text: 'An additional effect that sends sparks into the air for a dramatic visual moment — made for grand entrances, first dances and the last song of the night.', image: img.sparks, alt: 'Illustration of sparks rising around a couple on the dance floor', accent: 'orange' },
    { id: 'xv-letters', name: 'XV Marquee Letters', tagline: 'Light up her fifteen', text: 'Illuminated XV marquee letters for quinceañera celebrations — a glowing centerpiece for photos, the entrance and the dance.', image: img.xv, portrait: true, alt: 'Quinceañera standing behind large illuminated XV marquee letters on the dance floor', accent: 'gold' },
    { id: 'mr-and-mrs-letters', name: 'Mr. & Mrs. Marquee Letters', tagline: 'For the newlyweds', text: 'Illuminated Mr. & Mrs. marquee letters for weddings — an elegant decoration for the sweetheart table, the dance floor and your photos.', image: img.mrMrs, alt: 'Illustration of illuminated Mr. & Mrs. marquee letters', accent: 'magenta' },
  ],
  es: [
    { id: 'dancing-on-the-clouds', name: 'Baile en las Nubes', tagline: 'Una pista cubierta de nubes', text: 'Un hermoso efecto de nubes bajas para momentos especiales como el primer baile de los novios, el baile padre e hija o el vals de quinceañera.', image: img.clouds, video: '/videos/dancing-on-the-clouds.mp4', alt: 'Quinceañera bailando su vals sobre una capa de nubes bajas', accent: 'violet' },
    { id: 'sparks-effect', name: 'Efecto de Chispas', tagline: 'Un momento espectacular', text: 'Un efecto adicional que lanza chispas al aire para crear un momento visual espectacular: ideal para la gran entrada, el primer baile y la última canción de la noche.', image: img.sparks, alt: 'Ilustración de chispas alrededor de una pareja en la pista de baile', accent: 'orange' },
    { id: 'xv-letters', name: 'Letras Luminosas XV', tagline: 'Ilumina sus quince', text: 'Letras luminosas XV para quinceañeras: un centro de atención brillante para las fotos, la entrada y el baile.', image: img.xv, portrait: true, alt: 'Quinceañera de pie detrás de grandes letras luminosas XV en la pista de baile', accent: 'gold' },
    { id: 'mr-and-mrs-letters', name: 'Letras Luminosas Mr. & Mrs.', tagline: 'Para los recién casados', text: 'Letras luminosas Mr. & Mrs. para bodas: una decoración elegante para la mesa de los novios, la pista de baile y tus fotos.', image: img.mrMrs, alt: 'Ilustración de letras luminosas Mr. & Mrs.', accent: 'magenta' },
  ],
};

// Options shown in the quote form. The first service is the DJ service.
export const quoteEventTypes: ByLang<string[]> = {
  en: ['Quinceañera', 'Sweet 16', 'Wedding', 'Birthday party', 'Private party', 'Corporate event', 'Other'],
  es: ['Quinceañera', 'Sweet 16', 'Boda', 'Fiesta de cumpleaños', 'Fiesta privada', 'Evento corporativo', 'Otro'],
};

export const quoteServices: ByLang<string[]> = {
  en: ['DJ entertainment', ...photoBooths.en.map((b) => b.name), ...experiences.en.map((e) => e.name)],
  es: ['Entretenimiento de DJ', ...photoBooths.es.map((b) => b.name), ...experiences.es.map((e) => e.name)],
};
