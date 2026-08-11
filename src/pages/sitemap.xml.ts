export const prerender = true;
const paths = [
  '/',
  '/appartamenti/',
  '/appartamenti/casa-tiziana/',
  '/val-di-sole/',
  '/cosa-fare/',
  '/disponibilita/',
  '/contatti/',
  '/en/',
  '/de/',
];
export function GET() {
  const urls = paths.map((path) => `<url><loc>https://www.appartamentitiziana.it${path}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
