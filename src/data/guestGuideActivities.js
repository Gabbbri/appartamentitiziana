// Guest guide dataset for Appartamenti Tiziana
// One source of truth for IT / EN / DE.
// Tags are intentionally language-agnostic and can be translated in the UI.
//
// Master season filter:
//   summer | winter | both
//
// Activity tags:
//   easy_hikes
//   challenging_hikes
//   adventure
//   relax
//   high_altitude
//   lakes
//   evening
//   rain
//   ski_snowboard
//   restaurants
//   typical_food
//
// Notes:
// - Coordinates come from the original Appartamenti Tiziana KMZ.
// - "website" points to an official operator/destination page where available.
// - "mapsUrl" opens the exact saved point in Google Maps.
// - driveMinutes is intentionally left null for now: we should add real road
//   times later rather than inventing them from straight-line distance.
// - Opening dates/hours change: cards should invite guests to check the linked
//   official website before leaving.

export const guestGuideActivities = [
  {
    id: 'vecchia-canonica',
    name: 'Vecchia Canonica',
    location: 'Malé',
    coordinates: { lat: 46.3511712, lng: 10.9123234 },
    season: 'both',
    tags: ['restaurants', 'evening', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.vecchiacanonica.it/it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3511712,10.9123234',
    description: {
      it: 'Ristorante e pizzeria nel centro di Malé, con cucina che combina tradizione trentina e proposte più contemporanee. Una scelta comoda per una cena in paese, anche quando il meteo non invita a stare all’aperto.',
      en: 'A restaurant and pizzeria in central Malé, combining Trentino traditions with more contemporary dishes. A convenient choice for dinner in town, including on days when the weather keeps you indoors.',
      de: 'Restaurant und Pizzeria im Zentrum von Malé, mit einer Küche zwischen Trentiner Tradition und moderneren Gerichten. Eine praktische Wahl für ein Abendessen im Ort, auch bei schlechtem Wetter.'
    }
  },
  {
    id: 'tana-del-barba',
    name: 'La Tana del Barba',
    location: 'Malé',
    coordinates: { lat: 46.352548, lng: 10.9125409 },
    season: 'both',
    tags: ['restaurants', 'evening', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://la-tana-del-barba.eatbu.com/?lang=it',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.352548,10.9125409',
    description: {
      it: 'Locale nel centro storico di Malé con ristorante e pizzeria, conosciuto soprattutto per le carni e per una proposta che affianca cucina italiana e sapori locali. Buona opzione per una cena informale in centro.',
      en: 'A restaurant and pizzeria in Malé’s historic centre, especially known for its meat dishes and a menu combining Italian cuisine with local flavours. A good option for an informal dinner in town.',
      de: 'Restaurant und Pizzeria in der Altstadt von Malé, besonders bekannt für Fleischgerichte und eine Küche zwischen italienischen Klassikern und regionalen Aromen. Gut für ein unkompliziertes Abendessen im Zentrum.'
    }
  },
  {
    id: 'ristorante-al-cervo',
    name: 'Ristorante Al Cervo',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4083886, lng: 10.8247018 },
    season: 'both',
    tags: ['restaurants', 'typical_food', 'evening', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://ristorantealcervo.com/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4083886,10.8247018',
    description: {
      it: 'Cucina trentina in Val di Rabbi, con piatti della tradizione preparati in un ambiente familiare. È una buona tappa se vuoi abbinare una giornata in Rabbi a una cena o a un pranzo dai sapori locali.',
      en: 'Traditional Trentino cooking in Val di Rabbi, served in a welcoming family-run setting. A good stop if you want to combine a day in Rabbi with a lunch or dinner focused on local flavours.',
      de: 'Traditionelle Trentiner Küche im Val di Rabbi in familiärer Atmosphäre. Eine gute Adresse, wenn du einen Tag im Rabbi-Tal mit einem Mittag- oder Abendessen mit regionalen Gerichten verbinden möchtest.'
    }
  },
  {
    id: 'malga-stablasolo',
    name: 'Malga Stablasolo',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4299888, lng: 10.7689657 },
    season: 'summer',
    tags: ['easy_hikes', 'typical_food'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/pagine/il-gusto-dell-inverno-in-val-di-sole/malghe-in-estate',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4299888,10.7689657',
    description: {
      it: 'Malga nel Parco Nazionale dello Stelvio, facilmente abbinabile alle Cascate di Saènt. È una meta semplice per unire passeggiata, paesaggio e cucina di montagna nella stessa giornata.',
      en: 'An alpine dairy hut in Stelvio National Park that pairs naturally with a visit to the Saènt waterfalls. An easy way to combine a walk, mountain scenery and traditional food in one outing.',
      de: 'Almhütte im Nationalpark Stilfserjoch, die sich sehr gut mit den Saènt-Wasserfällen verbinden lässt. Ideal, um Spaziergang, Berglandschaft und traditionelle Küche an einem Tag zu kombinieren.'
    }
  },
  {
    id: 'bar-pizzeria-800',
    name: 'Ristorante Bar Pizzeria 800',
    location: 'San Bernardo di Rabbi',
    coordinates: { lat: 46.4006954, lng: 10.8471712 },
    season: 'both',
    tags: ['restaurants', 'evening', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.tripadvisor.it/Restaurant_Review-g1604040-d6948283-Reviews-Ristorante_Bar_Pizzeria_800-Rabbi_Province_of_Trento_Trentino_Alto_Adige.html',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4006954,10.8471712',
    description: {
      it: 'Ristorante e pizzeria a San Bernardo di Rabbi. Comodo se trascorri la giornata in valle e vuoi fermarti a mangiare senza rientrare subito verso Dimaro.',
      en: 'Restaurant and pizzeria in San Bernardo di Rabbi. Convenient if you spend the day in the valley and want to stop for food before heading back towards Dimaro.',
      de: 'Restaurant und Pizzeria in San Bernardo di Rabbi. Praktisch, wenn du den Tag im Tal verbringst und vor der Rückfahrt nach Dimaro noch essen möchtest.'
    }
  },
  {
    id: 'corte-dei-toldi',
    name: 'Corte dei Toldi',
    location: 'Terzolas',
    coordinates: { lat: 46.3621011, lng: 10.925609 },
    season: 'both',
    tags: ['restaurants', 'typical_food', 'evening', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.cortedeitoldi.it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3621011,10.925609',
    description: {
      it: 'Osteria a Terzolas che lavora molto sui prodotti trentini e sulla reinterpretazione della cucina tradizionale. Da considerare quando cerchi una cena più gastronomica rispetto alla classica pizzeria.',
      en: 'An osteria in Terzolas with a strong focus on Trentino ingredients and a more creative take on traditional cuisine. Worth considering when you want a more gastronomic dinner than a classic pizzeria.',
      de: 'Osteria in Terzolas mit starkem Fokus auf Trentiner Produkte und einer kreativeren Interpretation traditioneller Küche. Eine gute Wahl, wenn du etwas gastronomischer essen möchtest als in einer klassischen Pizzeria.'
    }
  },
  {
    id: 'il-tempo-delle-mele',
    name: 'Agritur Il Tempo delle Mele',
    location: 'Samoclevo, Caldes',
    coordinates: { lat: 46.3678507, lng: 10.9386526 },
    season: 'both',
    tags: ['restaurants', 'typical_food', 'relax', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.agriturdellemele.it/it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3678507,10.9386526',
    description: {
      it: 'Agriturismo tra i meleti di Samoclevo con cucina trentina e area wellness. Interessante soprattutto per una giornata più lenta, per il relax o quando vuoi affiancare al territorio anche un’esperienza gastronomica.',
      en: 'An agriturismo among the apple orchards of Samoclevo, with Trentino cuisine and a wellness area. A good choice for a slower day, some relaxation or a food-focused local experience.',
      de: 'Agriturismo zwischen den Apfelgärten von Samoclevo mit Trentiner Küche und Wellnessbereich. Besonders passend für einen ruhigeren Tag, Entspannung oder ein genussorientiertes Erlebnis.'
    }
  },
  {
    id: 'malga-mondent',
    name: 'Restor Natura Malga Mondent',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.3907498, lng: 10.8938417 },
    season: 'summer',
    tags: ['easy_hikes', 'high_altitude', 'typical_food', 'relax'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.malgamondent.it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3907498,10.8938417',
    description: {
      it: 'Malga panoramica in quota in Val di Rabbi, immersa nei pascoli e orientata a cucina genuina e prodotti locali. Da scegliere quando vuoi trasformare una semplice uscita in montagna in una vera tappa di gusto.',
      en: 'A panoramic high-altitude malga in Val di Rabbi, surrounded by pastures and focused on genuine local food. A good choice when you want to turn a mountain outing into a proper food experience.',
      de: 'Panoramische Alm im Val di Rabbi, umgeben von Weiden und mit Schwerpunkt auf ehrlicher regionaler Küche. Ideal, wenn du einen Bergausflug mit einer echten Genusspause verbinden möchtest.'
    }
  },
  {
    id: 'bucaneve',
    name: 'Ristorante Pizzeria Bucaneve',
    location: 'Commezzadura',
    coordinates: { lat: 46.320392, lng: 10.8359042 },
    season: 'both',
    tags: ['restaurants', 'evening', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.ilbucanevedicommezzadura.com/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.320392,10.8359042',
    description: {
      it: 'Ristorante, pizzeria e bar a Commezzadura con impostazione familiare e cucina di montagna. Utile anche per famiglie grazie agli spazi esterni e al parco giochi nella bella stagione.',
      en: 'A family-style restaurant, pizzeria and bar in Commezzadura with mountain cuisine. Particularly convenient for families in good weather thanks to its outdoor space and playground.',
      de: 'Familienfreundliches Restaurant, Pizzeria und Bar in Commezzadura mit Bergküche. Bei gutem Wetter auch für Familien praktisch, dank Außenbereich und Spielplatz.'
    }
  },
  {
    id: 'lenal',
    name: 'Lenal Slow Bistrot & Enoteca',
    location: 'Malé',
    coordinates: { lat: 46.3524126, lng: 10.9126206 },
    season: 'both',
    tags: ['restaurants', 'evening', 'rain', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://enotecatrentino.it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3524126,10.9126206',
    description: {
      it: 'Enoteca e slow bistrot nel centro di Malé, con una selezione dedicata soprattutto a vini, birre artigianali e prodotti trentini. Adatto per un aperitivo, una degustazione o una serata tranquilla.',
      en: 'A wine shop and slow bistrot in central Malé, focused on wines, craft beers and Trentino products. A good stop for an aperitivo, a tasting or a relaxed evening.',
      de: 'Enoteca und Slow Bistrot im Zentrum von Malé mit Schwerpunkt auf Wein, Craft-Bier und Trentiner Produkten. Gut für Aperitivo, Verkostung oder einen ruhigen Abend.'
    }
  },
  {
    id: 'ciocomiti-cafe',
    name: 'Ciocomiti Café',
    location: 'Dimaro Folgarida',
    coordinates: { lat: 46.3297222, lng: 10.8752778 },
    season: 'both',
    tags: ['relax', 'rain'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://ciocomiti.com/pages/ciocomiti-points',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3297222,10.8752778',
    description: {
      it: 'Caffè e cioccolateria di un produttore nato in Val di Sole, con lavorazione bean-to-bar e forte legame con il territorio. Una pausa facile da inserire in una giornata a Dimaro, soprattutto con meteo incerto.',
      en: 'A café and chocolate shop from a Val di Sole producer, with bean-to-bar production and a strong connection to the local area. An easy stop during a day around Dimaro, especially in uncertain weather.',
      de: 'Café und Chocolaterie eines im Val di Sole entstandenen Herstellers mit Bean-to-Bar-Produktion und starkem Bezug zur Region. Eine unkomplizierte Pause in Dimaro, besonders bei wechselhaftem Wetter.'
    }
  },
  {
    id: 'ponte-sospeso-ragaiolo',
    name: 'Ponte Sospeso sul Ragaiolo',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4062575, lng: 10.7896954 },
    season: 'summer',
    tags: ['easy_hikes', 'adventure'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/ponte-sospeso',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4062575,10.7896954',
    description: {
      it: 'Passeggiata breve e scenografica in Val di Rabbi che porta al ponte sospeso sopra la cascata del Ragaiolo. Facile da inserire in mezza giornata e combinabile con altre tappe della valle.',
      en: 'A short and scenic walk in Val di Rabbi leading to the suspension bridge above the Ragaiolo waterfall. Easy to fit into half a day and combine with other stops in the valley.',
      de: 'Kurze, landschaftlich schöne Wanderung im Val di Rabbi zur Hängebrücke über dem Ragaiolo-Wasserfall. Gut für einen halben Tag und leicht mit anderen Zielen im Tal kombinierbar.'
    }
  },
  {
    id: 'cascate-saent',
    name: 'Cascate di Saènt',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.4367478, lng: 10.7688761 },
    season: 'summer',
    tags: ['easy_hikes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/stelviobus-rabbi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4367478,10.7688761',
    description: {
      it: 'Una delle escursioni classiche della Val di Rabbi: sentiero nel Parco Nazionale dello Stelvio fino ai grandi salti d’acqua del Saènt. È una giornata di montagna accessibile senza essere una semplice passeggiata urbana.',
      en: 'One of the classic outings in Val di Rabbi: a trail through Stelvio National Park to the impressive Saènt waterfalls. A proper mountain experience without requiring a highly technical hike.',
      de: 'Eine der klassischen Touren im Val di Rabbi: durch den Nationalpark Stilfserjoch zu den eindrucksvollen Saènt-Wasserfällen. Ein echtes Bergerlebnis, ohne technisch besonders anspruchsvoll zu sein.'
    }
  },
  {
    id: 'flying-park',
    name: 'Flying Park',
    location: 'Malé',
    coordinates: { lat: 46.349601, lng: 10.922814 },
    season: 'summer',
    tags: ['adventure'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.flyingpark.it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.349601,10.922814',
    description: {
      it: 'Parco avventura tra i larici di Malé con percorsi acrobatici, ponti sospesi, carrucole e attività adatte a età diverse. Una delle opzioni più immediate quando vuoi qualcosa di attivo senza organizzare un’intera escursione.',
      en: 'An adventure park in the larch woods of Malé, with aerial courses, suspended bridges, ziplines and activities for different ages. One of the easiest options when you want an active experience without planning a full hike.',
      de: 'Abenteuerpark im Lärchenwald von Malé mit Hochseilparcours, Hängebrücken, Seilrutschen und Angeboten für verschiedene Altersgruppen. Ideal für Action ohne eine ganze Bergtour planen zu müssen.'
    }
  },
  {
    id: 'trentino-wild-caldes',
    name: 'Trentino Wild – Caldes',
    location: 'Caldes',
    coordinates: { lat: 46.3612823, lng: 10.9439916 },
    season: 'summer',
    tags: ['adventure'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://trentinowild.it/it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3612823,10.9439916',
    description: {
      it: 'Una delle basi di Trentino Wild, centro outdoor con rafting e numerose attività d’avventura. Da guardare quando vuoi organizzare una giornata più adrenalinica sul Noce o provare più esperienze nello stesso centro.',
      en: 'One of Trentino Wild’s outdoor bases, offering rafting and a broad range of adventure activities. A strong option for an adrenaline-focused day on the Noce or for combining several activities with one operator.',
      de: 'Einer der Standorte von Trentino Wild mit Rafting und vielen weiteren Outdoor-Aktivitäten. Eine gute Wahl für einen actionreichen Tag am Noce oder mehrere Erlebnisse bei einem Anbieter.'
    }
  },
  {
    id: 'trentino-wild-dimaro',
    name: 'Trentino Wild – Dimaro',
    location: 'Dimaro Folgarida',
    coordinates: { lat: 46.3257112, lng: 10.8626048 },
    season: 'summer',
    tags: ['adventure'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://trentinowild.it/it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3257112,10.8626048',
    description: {
      it: 'Base outdoor vicinissima a Casa Tiziana, utile soprattutto per rafting e attività organizzate sul territorio. È una delle opzioni più comode quando vuoi aggiungere avventura alla giornata senza allontanarti molto.',
      en: 'An outdoor base very close to Casa Tiziana, particularly useful for rafting and organised activities in the valley. One of the most convenient choices when you want some adventure without travelling far.',
      de: 'Outdoor-Base ganz in der Nähe von Casa Tiziana, besonders für Rafting und organisierte Aktivitäten im Tal. Eine der bequemsten Optionen für Abenteuer ohne lange Anfahrt.'
    }
  },
  {
    id: 'ursus-adventures',
    name: 'Ursus Adventures',
    location: 'Ossana',
    coordinates: { lat: 46.3100576, lng: 10.7411102 },
    season: 'both',
    tags: ['adventure'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/info/ursus-adventures',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3100576,10.7411102',
    description: {
      it: 'Centro outdoor di Ossana con rafting, canyoning, ferrate, bike, trekking e diverse attività anche invernali. Utile quando vuoi scegliere l’esperienza in base al livello di adrenalina e non soltanto una singola disciplina.',
      en: 'An outdoor centre in Ossana offering rafting, canyoning, via ferrata, biking, trekking and several winter activities. Useful when you want to choose by level of adventure rather than commit to just one sport.',
      de: 'Outdoor-Zentrum in Ossana mit Rafting, Canyoning, Klettersteigen, Bike, Trekking und verschiedenen Winteraktivitäten. Praktisch, wenn du nach Erlebnisgrad statt nach einer einzigen Sportart auswählen möchtest.'
    }
  },
  {
    id: 'percorso-kneipp-rabbi',
    name: 'Percorso Kneipp di Rabbi',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.3997157, lng: 10.8442666 },
    season: 'summer',
    tags: ['relax', 'easy_hikes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3997157,10.8442666',
    description: {
      it: 'Percorso benessere all’aperto in Val di Rabbi, pensato per camminare nell’acqua e alternare stimoli diversi secondo il metodo Kneipp. Funziona bene come tappa leggera da abbinare a una giornata nella valle.',
      en: 'An outdoor wellness route in Val di Rabbi based on the Kneipp method, combining walking in water with different sensory stations. Works well as a light stop during a broader day in the valley.',
      de: 'Outdoor-Wellnessweg im Val di Rabbi nach der Kneipp-Methode mit Wasserbecken und verschiedenen Reizen. Gut als entspannte Etappe innerhalb eines Tages im Tal.'
    }
  },
  {
    id: 'pista-ciclabile-val-di-sole',
    name: 'Pista Ciclabile Val di Sole',
    location: 'Val di Sole',
    coordinates: { lat: 46.3198153, lng: 10.8371135 },
    season: 'summer',
    tags: ['adventure', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/pistaciclabilevaldisole-10085',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3198153,10.8371135',
    description: {
      it: 'La ciclabile segue in gran parte il Fiume Noce e permette di attraversare la valle con pendenze generalmente contenute. Puoi usarla per una pedalata tranquilla oppure costruire un’uscita più lunga combinandola con treno o bici.',
      en: 'The cycle path follows the Noce river for much of its route and crosses the valley with generally gentle gradients. It works for an easy ride or a longer day by combining cycling with local transport.',
      de: 'Der Radweg folgt größtenteils dem Fluss Noce und durchquert das Tal mit meist moderaten Steigungen. Geeignet für eine entspannte Tour oder einen längeren Ausflug in Kombination mit öffentlichen Verkehrsmitteln.'
    }
  },
  {
    id: 'terme-pejo',
    name: 'Terme di Pejo',
    location: 'Peio Fonti',
    coordinates: { lat: 46.3544237, lng: 10.6631559 },
    season: 'both',
    tags: ['relax', 'rain'],
    bookingRecommended: true,
    driveMinutes: null,
    website: 'https://www.termepejo.it/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3544237,10.6631559',
    description: {
      it: 'Centro termale nel Parco Nazionale dello Stelvio con area wellness, trattamenti e acque minerali di Pejo. È una delle alternative migliori quando vuoi rallentare o il meteo rovina i programmi all’aperto.',
      en: 'A thermal spa in Stelvio National Park with wellness facilities, treatments and Pejo mineral waters. One of the best alternatives when you want a slower day or the weather disrupts outdoor plans.',
      de: 'Thermalzentrum im Nationalpark Stilfserjoch mit Wellnessbereich, Anwendungen und Pejo-Mineralwasser. Eine der besten Alternativen für einen ruhigen Tag oder bei schlechtem Wetter.'
    }
  },
  {
    id: 'malga-mare',
    name: 'Malga Mare',
    location: 'Val di Peio',
    coordinates: { lat: 46.4179597, lng: 10.6804569 },
    season: 'summer',
    tags: ['easy_hikes', 'high_altitude', 'typical_food'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/ilaghidelcevedale-10049',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.4179597,10.6804569',
    description: {
      it: 'Punto di partenza e tappa classica per entrare nell’ambiente d’alta montagna del Cevedale. Da qui si aprono itinerari molto più impegnativi, quindi è un buon riferimento sia per una gita breve sia per trekking seri.',
      en: 'A classic starting point for entering the high-mountain landscape of the Cevedale group. From here several much harder routes begin, so it works both as a short outing and as the gateway to serious trekking.',
      de: 'Klassischer Ausgangspunkt für die Hochgebirgslandschaft der Cevedale-Gruppe. Von hier starten auch deutlich anspruchsvollere Touren – geeignet sowohl für einen kürzeren Ausflug als auch als Einstieg in längere Trekkings.'
    }
  },
  {
    id: 'malga-monte-sole',
    name: 'Malga Monte Sole',
    location: 'Val di Rabbi',
    coordinates: { lat: 46.3908914, lng: 10.7712158 },
    season: 'summer',
    tags: ['easy_hikes', 'high_altitude', 'typical_food'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/stelviobus-rabbi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3908914,10.7712158',
    description: {
      it: 'Malga panoramica sopra la Val di Rabbi, raggiungibile attraverso la rete di strade e sentieri della valle. Una meta adatta quando vuoi salire di quota ma mantenere la giornata centrata su paesaggio e cucina di montagna.',
      en: 'A panoramic alpine hut above Val di Rabbi, reached through the valley’s network of mountain roads and trails. Good when you want some altitude while keeping the day focused on scenery and mountain food.',
      de: 'Panoramische Alm oberhalb des Val di Rabbi, erreichbar über das Netz aus Bergwegen und Forststraßen. Gut, wenn du in die Höhe möchtest, aber Landschaft und Almküche im Mittelpunkt stehen sollen.'
    }
  },
  {
    id: 'lago-caprioli',
    name: 'Lago dei Caprioli',
    location: 'Pellizzano',
    coordinates: { lat: 46.2919444, lng: 10.7669444 },
    season: 'both',
    tags: ['lakes', 'easy_hikes', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/lakebus',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2919444,10.7669444',
    description: {
      it: 'Uno dei laghi più conosciuti della Val di Sole, circondato dal bosco sopra Pellizzano. Puoi raggiungerlo come semplice gita oppure a piedi con itinerari più lunghi; in alta stagione conviene controllare mobilità e parcheggi prima di partire.',
      en: 'One of Val di Sole’s best-known lakes, set in the woods above Pellizzano. You can visit it as an easy outing or reach it on foot via longer routes; in peak season check transport and parking arrangements before leaving.',
      de: 'Einer der bekanntesten Seen im Val di Sole, oberhalb von Pellizzano im Wald gelegen. Als einfache Ausfahrt oder über längere Wanderwege erreichbar; in der Hochsaison vorher Mobilität und Parkregelung prüfen.'
    }
  },
  {
    id: 'lago-malghette',
    name: 'Lago delle Malghette',
    location: 'Folgarida / Madonna di Campiglio',
    coordinates: { lat: 46.2668457, lng: 10.8189001 },
    season: 'summer',
    tags: ['lakes', 'easy_hikes', 'high_altitude'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/malghetaut_lagodellemalghette-26247',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2668457,10.8189001',
    description: {
      it: 'Lago alpino con vista sulle Dolomiti di Brenta, raggiungibile con diversi itinerari da Folgarida, Malghet Aut e zone vicine. È una delle gite in quota più facili da adattare al tempo e alla voglia di camminare.',
      en: 'An alpine lake with views towards the Brenta Dolomites, reachable by several routes from Folgarida, Malghet Aut and nearby areas. One of the easiest high-altitude outings to adapt to your available time and walking level.',
      de: 'Alpensee mit Blick auf die Brenta-Dolomiten, über verschiedene Routen von Folgarida, Malghet Aut und Umgebung erreichbar. Eine der flexibelsten Touren in höherer Lage – je nach Zeit und Wanderlust.'
    }
  },
  {
    id: 'rifugio-solander',
    name: 'Rifugio Solander',
    location: 'Alpe Daolasa',
    coordinates: { lat: 46.2810065, lng: 10.833104 },
    season: 'both',
    tags: ['high_altitude', 'easy_hikes', 'ski_snowboard'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/passeggiataalrifugiosolander-10305',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2810065,10.833104',
    description: {
      it: 'Rifugio in quota nell’area Folgarida-Marilleva, raggiungibile comodamente con gli impianti e poi a piedi. In estate è una base semplice per passeggiate panoramiche; in inverno si trova direttamente nel comprensorio sciistico.',
      en: 'A high-altitude refuge in the Folgarida-Marilleva area, conveniently reached by lift and then on foot. In summer it is an easy base for panoramic walks; in winter it sits directly within the ski area.',
      de: 'Berghütte im Gebiet Folgarida-Marilleva, bequem mit den Liften und anschließend zu Fuß erreichbar. Im Sommer Ausgangspunkt für Panoramawanderungen, im Winter direkt im Skigebiet.'
    }
  },
  {
    id: 'rifugio-orso-bruno',
    name: 'Rifugio Orso Bruno',
    location: 'Monte Vigo',
    coordinates: { lat: 46.2867832, lng: 10.8193827 },
    season: 'both',
    tags: ['high_altitude', 'easy_hikes', 'ski_snowboard'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/trekkingalrifugioorsobruno-10552',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2867832,10.8193827',
    description: {
      it: 'Rifugio sul Monte Vigo, sopra l’area di Folgarida-Marilleva. In estate si raggiunge con una bella camminata in quota; in inverno diventa una tappa naturale durante una giornata sugli sci.',
      en: 'A mountain refuge on Monte Vigo above the Folgarida-Marilleva area. In summer it is reached by a scenic high-altitude walk; in winter it becomes a natural stop during a ski day.',
      de: 'Berghütte am Monte Vigo oberhalb von Folgarida-Marilleva. Im Sommer über eine schöne Höhenwanderung erreichbar, im Winter ein natürlicher Zwischenstopp beim Skifahren.'
    }
  },
  {
    id: 'giro-cinque-laghi',
    name: 'Giro dei 5 Laghi',
    location: 'Madonna di Campiglio',
    coordinates: { lat: 46.2259233, lng: 10.801027 },
    season: 'summer',
    tags: ['challenging_hikes', 'high_altitude', 'lakes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.campigliodolomiti.it/it/itinerari/giro-dei-5-laghi',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2259233,10.801027',
    description: {
      it: 'Grande classico di Madonna di Campiglio: un itinerario lungo e impegnativo tra laghi alpini e rocce del gruppo Presanella. È una giornata intera e richiede una buona preparazione fisica, quindi va pianificato con meteo stabile.',
      en: 'A Madonna di Campiglio classic: a long and demanding route through alpine lakes and the rocky Presanella landscape. It is a full-day hike requiring good fitness and should be planned for stable weather.',
      de: 'Klassiker bei Madonna di Campiglio: lange und anspruchsvolle Tour zwischen Bergseen und der Felslandschaft der Presanella. Eine Ganztagestour für gute Kondition und stabiles Wetter.'
    }
  },
  {
    id: 'groste',
    name: 'Passo del Grostè',
    location: 'Madonna di Campiglio',
    coordinates: { lat: 46.2116111, lng: 10.9028497 },
    season: 'both',
    tags: ['high_altitude', 'easy_hikes', 'ski_snowboard'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.campigliodolomiti.it/it/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2116111,10.9028497',
    description: {
      it: 'Una delle porte più spettacolari alle Dolomiti di Brenta, raggiungibile in quota con la telecabina del Grostè. Da qui puoi fermarti per il panorama oppure partire per escursioni come il sentiero verso il Rifugio Tuckett.',
      en: 'One of the most spectacular gateways to the Brenta Dolomites, reached at altitude by the Grostè gondola. From here you can simply enjoy the views or start hikes such as the trail towards Rifugio Tuckett.',
      de: 'Einer der eindrucksvollsten Zugänge zu den Brenta-Dolomiten, mit der Grostè-Bahn bequem in der Höhe erreichbar. Von hier kannst du nur das Panorama genießen oder Touren wie zum Rifugio Tuckett starten.'
    }
  },
  {
    id: 'torrione-albiolo',
    name: 'Torrione d’Albiolo',
    location: 'Passo del Tonale',
    coordinates: { lat: 46.2996441, lng: 10.5840256 },
    season: 'summer',
    tags: ['challenging_hikes', 'high_altitude', 'adventure'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/sentierodegliaustriaciedeglialpini-10443',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2996441,10.5840256',
    description: {
      it: 'Itinerario d’alta quota legato ai sentieri e alle fortificazioni della Grande Guerra, con tratti attrezzati e terreno esposto. È una proposta per escursionisti preparati, non una passeggiata da improvvisare.',
      en: 'A high-altitude route through First World War paths and fortifications, including equipped and exposed sections. This is for experienced hikers and is not an outing to improvise.',
      de: 'Hochgebirgstour auf Wegen und Befestigungen des Ersten Weltkriegs, mit gesicherten und ausgesetzten Abschnitten. Nur für vorbereitete Wanderer – keine Tour zum spontanen Losgehen.'
    }
  },
  {
    id: 'lago-nero-cevedale',
    name: 'Lago Nero – Laghi del Cevedale',
    location: 'Val di Peio',
    coordinates: { lat: 46.427303, lng: 10.6934947 },
    season: 'summer',
    tags: ['challenging_hikes', 'high_altitude', 'lakes'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/ilaghidelcevedale-10049',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.427303,10.6934947',
    description: {
      it: 'Uno dei laghi glaciali dell’itinerario dei Laghi del Cevedale, in ambiente decisamente alpino. Da inserire solo in una giornata di trekking ben preparata: qui distanza, quota e meteo contano davvero.',
      en: 'One of the glacial lakes on the Laghi del Cevedale route, in a genuinely alpine setting. Best included only in a properly planned trekking day, where distance, altitude and weather really matter.',
      de: 'Einer der Gletscherseen auf der Tour zu den Cevedale-Seen, in echtem Hochgebirgsambiente. Nur als gut geplante Trekkingtour – Distanz, Höhe und Wetter spielen hier eine echte Rolle.'
    }
  },
  {
    id: 'passo-cercen',
    name: 'Passo Cercen',
    location: 'Val di Peio / Val di Rabbi',
    coordinates: { lat: 46.3824757, lng: 10.7256194 },
    season: 'summer',
    tags: ['challenging_hikes', 'high_altitude'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldisole.it/it/activity/malgaborche-41559',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3824757,10.7256194',
    description: {
      it: 'Passo a 2.623 metri tra Val di Peio e Val di Rabbi, raggiunto con una lunga salita attraverso malghe e praterie alpine. Panorama notevole, ma è una vera escursione di montagna e richiede gamba e condizioni adatte.',
      en: 'A 2,623-metre pass between Val di Peio and Val di Rabbi, reached via a long climb through alpine pastures and mountain huts. Great views, but this is a real mountain hike requiring fitness and suitable conditions.',
      de: '2.623 Meter hoher Pass zwischen Val di Peio und Val di Rabbi, erreichbar über einen langen Anstieg durch Almen und alpine Wiesen. Großartiges Panorama, aber eine echte Bergtour mit entsprechendem Konditions- und Wetteranspruch.'
    }
  },
  {
    id: 'rifugio-tuckett',
    name: 'Rifugio Tuckett e Sella',
    location: 'Dolomiti di Brenta',
    coordinates: { lat: 46.191932, lng: 10.882039 },
    season: 'summer',
    tags: ['easy_hikes', 'high_altitude'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.campigliodolomiti.it/it/landing/photopark/dettagli/sentiero-groste-rifugio-tuckett',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.191932,10.882039',
    description: {
      it: 'Rifugio ai piedi delle grandi pareti centrali delle Dolomiti di Brenta. Il collegamento dal Grostè è una splendida camminata in quota relativamente accessibile, pur restando un ambiente di montagna vero.',
      en: 'A refuge beneath the great central walls of the Brenta Dolomites. The route from Grostè is a beautiful and relatively accessible high-altitude walk, while still taking place in genuine mountain terrain.',
      de: 'Berghütte unter den großen Zentralwänden der Brenta-Dolomiten. Der Weg vom Grostè ist eine wunderschöne, relativ zugängliche Höhenwanderung – trotzdem bleibt es echtes Berggelände.'
    }
  },
  {
    id: 'lago-tovel',
    name: 'Lago di Tovel',
    location: 'Val di Non – Parco Naturale Adamello Brenta',
    coordinates: { lat: 46.2604138, lng: 10.9489099 },
    season: 'summer',
    tags: ['lakes', 'easy_hikes', 'relax'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.pnab.it/poi/val-di-tovel/',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.2604138,10.9489099',
    description: {
      it: 'Grande lago naturale ai piedi delle Dolomiti di Brenta, fuori dalla Val di Sole ma abbastanza vicino per una gita di giornata. In estate accessi, parcheggi e navette sono regolati: meglio controllare il sito del Parco prima di partire.',
      en: 'A large natural lake beneath the Brenta Dolomites, outside Val di Sole but close enough for a day trip. Summer access, parking and shuttle services are regulated, so check the Park website before leaving.',
      de: 'Großer Natursee am Fuß der Brenta-Dolomiten, außerhalb des Val di Sole, aber gut für einen Tagesausflug erreichbar. Im Sommer sind Zufahrt, Parken und Shuttle geregelt – vorher die Park-Website prüfen.'
    }
  },
  {
    id: 'san-romedio',
    name: 'Santuario di San Romedio',
    location: 'Val di Non',
    coordinates: { lat: 46.3689553, lng: 11.1064686 },
    season: 'both',
    tags: ['easy_hikes', 'rain'],
    bookingRecommended: false,
    driveMinutes: null,
    website: 'https://www.visitvaldinon.it/it/attivita/il-santuario-di-san-romedio-in-val-di-non',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=46.3689553,11.1064686',
    description: {
      it: 'Santuario costruito su uno sperone di roccia, formato da piccole chiese sovrapposte e collegato a Sanzeno anche dal famoso sentiero scavato nella roccia. Una gita diversa dalla montagna classica e valida anche quando vuoi inserire qualcosa di culturale.',
      en: 'A sanctuary built on a rocky spur, made up of small stacked churches and linked to Sanzeno by the famous path cut into the rock. A very different outing from classic mountain activities and a good cultural option.',
      de: 'Wallfahrtsort auf einem Felssporn mit mehreren übereinanderliegenden kleinen Kirchen; von Sanzeno auch über den berühmten in den Fels gehauenen Weg erreichbar. Eine schöne kulturelle Alternative zu klassischen Bergaktivitäten.'
    }
  }
];

export const guestGuideTaxonomy = {
  seasons: ['summer', 'winter'],
  tags: [
    'easy_hikes',
    'challenging_hikes',
    'adventure',
    'relax',
    'high_altitude',
    'lakes',
    'evening',
    'rain',
    'ski_snowboard',
    'restaurants',
    'typical_food'
  ]
};
