# test-grok-bot

Sample repo for testing an engineering bot that opens PRs from Jira Bugs.

## Fleet View demo

Static single-page fleet dashboard (**FleetTrack**). No backend, auth, or live GPS — trucks move on simulated paths over a Leaflet map.

### Run locally

From the repo root:

```bash
python3 -m http.server 8080
```

Or with Node:

```bash
npx --yes serve -l 8080
```

Open [http://localhost:8080](http://localhost:8080).

The page needs network access for Leaflet (CDN) and Carto/OSM map tiles. You should see a dark ops dashboard, 15 labeled vehicles, live motion on the map, and a filterable fleet list.

Theme checks (KAN-10):

```bash
node --test test/dark-theme.test.mjs
```

## Engineering bot

Jira Bugs in project KAN can trigger automated fix PRs via Cursor cloud agents.
