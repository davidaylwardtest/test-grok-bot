const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const FleetSearch = require(path.join(root, "fleet-search.js"));

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");

function desktopCss(source) {
  return source.split("@media")[0];
}

describe("KAN-9 side panel docks left without covering the map", () => {
  test("workspace HTML places the fleet sidebar before the map pane", () => {
    const asideIdx = html.indexOf('<aside class="sidebar" id="sidebar">');
    const mainIdx = html.indexOf('<main class="map-pane">');
    assert.ok(asideIdx >= 0, "sidebar markup is present");
    assert.ok(mainIdx >= 0, "map pane markup is present");
    assert.ok(asideIdx < mainIdx, "sidebar comes first so CSS grid docks it left");
  });

  test("desktop grid is sidebar | map, not an overlay", () => {
    const desktop = desktopCss(css);
    assert.match(
      desktop,
      /\.workspace\s*\{[^}]*grid-template-columns:\s*var\(--sidebar\)\s+1fr/,
      "sidebar column is first, map fills the remaining space"
    );
    assert.doesNotMatch(
      desktop,
      /\.sidebar\s*\{[^}]*position:\s*absolute/,
      "desktop sidebar is in document flow so it does not cover the map"
    );
    assert.match(
      desktop,
      /\.sidebar\s*\{[^}]*border-right:/,
      "left-docked panel uses a right edge against the map"
    );
  });
});

describe("KAN-9 search by vehicle name", () => {
  test("panel includes a labeled vehicle-name search field", () => {
    assert.match(html, /id="vehicle-search"/);
    assert.match(html, /placeholder="Search vehicles"/);
    assert.match(html, /Search by vehicle name/);
    assert.match(html, /<script src="fleet-search\.js">/);
    assert.match(html, /<script src="app\.js">/);
  });

  test("matching is case-insensitive and partial on the display name only", () => {
    assert.equal(FleetSearch.matchesVehicleName("Truck-12", "trk"), true);
    assert.equal(FleetSearch.matchesVehicleName("Truck-12", "TRK"), true);
    assert.equal(FleetSearch.matchesVehicleName("Truck-12", "truck-12"), true);
    assert.equal(FleetSearch.matchesVehicleName("Hayes", "hay"), true);
    assert.equal(FleetSearch.matchesVehicleName("Van Ness", "ness"), true);

    assert.equal(
      FleetSearch.matchesVehicleName("Hayes", "VT-1042"),
      false,
      "IDs are not searched"
    );
    assert.equal(
      FleetSearch.matchesVehicleName("Hayes", "idle"),
      false,
      "status text is not searched"
    );
    assert.equal(
      FleetSearch.matchesVehicleName("Hayes", "moving"),
      false,
      "status text is not searched"
    );
  });

  test("empty query restores the full list; no matches returns empty", () => {
    const fleet = [
      { id: "VT-1042", name: "Hayes", status: "moving" },
      { id: "VT-1108", name: "Embarcadero", status: "idle" },
      { id: "VT-1417", name: "Dogpatch", status: "offline" },
      { id: "VT-9999", name: "Truck-12", status: "moving" },
    ];

    assert.deepEqual(
      FleetSearch.filterVehiclesByName(fleet, "").map((item) => item.name),
      ["Hayes", "Embarcadero", "Dogpatch", "Truck-12"]
    );
    assert.deepEqual(
      FleetSearch.filterVehiclesByName(fleet, "   ").map((item) => item.name),
      ["Hayes", "Embarcadero", "Dogpatch", "Truck-12"]
    );
    assert.deepEqual(
      FleetSearch.filterVehiclesByName(fleet, "trk").map((item) => item.name),
      ["Truck-12"]
    );
    assert.deepEqual(FleetSearch.filterVehiclesByName(fleet, "zzz"), []);
    assert.deepEqual(
      FleetSearch.filterVehiclesByName(
        [{ id: "Truck-12", name: "Hayes", status: "moving" }],
        "trk"
      ),
      [],
      "IDs are ignored even when they would match the query"
    );
  });

  test("empty state copy is present for no matches", () => {
    assert.match(html, /id="vehicle-empty"/);
    assert.match(html, /No vehicles found/);
  });

  test("typing filters the list live and does not hide map markers", () => {
    assert.match(app, /els\.search\.addEventListener\("input"/);
    assert.match(app, /applySearch\(\)/);
    assert.match(app, /FleetSearch\.matchesVehicleName\(vehicle\.name, state\.search\)/);

    const applySearch = app.match(/function applySearch\(\) \{[\s\S]*?\n  \}/)[0];
    assert.match(applySearch, /applyListVisibility/);
    assert.doesNotMatch(
      applySearch,
      /refreshMarkers/,
      "name search must not restyle or hide map markers"
    );

    const dimRule = app.match(
      /const dimmed =\s*state\.filter !== "all" && vehicle\.status !== state\.filter/
    );
    assert.ok(dimRule, "map dimming stays tied to the status filter, not name search");
    assert.doesNotMatch(
      app,
      /state\.search.*is-dimmed|is-dimmed.*state\.search/
    );
  });
});
