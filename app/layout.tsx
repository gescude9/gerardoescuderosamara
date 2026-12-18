import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import './globals.css';

const title = 'Gerardo Escudero Samara — Entrepreneur. Speaker. Author. Innovator.';
const description = 'Globally awarded entrepreneur, international speaker and author. Co-Founder & President of Universum VR. Building the future through technology, entrepreneurship and immersive experiences.';

export const metadata: Metadata = {
  metadataBase: new URL('https://gerardoescuderosamara.com'),
  title, description,
  alternates: { canonical: '/', languages: { en: '/', es: '/?lang=es' } },
  openGraph: { title, description, images: ['/media/portrait.webp'], url: 'https://gerardoescuderosamara.com', siteName: 'Gerardo Escudero Samara', type: 'profile', locale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
  other: { 'claude:search': 'A cinematic dark personal website for an entrepreneur and speaker, told as scroll-driven chapters. Visitors scroll through a particle-lit hero, a 3D globe, a VR headset that flies into the camera and opens onto immersive worlds, an awards gallery, rotating 3D books and a contact form. Black, white and electric blue with large editorial type.' },
};
export const viewport: Viewport = { themeColor: '#0a0302', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org', '@type': 'Person', name: 'Gerardo Escudero Samara',
  url: 'https://gerardoescuderosamara.com', jobTitle: 'Co-Founder & President',
  worksFor: { '@type': 'Organization', name: 'Universum VR', url: 'https://universumvr.com' },
  image: 'https://gerardoescuderosamara.com/media/portrait.webp',
  alumniOf: ['Universidad Centroamericana', 'Westfield Business School', 'Universidad Europea del Atlántico', 'Universidad Internacional Iberoamericana', 'EIG'],
  knowsLanguage: ['es', 'en', 'pt', 'it'],
  sameAs: ['https://www.linkedin.com/in/gerardo-escudero-samara-0a0860124/', 'https://www.instagram.com/gescude9/', 'https://www.facebook.com/gerardo.e.samara/', 'http://imdb.me/Gerardoescuderosamara', 'https://www.ted.com/talks/gerardo_escudero_samara_todos_somos_unos_genios', 'https://vimeo.com/user22994805'],
  description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
