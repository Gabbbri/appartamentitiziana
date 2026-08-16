export const prerender = true;

const base = 'https://www.appartamentitiziana.it';
const groups = [
  {
    it: '/', en: '/en/', de: '/de/',
    images: ['/photos/Carciato/webp/Esterno1-1520.webp', '/photos/Carciato/webp/Esterno2-1520.webp'],
  },
  {
    it: '/appartamenti/casa-tiziana/', en: '/en/casa-tiziana/', de: '/de/casa-tiziana/',
    images: ['/photos/Carciato/webp/Esterno1-1520.webp', '/photos/Carciato/webp/Soggiorno1-1520.webp', '/photos/Carciato/webp/Cucina1-1520.webp', '/photos/Carciato/webp/CameraMatrim1-1520.webp'],
  },
  {
    it: '/cosa-fare/', en: '/en/val-di-sole/', de: '/de/val-di-sole/',
    images: ['/photos/attivita-trekking.webp', '/photos/attivita-bike.webp', '/photos/attivita-rafting.webp', '/photos/attivita-inverno.webp'],
  },
  { it: '/disponibilita/', en: '/en/availability/', de: '/de/availability/', images: [] },
  { it: '/contatti/', en: '/en/contacts/', de: '/de/contacts/', images: [] },
  { it: '/guida-ospiti/', en: '/en/guest-guide/', de: '/de/gaesteguide/', images: [] },
];

const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export function GET() {
  const urls = groups.flatMap((group) => ['it', 'en', 'de'].map((lang) => {
    const loc = `${base}${group[lang]}`;
    const alternates = ['it', 'en', 'de'].map((alt) =>
      `<xhtml:link rel="alternate" hreflang="${alt}" href="${escapeXml(`${base}${group[alt]}`)}" />`
    ).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${base}${group.it}`)}" />`;
    const images = group.images.map((image) => `<image:image><image:loc>${escapeXml(`${base}${image}`)}</image:loc></image:image>`).join('');
    return `<url><loc>${escapeXml(loc)}</loc>${alternates}${images}</url>`;
  })).join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
