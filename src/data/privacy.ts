// Privacy policy text, in English (en) and Spanish (es). Shown at /privacy and /es/privacy.
// When you change how the site works (for example, adding visitor stats), update this text and the date.
import type { Lang } from '../i18n';
import { site } from './site';

interface PolicySection {
  title: string;
  /** Paragraphs; may contain simple links (<a>). */
  body: string[];
}

const email = `<a href="${site.email.href}">${site.email.display}</a>`;
const phone = `<a href="${site.phone.href}">${site.phone.display}</a>`;

export const privacy: Record<Lang, { title: string; description: string; heading: string; lead: string; updated: string; sections: PolicySection[] }> = {
  en: {
    title: 'Privacy Policy | DJ Kalimba',
    description: 'How DJ Kalimba collects, uses and protects the information you share through DJKalimba.com.',
    heading: 'Privacy Policy',
    lead: 'How we handle the information you share with us through DJKalimba.com.',
    updated: 'Last updated: November 27, 2026',
    sections: [
      {
        title: 'Who we are',
        body: [
          `DJKalimba.com is the website of DJ Kalimba, a DJ, photo booth and event entertainment business serving ${site.serviceArea.en}. If you have any question about this policy or your information, email us at ${email} or call ${phone}.`,
        ],
      },
      {
        title: 'Information we collect',
        body: [
          'We only collect the information you choose to send us. When you request a quote, the form asks for your name, email address, phone number, event type, event date, event location, approximate number of guests, the services you are interested in and any message you add.',
          'If you call, text, email or message us on Instagram, we receive the information you include in that conversation.',
          'Like almost every website, our hosting provider may automatically record basic technical information when you visit, such as your IP address, browser type and the pages you open, to keep the site running and secure.',
        ],
      },
      {
        title: 'How we use your information',
        body: [
          'We use your information to reply to your request, prepare your quote, check our availability, plan and provide the services you book, and contact you about your event.',
          'We do not sell your personal information, and we do not share it with anyone for their own advertising.',
        ],
      },
      {
        title: 'Who we share it with',
        body: [
          'We share information only with the services that help us run this website and our business, such as our website host, our email provider, and a form service that delivers quote requests to our inbox. They may use it only to provide those services to us.',
          'The site loads its fonts from Google Fonts, which means your browser connects to Google’s servers. Links to Instagram take you to Instagram, which has its own privacy policy.',
          'We may also disclose information if the law requires it.',
        ],
      },
      {
        title: 'Cookies and tracking',
        body: [
          'This website does not use advertising cookies or tracking tools. If we add visitor statistics in the future, we will update this policy first.',
        ],
      },
      {
        title: 'Event photos, videos and prints',
        body: [
          `Some photos, videos and photo booth prints from events we have worked are shown on this site and on our Instagram. If you appear in one and would like it removed, email us at ${email} and we will take it down.`,
        ],
      },
      {
        title: 'How long we keep it',
        body: [
          'We keep your information only as long as we need it to respond to you, provide our services and keep records required by law. After that, we delete it.',
        ],
      },
      {
        title: 'Your privacy rights',
        body: [
          `You can ask us to tell you what personal information we have about you, to correct it, or to delete it. California residents have these rights under California privacy law. To make a request, email us at ${email}. We will not treat you differently for making a request.`,
        ],
      },
      {
        title: 'Children',
        body: [
          'This website is meant for adults planning events. We do not knowingly collect personal information from children under 13 through this site. If you believe a child has sent us information, contact us and we will delete it.',
        ],
      },
      {
        title: 'Changes to this policy',
        body: [
          'If we change this policy, we will post the new version on this page and update the date at the top.',
        ],
      },
    ],
  },
  es: {
    title: 'Política de Privacidad | DJ Kalimba',
    description: 'Cómo DJ Kalimba recopila, usa y protege la información que compartes a través de DJKalimba.com.',
    heading: 'Política de Privacidad',
    lead: 'Cómo manejamos la información que compartes con nosotros a través de DJKalimba.com.',
    updated: 'Última actualización: 27 de noviembre de 2026',
    sections: [
      {
        title: 'Quiénes somos',
        body: [
          `DJKalimba.com es el sitio web de DJ Kalimba, un negocio de DJ, cabinas de fotos y entretenimiento para eventos que atiende ${site.serviceArea.es}. Si tienes alguna pregunta sobre esta política o tu información, escríbenos a ${email} o llama al ${phone}.`,
        ],
      },
      {
        title: 'Información que recopilamos',
        body: [
          'Solo recopilamos la información que tú decides enviarnos. Cuando solicitas una cotización, el formulario pide tu nombre, correo electrónico, teléfono, tipo de evento, fecha, lugar, número aproximado de invitados, los servicios que te interesan y cualquier mensaje que agregues.',
          'Si nos llamas, nos envías un mensaje de texto, un correo o un mensaje por Instagram, recibimos la información que incluyas en esa conversación.',
          'Como casi todos los sitios web, nuestro proveedor de hospedaje puede registrar automáticamente información técnica básica cuando nos visitas, como tu dirección IP, el tipo de navegador y las páginas que abres, para mantener el sitio funcionando y seguro.',
        ],
      },
      {
        title: 'Cómo usamos tu información',
        body: [
          'Usamos tu información para responder a tu solicitud, preparar tu cotización, revisar nuestra disponibilidad, planear y brindar los servicios que reserves, y contactarte sobre tu evento.',
          'No vendemos tu información personal ni la compartimos con nadie para su propia publicidad.',
        ],
      },
      {
        title: 'Con quién la compartimos',
        body: [
          'Solo compartimos información con los servicios que nos ayudan a operar este sitio y nuestro negocio, como nuestro proveedor de hospedaje, nuestro proveedor de correo electrónico y un servicio de formularios que entrega las solicitudes de cotización a nuestro correo. Solo pueden usarla para darnos esos servicios.',
          'El sitio carga sus tipos de letra desde Google Fonts, lo que significa que tu navegador se conecta a los servidores de Google. Los enlaces a Instagram te llevan a Instagram, que tiene su propia política de privacidad.',
          'También podemos divulgar información si la ley lo exige.',
        ],
      },
      {
        title: 'Cookies y rastreo',
        body: [
          'Este sitio no usa cookies de publicidad ni herramientas de rastreo. Si en el futuro agregamos estadísticas de visitas, primero actualizaremos esta política.',
        ],
      },
      {
        title: 'Fotos, videos e impresiones de eventos',
        body: [
          `Algunas fotos, videos e impresiones de cabinas de fotos de eventos en los que hemos trabajado aparecen en este sitio y en nuestro Instagram. Si apareces en alguno y quieres que lo quitemos, escríbenos a ${email} y lo retiraremos.`,
        ],
      },
      {
        title: 'Cuánto tiempo la guardamos',
        body: [
          'Guardamos tu información solo el tiempo necesario para responderte, brindarte nuestros servicios y conservar los registros que exige la ley. Después, la eliminamos.',
        ],
      },
      {
        title: 'Tus derechos de privacidad',
        body: [
          `Puedes pedirnos que te digamos qué información personal tenemos sobre ti, que la corrijamos o que la eliminemos. Los residentes de California tienen estos derechos según las leyes de privacidad de California. Para hacer una solicitud, escríbenos a ${email}. No te trataremos de forma diferente por hacer una solicitud.`,
        ],
      },
      {
        title: 'Menores de edad',
        body: [
          'Este sitio está dirigido a adultos que planean eventos. No recopilamos a sabiendas información personal de menores de 13 años a través de este sitio. Si crees que un menor nos envió información, contáctanos y la eliminaremos.',
        ],
      },
      {
        title: 'Cambios a esta política',
        body: [
          'Si cambiamos esta política, publicaremos la nueva versión en esta página y actualizaremos la fecha al inicio.',
        ],
      },
    ],
  },
};
