# Appartamenti Tiziana

Sito ufficiale di Appartamenti Tiziana, costruito con Astro e generato come sito statico.

## Sviluppo locale

```bash
npm install
npm run dev
```

Il server di sviluppo usa normalmente `http://localhost:4321`.

## Build e preview

```bash
npm run build
npm run preview
```

## Indicizzazione

Per sicurezza il sito è `noindex` finché `PUBLIC_INDEXABLE` non è impostato a `true`.
Quando il dominio definitivo `https://www.appartamentitiziana.it` punterà a questa build, abilitare l'indicizzazione nella build di produzione.

```bash
PUBLIC_INDEXABLE=true npm run build
```

## Lingue e URL principali

- Italiano: `/`
- Inglese: `/en/`
- Tedesco: `/de/`

Le pagine equivalenti sono collegate con `hreflang`, canonical e sitemap XML.
