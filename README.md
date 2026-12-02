# GPS Tracker Map – deployed with Vercel 
**Live demo:** https://gps-map-app-rose.vercel.app

Assignment 13 – *Deploy your app* (IoT for Beginners, lesson "Visualize location data").

The web page shows GPS readings as bubbles on a map (Leaflet + MapTiler tiles).
It is deployed to **Vercel**, and the **MapTiler API key is stored in the cloud**
(Vercel Environment Variables), not in the source code.

The lesson uses Azure Maps; an Azure subscription was not available for my account, so the same
idea is implemented with MapTiler (another map service that needs an API key).

## Repository structure

```
src/index.html        Web page (Leaflet map, loads GPS readings, draws circle markers)
src/sample-gps.json   Sample test readings in the lesson's format {"gps": {"lat", "lon"}}
api/config.js         Vercel Serverless Function  GET /api/config -> returns the key from env variables
vercel.json           Tells Vercel to serve the static site from src/
.env.example          Names of the environment variables (no real values)
```

## How it works

1. Browser opens `https://<project>.vercel.app` → Vercel serves `src/index.html` from its CDN.
2. The page calls `/api/config`. The serverless function reads `MAPTILER_KEY` from the project's
   Environment Variables and returns it.
3. The page creates the map with MapTiler tiles using the key, loads the GPS readings
   (Azure Blob Storage if `STORAGE_ACCOUNT` is set, otherwise `sample-gps.json`), converts them to GeoJSON
   (`[lon, lat]`) and draws a circle marker for each point.

## Deploy steps

1. Push this repository to GitHub.
2. vercel.com → sign in with GitHub → **Add New → Project** → import this repo.
   Framework Preset: **Other**, Output Directory: `src`.
3. Environment Variables: `MAPTILER_KEY` = MapTiler API key.
4. **Deploy**. Every `git push` to `main` creates a new deployment automatically.

## Run locally

```
npm install -g vercel
cp .env.example .env      # fill in your values
vercel dev
```

`.env` is in `.gitignore`, so the key never reaches GitHub.

## Security note

The key no longer appears in the repository, but map tiles are requested by the browser with the key,
so it is still visible at runtime. To limit misuse, the key is restricted in the MapTiler dashboard to
the Vercel domain (Allowed HTTP origins).

