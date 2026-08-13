(() => {
  "use strict";

  const STATUS = {
    MOVING: "moving",
    IDLE: "idle",
    OFFLINE: "offline",
  };

  const CARDINAL = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

  const ROUTES = [
    {
      id: "embarcadero",
      points: [
        [37.8083, -122.4156],
        [37.8079, -122.4108],
        [37.8065, -122.4055],
        [37.8044, -122.4015],
        [37.801, -122.3978],
        [37.7955, -122.3938],
        [37.7908, -122.3895],
        [37.7849, -122.3878],
        [37.7793, -122.3875],
        [37.774, -122.3872],
      ],
    },
    {
      id: "market",
      points: [
        [37.7946, -122.3948],
        [37.7897, -122.4008],
        [37.7849, -122.4074],
        [37.7806, -122.4128],
        [37.7765, -122.4178],
        [37.773, -122.4224],
        [37.7692, -122.4278],
        [37.7649, -122.4342],
        [37.7606, -122.4408],
      ],
    },
    {
      id: "van-ness",
      points: [
        [37.8058, -122.4252],
        [37.8005, -122.4248],
        [37.7948, -122.4236],
        [37.7888, -122.4224],
        [37.7825, -122.4212],
        [37.7768, -122.4194],
        [37.7705, -122.419],
        [37.7642, -122.4192],
        [37.758, -122.4194],
      ],
    },
    {
      id: "geary",
      points: [
        [37.7874, -122.408],
        [37.7858, -122.4145],
        [37.7835, -122.4228],
        [37.7812, -122.4325],
        [37.7804, -122.442],
        [37.7798, -122.4515],
        [37.7792, -122.461],
        [37.7805, -122.472],
      ],
    },
    {
      id: "mission",
      points: [
        [37.7935, -122.3968],
        [37.788, -122.4015],
        [37.7832, -122.4068],
        [37.778, -122.4122],
        [37.7725, -122.418],
        [37.7668, -122.4198],
        [37.7605, -122.4192],
        [37.7528, -122.4185],
        [37.7445, -122.4198],
      ],
    },
    {
      id: "19th",
      points: [
        [37.782, -122.477],
        [37.7745, -122.4768],
        [37.766, -122.4765],
        [37.758, -122.4762],
        [37.7495, -122.4758],
        [37.741, -122.4755],
        [37.7325, -122.4752],
      ],
    },
    {
      id: "lombard",
      points: [
        [37.8058, -122.4475],
        [37.8022, -122.4368],
        [37.8015, -122.4248],
        [37.8018, -122.418],
        [37.8025, -122.4105],
        [37.8055, -122.41],
        [37.808, -122.4115],
      ],
    },
    {
      id: "third",
      points: [
        [37.7895, -122.389],
        [37.782, -122.3895],
        [37.7755, -122.3898],
        [37.768, -122.3905],
        [37.7605, -122.3918],
        [37.752, -122.3935],
        [37.744, -122.396],
      ],
    },
    {
      id: "california",
      points: [
        [37.7932, -122.3965],
        [37.7918, -122.4045],
        [37.7905, -122.4128],
        [37.7892, -122.4215],
        [37.7878, -122.4305],
        [37.7862, -122.44],
        [37.7848, -122.4495],
      ],
    },
    {
      id: "fulton",
      points: [
        [37.7785, -122.42],
        [37.7758, -122.432],
        [37.7745, -122.444],
        [37.7735, -122.4545],
        [37.7728, -122.466],
        [37.7718, -122.4765],
      ],
    },
    {
      id: "columbus",
      points: [
        [37.8081, -122.4158],
        [37.8052, -122.4132],
        [37.8018, -122.4104],
        [37.7984, -122.4076],
        [37.7952, -122.4048],
        [37.7924, -122.4022],
        [37.7896, -122.3996],
      ],
    },
    {
      id: "divisadero",
      points: [
        [37.8008, -122.4384],
        [37.7942, -122.4382],
        [37.7876, -122.438],
        [37.7808, -122.4378],
        [37.7742, -122.4376],
        [37.7674, -122.4374],
        [37.7608, -122.4372],
      ],
    },
  ];

  const FLEET_SEED = [
    { id: "VT-1042", name: "Hayes", route: "market", status: STATUS.MOVING, speedMps: 11.2, offset: 0.12 },
    { id: "VT-1108", name: "Embarcadero", route: "embarcadero", status: STATUS.MOVING, speedMps: 9.4, offset: 0.35 },
    { id: "VT-1184", name: "Van Ness", route: "van-ness", status: STATUS.MOVING, speedMps: 10.1, offset: 0.58 },
    { id: "VT-1211", name: "Geary", route: "geary", status: STATUS.IDLE, speedMps: 8.8, offset: 0.22 },
    { id: "VT-1290", name: "Mission", route: "mission", status: STATUS.MOVING, speedMps: 12.4, offset: 0.71 },
    { id: "VT-1304", name: "Sunset", route: "19th", status: STATUS.MOVING, speedMps: 13.6, offset: 0.08 },
    { id: "VT-1366", name: "Marina", route: "lombard", status: STATUS.MOVING, speedMps: 8.2, offset: 0.44 },
    { id: "VT-1417", name: "Dogpatch", route: "third", status: STATUS.OFFLINE, speedMps: 0, offset: 0.63 },
    { id: "VT-1488", name: "Nob Hill", route: "california", status: STATUS.MOVING, speedMps: 7.6, offset: 0.19 },
    { id: "VT-1520", name: "Fulton", route: "fulton", status: STATUS.IDLE, speedMps: 9.1, offset: 0.81 },
    { id: "VT-1573", name: "North Beach", route: "columbus", status: STATUS.MOVING, speedMps: 6.9, offset: 0.27 },
    { id: "VT-1602", name: "Panhandle", route: "divisadero", status: STATUS.MOVING, speedMps: 10.8, offset: 0.52 },
    { id: "VT-1664", name: "SoMa Loop", route: "market", status: STATUS.MOVING, speedMps: 8.5, offset: 0.88, reverse: true },
    { id: "VT-1719", name: "Bayfront", route: "embarcadero", status: STATUS.IDLE, speedMps: 11.0, offset: 0.05, reverse: true },
    { id: "VT-1780", name: "Richmond", route: "geary", status: STATUS.MOVING, speedMps: 12.1, offset: 0.67, reverse: true },
  ];

  const routeIndex = new Map(
    ROUTES.map((route) => [route.id, decorateRoute(route)])
  );

  const vehicles = FLEET_SEED.map((seed) => createVehicle(seed));

  const state = {
    filter: "all",
    search: "",
    selectedId: null,
    follow: false,
    lastUi: 0,
    lastSimEvent: 0,
  };

  const els = {
    list: document.getElementById("vehicle-list"),
    count: document.getElementById("vehicle-count"),
    clock: document.getElementById("clock"),
    summary: document.getElementById("status-summary"),
    moving: document.getElementById("stat-moving"),
    idle: document.getElementById("stat-idle"),
    offline: document.getElementById("stat-offline"),
    detail: document.getElementById("detail"),
    detailTitle: document.getElementById("detail-title"),
    detailStatus: document.getElementById("detail-status"),
    detailSpeed: document.getElementById("detail-speed"),
    detailHeading: document.getElementById("detail-heading"),
    detailPing: document.getElementById("detail-ping"),
    sidebar: document.getElementById("sidebar"),
    sidebarToggle: document.getElementById("sidebar-toggle"),
    search: document.getElementById("vehicle-search"),
    empty: document.getElementById("vehicle-empty"),
  };

  const map = L.map("map", {
    zoomControl: true,
    attributionControl: true,
  }).setView([37.7749, -122.4313], 13);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19,
  }).addTo(map);

  map.on("dragstart", () => {
    state.follow = false;
  });

  const trail = L.polyline([], {
    color: "#0f9d8a",
    weight: 3,
    opacity: 0.55,
    dashArray: "6 8",
  }).addTo(map);

  vehicles.forEach((vehicle) => {
    vehicle.marker = L.marker([vehicle.lat, vehicle.lng], {
      icon: truckIcon(vehicle),
      zIndexOffset: 100,
    }).addTo(map);

    vehicle.marker.on("click", () => selectVehicle(vehicle.id, true));
  });

  renderList();
  bindUi();
  requestAnimationFrame(tick);

  function decorateRoute(route) {
    const lengths = [];
    let total = 0;
    for (let i = 0; i < route.points.length - 1; i += 1) {
      const meters = haversine(route.points[i], route.points[i + 1]);
      lengths.push(meters);
      total += meters;
    }
    return { ...route, lengths, total };
  }

  function createVehicle(seed) {
    const route = routeIndex.get(seed.route);
    const distance = seed.offset * route.total;
    const pose = poseAt(route, distance, seed.reverse);
    const now = Date.now();
    const offlineAge = seed.status === STATUS.OFFLINE ? 11 * 60 * 1000 : 0;

    return {
      ...seed,
      cruiseMps: seed.speedMps || 9,
      distance,
      lat: pose.lat,
      lng: pose.lng,
      heading: pose.heading,
      displayedSpeed: seed.status === STATUS.MOVING ? mpsToMph(seed.speedMps) : 0,
      lastUpdate: now - offlineAge,
      idleUntil: seed.status === STATUS.IDLE ? now + 12000 : 0,
      trail: [[pose.lat, pose.lng]],
      marker: null,
    };
  }

  function poseAt(route, distance, reverse) {
    const span = route.total;
    let remaining = ((distance % span) + span) % span;
    if (reverse) remaining = span - remaining;

    let acc = 0;
    for (let i = 0; i < route.lengths.length; i += 1) {
      const seg = route.lengths[i];
      if (acc + seg >= remaining || i === route.lengths.length - 1) {
        const t = seg === 0 ? 0 : (remaining - acc) / seg;
        const a = route.points[i];
        const b = route.points[i + 1];
        return {
          lat: a[0] + (b[0] - a[0]) * t,
          lng: a[1] + (b[1] - a[1]) * t,
          heading: bearing(a, b),
        };
      }
      acc += seg;
    }

    const last = route.points[route.points.length - 1];
    return { lat: last[0], lng: last[1], heading: 0 };
  }

  function haversine(a, b) {
    const r = 6371000;
    const dLat = toRad(b[0] - a[0]);
    const dLng = toRad(b[1] - a[1]);
    const lat1 = toRad(a[0]);
    const lat2 = toRad(b[0]);
    const h =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return 2 * r * Math.asin(Math.sqrt(h));
  }

  function bearing(a, b) {
    const lat1 = toRad(a[0]);
    const lat2 = toRad(b[0]);
    const dLng = toRad(b[1] - a[1]);
    const y = Math.sin(dLng) * Math.cos(lat2);
    const x =
      Math.cos(lat1) * Math.sin(lat2) -
      Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
    return (toDeg(Math.atan2(y, x)) + 360) % 360;
  }

  function toRad(value) {
    return (value * Math.PI) / 180;
  }

  function toDeg(value) {
    return (value * 180) / Math.PI;
  }

  function mpsToMph(mps) {
    return mps * 2.236936;
  }

  function headingLabel(deg) {
    const idx = Math.round(deg / 45) % 8;
    return `${CARDINAL[idx]} ${Math.round(deg)}°`;
  }

  function formatPing(ts, now) {
    const delta = Math.max(0, now - ts);
    if (delta < 2000) return "just now";
    if (delta < 60000) return `${Math.floor(delta / 1000)}s ago`;
    if (delta < 3600000) return `${Math.floor(delta / 60000)}m ago`;
    return `${Math.floor(delta / 3600000)}h ago`;
  }

  function formatSpeed(vehicle) {
    if (vehicle.status === STATUS.OFFLINE) return "—";
    return `${Math.round(vehicle.displayedSpeed)} mph`;
  }

  function statusLabel(status) {
    switch (status) {
      case STATUS.MOVING:
        return "Moving";
      case STATUS.IDLE:
        return "Idle";
      case STATUS.OFFLINE:
        return "Offline";
      default: {
        const _exhaustive = status;
        throw new Error(`Unhandled status: ${_exhaustive}`);
      }
    }
  }

  function truckIcon(vehicle) {
    const color = {
      [STATUS.MOVING]: "#38bdf8",
      [STATUS.IDLE]: "#d97706",
      [STATUS.OFFLINE]: "#6b7280",
    }[vehicle.status];

    const selected = vehicle.id === state.selectedId ? " is-selected" : "";
    const dimmed =
      state.filter !== "all" && vehicle.status !== state.filter ? " is-dimmed" : "";

    return L.divIcon({
      className: "",
      iconSize: [0, 0],
      iconAnchor: [0, 0],
      html: `<div class="truck-marker${selected}${dimmed}" data-id="${vehicle.id}">
        <div class="truck-body" style="transform: rotate(${vehicle.heading}deg)">
          <svg viewBox="0 0 22 32" aria-hidden="true">
            <rect x="4.5" y="3" width="13" height="26" rx="4.5" fill="${color}"/>
            <rect x="6.2" y="5.2" width="9.6" height="7.2" rx="2" fill="#04221d" opacity="0.35"/>
            <rect x="7" y="15" width="8" height="10" rx="1.6" fill="#04221d" opacity="0.2"/>
            <circle cx="7.2" cy="27.4" r="1.3" fill="#04221d"/>
            <circle cx="14.8" cy="27.4" r="1.3" fill="#04221d"/>
          </svg>
        </div>
        <span class="truck-label">${vehicle.id}</span>
      </div>`,
    });
  }

  function tick(nowMs) {
    const now = Date.now();
    if (!tick.last) tick.last = nowMs;
    const dt = Math.min(0.05, (nowMs - tick.last) / 1000);
    tick.last = nowMs;

    simulate(dt, now);

    if (now - state.lastUi > 250) {
      state.lastUi = now;
      refreshUi(now);
    }

    requestAnimationFrame(tick);
  }

  function simulate(dt, now) {
    if (now - state.lastSimEvent > 4000) {
      state.lastSimEvent = now;
      maybeShiftStatus(now);
    }

    vehicles.forEach((vehicle) => {
      if (vehicle.status === STATUS.OFFLINE) return;

      if (vehicle.status === STATUS.IDLE) {
        vehicle.displayedSpeed = 0;
        if (vehicle.idleUntil && now >= vehicle.idleUntil) {
          vehicle.status = STATUS.MOVING;
          vehicle.lastUpdate = now;
        }
        return;
      }

      const route = routeIndex.get(vehicle.route);
      const jitter = 0.85 + Math.sin(now / 900 + vehicle.offset * 12) * 0.15;
      vehicle.distance += vehicle.cruiseMps * jitter * dt;
      const pose = poseAt(route, vehicle.distance, vehicle.reverse);
      vehicle.lat = pose.lat;
      vehicle.lng = pose.lng;
      vehicle.heading = pose.heading;
      vehicle.displayedSpeed = mpsToMph(vehicle.cruiseMps * jitter);
      vehicle.lastUpdate = now;

      vehicle.trail.push([vehicle.lat, vehicle.lng]);
      if (vehicle.trail.length > 40) vehicle.trail.shift();

      vehicle.marker.setLatLng([vehicle.lat, vehicle.lng]);
      const iconEl = vehicle.marker.getElement();
      const body = iconEl && iconEl.querySelector(".truck-body");
      if (body) body.style.transform = `rotate(${vehicle.heading}deg)`;
    });

    if (state.follow && state.selectedId) {
      const selected = vehicles.find((item) => item.id === state.selectedId);
      if (selected) map.panTo([selected.lat, selected.lng], { animate: false });
    }
  }

  function maybeShiftStatus(now) {
    const movers = vehicles.filter((item) => item.status === STATUS.MOVING);
    const idlers = vehicles.filter((item) => item.status === STATUS.IDLE);

    if (movers.length > 8 && Math.random() < 0.45) {
      const pick = movers[Math.floor(Math.random() * movers.length)];
      if (pick.id !== state.selectedId || Math.random() < 0.5) {
        pick.status = STATUS.IDLE;
        pick.displayedSpeed = 0;
        pick.idleUntil = now + 8000 + Math.random() * 18000;
        pick.lastUpdate = now;
        pick.marker.setIcon(truckIcon(pick));
      }
    }

    if (idlers.length > 0 && Math.random() < 0.55) {
      const pick = idlers[Math.floor(Math.random() * idlers.length)];
      pick.status = STATUS.MOVING;
      pick.lastUpdate = now;
      pick.marker.setIcon(truckIcon(pick));
    }
  }

  function bindUi() {
    document.querySelectorAll(".filter").forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.filter;
        document.querySelectorAll(".filter").forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", String(active));
        });
        applyFilter();
      });
    });

    els.search.addEventListener("input", () => {
      state.search = els.search.value;
      applySearch();
    });

    els.list.addEventListener("click", (event) => {
      const row = event.target.closest(".vehicle-row");
      if (!row) return;
      selectVehicle(row.dataset.id, true);
      els.sidebar.classList.remove("is-open");
    });

    els.sidebarToggle.addEventListener("click", () => {
      els.sidebar.classList.toggle("is-open");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        state.selectedId = null;
        state.follow = false;
        trail.setLatLngs([]);
        els.detail.hidden = true;
        refreshMarkers();
        highlightList();
      }
    });

    setInterval(() => {
      const now = new Date();
      els.clock.dateTime = now.toISOString();
      els.clock.textContent = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }, 1000);
  }

  function renderList() {
    els.list.innerHTML = vehicles
      .map(
        (vehicle) => `<button class="vehicle-row" role="option" data-id="${vehicle.id}">
          <span class="status-dot ${vehicle.status}"></span>
          <span>
            <span class="vehicle-id">${vehicle.id}</span>
            <span class="vehicle-name">${vehicle.name}</span>
          </span>
          <span class="vehicle-metrics">
            <span class="vehicle-speed">${formatSpeed(vehicle)}</span>
            <span class="vehicle-ping" data-ping></span>
          </span>
        </button>`
      )
      .join("");
    applyFilter();
  }

  function refreshUi(now) {
    let moving = 0;
    let idle = 0;
    let offline = 0;

    vehicles.forEach((vehicle) => {
      if (vehicle.status === STATUS.MOVING) moving += 1;
      else if (vehicle.status === STATUS.IDLE) idle += 1;
      else offline += 1;

      const row = els.list.querySelector(`[data-id="${vehicle.id}"]`);
      if (!row) return;
      row.querySelector(".status-dot").className = `status-dot ${vehicle.status}`;
      row.querySelector(".vehicle-speed").textContent = formatSpeed(vehicle);
      row.querySelector("[data-ping]").textContent = formatPing(vehicle.lastUpdate, now);
    });

    const visible = vehicles.filter((vehicle) => matchesFilter(vehicle)).length;
    els.count.textContent = String(visible);
    els.moving.textContent = String(moving);
    els.idle.textContent = String(idle);
    els.offline.textContent = String(offline);
    els.summary.textContent = `${moving} en route · ${idle} idle · ${offline} offline`;

    if (state.selectedId) {
      const selected = vehicles.find((item) => item.id === state.selectedId);
      if (selected) updateDetail(selected, now);
    }
  }

  function matchesFilter(vehicle) {
    if (state.filter === "all") return true;
    return vehicle.status === state.filter;
  }

  function matchesSearch(vehicle) {
    return FleetSearch.matchesVehicleName(vehicle.name, state.search);
  }

  function matchesList(vehicle) {
    return matchesFilter(vehicle) && matchesSearch(vehicle);
  }

  function applySearch() {
    applyListVisibility();
  }

  function applyFilter() {
    applyListVisibility();
    refreshMarkers();
    els.count.textContent = String(vehicles.filter(matchesFilter).length);
  }

  function applyListVisibility() {
    let visible = 0;
    vehicles.forEach((vehicle) => {
      const row = els.list.querySelector(`[data-id="${vehicle.id}"]`);
      const show = matchesList(vehicle);
      if (show) visible += 1;
      if (row) row.classList.toggle("is-hidden", !show);
    });
    els.empty.hidden = visible > 0;
  }

  function refreshMarkers() {
    vehicles.forEach((vehicle) => {
      vehicle.marker.setIcon(truckIcon(vehicle));
      vehicle.marker.setZIndexOffset(vehicle.id === state.selectedId ? 600 : 100);
    });
  }

  function selectVehicle(id, follow) {
    const vehicle = vehicles.find((item) => item.id === id);
    if (!vehicle) return;
    state.selectedId = id;
    state.follow = Boolean(follow);
    map.flyTo([vehicle.lat, vehicle.lng], Math.max(map.getZoom(), 14), {
      duration: 0.6,
    });
    trail.setLatLngs(vehicle.trail);
    els.detail.hidden = false;
    updateDetail(vehicle, Date.now());
    refreshMarkers();
    highlightList();
  }

  function highlightList() {
    els.list.querySelectorAll(".vehicle-row").forEach((row) => {
      row.classList.toggle("is-selected", row.dataset.id === state.selectedId);
    });
  }

  function updateDetail(vehicle, now) {
    els.detailTitle.textContent = `${vehicle.id} · ${vehicle.name}`;
    els.detailStatus.textContent = statusLabel(vehicle.status);
    els.detailSpeed.textContent = formatSpeed(vehicle);
    els.detailHeading.textContent = headingLabel(vehicle.heading);
    els.detailPing.textContent = formatPing(vehicle.lastUpdate, now);
    trail.setLatLngs(vehicle.trail);
  }
})();
