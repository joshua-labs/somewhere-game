# Somewhere

Somewhere is a browser-based five-round guessing game with three modes:

- **Where is this?** — pin a geotagged Wikimedia photo on a world map.
- **Who is this?** — identify a historical person from a portrait.
- **What is this?** — identify an everyday object from a freely licensed photo.

The app uses plain HTML, CSS, and JavaScript. It does not require a build step or backend.

## Run locally

```bash
npm start
```

Open <http://localhost:4173>.

## Test

```bash
npm test
```

## External services

- Wikimedia Commons and Wikipedia provide game images and metadata.
- Leaflet renders the world map.
- Esri supplies map tiles and OpenStreetMap attribution.

No API keys or environment variables are required.
