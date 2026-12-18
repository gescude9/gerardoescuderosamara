/**
 * ALL EDITABLE CONTENT LIVES HERE. Source: CV (October 2026) + original brief.
 * - Text is bilingual: { en, es }. English is the default language.
 * - Media files go in /public/media and are referenced in `media` below.
 * - Anything with `placeholder: true` shows a visible "Placeholder" tag until real material is provided.
 */
export type L = { en: string; es: string };
const t = (en: string, es: string): L => ({ en, es });
const same = (s: string): L => ({ en: s, es: s });

export const media = {
  portrait: '/media/portrait.webp' as string | null, // cut-out portrait (transparent background works best)
  speakerVideo: null as string | null, // optional self-hosted mp4 for the speaker section
  mediaKit: null as string | null, // e.g. '/media/gerardo-escudero-samara-media-kit.pdf'
  vr: '/media/vr.webp',
  speaker: ['/media/speaker-1.webp', '/media/speaker-2.webp'],
  // Story gallery. caption is optional.
  gallery: [
    { src: '/media/tux.webp', caption: null as L | null },
    { src: '/media/toronto-1.webp', caption: { en: 'Global Business Symposium · Toronto', es: 'Global Business Symposium · Toronto' } as L | null },
    { src: '/media/elephant.webp', caption: null as L | null },
    { src: '/media/toronto-3.webp', caption: { en: 'Global Business Symposium · Toronto', es: 'Global Business Symposium · Toronto' } as L | null },
  ],
};

export const links = {
  universumVR: 'https://universumvr.com',
  email: null as string | null, // not shown publicly (by request)
  linkedin: 'https://www.linkedin.com/in/gerardo-escudero-samara-0a0860124/',
  instagram: 'https://www.instagram.com/gescude9/',
  facebook: 'https://www.facebook.com/gerardo.e.samara/',
  imdb: 'http://imdb.me/Gerardoescuderosamara',
  ted: 'https://www.ted.com/talks/gerardo_escudero_samara_todos_somos_unos_genios',
  vimeo: 'https://vimeo.com/user22994805',
  google: 'https://g.co/kgs/aiWUcj',
};

export const nav: { id: string; label: L }[] = [
  { id: 'vision', label: t('Vision', 'Visión') },
  { id: 'story', label: t('Story', 'Historia') },
  { id: 'globe', label: t('Global', 'Global') },
  { id: 'ventures', label: t('Ventures', 'Empresas') },
  { id: 'recognition', label: t('Recognition', 'Reconocimientos') },
  { id: 'speaker', label: t('Speaker', 'Conferencista') },
  { id: 'author', label: t('Author', 'Autor') },
  { id: 'education', label: t('Education', 'Formación') },
  { id: 'press', label: t('Press', 'Prensa') },
  { id: 'future', label: t('Future', 'Futuro') },
  { id: 'contact', label: t('Contact', 'Contacto') },
];

export const hero = {
  name: ['GERARDO', 'ESCUDERO', 'SAMARA.'],
  roles: t('Entrepreneur. Speaker. Author. Innovator.', 'Emprendedor. Conferencista. Autor. Innovador.'),
  statement: t(
    'Building the future through technology, entrepreneurship and immersive experiences.',
    'Construyendo el futuro a través de la tecnología, el emprendimiento y las experiencias inmersivas.'
  ),
  scroll: t('Scroll to begin', 'Desliza para comenzar'),
  pill: t('Globally awarded entrepreneur', 'Emprendedor premiado a nivel mundial'),
  cta1: t('Book Gerardo as a Speaker', 'Invita a Gerardo como conferencista'),
  cta2: t('Explore Universum VR', 'Explora Universum VR'),
  hud: [
    { k: t('Status', 'Estado'), v: t('Building', 'Construyendo') },
    { k: t('Base', 'Base'), v: same('Panama City · 8.98°N 79.52°W') },
    { k: t('Startups founded', 'Startups fundadas'), v: same('07') },
    { k: t('Languages', 'Idiomas'), v: same('ES · EN · PT · IT') },
  ],
};

export const story = {
  kicker: t('The story', 'La historia'),
  headline: t('A vision without borders.', 'Una visión sin fronteras.'),
  lines: [
    t('Raised across Mexico, Nicaragua, Costa Rica, Bolivia, Chicago, Miami, Portugal and Panama.', 'Creció entre México, Nicaragua, Costa Rica, Bolivia, Chicago, Miami, Portugal y Panamá.'),
    t('Founder of seven startups, from hospitality to immersive technology.', 'Fundador de siete startups, de la hospitalidad a la tecnología inmersiva.'),
    t('Author of books held in libraries across nineteen countries.', 'Autor de libros presentes en bibliotecas de diecinueve países.'),
    t('Creator of the film Robofauna, winner of 31 film festival awards.', 'Creador de la película Robofauna, ganadora de 31 premios en festivales de cine.'),
  ],
  stats: [
    { n: '7', l: t('Startups founded', 'Startups fundadas') },
    { n: '4', l: t("Master's degrees", 'Maestrías') },
    { n: '19', l: t('Countries with his books in libraries', 'Países con sus libros en bibliotecas') },
    { n: '31', l: t('Film festival awards — Robofauna', 'Premios en festivales — Robofauna') },
  ],
  timelineTitle: t('Milestones', 'Hitos'),
  timelineNote: t('Drag the story forward', 'Avanza en la historia'),
  timeline: [
    { year: '2011', tag: t('Company', 'Empresa'), title: t('Co-Founder & CEO, Angels & Demons Bar', 'Cofundador y CEO, Angels & Demons Bar'), org: '2011 — 2012' },
    { year: '2011', tag: t('Company', 'Empresa'), title: t('Founder & CEO, Maktub Productions', 'Fundador y CEO, Maktub Productions'), org: '2011 — 2013' },
    { year: '2012', tag: t('Company', 'Empresa'), title: t('CEO, Restaurante La Hora del Taco', 'CEO, Restaurante La Hora del Taco'), org: '2012 — 2018' },
    { year: '2014', tag: t('Company', 'Empresa'), title: t('Founder & CEO, Chillout Lounge', 'Fundador y CEO, Chillout Lounge'), org: '2014 — 2018' },
    { year: '2016', tag: t('Award', 'Premio'), title: t('First Finalist, Global Student Entrepreneur Awards', 'Primer finalista, Global Student Entrepreneur Awards'), org: "Entrepreneurs' Organization · 2016 & 2017" },
    { year: '2018', tag: t('Award', 'Premio'), title: t('Top 20 Global Winner, NextGen in Franchising', 'Top 20 mundial, NextGen in Franchising'), org: 'International Franchise Association · Phoenix' },
    { year: '2018', tag: t('Program', 'Programa'), title: t('Clinton Global Initiative University', 'Clinton Global Initiative University'), org: 'Chicago · Edinburgh 2020' },
    { year: '2018', tag: t('Program', 'Programa'), title: t('From Start to Table accelerator', 'Aceleradora From Start to Table'), org: 'Startup Lisboa · Lisbon' },
    { year: '2023', tag: t('Company', 'Empresa'), title: t('Founder & CEO, Crystal Apple Media and Empower Natives', 'Fundador y CEO, Crystal Apple Media y Empower Natives'), org: 'Panama City' },
    { year: '2023', tag: t('Award', 'Premio'), title: t('First Finalist, Global Leadership Challenge', 'Primer finalista, Global Leadership Challenge'), org: 'University of Oxford & St. Gallen Symposium' },
    { year: '2023', tag: t('Honor', 'Honor'), title: t('Doctor Honoris Causa', 'Doctor Honoris Causa'), org: 'Universidad del Norte de Tamaulipas · Mazatlán' },
    { year: '2024', tag: t('Award', 'Premio'), title: t('Winner, Energy Globe Award', 'Ganador, Energy Globe Award'), org: 'Neukirchen, Austria' },
    { year: '2025', tag: t('Universum', 'Universum'), title: t('Titanic: Ecos del Pasado arrives in Panama', 'Llega a Panamá Titanic: Ecos del Pasado'), org: 'Universum VR' },
    { year: '2026', tag: t('Award', 'Premio'), title: t('Top 40 worldwide, K-Startup Grand Challenge', 'Top 40 mundial, K-Startup Grand Challenge'), org: 'Universum VR · Seoul' },
    { year: '2026', tag: t('Award', 'Premio'), title: t('1st Place, Creative Young Entrepreneur Award', '1er lugar, Creative Young Entrepreneur Award'), org: 'Panama' },
  ],
};

export type LocationKind = 'business' | 'historical' | 'program';
export type GlobeLocation = { id: string; city: string; country: L; lat: number; lon: number; kind: LocationKind; note: L; tour?: boolean };
export const globe = {
  kicker: t('Global footprint', 'Huella global'),
  headline: t('Thinking globally. Building beyond borders.', 'Pensar global. Construir más allá de las fronteras.'),
  legend: {
    business: t('Business location', 'Operación de negocio'),
    historical: t('Historical operations', 'Operaciones históricas'),
    program: t('International program', 'Programa internacional'),
  } as Record<LocationKind, L>,
  citiesLabel: t('cities on the map', 'ciudades en el mapa'),
  // `tour: true` = the camera visits it while scrolling. The others are lit on the globe.
  // TODO (Gerardo): confirm categories, and where the 2011–2018 businesses operated (to mark "historical operations").
  locations: [
    { id: 'panama', city: 'Panama City', country: t('Panama', 'Panamá'), lat: 8.98, lon: -79.52, kind: 'business', tour: true, note: t('Universum Panamá · Crystal Apple Media · Empower Natives', 'Universum Panamá · Crystal Apple Media · Empower Natives') },
    { id: 'montreal', city: 'Montreal', country: t('Canada', 'Canadá'), lat: 45.5, lon: -73.57, kind: 'business', tour: true, note: t('Universum Montreal — President & Co-Founder', 'Universum Montreal — Presidente y Cofundador') },
    { id: 'birmingham', city: 'Birmingham', country: t('United Kingdom', 'Reino Unido'), lat: 52.49, lon: -1.89, kind: 'business', tour: true, note: t('Universum Birmingham — President & Co-Founder', 'Universum Birmingham — Presidente y Cofundador') },
    { id: 'managua', city: 'Managua', country: same('Nicaragua'), lat: 12.11, lon: -86.24, kind: 'historical', tour: true, note: t('Angels & Demons Bar · La Hora del Taco · Chillout Lounge (2011 — 2018)', 'Angels & Demons Bar · La Hora del Taco · Chillout Lounge (2011 — 2018)') },
    { id: 'seoul', city: 'Seoul', country: t('South Korea', 'Corea del Sur'), lat: 37.57, lon: 126.98, kind: 'program', tour: true, note: t('K-Startup Grand Challenge 2026 — Top 40 worldwide', 'K-Startup Grand Challenge 2026 — Top 40 mundial') },
    { id: 'washington', city: 'Washington, D.C.', country: t('USA', 'EE. UU.'), lat: 38.9, lon: -77.04, kind: 'program', note: t('YLAI Professional Fellow · Young Professional Fellowship 2026', 'YLAI Professional Fellow · Young Professional Fellowship 2026') },
    { id: 'oxford', city: 'Oxford', country: t('United Kingdom', 'Reino Unido'), lat: 51.75, lon: -1.26, kind: 'program', note: t('Global Leadership Challenge 2023', 'Global Leadership Challenge 2023') },
    { id: 'lisbon', city: 'Lisbon', country: same('Portugal'), lat: 38.72, lon: -9.14, kind: 'program', note: same('Startup Lisboa') },
    { id: 'chicago', city: 'Chicago', country: t('USA', 'EE. UU.'), lat: 41.88, lon: -87.63, kind: 'program', note: same('CGI U 2018 · Obama Foundation Summit') },
    { id: 'edinburgh', city: 'Edinburgh', country: t('United Kingdom', 'Reino Unido'), lat: 55.95, lon: -3.19, kind: 'program', note: same('CGI U 2020') },
    { id: 'toronto', city: 'Toronto', country: t('Canada', 'Canadá'), lat: 43.65, lon: -79.38, kind: 'program', note: same('YLC 2026 · Young Professional Fellowship Canada') },
    { id: 'athens', city: 'Athens', country: t('Greece', 'Grecia'), lat: 37.98, lon: 23.73, kind: 'program', note: same('Global Peace Chain 2026') },
    { id: 'cairo', city: 'Cairo', country: t('Egypt', 'Egipto'), lat: 30.04, lon: 31.24, kind: 'program', note: same('Global Entrepreneur of the Year') },
    { id: 'belgrade', city: 'Belgrade', country: t('Serbia', 'Serbia'), lat: 44.79, lon: 20.45, kind: 'program', note: same('UN: ECPD Global Youth Forum 2023') },
    { id: 'trieste', city: 'Trieste', country: t('Italy', 'Italia'), lat: 45.65, lon: 13.78, kind: 'program', note: same('Università di Trieste') },
    { id: 'berlin', city: 'Berlin', country: t('Germany', 'Alemania'), lat: 52.52, lon: 13.4, kind: 'program', note: same("Westerwelle's Young Founders Program") },
    { id: 'neukirchen', city: 'Neukirchen', country: same('Austria'), lat: 48.03, lon: 13.53, kind: 'program', note: same('Energy Globe Award 2024') },
    { id: 'london', city: 'London', country: t('United Kingdom', 'Reino Unido'), lat: 51.5, lon: -0.13, kind: 'program', note: same("Queen's Young Leaders — Advisory Mentor") },
    { id: 'newyork', city: 'New York', country: t('USA', 'EE. UU.'), lat: 40.71, lon: -74.0, kind: 'program', note: same('Global Innovations Lab for the UN SDGs') },
    { id: 'phoenix', city: 'Phoenix', country: t('USA', 'EE. UU.'), lat: 33.45, lon: -112.07, kind: 'program', note: same('IFA NextGen in Franchising 2018') },
    { id: 'bangkok', city: 'Bangkok', country: t('Thailand', 'Tailandia'), lat: 13.76, lon: 100.5, kind: 'program', note: same('MAPS Young Fellowship Program') },
    { id: 'kathmandu', city: 'Kathmandu', country: same('Nepal'), lat: 27.72, lon: 85.32, kind: 'program', note: same('Global Entrepreneurship Bootcamp') },
    { id: 'mumbai', city: 'Mumbai', country: t('India', 'India'), lat: 19.08, lon: 72.88, kind: 'program', note: same('Start-up Fest 2018') },
    { id: 'sochi', city: 'Sochi', country: t('Russia', 'Rusia'), lat: 43.6, lon: 39.73, kind: 'program', note: same('WYF 2024 · ART MOLODOST') },
    { id: 'mazatlan', city: 'Mazatlán', country: t('Mexico', 'México'), lat: 23.25, lon: -106.41, kind: 'program', note: same('Doctor Honoris Causa · Red ICALC 2023') },

  ] as GlobeLocation[],
};

export type Venture = { id: string; name: string; role: L; since?: string; where?: string; description?: L; statement?: L; cta?: L; url: string };
export const ventures = {
  kicker: t('Ventures', 'Empresas'),
  headline: t('Building the future.', 'Construyendo el futuro.'),
  moreTitle: t('More ventures', 'Más empresas'),
  visit: t('Visit', 'Visitar'),
  // Modular: the first item is the flagship cinematic sequence; the rest render as a grid.
  list: [
    {
      id: 'universum', name: 'Universum VR', role: t('Co-Founder & President', 'Cofundador y Presidente'), where: 'Panamá · Montreal · Birmingham',
      description: t(
        'Universum VR is a location-based virtual reality entertainment and educational company that creates immersive experiences through advanced virtual reality technology.',
        'Universum VR es una empresa de entretenimiento y educación en realidad virtual basada en ubicación, que crea experiencias inmersivas con tecnología avanzada de realidad virtual.'
      ),
      statement: t('We do not tell stories. We make participants live them.', 'No contamos historias. Hacemos que los participantes las vivan.'),
      cta: t('Explore Universum VR', 'Explora Universum VR'),
      url: 'https://universumvr.com',
    },
    { id: 'crystal', name: 'Crystal Apple Media', role: t('Founder & CEO', 'Fundador y CEO'), since: '2023', url: 'https://crystalapplemedia.com' },
    { id: 'empower', name: 'Empower Natives', role: t('Founder & CEO', 'Fundador y CEO'), since: '2023', where: 'Panama City', url: 'https://empowernatives.org' },
    { id: 'angels', name: 'Angels & Demons Store', role: t('Co-Founder', 'Cofundador'), since: '2025', url: 'https://angelsdemons.store' },
  ] as Venture[],
  enter: t('Put on the headset.', 'Ponte el visor.'),
  worldsTitle: t('Worlds you can step into', 'Mundos en los que puedes entrar'),
  worlds: [
    { id: 'ocean', title: t('The deep ocean', 'El océano profundo'), sub: t('Titanic', 'Titanic') },
    { id: 'rome', title: t('Ancient Rome', 'La antigua Roma'), sub: t('The Colosseum', 'El Coliseo') },
    { id: 'everest', title: t('Mount Everest', 'Monte Everest'), sub: t('8,849 m', '8.849 m') },
    { id: 'africa', title: t('African wildlife', 'Vida salvaje africana'), sub: t('The savanna', 'La sabana') },
    { id: 'space', title: t('Space exploration', 'Exploración espacial'), sub: t('Beyond orbit', 'Más allá de la órbita') },
    { id: 'gaming', title: t('Multiplayer VR gaming', 'Gaming multijugador en VR'), sub: t('Free-roam arena', 'Arena free-roam') },
  ],
};

export const recognition = {
  kicker: t('Recognition', 'Reconocimientos'),
  headline: t('Recognized across borders.', 'Reconocido más allá de las fronteras.'),
  fullTitle: t('The full record', 'El registro completo'),
  items: [
    { short: 'TOP 40', year: '2026', title: 'K-Startup Grand Challenge', meta: t('Universum VR among the top 40 startups worldwide · Seoul', 'Universum VR entre las 40 mejores startups del mundo · Seúl') },
    { short: '1ST', year: '2026', title: 'Creative Young Entrepreneur Award', meta: t('First place · Panama', 'Primer lugar · Panamá') },
    { short: 'TOP 10', year: '2026', title: 'Startup World Cup Panama', meta: t('Universum VR, finalist', 'Universum VR, finalista') },
    { short: 'TOP 50', year: '2026', title: 'Top 50 Hispanics', meta: same('Latin Business Magazine') },
    { short: 'GEOTY', year: '', title: 'Global Entrepreneur of the Year', meta: t('Global Entrepreneurs Award · Cairo', 'Global Entrepreneurs Award · El Cairo') },
    { short: 'ENERGY', year: '2024', title: 'Energy Globe Award', meta: t('Winner · Neukirchen, Austria', 'Ganador · Neukirchen, Austria') },
    { short: 'TÄLLBERG', year: '24·25·26', title: 'Tällberg-SNF-Eliasson Global Leadership Prize', meta: t('Nominated three consecutive years · Stockholm', 'Nominado tres años consecutivos · Estocolmo') },
    { short: 'OXFORD', year: '2023', title: 'Global Leadership Challenge', meta: t('First Finalist · University of Oxford & St. Gallen Symposium', 'Primer finalista · Universidad de Oxford y St. Gallen Symposium') },
    { short: 'YLAI', year: '', title: 'Young Leaders of the Americas Initiative', meta: t('One of 250 Professional Fellows from 4,000 applicants · U.S. Department of State', 'Uno de 250 Professional Fellows entre 4.000 aplicantes · Departamento de Estado de EE. UU.') },
    { short: 'CGI U', year: '2018·2020', title: 'Clinton Global Initiative University', meta: t('Chicago and Edinburgh', 'Chicago y Edimburgo') },
    { short: 'QYL', year: '', title: "Queen's Young Leaders", meta: t('Advisory Mentor · Buckingham Palace, London', 'Mentor asesor · Palacio de Buckingham, Londres') },
    { short: 'IFA', year: '2018', title: 'NextGen in Franchising Global Competition', meta: t('Top 20 winners from 1,000 applications · Phoenix', 'Top 20 ganadores entre 1.000 aplicaciones · Phoenix') },
    { short: 'WYF', year: '2024', title: 'World Youth Festival', meta: t('Selected from 309,542 applications from 188 countries to represent Panama', 'Seleccionado entre 309.542 aplicaciones de 188 países para representar a Panamá') },
    { short: '100', year: '2026', title: 'Global Peace Chain', meta: t('One of the 100 Young Leaders of the World · Athens', 'Uno de los 100 jóvenes líderes del mundo · Atenas') },
    { short: '31', year: '', title: 'Robofauna', meta: t('31 film festival awards', '31 premios en festivales de cine') },
    { short: 'KENYA', year: '', title: 'Award of Excellence', meta: t('Presented by the Ambassador of Kenya in Thailand', 'Otorgado por el Embajador de Kenia en Tailandia') },
  ],
  more: [
    t('One of the 25 fully funded Young Leaders of the World — Young Professional Fellowship 2026, Washington, D.C.', 'Uno de los 25 jóvenes líderes del mundo con beca completa — Young Professional Fellowship 2026, Washington, D.C.'),
    t('One of the 100 Young Leaders — YLC 2026, Global Business Symposium, Toronto', 'Uno de los 100 jóvenes líderes — YLC 2026, Global Business Symposium, Toronto'),
    t('Latin Business Awards 2023, Miami', 'Latin Business Awards 2023, Miami'),
    t('One of 100 Young Leaders from 1,500 applications — Global Leadership Challenge 2023, University of Oxford', 'Uno de 100 jóvenes líderes entre 1.500 aplicaciones — Global Leadership Challenge 2023, Universidad de Oxford'),
    t('One of the 15 speakers — United Nations: ECPD Global Youth Forum 2023, Belgrade', 'Uno de los 15 conferencistas — Naciones Unidas: ECPD Global Youth Forum 2023, Belgrado'),
    t("Top 20 entrepreneurs worldwide — Westerwelle's Young Founders Program, Berlin", "Top 20 emprendedores del mundo — Westerwelle's Young Founders Program, Berlín"),
    t('One of 20 entrepreneurs worldwide — Startup Lisboa, “From Start to Table”, Lisbon', 'Uno de 20 emprendedores del mundo — Startup Lisboa, “From Start to Table”, Lisboa'),
    t('One of 200 entrepreneurs from 2,000 applications — Global Innovations Lab for the UN SDGs, Unite2030, New York', 'Uno de 200 emprendedores entre 2.000 aplicaciones — Global Innovations Lab para los ODS de la ONU, Unite2030, Nueva York'),
    t('One of 20 entrepreneurs worldwide — MAPS Young Fellowship Program, Bangkok', 'Uno de 20 emprendedores del mundo — MAPS Young Fellowship Program, Bangkok'),
    t('One of 10 entrepreneurs from Latin America — U.S. Department of State: La Idea Inc, Orlando', 'Uno de 10 emprendedores de Latinoamérica — Departamento de Estado de EE. UU.: La Idea Inc, Orlando'),
    t("Latin American Leader — Barack Obama's Foundation Summit, Chicago", "Líder latinoamericano — Cumbre de la Fundación Obama, Chicago"),
    t('One of 8 Board Members — Young Professional Fellowship Canada 2024, Toronto', 'Uno de 8 miembros de la junta — Young Professional Fellowship Canada 2024, Toronto'),
    t('Country Ambassador for Panama — World Literacy Foundation', 'Embajador en Panamá — World Literacy Foundation'),
    t('Nominated — International Leadership Award, Vigor Awards 2018, Toronto', 'Nominado — International Leadership Award, Vigor Awards 2018, Toronto'),
    t("First Finalist — Entrepreneurs' Organization Global Student Entrepreneur Awards, Nicaragua 2016 and 2017", "Primer finalista — Global Student Entrepreneur Awards de Entrepreneurs' Organization, Nicaragua 2016 y 2017"),
    t('Nicaraguan Ambassador — Youth Opportunities, 2018 to 2020', 'Embajador de Nicaragua — Youth Opportunities, 2018 a 2020'),
    t("Semi-finalist — U.S. Department of State's GIST-Tech I Global Competition 2018, Washington, D.C.", 'Semifinalista — GIST-Tech I Global Competition 2018 del Departamento de Estado de EE. UU., Washington, D.C.'),
    t('Selected — Start-up Fest 2018, Mumbai', 'Seleccionado — Start-up Fest 2018, Mumbai'),
    t('One of 15 entrepreneurial artists from 2,000 applications — ART MOLODOST, Sochi', 'Uno de 15 artistas emprendedores entre 2.000 aplicaciones — ART MOLODOST, Sochi'),
  ],
};

export const speaker = {
  kicker: t('Keynote speaker', 'Conferencista'),
  headline: t('Ideas that move people.', 'Ideas que mueven personas.'),
  topics: [
    t('Entrepreneurship', 'Emprendimiento'), t('Innovation', 'Innovación'), t('Leadership', 'Liderazgo'),
    t('Artificial Intelligence', 'Inteligencia Artificial'), t('Virtual Reality', 'Realidad Virtual'),
    t('The Future of Education', 'El futuro de la educación'), t('International Business', 'Negocios internacionales'),
    t('Resilience and Personal Growth', 'Resiliencia y crecimiento personal'),
  ],
  stagesTitle: t('Stages', 'Escenarios'),
  topicsTitle: t('Keynote topics', 'Temas de conferencia'),
  stages: [
    { name: 'TEDx', where: 'Minatitlán, Mexico', note: t('“Todos somos unos genios”', '“Todos somos unos genios”') },
    { name: 'United Nations: ECPD Global Youth Forum 2023', where: 'Belgrade, Serbia', note: t('One of 15 speakers', 'Uno de 15 conferencistas') },
    { name: 'Università di Trieste', where: 'Trieste, Italy', note: t('“Youth, Culture & Institutions” · “Words of the City in Times of Pandemic”', '“Youth, Culture & Institutions” · “Words of the City in Times of Pandemic”') },
    { name: 'Congreso Internacional de Profesionistas en Contaduría Pública 2023', where: 'Sinaloa, Mexico', note: t('One of 5 speakers', 'Uno de 5 conferencistas') },
    { name: 'Red ICALC Annual Convention 2023', where: 'Mazatlán, Mexico', note: t('Speaker', 'Conferencista') },
    { name: 'Universidad del Golfo de México — J.A.C.D. 2022', where: 'Minatitlán, Mexico', note: t('International speaker', 'Conferencista internacional') },
    { name: 'Global Entrepreneurship Bootcamp', where: 'Kathmandu, Nepal', note: t('Mentor & speaker', 'Mentor y conferencista') },
  ],
  video: { title: t('TEDx talk — “Todos somos unos genios”', 'Charla TEDx — “Todos somos unos genios”'), embed: 'https://embed.ted.com/talks/gerardo_escudero_samara_todos_somos_unos_genios', url: 'https://www.ted.com/talks/gerardo_escudero_samara_todos_somos_unos_genios', play: t('Play talk', 'Ver charla') },
  cta: t('Book Gerardo as a Speaker', 'Invita a Gerardo como conferencista'),
};

export const author = {
  kicker: t('Author & filmmaker', 'Autor y cineasta'),
  headline: t('Words that outlast the moment.', 'Palabras que trascienden el momento.'),
  librariesTitle: t('His books are held in libraries in', 'Sus libros están en bibliotecas de'),
  countries: ['United States', 'Canada', 'Mexico', 'Argentina', 'Denmark', 'Italy', 'Portugal', 'Japan', 'United Kingdom', 'South Korea', 'Taiwan', 'Germany', 'Belgium', 'Norway', 'Brazil', 'Australia', 'New Zealand', 'Kuwait', 'South Africa'],
  // TODO (Gerardo): book titles and covers. Until then the 3D covers carry a placeholder label.
  books: [
    { title: t('Title to be announced', 'Título por anunciar'), sub: t('Book one', 'Libro uno'), color: '#3a0d0b', placeholder: true },
    { title: t('Title to be announced', 'Título por anunciar'), sub: t('Book two', 'Libro dos'), color: '#2b1d08', placeholder: true },
  ],
  film: { title: 'Robofauna', meta: t('Film · 31 film festival awards', 'Película · 31 premios en festivales de cine'), cta: t('View on IMDb', 'Ver en IMDb') },
  note: t('Official covers and titles coming soon.', 'Portadas y títulos oficiales próximamente.'),
};

export const education = {
  kicker: t('Education', 'Formación'),
  headline: t('Always a student.', 'Siempre estudiante.'),
  items: [
    { degree: t('Doctor Honoris Causa in Humane Letters', 'Doctorado Honoris Causa en Letras Humanas'), school: 'Universidad del Norte de Tamaulipas (UNT)', where: 'Mazatlán, Mexico · 2023' },
    { degree: t('Executive MBA', 'Executive MBA'), school: 'Westfield Business School', where: 'Miami, Florida' },
    { degree: t('Executive Master in Business Administration and Management', 'Executive Master en Administración y Dirección de Empresas'), school: 'EIG', where: 'Granada, Spain' },
    { degree: t('MBA', 'MBA'), school: 'Universidad Europea del Atlántico', where: 'Santander, Spain' },
    { degree: t('MBA', 'MBA'), school: 'Universidad Internacional Iberoamericana (UNINI)', where: 'Mexico City' },
    { degree: t('Bachelor of Business Administration', 'Licenciatura en Administración de Empresas'), school: 'Universidad Centroamericana (UCA)', where: 'Managua, Nicaragua' },
    { degree: t('Service Design Thinking', 'Service Design Thinking'), school: 'ITESO Universidad Jesuita', where: 'Guadalajara, Mexico' },
  ],
  programsTitle: t('Executive programs', 'Programas ejecutivos'),
  programs: [
    "Queen's Young Leaders Mentoring Program — University of Cambridge",
    'From Start to Table Accelerator — Startup Lisboa',
    'Emerging Franchisor Bootcamp — International Franchise Association',
    'Young Leaders of the Americas Initiative courses — U.S. Department of State',
  ],
  languagesTitle: t('Languages', 'Idiomas'),
  languages: t('Spanish · English · Portuguese · Italian', 'Español · Inglés · Portugués · Italiano'),
};

export type PressItem = { type: 'video' | 'feature' | 'news'; outlet: string; title: string; url: string; yt?: string };
export const press = {
  kicker: t('Press & media', 'Prensa y medios'),
  headline: t('In the conversation.', 'En la conversación.'),
  filters: { all: t('All', 'Todo'), video: t('Video', 'Video'), feature: t('Interviews', 'Entrevistas'), news: t('News', 'Noticias') } as Record<string, L>,
  types: { video: t('Video', 'Video'), feature: t('Interview', 'Entrevista'), news: t('News', 'Noticia') } as Record<string, L>,
  items: [
    { type: 'video', outlet: 'TEDx', title: 'Todos somos unos genios', url: 'https://www.ted.com/talks/gerardo_escudero_samara_todos_somos_unos_genios' },
    { type: 'video', outlet: 'YouTube', title: 'Video interview', url: 'https://www.youtube.com/watch?v=X3h2ZloDLhg', yt: 'X3h2ZloDLhg' },
    { type: 'video', outlet: 'YouTube', title: 'Video interview', url: 'https://www.youtube.com/watch?v=PZu7wG0b8OI', yt: 'PZu7wG0b8OI' },
    { type: 'video', outlet: 'YouTube', title: 'Video interview', url: 'https://www.youtube.com/watch?v=ZdiuIXJkmWU', yt: 'ZdiuIXJkmWU' },
    { type: 'video', outlet: 'YouTube', title: 'Video interview', url: 'https://www.youtube.com/watch?v=zNSMXkfqv_o', yt: 'zNSMXkfqv_o' },
    { type: 'video', outlet: 'YouTube', title: 'Video interview', url: 'https://www.youtube.com/watch?v=f0GMMVQ6Nps', yt: 'f0GMMVQ6Nps' },
    { type: 'video', outlet: 'YouTube', title: 'Video interview', url: 'https://www.youtube.com/watch?v=2dPIvLFeB5I', yt: '2dPIvLFeB5I' },
    { type: 'video', outlet: 'Instagram', title: 'Reel', url: 'https://www.instagram.com/reel/DDlCcYmv78n/' },
    { type: 'video', outlet: 'Instagram', title: 'Reel', url: 'https://www.instagram.com/reel/DDichNJPSis/' },
    { type: 'feature', outlet: 'CanvasRebel', title: 'Meet Gerardo Escudero Samara', url: 'https://canvasrebel.com/meet-gerardo-escudero-samara-3/' },
    { type: 'feature', outlet: 'CanvasRebel', title: 'Meet Gerardo Escudero Samara', url: 'https://canvasrebel.com/meet-gerardo-escudero-samara-2/' },
    { type: 'feature', outlet: 'CanvasRebel', title: 'Meet Gerardo Escudero Samara', url: 'https://canvasrebel.com/meet-gerardo-escudero-samara/' },
    { type: 'feature', outlet: 'VoyageMIA', title: 'Community Highlights: Meet Gerardo Escudero Samara of Universum', url: 'https://voyagemia.com/interview/community-highlights-meet-gerardo-escudero-samara-of-universum/' },
    { type: 'feature', outlet: 'VoyageMIA', title: 'Meet Gerardo Escudero Samara', url: 'http://voyagemia.com/interview/meet-gerardo-escudero-samara-of-gerardo-escudero-samara/' },
    { type: 'feature', outlet: 'Bold Journey', title: 'Meet Gerardo Escudero Samara', url: 'https://boldjourney.com/meet-gerardo-escudero-samara/' },
    { type: 'feature', outlet: 'Shoutout Miami', title: 'Meet Gerardo Escudero Samara: Author, Entrepreneur, Speaker, Coach', url: 'https://shoutoutmiami.com/meet-gerardo-escudero-samara-author-entrepreneur-speaker-coach/' },
    { type: 'feature', outlet: 'Al Son de la Marimba', title: 'De la nave espacial a Robofauna: los secretos de éxito de Gerardo Escudero', url: 'https://alsonardelamarimba.com/de-la-nave-espacial-a-robofaunalos-secretos-de-exito-de-gerardo-escudero' },
    { type: 'news', outlet: 'Energy Globe', title: 'National Winner — Panama', url: 'https://www.energyglobe.info/national/winner/panama' },
    { type: 'news', outlet: 'La Verdad', title: 'Titanic: Ecos del Pasado', url: 'https://www.laverdadpa.com/titanic-ecos-del-pasado/' },
    { type: 'news', outlet: 'Metro Libre', title: 'Un viaje al pasado a bordo del Titanic', url: 'https://www.metrolibre.com/cultura/un-viaje-al-pasado-abordo-del-titanic-KE13717481' },
    { type: 'news', outlet: 'En Línea Directa', title: 'Entrega la UNT Doctorado Honoris Causa en Mazatlán', url: 'https://enlineadirecta.info/2023/10/09/entrega-la-unt-doctorado-honoris-causa-en-mazatlan/' },
    { type: 'news', outlet: 'Noticias de Tampico', title: 'Entrega la UNT Doctorado Honoris Causa en Mazatlán', url: 'https://noticiasdetampico.mx/entrega-la-unt-doctorado-honoris-causa-en-mazatlan/' },
    { type: 'news', outlet: 'La Red Multimedia', title: 'Entrega la UNT Doctorado Honoris Causa en Mazatlán', url: 'https://laredmultimedia.com/entrega-la-unt-doctorado-honoris-causa-en-mazatlan/' },
    { type: 'news', outlet: 'ECO', title: 'Da ideia à mesa: os números do acelerador mais ambicioso da Startup Lisboa', url: 'https://eco.sapo.pt/2018/12/12/da-ideia-a-mesa-os-numeros-do-acelerador-mais-ambicioso-da-startup-lisboa' },
    { type: 'news', outlet: 'VosTV', title: 'Nicaragüense ganador de la competencia NextGen in Franchising', url: 'https://www.vostv.com.ni/actualidad/6874-nicaraguense-ganador-de-la-competencia-nextgen-in-/' },
    { type: 'news', outlet: 'Punto', title: 'Congreso Internacional de Contadores Públicos', url: 'https://punto.mx/2023/11/11/anuncian-contadores-publicos-congreso-internacional-sera-virtual/' },
    { type: 'news', outlet: 'Punto', title: 'Décimo Congreso de Contabilidad reunirá expertos internacionales', url: 'https://punto.mx/2024/10/08/decimo-congreso-de-contabilidad-reunira-expertos-internacionales-aqui/' },
  ] as PressItem[],
  kit: t('Download media kit', 'Descargar media kit'),
  kitSoon: t('Media kit coming soon', 'Media kit próximamente'),
  open: t('Open', 'Abrir'),
};

export const future = {
  kicker: t('The future', 'El futuro'),
  statement: t('The future belongs to those who dare to build it.', 'El futuro pertenece a quienes se atreven a construirlo.'),
};

export const contact = {
  kicker: t('Contact', 'Contacto'),
  headline: t("Let's build something extraordinary.", 'Construyamos algo extraordinario.'),
  topics: [
    t('Business inquiries', 'Consultas de negocio'), t('Speaking engagements', 'Conferencias'),
    t('Investment opportunities', 'Oportunidades de inversión'), t('Strategic partnerships', 'Alianzas estratégicas'),
    t('Media inquiries', 'Prensa y medios'),
  ],
  form: {
    name: t('Name', 'Nombre'), email: t('Email', 'Correo'), company: t('Company', 'Empresa'),
    message: t('Message', 'Mensaje'), send: t('Send message', 'Enviar mensaje'),
    sent: t('Your email app should open with the message ready.', 'Tu app de correo debería abrirse con el mensaje listo.'),
    pending: t('The contact form is being connected. Meanwhile, reach Gerardo on LinkedIn or Instagram.', 'El formulario se está conectando. Mientras tanto, escríbele a Gerardo por LinkedIn o Instagram.'),
  },
  social: [
    { label: 'LinkedIn', key: 'linkedin' }, { label: 'Instagram', key: 'instagram' }, { label: 'Facebook', key: 'facebook' },
    { label: 'TED', key: 'ted' }, { label: 'IMDb', key: 'imdb' }, { label: 'Vimeo', key: 'vimeo' },
  ] as { label: string; key: keyof typeof links }[],
  rights: t('All rights reserved.', 'Todos los derechos reservados.'),
  connect: t('Connect with Gerardo', 'Conecta con Gerardo'),
};

export const ui = {
  placeholder: t('Placeholder', 'Marcador'),
  menu: t('Menu', 'Menú'),
  skip: t('Skip to content', 'Saltar al contenido'),
};
