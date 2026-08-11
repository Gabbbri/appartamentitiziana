export const site = {
  name: 'Appartamenti Tiziana',
  property: 'Casa Tiziana',
  phoneDisplay: '+39 342 074 6693',
  phoneHref: '+393420746693',
  whatsapp: '393420746693',
  email: 'info.appartamentitiziana@gmail.com',
  maps: 'https://maps.app.goo.gl/wory6CLtPR8x2Ac19',
  location: 'Carciato, Dimaro Folgarida · Val di Sole · Trentino',
  addressShort: 'Via Blanchette, Carciato · Dimaro Folgarida (TN)',
  coordinates: { lat: 46.324029, lng: 10.8827959 },
};

export const apartmentFeatures = [
  ['5', 'ospiti'],
  ['80 m²', 'di spazio'],
  ['Parcheggio', 'privato'],
  ['Pet friendly', 'animali benvenuti'],
];

export const photos = [
  ['house', 'Casa Tiziana a Carciato, Dimaro Folgarida'],
  ['living', 'Soggiorno di Casa Tiziana'],
  ['kitchen', 'Cucina attrezzata di Casa Tiziana'],
  ['bedroom-double', 'Camera matrimoniale di Casa Tiziana'],
  ['balcony', 'Balcone con vista sulla Val di Sole'],
  ['terrace', 'Spazio esterno di Casa Tiziana'],
];

export function whatsappUrl(message = 'Ciao! Vorrei informazioni su Casa Tiziana.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
