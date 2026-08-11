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


export function whatsappUrl(message = 'Ciao! Vorrei informazioni su Casa Tiziana.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function vacationRentalSchema(url, description) {
  const images = [
    'Esterno1', 'Esterno2', 'Soggiorno1', 'Soggiorno2', 'Cucina1',
    'CameraMatrim1', 'CameraCastello1', 'CameraSingola1', 'Bagno1', 'Paese',
  ].map((name) => `https://www.appartamentitiziana.it/photos/Carciato/webp/${name}-1520.webp`);

  return {
    '@context': 'https://schema.org',
    '@type': 'VacationRental',
    additionalType: 'Apartment',
    identifier: 'casa-tiziana-carciato',
    name: site.property,
    url,
    description,
    telephone: site.phoneHref,
    email: site.email,
    latitude: site.coordinates.lat,
    longitude: site.coordinates.lng,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Via Blanchette',
      addressLocality: 'Dimaro Folgarida',
      addressRegion: 'Trentino-Alto Adige',
      postalCode: '38025',
      addressCountry: 'IT',
    },
    image: images,
    containsPlace: {
      '@type': 'Accommodation',
      additionalType: 'EntirePlace',
      occupancy: { '@type': 'QuantitativeValue', value: 5 },
      floorSize: { '@type': 'QuantitativeValue', value: 80, unitCode: 'MTK' },
      numberOfBedrooms: 3,
      numberOfBathroomsTotal: 1,
      petsAllowed: true,
      bed: [
        { '@type': 'BedDetails', numberOfBeds: 1, typeOfBed: 'Double' },
        { '@type': 'BedDetails', numberOfBeds: 3, typeOfBed: 'Single' },
      ],
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'kitchen', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'balcony', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'petsAllowed', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'parkingType', value: 'Free' },
      ],
    },
  };
}
