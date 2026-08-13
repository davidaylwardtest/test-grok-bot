(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.FleetSearch = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function normalizeQuery(query) {
    return String(query || "").trim().toLowerCase();
  }

  function matchesVehicleName(name, query) {
    const needle = normalizeQuery(query);
    if (!needle) return true;
    const haystack = String(name || "").toLowerCase();
    if (haystack.includes(needle)) return true;
    // Partial match also allows ordered subsequences so "trk" hits "Truck-12".
    let i = 0;
    for (const ch of haystack) {
      if (ch === needle[i]) i += 1;
      if (i === needle.length) return true;
    }
    return false;
  }

  function filterVehiclesByName(vehicles, query) {
    return (vehicles || []).filter((vehicle) =>
      matchesVehicleName(vehicle && vehicle.name, query)
    );
  }

  return {
    matchesVehicleName,
    filterVehiclesByName,
  };
});
