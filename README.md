# Warung Makan

Food discovery for Jakarta that starts from mood instead of location: pick a
feeling ("lapar berat", "nongkrong"), browse warungs that match, and open a
detail page with price range, community votes and a rough map.

## What it does

- **Jelajah** (`/`) — search by name or tag, filter by feeling presets and food
  tags, sort by rating, recency or votes.
- **Tempat** (`/place/[id]`) — price range, rating, vote count, address, rough
  coordinates and a share link.
- **Tambah** (`/add`) — submit a new warung with tags, description and image URL.
- **Tentang** (`/about`) — what the app is and how the tag matching works.

## How to run

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # production build; place pages prerender from seed data
npm start
```

## Honest status

Front-end prototype. Places, votes and submitted warungs live in a Zustand
store in the browser, so a reload restores the seed list and drops anything you
added. There is no database, no account and no moderation queue: `/add` accepts
a submission and nothing reviews it.

The map is a static panel with approximate coordinates, not an embed and not
routable. Ratings are seeded sample values, not real reviews. Navigation links
to Google Maps open a search for the warung name and address.

The detail page and the list share the same seed data, so a place added in
`/add` appears in the list but has no dedicated detail page until reload.
