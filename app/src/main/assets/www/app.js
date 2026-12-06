const ICONS = {
  home:
    '<path d="M3 9.5 12 3l9 6.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
  sprout:
    '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z"/>',
  money:
    '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  alert:
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  alertCircle:
    '<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  cloudOff:
    '<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>',
  checkCircle:
    '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  camera:
    '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
  droplet:
    '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z"/>',
  wheat:
    '<path d="M12 22V8"/><path d="M12 8c0-3 2-5 5-5 0 3-2 5-5 5Z"/><path d="M12 8C12 5 10 3 7 3c0 3 2 5 5 5Z"/><path d="M12 13c0-2.5 1.7-4 4-4 0 2.5-1.7 4-4 4Z"/><path d="M12 13c0-2.5-1.7-4-4-4 0 2.5 1.7 4 4 4Z"/><path d="M12 18c0-2.5 1.7-4 4-4 0 2.5-1.7 4-4 4Z"/><path d="M12 18c0-2.5-1.7-4-4-4 0 2.5 1.7 4 4 4Z"/>',
  calendar:
    '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clock:
    '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  mapPin:
    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  search:
    '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  qr:
    '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
  refresh:
    '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  sun:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  truck:
    '<path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  leaf:
    '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  store:
    '<path d="m2 7 1.5-4h17L22 7"/><path d="M2 7h20"/><path d="M4 7v14h16V7"/><path d="M9 21v-7h6v7"/>',
  settings:
    '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 8.5 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15.5 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.05.37.27.7.6 1 .3.27.68.4 1.1.4H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51.6Z"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
  type:
    '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  whatsapp:
    '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.3A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.4 8.7c.4 2.7 2.2 4.5 4.9 5.2l1.4-1.4-1.5-1.4-1 .5c-.5-.4-.9-.8-1.2-1.3l.5-1-1.4-1.5-1.7.9Z"/>',
  download:
    '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  file:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>',
  route:
    '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h5a4 4 0 0 0 4-4V8"/>',
  mic:
    '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
};

function icon(name, cls = "icon") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

const WEATHER = { place: "Chupaca", temp: "12°C", min: "-1°C" };

const CROPS = [
  {
    id: "yungay",
    name: "Papa Yungay",
    status: "En cultivo",
    planted: "15 oct",
    area: "0.8 ha",
    location: "Chupaca",
    lot: "PAPA-2026-001",
    icon: "sprout",
    price: 1.2,
    previousPrice: 1.15,
    trend: "up",
    series: [1.08, 1.1, 1.09, 1.12, 1.14, 1.17, 1.2],
    updated: "Actualizado hoy, 6:00 a. m.",
    stored: "Guardado el 4 dic, 6:00 p. m.",
    passport: {
      harvest: "Mayo 2026",
      inputs: "Abono orgánico · 10 nov",
      alerts: "Helada -1 °C · 5 dic",
    },
    events: [
      { id: "yungay-alert", type: "alert", date: "Hoy", text: "Alerta de helada esta noche" },
      { id: "yungay-photo", type: "photo", date: "28 nov", text: "Foto de tu papa", thumb: true },
      {
        id: "yungay-input",
        type: "input",
        date: "10 nov",
        text: "Aplicaste abono",
        fields: [
          { label: "Insumo", value: "Abono orgánico" },
          { label: "Cantidad", value: "2 sacos" },
        ],
      },
      {
        id: "yungay-water",
        type: "water",
        date: "3 nov",
        text: "Regaste tu papa",
        fields: [
          { label: "Riego", value: "Por gravedad" },
          { label: "Duración", value: "2 horas" },
        ],
      },
      {
        id: "yungay-sow",
        type: "sow",
        date: "15 oct",
        text: "Sembraste la papa",
        fields: [
          { label: "Cultivo", value: "Papa Yungay" },
          { label: "Semilla", value: "40 kg" },
        ],
      },
    ],
    buyers: [
      {
        name: "Restaurante El Huerto",
        offer: "S/ 1.15 x kilo",
        meta: "Huancayo · Recoge en chacra",
        tag: "Cerca",
      },
      {
        name: "Mercado Mayorista",
        offer: "S/ 1.18 x kilo",
        meta: "El Tambo · Pago al día",
        tag: "Mejor oferta",
      },
      {
        name: "Acopiadora del Valle",
        offer: "S/ 1.12 x kilo",
        meta: "Chupaca · Compra por volumen",
        tag: "Volumen",
      },
    ],
  },
  {
    id: "canchan",
    name: "Papa Canchán",
    status: "En cultivo",
    planted: "2 nov",
    area: "0.5 ha",
    location: "Chupaca",
    lot: "PAPA-2026-002",
    icon: "sprout",
    price: 1.05,
    previousPrice: 1.08,
    trend: "down",
    series: [1.12, 1.1, 1.08, 1.09, 1.07, 1.08, 1.05],
    updated: "Actualizado hoy, 6:00 a. m.",
    stored: "Guardado el 4 dic, 6:00 p. m.",
    passport: {
      harvest: "Junio 2026",
      inputs: "Fungicida · 12 nov",
      alerts: "Sin alertas activas",
    },
    events: [
      { id: "canchan-photo", type: "photo", date: "24 nov", text: "Foto de tu papa", thumb: true },
      {
        id: "canchan-input",
        type: "input",
        date: "12 nov",
        text: "Aplicaste fungicida",
        fields: [
          { label: "Insumo", value: "Fungicida" },
          { label: "Cantidad", value: "1 litro" },
        ],
      },
      {
        id: "canchan-water",
        type: "water",
        date: "8 nov",
        text: "Regaste tu papa",
        fields: [
          { label: "Riego", value: "Por aspersión" },
          { label: "Duración", value: "1 hora" },
        ],
      },
      {
        id: "canchan-sow",
        type: "sow",
        date: "2 nov",
        text: "Sembraste la papa",
        fields: [
          { label: "Cultivo", value: "Papa Canchán" },
          { label: "Semilla", value: "25 kg" },
        ],
      },
    ],
    buyers: [
      {
        name: "Restaurante El Huerto",
        offer: "S/ 1.02 x kilo",
        meta: "Huancayo · Recoge en chacra",
        tag: "Cerca",
      },
      {
        name: "Mercado Mayorista",
        offer: "S/ 1.05 x kilo",
        meta: "El Tambo · Pago al día",
        tag: "Mejor oferta",
      },
    ],
  },
  {
    id: "maiz",
    name: "Maíz",
    status: "Creciendo",
    planted: "20 sep",
    area: "1.2 ha",
    location: "Chupaca",
    lot: "MAIZ-2026-003",
    icon: "wheat",
    price: 0.95,
    previousPrice: 0.92,
    trend: "up",
    series: [0.88, 0.89, 0.9, 0.89, 0.92, 0.93, 0.95],
    updated: "Actualizado hoy, 6:00 a. m.",
    stored: "Guardado el 4 dic, 6:00 p. m.",
    passport: {
      harvest: "Abril 2026",
      inputs: "Urea · 18 nov",
      alerts: "Sin alertas activas",
    },
    events: [
      {
        id: "maiz-water",
        type: "water",
        date: "2 dic",
        text: "Regaste tu maíz",
        fields: [
          { label: "Riego", value: "Por gravedad" },
          { label: "Duración", value: "3 horas" },
        ],
      },
      {
        id: "maiz-input",
        type: "input",
        date: "18 nov",
        text: "Aplicaste urea",
        fields: [
          { label: "Insumo", value: "Urea" },
          { label: "Cantidad", value: "1 saco" },
        ],
      },
      {
        id: "maiz-sow",
        type: "sow",
        date: "20 sep",
        text: "Sembraste el maíz",
        fields: [
          { label: "Cultivo", value: "Maíz" },
          { label: "Semilla", value: "12 kg" },
        ],
      },
    ],
    buyers: [
      {
        name: "Molino San Jorge",
        offer: "S/ 0.92 x kilo",
        meta: "Huancayo · Compra seca",
        tag: "Cerca",
      },
      {
        name: "Acopiadora del Valle",
        offer: "S/ 0.95 x kilo",
        meta: "Chupaca · Compra por volumen",
        tag: "Mejor oferta",
      },
    ],
  },
];

const TRANSPORT =
  "Camión compartido a Lima. Salida: mañana. Costo: S/ 0.10 por kilo.";

const COLLECTIVE_PURCHASE = {
  joinedBase: 35,
  total: 40,
  products: [
    { id: "semillasPapa", name: "Semillas Papa", price: 16.4 },
    { id: "fertilizante", name: "Fertilizante NPK", price: 12.0 },
    { id: "semillasMaiz", name: "Semillas Maíz", price: 14.0 },
  ],
};

function cloneCrops() {
  return JSON.parse(JSON.stringify(CROPS));
}

function getCrop(crops = CROPS, cropId) {
  return crops.find((crop) => crop.id === cropId) || crops[0];
}

function statusBar() {
  return `<div class="statusbar" aria-hidden="true">
    <span>9:41</span>
    <span class="statusbar__icons">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 18v-3M8 18v-6M13 18V9M18 18V6M21 18V3"/></svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 9a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15a5 5 0 0 1 7 0"/><circle cx="12" cy="18" r="1" fill="currentColor" stroke="none"/></svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="7" width="17" height="10" rx="2"/><rect x="4.5" y="9.5" width="10" height="5" rx="1" fill="currentColor" stroke="none"/><path d="M21 10v4"/></svg>
    </span>
  </div>`;
}

function nav(active) {
  const items = [
    { id: "home", label: "Inicio", iconName: "home" },
    { id: "lote", label: "Mis Lotes", iconName: "sprout" },
    { id: "vender", label: "Vender", iconName: "money" },
  ];

  return `<nav class="nav" aria-label="Barra principal">
    ${items
      .map(
        (item) => `<button type="button" class="nav__item ${
          active === item.id ? "is-active" : ""
        }" data-action="tab" data-tab="${item.id}" ${
          active === item.id ? 'aria-current="page"' : ""
        }>
          ${icon(item.iconName)}
          <span>${item.label}</span>
        </button>`
      )
      .join("")}
  </nav>`;
}

function phoneShell(active, content, overlays = "") {
  return `<div class="phone">
    <div class="phone__screen">
      ${statusBar()}
      <div class="app-content app-content--${active}">
        ${content}
      </div>
      ${nav(active)}
      ${overlays}
    </div>
  </div>`;
}

function greeting() {
  return `<header class="greeting">
    <div class="greeting__text">
      <p class="greeting__date">Sábado, 5 de diciembre</p>
      <h1 class="h1">Hola, ${esc(demo.root && demo.profile ? demo.profile.firstName : "Juan")}</h1>
    </div>
    ${demo.root && demo.stage === "app" ? `<span class="greeting__actions">${bellButton()}` : ""}<button type="button" class="greeting__settings" data-action="settings" aria-label="Ajustes de inclusión">
      ${icon("settings")}
    </button>${demo.root && demo.stage === "app" ? `</span>` : ""}
  </header>`;
}

function weatherCard(crop) {
  return `<article class="weather-card">
    <div class="weather-card__top">
      <div class="weather-card__now">
        <span class="weather-card__icon">${icon("sun")}</span>
        <div>
          <p class="weather-card__place">${esc(WEATHER.place)} · hoy</p>
          <p class="weather-card__temp">${esc(WEATHER.temp)}</p>
        </div>
      </div>
      <button type="button" class="weather-card__button" data-action="frost">
        ${icon("chevronRight")}
        Ver recomendación
      </button>
    </div>
    <div class="weather-card__alert">
      ${icon("alert")}
      <span>Helada esta noche: <strong>${esc(WEATHER.min)}</strong></span>
    </div>
  </article>`;
}

function cropRow(crop) {
  return `<button type="button" class="crop-row" data-action="open-crop" data-crop="${esc(crop.id)}">
    <span class="crop-row__icon">${icon(crop.icon)}</span>
    <span class="crop-row__body">
      <span class="crop-row__name">${esc(crop.name)}</span>
      <span class="crop-row__meta">${esc(crop.status)} · ${crop.status === "Por sembrar" ? "Siembra prevista" : "Sembrada"} ${esc(crop.planted)}</span>
    </span>
    <span class="crop-row__action">Ver detalles${icon("chevronRight", "icon crop-row__chev")}</span>
  </button>`;
}

function cropList(crops) {
  return `<section class="crops" aria-label="Tus cultivos">
    <div class="crops__head">
      <h2>Tus cultivos</h2>
      <span>${crops.length} activos</span>
    </div>
    ${crops.map(cropRow).join("")}
  </section>`;
}

function groupCard() {
  return `<button type="button" class="group-card" data-action="group">
    <span class="group-card__icon">${icon("users")}</span>
    <span class="group-card__body">
      <strong>Compra de semillas en grupo</strong>
      <span>Únete a la compra del sector Chupaca. Ahorra 15%</span>
    </span>
    <span class="group-card__chev">${icon("chevronRight")}</span>
  </button>`;
}

function offlineStrip() {
  return `<div class="offline-strip">
    ${icon("cloudOff")}
    <span><strong>Sin conexión.</strong> Tus registros se guardan en el celular.</span>
  </div>`;
}

function homeMarkup({ crops = CROPS, cropId, offline = false } = {}) {
  const crop = getCrop(crops, cropId);
  return `<div class="home">
    ${greeting()}
    ${offline ? offlineStrip() : ""}
    ${weatherCard(crop)}
    ${cropList(crops)}
    ${groupCard()}
    ${ordersCard()}
  </div>
  ${fabButton("Registrar algo", "register", "plus")}`;
}

function cropSelect(cropId, crops = CROPS) {
  const crop = getCrop(crops, cropId);
  return `<label class="crop-select">
    <span class="crop-select__icon">${icon(crop.icon)}</span>
    <span class="sr-only">Elegir cultivo</span>
    <select class="crop-select__field" data-crop-select>
      ${crops
        .map(
          (item) =>
            `<option value="${esc(item.id)}" ${
              item.id === crop.id ? "selected" : ""
            }>${esc(item.name)} · ${esc(item.status)}</option>`
        )
        .join("")}
    </select>
    <span class="crop-select__chev">${icon("chevronRight")}</span>
  </label>`;
}

function eventIconName(type) {
  return {
    alert: "alert",
    photo: "camera",
    input: "leaf",
    water: "droplet",
    sow: "sprout",
    harvest: "wheat",
  }[type] || "sprout";
}

function potatoThumb() {
  return `<svg viewBox="0 0 64 64" role="img" aria-label="Foto del cultivo" focusable="false">
    <rect width="64" height="64" fill="#E7F2E8"/>
    <path d="M0 45h64v19H0z" fill="#C9A06A"/>
    <path d="M32 45V25" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
    <path d="M32 34c-8 0-14-5-15-13 9 0 15 5 15 13Z" fill="#16A34A"/>
    <path d="M32 30c8 0 14-5 15-13-9 0-15 5-15 13Z" fill="#2E7D32"/>
    <circle cx="19" cy="53" r="5" fill="#D9A05B"/>
    <circle cx="32" cy="55" r="6" fill="#C98B4B"/>
    <circle cx="45" cy="52" r="5" fill="#E2AD6A"/>
    <path d="M11 11h42v42H11z" fill="none" stroke="#FFFFFF" stroke-opacity=".55" stroke-width="2"/>
  </svg>`;
}

function eventItem(event) {
  const isAlert = event.type === "alert";
  return `<button type="button" class="event ${
    isAlert ? "event--alert" : ""
  }" data-action="event" data-event-id="${esc(event.id)}">
    <span class="event__icon">${icon(eventIconName(event.type))}</span>
    <span class="event__body">
      <span class="event__date">${esc(event.date)}</span>
      <span class="event__text">${esc(event.text)}</span>
    </span>
    ${event.thumb ? `<span class="event__thumb">${potatoThumb()}</span>` : ""}
    <span class="event__chev">${icon("chevronRight")}</span>
  </button>`;
}

function transportButton() {
  return `<button type="button" class="btn btn--ghost transport-btn" data-action="transport">
    ${icon("truck")} Buscar transporte compartido
  </button>`;
}

function loteMarkup({ crops = CROPS, cropId, offline = false } = {}) {
  const crop = getCrop(crops, cropId);
  return `<div class="lote">
    <header class="screen-head">
      <div class="screen-head__row">
        <h1 class="h1">Mis Lotes</h1>
        <span class="chip chip--green">${crops.length} cultivos</span>
      </div>
      <p class="sub">${esc(crop.name)} · ${esc(crop.area)} · ${esc(crop.status)}</p>
    </header>
    ${cropSelect(crop.id, crops)}
    ${
      offline
        ? `<div class="offline-note">
            ${icon("cloudOff")}
            <div>
              <strong>Guardado en tu celular</strong>
              <span>Se enviará cuando tengas señal.</span>
            </div>
          </div>`
        : ""
    }
    ${transportButton()}
    <div class="timeline-head">
      <h2>Últimos eventos</h2>
      <span>Toca para ver</span>
    </div>
    <div class="timeline">
      ${crop.events.map(eventItem).join("")}
    </div>
  </div>`;
}

function sparkline(crop) {
  const width = 296;
  const height = 38;
  const padding = 3;
  const min = Math.min(...crop.series);
  const max = Math.max(...crop.series);
  const range = max - min || 1;
  const points = crop.series.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (crop.series.length - 1);
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return [x, y];
  });
  const line = points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const last = points[points.length - 1];
  const area = `${line} L ${last[0].toFixed(1)} ${height - padding} L ${points[0][0].toFixed(
    1
  )} ${height - padding} Z`;

  return `<svg class="sparkline sparkline--${crop.trend}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path class="sparkline__area" d="${area}"/>
    <path class="sparkline__line" d="${line}"/>
    <circle class="sparkline__dot" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="3.5"/>
  </svg>`;
}

function marketCard(crop, offline = false) {
  const difference = crop.price - crop.previousPrice;
  const sign = difference >= 0 ? "+" : "−";
  const trendLabel = `${sign}S/ ${Math.abs(difference).toFixed(2)}`;
  return `<article class="market-card">
    <div class="market-card__top">
      <div>
        <p class="eyebrow">${offline ? "Último precio guardado" : "Precio de hoy"}</p>
        <h2 class="market-card__crop">${esc(crop.name)}</h2>
      </div>
      <span class="trend trend--${crop.trend}">
        ${icon(crop.trend === "up" ? "arrowUp" : "arrowDown")}
        ${trendLabel}
      </span>
    </div>
    <div class="price">
      <span class="price__currency">S/</span>
      <span class="price__amount">${crop.price.toFixed(2)}</span>
      <span class="price__unit">por kilo</span>
    </div>
    ${sparkline(crop)}
    <p class="market-card__meta">
      ${icon("mapPin")}
      <span>Huancayo · ${esc(offline ? crop.stored : crop.updated)}</span>
    </p>
  </article>`;
}

function passportPanel(crop) {
  return `<article class="passport-panel">
    <div class="passport-panel__body">
      <div class="qr-frame qr-frame--small">
        <img src="../demo-jurado/qr.svg" alt="Código QR del pasaporte de ${esc(crop.name)}" />
      </div>
      <div class="passport-panel__copy">
        <p class="eyebrow">Pasaporte digital</p>
        <h2>${esc(crop.name)}</h2>
        <p>El comprador ve el origen y los cuidados de tu cultivo.</p>
        <span class="passport-panel__code">${esc(crop.lot)}</span>
      </div>
    </div>
    <button type="button" class="btn btn--ghost passport-panel__btn" data-action="passport">
      ${icon("qr")} Ver detalles del pasaporte
    </button>
  </article>`;
}

function fabButton(label, action, iconName) {
  return `<button type="button" class="fab" data-action="${action}">
    ${icon(iconName)} ${label}
  </button>`;
}

function venderMarkup({ crops = CROPS, cropId, offline = false } = {}) {
  const crop = getCrop(crops, cropId);
  return `<div class="vender">
    <header class="screen-head">
      <div class="screen-head__row">
        <h1 class="h1">Vender</h1>
        <span class="chip chip--green">${esc(crop.status)}</span>
      </div>
    </header>
    ${cropSelect(crop.id, crops)}
    ${marketCard(crop, offline)}
    ${passportPanel(crop)}
    ${requestsCard()}
  </div>
  ${fabButton("Buscar comprador", "find-buyer", "search")}`;
}

function successBanner(offline = false) {
  return `<div class="app-banner app-banner--success" role="status">
    <span class="app-banner__icon">${icon("checkCircle")}</span>
    <span class="app-banner__body">
      <strong>Registrado</strong>
      <span>${offline ? "Guardado en tu celular. Se enviará con señal." : "Se guardó en tu celular."}</span>
    </span>
  </div>`;
}

function savingBanner() {
  return `<div class="app-banner app-banner--saving" role="status">
    <span class="app-banner__icon">${icon("clock")}</span>
    <span class="app-banner__body">
      <strong>Guardando...</strong>
      <span>Se guarda en tu celular.</span>
    </span>
    <span class="progress"><i></i></span>
  </div>`;
}

function errorBanner() {
  return `<div class="app-banner app-banner--error" role="alert">
    <span class="app-banner__icon">${icon("alertCircle")}</span>
    <span class="app-banner__body">
      <strong>No se pudo guardar</strong>
      <span>Revisa tu conexión e intenta de nuevo.</span>
    </span>
    <button type="button" class="retry-mini" data-action="retry">
      ${icon("refresh")} Reintentar
    </button>
  </div>`;
}

function noteBanner(title, sub, iconName = "checkCircle") {
  return `<div class="app-banner app-banner--note" role="status">
    <span class="app-banner__icon">${icon(iconName)}</span>
    <span class="app-banner__body">
      <strong>${esc(title)}</strong>
      <span>${esc(sub)}</span>
    </span>
  </div>`;
}

function sheetShell(title, body, { sub = "", className = "" } = {}) {
  return `<div class="sheet-layer">
    <div class="sheet-backdrop" aria-hidden="true"></div>
    <section class="sheet ${className}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="sheet__head">
        <div class="sheet__titles">
          <h2>${esc(title)}</h2>
          ${sub ? `<p class="sheet__sub">${esc(sub)}</p>` : ""}
        </div>
        <button type="button" class="sheet__close" data-action="close-sheet">
          ${icon("close")} Cerrar
        </button>
      </div>
      ${body}
    </section>
  </div>`;
}

function tipList() {
  return `<ul class="tip-list">
    <li>
      <span class="tip-list__num">1</span>
      <div><strong>Cubre tus plantas</strong><p>Usa paja o plástico antes de las 6 p. m.</p></div>
    </li>
    <li>
      <span class="tip-list__num">2</span>
      <div><strong>Riega temprano</strong><p>El suelo húmedo conserva mejor el calor.</p></div>
    </li>
    <li>
      <span class="tip-list__num">3</span>
      <div><strong>Revisa al amanecer</strong><p>Anota si alguna planta se dañó.</p></div>
    </li>
  </ul>`;
}

function frostBody(crop) {
  return `<div class="tip-banner">
    <span class="tip-banner__icon">${icon("alert")}</span>
    <div>
      <strong>Helada esta noche: ${esc(WEATHER.min)}</strong>
      <p>${esc(crop.name)} en ${esc(WEATHER.place)}. Protege el cultivo antes de que baje la temperatura.</p>
    </div>
  </div>
  ${tipList()}
  <button type="button" class="btn btn--primary" data-action="close-sheet">Entendido</button>`;
}

function frostSheet(crop) {
  return sheetShell("Recomendación", frostBody(crop), {
    sub: "Alerta de helada",
  });
}

function stepper(step) {
  return `<div class="stepper">
    <span class="stepper__bars" aria-hidden="true">
      ${[1, 2, 3]
        .map((number) => `<span class="${number <= step ? "is-on" : ""}"></span>`)
        .join("")}
    </span>
    <span class="stepper__label">Paso ${step} de 3</span>
    ${
      step > 1
        ? `<button type="button" class="stepper__back" data-action="reg-back">
            ${icon("arrowLeft")} Atrás
          </button>`
        : ""
    }
  </div>`;
}

function registerStepOne(crops) {
  return `<div class="sheet__list">
    ${crops
      .map(
        (crop) => `<button type="button" class="sheet-option" data-action="reg-crop" data-crop="${esc(crop.id)}">
          <span class="icon-tile">${icon(crop.icon)}</span>
          <span class="sheet-option__body">
            <span class="sheet-option__label">${esc(crop.name)}</span>
            <span class="sheet-option__meta">${esc(crop.status)} · ${esc(crop.area)}</span>
          </span>
          <span class="sheet-option__chevron">${icon("chevronRight")}</span>
        </button>`
      )
      .join("")}
  </div>`;
}

const REGISTER_KINDS = [
  { kind: "sow", iconName: "sprout", label: "Sembré" },
  { kind: "input", iconName: "leaf", label: "Apliqué insumo" },
  { kind: "water", iconName: "droplet", label: "Regué" },
  { kind: "harvest", iconName: "wheat", label: "Coseché" },
];

function registerStepTwo() {
  return `<div class="sheet__list">
    ${REGISTER_KINDS.map(
      (item) => `<button type="button" class="sheet-option" data-action="reg-kind" data-kind="${item.kind}">
        <span class="icon-tile">${icon(item.iconName)}</span>
        <span class="sheet-option__body">
          <span class="sheet-option__label">${item.label}</span>
        </span>
        <span class="sheet-option__chevron">${icon("chevronRight")}</span>
      </button>`
    ).join("")}
  </div>`;
}

function kindLabel(kind) {
  return REGISTER_KINDS.find((item) => item.kind === kind)?.label || "Registro";
}

function registerFields(kind, crop) {
  return {
    sow: {
      first: ["¿Qué sembraste?", crop.name],
      second: ["¿Cuánta semilla?", "Ej. 40 kg"],
    },
    input: {
      first: ["¿Qué insumo?", "Ej. Abono orgánico"],
      second: ["¿Cuánta cantidad?", "Ej. 2 sacos"],
    },
    water: {
      first: ["¿Cómo regaste?", "Ej. Riego por gravedad"],
      second: ["¿Cuánto tiempo?", "Ej. 2 horas"],
    },
    harvest: {
      first: ["¿Qué cosechaste?", crop.name],
      second: ["¿Cuánta cantidad?", "Ej. 80 arrobas"],
    },
  }[kind];
}

function registerStepThree(kind, crop) {
  const fields = registerFields(kind, crop);
  return `<div class="reg-summary">
      <span class="chip chip--green">${esc(crop.name)}</span>
      <span class="chip chip--gray">${esc(kindLabel(kind))}</span>
    </div>
    <div class="sheet-form">
      <label class="field">
        <span>${esc(fields.first[0])}</span>
        <input id="reg-value" type="text" placeholder="${esc(fields.first[1])}" autocomplete="off" />
      </label>
      <label class="field">
        <span>${esc(fields.second[0])}</span>
        <input id="reg-amount" type="text" placeholder="${esc(fields.second[1])}" autocomplete="off" />
      </label>
      <button type="button" class="btn btn--primary" data-action="reg-save">
        ${icon("checkCircle")} Guardar registro
      </button>
    </div>`;
}

function registerSheet({ step = 1, cropId, kind }, crops = CROPS) {
  const crop = getCrop(crops, cropId);
  const title = step === 1 ? "¿En qué cultivo?" : step === 2 ? "¿Qué pasó?" : "Detalles";
  const sub =
    step === 1
      ? "Elige dónde harás el registro"
      : step === 2
      ? `${crop.name} · Elige el evento`
      : `${crop.name} · ${kindLabel(kind)}`;
  const body = `${stepper(step)}${
    step === 1 ? registerStepOne(crops) : step === 2 ? registerStepTwo() : registerStepThree(kind, crop)
  }`;

  return sheetShell(title, body, {
    sub,
    className: step === 3 ? "sheet--form" : "",
  });
}

function passportSheet(crop) {
  const rows = [
    ["Cultivo", crop.name],
    ["Lote", crop.lot],
    ["Siembra", crop.planted],
    ["Cosecha", crop.passport.harvest],
    ["Insumos", crop.passport.inputs],
    ["Alertas", crop.passport.alerts],
  ];

  return sheetShell(
    "Pasaporte digital",
    `<div class="passport-sheet__top">
      <div class="qr-frame qr-frame--passport">
        <img src="../demo-jurado/qr.svg" alt="Código QR del pasaporte de ${esc(crop.name)}" />
      </div>
      <div class="passport-sheet__copy">
        <span class="chip chip--green">Verificado</span>
        <p class="passport-sheet__hint">Escanea para ver el historial completo del cultivo.</p>
        <span class="passport-sheet__code">${esc(crop.lot)}</span>
      </div>
    </div>
    <dl class="detail-list">
      ${rows
        .map(
          ([label, value]) => `<div class="detail-list__row">
            <dt>${esc(label)}</dt>
            <dd>${esc(value)}</dd>
          </div>`
        )
        .join("")}
    </dl>`,
    { sub: crop.name, className: "sheet--tall" }
  );
}

function buyersSheet(crop) {
  return sheetShell(
    "Compradores",
    `<p class="sheet-note">Precio de referencia: S/ ${crop.price.toFixed(2)} por kilo.</p>
    <div class="buyer-list">
      ${crop.buyers
        .map(
          (buyer) => `<button type="button" class="buyer-row" data-action="accept-offer" data-buyer="${esc(
            buyer.name
          )}">
            <span class="buyer-row__icon">${icon("store")}</span>
            <span class="buyer-row__body">
              <strong>${esc(buyer.name)}</strong>
              <span class="buyer-row__offer">Oferta: ${esc(buyer.offer)}</span>
              <span>${esc(buyer.meta)}</span>
            </span>
            <span class="buyer-row__accept">
              <span class="chip chip--green">${esc(buyer.tag)}</span>
              <span class="buyer-row__cta">Aceptar ${icon("arrowRight")}</span>
            </span>
          </button>${waButton("buyer", buyer.name, `WhatsApp con ${buyer.name}`)}`
        )
        .join("")}
    </div>
    <article class="transport-card">
      <span class="transport-card__icon">${icon("truck")}</span>
      <div>
        <strong>Transporte compartido</strong>
        <p>${esc(TRANSPORT)}</p>
      </div>
    </article>`,
    { sub: `${crop.name} · Compra directa`, className: "sheet--tall" }
  );
}

function collectiveSheet(opts = {}) {
  const purchase = COLLECTIVE_PURCHASE;
  const productId = opts.productId || purchase.products[0].id;
  const product = purchase.products.find((p) => p.id === productId) || purchase.products[0];
  const qty = Math.max(0, Math.min(purchase.total, Math.floor(Number(opts.qty) || 0)));
  const joined = Math.min(purchase.total, purchase.joinedBase + qty);
  const missing = Math.max(0, purchase.total - joined);
  const percent = Math.round((joined / purchase.total) * 100);
  const reached = joined >= purchase.total;
  const total = qty * product.price;

  return sheetShell(
    "Compra colectiva",
    `<div class="collective-head">
      <span class="collective-head__icon">${icon("users")}</span>
      <div class="collective-head__body">
        <span class="eyebrow">Sector Chupaca</span>
        <strong>${joined} de ${purchase.total} sacos</strong>
      </div>
      <span class="chip ${reached ? "chip--green" : ""}">${reached ? "Meta lista" : "15% ahorro"}</span>
    </div>
    <label class="sheet-field">
      <span class="sheet-label">Producto</span>
      <select class="sheet-select" data-collective-product>
        ${purchase.products
          .map((p) => `<option value="${p.id}" ${p.id === product.id ? "selected" : ""}>${esc(p.name)}</option>`)
          .join("")}
      </select>
    </label>
    <label class="sheet-field">
      <span class="sheet-label">Cantidad (sacos)</span>
      <input class="sheet-input" type="number" min="0" max="${purchase.total}" value="${qty}" data-collective-qty />
    </label>
    <div class="collective-progress" aria-label="${percent}% completado">
      <i style="width:${percent}%"></i>
    </div>
    <p class="collective-progress__label">
      <span>${joined} de ${purchase.total} sacos${reached ? " (¡Meta alcanzada!)" : ""}</span>
      <span>${reached ? "Grupo completo" : `Faltan ${missing} sacos`}</span>
    </p>
    <div class="contribution-card">
      <span>Tu parte</span>
      <strong>S/ ${total.toFixed(2)}</strong>
    </div>
    <button type="button" class="btn btn--primary" data-action="collective-pay" ${qty <= 0 ? "disabled" : ""}>
      ${icon("money")} Pagar mi parte
    </button>
    ${waButton("organizer", "compra-grupal", "Hablar con el organizador")}`,
    { sub: "Compra de semillas en grupo", className: "sheet--tall" }
  );
}
function transportSheet() {
  return sheetShell(
    "Transporte compartido",
    `<div class="route-card">
      <div class="route-card__places">
        <span class="route-place">
          <span class="route-place__dot"></span>
          <strong>Chupaca</strong>
          <span>Origen</span>
        </span>
        <span class="route-card__line">
          <span class="route-card__truck">${icon("truck")}</span>
        </span>
        <span class="route-place route-place--end">
          <span class="route-place__dot"></span>
          <strong>Lima</strong>
          <span>Destino</span>
        </span>
      </div>
      <p class="route-card__meta">${icon("clock")} Salida mañana · 5:00 a. m.</p>
    </div>
    <div class="saving-grid">
      <div class="saving-card">
        <span>Antes</span>
        <strong>S/ 0.25</strong>
        <small>por kilo</small>
      </div>
      <div class="saving-card saving-card--now">
        <span>Ahora</span>
        <strong>S/ 0.10</strong>
        <small>por kilo</small>
      </div>
    </div>
    <div class="saving-banner">
      ${icon("checkCircle")}
      <span><strong>Ahorras 60%</strong> en el flete de tu cosecha.</span>
    </div>
    <dl class="detail-list">
      <div class="detail-list__row"><dt>Punto de recojo</dt><dd>Chupaca · Mercado</dd></div>
      <div class="detail-list__row"><dt>Cupo</dt><dd>12 de 20 sacos</dd></div>
      <div class="detail-list__row"><dt>Llegada</dt><dd>Lima · mañana 9:00 a. m.</dd></div>
    </dl>
    <button type="button" class="btn btn--primary" data-action="reserve">
      ${icon("truck")} Reservar espacio
    </button>`,
    { sub: "Chupaca → Lima · mañana", className: "sheet--tall" }
  );
}

function settingsSheet(prefs = {}) {
  const lang = prefs.lang || "es";
  const font = prefs.font || "normal";
  const whatsapp = prefs.whatsapp !== false;

  return sheetShell(
    "Ajustes de inclusión",
    `<div class="settings-group">
      <p class="settings-label">${icon("globe")} Idioma</p>
      <div class="segmented" role="group" aria-label="Idioma">
        <button type="button" class="segment ${
          lang === "qu" ? "is-on" : ""
        }" data-action="set-lang" data-value="qu" aria-pressed="${lang === "qu"}">Quechua</button>
        <button type="button" class="segment ${
          lang === "es" ? "is-on" : ""
        }" data-action="set-lang" data-value="es" aria-pressed="${lang === "es"}">Español</button>
      </div>
    </div>
    <div class="settings-group">
      <p class="settings-label">${icon("type")} Tamaño de letra</p>
      <div class="segmented" role="group" aria-label="Tamaño de letra">
        <button type="button" class="segment ${
          font === "normal" ? "is-on" : ""
        }" data-action="set-font" data-value="normal" aria-pressed="${font === "normal"}">Normal</button>
        <button type="button" class="segment ${
          font === "large" ? "is-on" : ""
        }" data-action="set-font" data-value="large" aria-pressed="${font === "large"}">Grande</button>
      </div>
    </div>
    <button type="button" class="settings-row" data-action="toggle-whatsapp" aria-pressed="${whatsapp}">
      <span class="settings-row__icon">${icon("whatsapp")}</span>
      <span class="settings-row__body">
        <strong>Recibir alertas por WhatsApp</strong>
        <span>También sin abrir la aplicación.</span>
      </span>
      <span class="toggle ${whatsapp ? "is-on" : ""}" aria-hidden="true"></span>
    </button>
    <button type="button" class="btn btn--ghost settings-preview" data-action="whatsapp-preview">
      ${icon("whatsapp")} Ver ejemplo de alerta
    </button>
    <button type="button" class="btn btn--primary" data-action="close-sheet">Listo</button>`,
    { sub: "Idioma, letra y alertas a tu medida", className: "sheet--tall" }
  );
}

function whatsappChatBody({ inSheet = false } = {}) {
  return `<div class="wa ${inSheet ? "wa--sheet" : ""}" role="img" aria-label="Ejemplo de chat de WhatsApp con alerta de helada">
    <header class="wa__top">
      <span class="wa__back">${icon("arrowLeft")}</span>
      <span class="wa__avatar">${icon("sprout")}</span>
      <span class="wa__meta">
        <strong>Mantaro Integral</strong>
        <span>en línea · alerta automática</span>
      </span>
      <span class="wa__verified">${icon("checkCircle")}</span>
    </header>
    <div class="wa__chat">
      <span class="wa__date">Hoy, 5:00 p. m.</span>
      <div class="wa__bubble wa__bubble--bot">
        <span class="wa__bubble-title">${icon("alert")} Alerta de helada</span>
        <p>Esta noche bajará a <strong>-1 °C</strong> en Chupaca. Tu Papa Yungay está en riesgo.</p>
        <time>5:00 p. m.</time>
      </div>
      <div class="wa__bubble wa__bubble--bot wa__bubble--short">¿Qué quieres hacer?</div>
      <div class="wa__quick">
        <button type="button" data-action="wa-reply" data-reply="proteger">1. Cómo proteger</button>
        <button type="button" data-action="wa-reply" data-reply="ignorar">2. Ignorar</button>
      </div>
    </div>
    <div class="wa__input">
      <span class="wa__input-box">Escribe un mensaje</span>
      <span class="wa__mic">${icon("mic")}</span>
    </div>
  </div>`;
}

function whatsappMockup() {
  return `<div class="phone phone--whatsapp">
    <div class="phone__screen">
      ${statusBar()}
      ${whatsappChatBody()}
    </div>
  </div>`;
}

function whatsappSheet() {
  return sheetShell("WhatsApp", whatsappChatBody({ inSheet: true }), {
    sub: "Así llega la alerta al celular",
    className: "sheet--tall",
  });
}

function saleSheet(crop, buyerName) {
  const buyer = crop.buyers.find((item) => item.name === buyerName) || crop.buyers[0];

  return sheetShell(
    "Venta confirmada",
    `<div class="sale-hero">
      <span class="sale-hero__icon">${icon("checkCircle")}</span>
      <h3>¡Trato cerrado con ${esc(buyer.name)}!</h3>
      <p>${esc(crop.name)} · ${esc(buyer.offer)}</p>
    </div>
    <dl class="detail-list">
      <div class="detail-list__row"><dt>Precio acordado</dt><dd>${esc(buyer.offer)}</dd></div>
      <div class="detail-list__row"><dt>Transporte</dt><dd>S/ 0.10 por kilo</dd></div>
      <div class="detail-list__row"><dt>Entrega</dt><dd>${esc(buyer.meta)}</dd></div>
    </dl>
    ${waButton("sale", buyer.name, "Cerrar el trato por WhatsApp")}
    <button type="button" class="btn btn--primary" data-action="download-contract">
      ${icon("download")} Descargar contrato
    </button>
    <button type="button" class="btn btn--ghost sale-close" data-action="close-sheet">Volver al inicio</button>`,
    { sub: `${crop.name} · Compra directa`, className: "sheet--tall" }
  );
}

function eventSheet(crop, event) {
  if (!event) return "";

  const body =
    event.type === "alert"
      ? frostBody(crop)
      : `<div class="event-detail">
          ${
            event.thumb
              ? `<div class="event-photo">${potatoThumb()}</div>`
              : `<div class="event-detail__head">
                  <span class="event__icon">${icon(eventIconName(event.type))}</span>
                  <div>
                    <strong>${esc(event.text)}</strong>
                    <span>${esc(event.date)} · ${esc(crop.name)}</span>
                  </div>
                </div>`
          }
          ${
            event.fields
              ? `<dl class="detail-list">
                  ${event.fields
                    .map(
                      (field) => `<div class="detail-list__row">
                        <dt>${esc(field.label)}</dt>
                        <dd>${esc(field.value)}</dd>
                      </div>`
                    )
                    .join("")}
                </dl>`
              : `<p class="sheet-note">Foto guardada en el historial de ${esc(crop.name)}.</p>`
          }
          <button type="button" class="btn btn--primary" data-action="close-sheet">Cerrar</button>
        </div>`;

  return sheetShell(event.text, body, {
    sub: `${event.date} · ${crop.name}`,
    className: event.type === "alert" ? "" : "sheet--tall",
  });
}

function homeScreen(state = "normal", crops = CROPS, cropId) {
  const crop = getCrop(crops, cropId);
  const offline = state === "offline";
  let overlays = "";

  if (state === "success") overlays = successBanner();
  if (state === "saving") overlays = savingBanner();
  if (state === "error") overlays = errorBanner();
  if (state === "tip") overlays = frostSheet(crop);
  if (state === "register") overlays = registerSheet({ step: 2, cropId: crop.id, kind: "water" }, crops);
  if (state === "register3") overlays = registerSheet({ step: 3, cropId: crop.id, kind: "input" }, crops);
  if (state === "collective") overlays = collectiveSheet({ productId: "semillasPapa", qty: 5 });
  if (state === "settings") overlays = settingsSheet();

  return phoneShell(
    "home",
    homeMarkup({ crops, cropId: crop.id, offline }),
    overlays
  );
}

function loteScreen(state = "normal", crops = CROPS, cropId) {
  const crop = getCrop(crops, cropId);
  const offline = state === "offline";
  let overlays = "";

  if (state === "success") overlays = successBanner();
  if (state === "saving") overlays = savingBanner();
  if (state === "error") overlays = errorBanner();
  if (state === "alert") {
    overlays = eventSheet(crop, crop.events.find((event) => event.type === "alert"));
  }
  if (state === "event") {
    overlays = eventSheet(crop, crop.events.find((event) => event.type === "input") || crop.events[0]);
  }
  if (state === "transport") overlays = transportSheet();
  if (state === "buyers") overlays = buyersSheet(crop);

  return phoneShell(
    "lote",
    loteMarkup({ crops, cropId: crop.id, offline }),
    overlays
  );
}

function venderScreen(state = "normal", crops = CROPS, cropId) {
  const crop = getCrop(crops, cropId);
  const offline = state === "offline";
  let overlays = "";

  if (state === "success") overlays = successBanner();
  if (state === "saving") overlays = savingBanner();
  if (state === "error") overlays = errorBanner();
  if (state === "passport") overlays = passportSheet(crop);
  if (state === "buyers") overlays = buyersSheet(crop);
  if (state === "transport") overlays = transportSheet();
  if (state === "sale") overlays = saleSheet(crop, crop.buyers[0].name);

  return phoneShell(
    "vender",
    venderMarkup({ crops, cropId: crop.id, offline }),
    overlays
  );
}

function renderScreen(screen, state = "normal", crops = CROPS, cropId) {
  if (screen === "home") return homeScreen(state, crops, cropId);
  if (screen === "lote") return loteScreen(state, crops, cropId);
  if (screen === "vender") return venderScreen(state, crops, cropId);
  if (screen === "whatsapp") return whatsappMockup();
  return "";
}

const demo = {
  root: null,
  tab: "home",
  cropId: "yungay",
  crops: cloneCrops(),
  offline: false,
  error: false,
  sheet: null,
  flash: null,
  busy: false,
  timers: [],
  prefs: { lang: "es", font: "normal", whatsapp: true },
};

/* =========================================================
   AGREGADO · Registro inicial, Mis compras y seguimiento
   (no cambia los flujos existentes; solo se engancha a ellos)
   ========================================================= */

Object.assign(ICONS, {
  bell:
    '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  package:
    '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  user:
    '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
});

const OB_STEPS = ["Tu cuenta", "Tu terreno", "Tamaño y riego", "Tus cultivos", "Confirmar"];
const OB_TITLES = [
  "Crea tu cuenta",
  "¿Dónde está tu terreno?",
  "¿Qué tan grande es?",
  "¿Qué vas a sembrar?",
  "Revisa y confirma",
];
const OB_PROVINCES = ["Huancayo", "Chupaca", "Concepción", "Jauja", "Junín", "Tarma"];
const OB_UNITS = [
  { value: "ha", label: "Hectáreas" },
  { value: "topo", label: "Topos" },
  { value: "m2", label: "m²" },
];
const OB_IRRIGATION = ["Por gravedad", "Por aspersión", "Por goteo", "Solo lluvia (secano)"];
const OB_TENURE = ["Propio", "Alquilado", "Comunal", "Familiar"];
const OB_CROPS = [
  { id: "yungay", name: "Papa Yungay", icon: "sprout" },
  { id: "canchan", name: "Papa Canchán", icon: "sprout" },
  { id: "maiz", name: "Maíz", icon: "wheat" },
  { id: "haba", name: "Haba", icon: "leaf" },
  { id: "cebada", name: "Cebada", icon: "wheat" },
  { id: "quinua", name: "Quinua", icon: "wheat" },
  { id: "olluco", name: "Olluco", icon: "sprout" },
  { id: "arveja", name: "Arveja", icon: "leaf" },
];
const OB_PRICE = { haba: 1.8, cebada: 1.1, quinua: 4.5, olluco: 2.2, arveja: 2.6 };
const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const MONTHS_LONG = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

/* Pasos del seguimiento de una compra en grupo (cada paso genera una notificación). */
const ORDER_STEPS = [
  { id: "paid", label: "Pago confirmado", desc: "Recibimos tu pago.", when: "Hoy, 9:41 a. m.", short: "Pago confirmado" },
  { id: "group", label: "Grupo completo", desc: "El grupo llegó a su meta de sacos.", when: "Mañana, 8:00 a. m.", short: "Grupo completo" },
  { id: "prep", label: "Pedido en preparación", desc: "Tu proveedor arma el pedido.", when: "Lun 7 dic, 10:00 a. m.", short: "En preparación" },
  { id: "ship", label: "En camino", desc: "El camión salió hacia tu zona.", when: "Mar 8 dic, 7:00 a. m.", short: "En camino" },
  { id: "ready", label: "Listo para recoger", desc: "Ya puedes recogerlo en tu punto de entrega.", when: "Mié 9 dic, 9:00 a. m.", short: "Listo para recoger" },
  { id: "done", label: "Entregado", desc: "Recibiste tu pedido. ¡Buena siembra!", when: "Mié 9 dic, 11:30 a. m.", short: "Entregado" },
];

/* "Base de datos" del demo, con la forma de las tablas que tendría el backend.
   Se puede revisar desde la consola: console.table(MantaroDB.orders) */
demo.db = { users: [], plots: [], plot_crops: [], orders: [], order_events: [], notifications: [] };
window.MantaroDB = demo.db;

function freshOnboard() {
  return {
    step: 0,
    errors: {},
    failed: false,
    renderedStep: -1,
    data: {
      fullName: "",
      dni: "",
      phone: "",
      pin: "",
      department: "Junín",
      province: "Chupaca",
      district: "",
      sector: "",
      reference: "",
      gps: false,
      areaValue: "",
      unit: "ha",
      irrigation: "Por gravedad",
      tenure: "Propio",
      crops: ["yungay"],
      sowStatus: "sown",
      sowDate: "2026-10-15",
      whatsapp: true,
      terms: false,
    },
  };
}

Object.assign(demo, {
  stage: "onboarding",
  profile: null,
  onboard: freshOnboard(),
  orderTimers: {},
});

function resetExtra() {
  Object.values(demo.orderTimers).forEach((timer) => window.clearTimeout(timer));
  demo.orderTimers = {};
  Object.keys(demo.db).forEach((table) => {
    demo.db[table].length = 0;
  });
  seedTransports();
  seedGroups();
  seedAlerts();
  window.clearTimeout(demo.pushTimer);
  demo.stage = "onboarding";
  demo.profile = null;
  demo.onboard = freshOnboard();
  WEATHER.place = "Chupaca";
}

/* ---------- utilidades ---------- */

function pad(number, size = 4) {
  return String(number).padStart(size, "0");
}

function fmtShortDate(iso) {
  const [, month, day] = String(iso || "").split("-");
  if (!month || !day) return "hoy";
  return `${Number(day)} ${MONTHS[Number(month) - 1]}`;
}

function fmtArea(value, unit) {
  const rounded = Number(value.toFixed(2));
  if (unit === "ha") return `${rounded} ha`;
  if (unit === "topo") return `${rounded} ${rounded === 1 ? "topo" : "topos"}`;
  return `${Math.round(value)} m²`;
}

function areaToHa(value, unit) {
  if (unit === "ha") return value;
  if (unit === "topo") return value * 0.3; // 1 topo ≈ 0.3 ha (aproximado)
  return value / 10000;
}

function harvestEstimate(iso) {
  const [year, month] = String(iso || "").split("-").map(Number);
  if (!year || !month) return "Por definir";
  const index = (month - 1 + 5) % 12;
  const harvestYear = year + Math.floor((month - 1 + 5) / 12);
  return `${MONTHS_LONG[index]} ${harvestYear}`;
}

function firstNameOf(fullName) {
  const word = String(fullName || "").trim().split(/\s+/)[0] || "";
  return word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : "";
}

/* ---------- pantallas de registro ---------- */

function obField(key, label, { type = "text", placeholder = "", inputmode = "", maxlength = "", hint = "" } = {}) {
  const ob = demo.onboard;
  const error = ob.errors[key];
  return `<label class="field ob-field ${error ? "has-error" : ""}">
    <span>${esc(label)}</span>
    <input type="${type}" data-ob="${key}" value="${esc(ob.data[key])}" placeholder="${esc(placeholder)}"
      ${inputmode ? `inputmode="${inputmode}"` : ""} ${maxlength ? `maxlength="${maxlength}"` : ""} autocomplete="off" />
    ${error ? `<em class="ob-error">${esc(error)}</em>` : hint ? `<em class="ob-hint">${esc(hint)}</em>` : ""}
  </label>`;
}

function obSelect(key, label, options, { hint = "" } = {}) {
  const ob = demo.onboard;
  const error = ob.errors[key];
  return `<label class="field ob-field ${error ? "has-error" : ""}">
    <span>${esc(label)}</span>
    <select class="sheet-select" data-ob="${key}">
      ${options
        .map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const text = typeof option === "string" ? option : option.label;
          return `<option value="${esc(value)}" ${ob.data[key] === value ? "selected" : ""}>${esc(text)}</option>`;
        })
        .join("")}
    </select>
    ${error ? `<em class="ob-error">${esc(error)}</em>` : hint ? `<em class="ob-hint">${esc(hint)}</em>` : ""}
  </label>`;
}

function obWelcome() {
  return `<div class="ob ob--welcome">
    <div class="ob__scroll">
      <span class="ob-hero__mark">${icon("sprout")}</span>
      <h1 class="ob-hero__title">Mantaro Integral</h1>
      <p class="ob-hero__sub">Tu chacra, tus ventas y tus compras en un solo lugar.</p>
      <ul class="ob-points">
        <li><span>${icon("sprout")}</span> Registra lo que siembras y cómo va tu cultivo</li>
        <li><span>${icon("qr")}</span> Vende con tu pasaporte digital</li>
        <li><span>${icon("users")}</span> Compra en grupo y recibe avisos de tu pedido</li>
      </ul>
    </div>
    <div class="ob__foot ob__foot--stack">
      <button type="button" class="btn btn--primary" data-action="ob-start">${icon("user")} Crear mi cuenta</button>
      <button type="button" class="btn btn--ghost" data-action="ob-sample">Entrar con datos de ejemplo</button>
    </div>
  </div>`;
}

function obStepBody(step) {
  const ob = demo.onboard;
  const d = ob.data;

  if (step === 1) {
    return `${obField("fullName", "Nombre y apellido", { placeholder: "Ej. Juan Quispe Huamán" })}
      ${obField("dni", "DNI", { inputmode: "numeric", maxlength: 8, placeholder: "8 números", hint: "Lo usamos para tus contratos y para recoger pedidos." })}
      ${obField("phone", "Celular (WhatsApp)", { inputmode: "numeric", maxlength: 9, placeholder: "9 números, empieza con 9", hint: "Aquí te avisaremos de tus pedidos y de las heladas." })}
      ${obField("pin", "Crea un PIN de 4 números", { type: "password", inputmode: "numeric", maxlength: 4, placeholder: "••••", hint: "Con este PIN entrarás a la app." })}`;
  }

  if (step === 2) {
    return `${obSelect("department", "Departamento", ["Junín"])}
      ${obSelect("province", "Provincia", OB_PROVINCES)}
      ${obField("district", "Distrito", { placeholder: "Ej. San Jerónimo de Tunán" })}
      ${obField("sector", "Comunidad o sector", { placeholder: "Ej. Anexo de Pucará" })}
      ${obField("reference", "Referencia (opcional)", { placeholder: "Ej. Al costado de la capilla" })}
      <button type="button" class="btn btn--ghost ob-gps ${d.gps ? "is-on" : ""}" data-action="ob-gps">
        ${icon(d.gps ? "checkCircle" : "mapPin")} ${d.gps ? "Ubicación del terreno marcada" : "Marcar mi terreno con GPS"}
      </button>
      <p class="ob-hint ob-hint--block">Opcional. Sirve para avisarte del clima y las heladas de tu chacra.</p>`;
  }

  if (step === 3) {
    return `<div class="ob-pair">
        ${obField("areaValue", "Tamaño del terreno", { inputmode: "decimal", placeholder: "Ej. 1.5" })}
        ${obSelect("unit", "Medida", OB_UNITS)}
      </div>
      <p class="ob-hint ob-hint--block">1 topo equivale a unos 0.3 ha (aproximado).</p>
      ${obSelect("irrigation", "¿Cómo riegas?", OB_IRRIGATION)}
      ${obSelect("tenure", "El terreno es", OB_TENURE)}`;
  }

  if (step === 4) {
    const error = ob.errors.crops;
    const sown = d.sowStatus === "sown";
    return `<div class="ob-block">
        <span class="ob-block__label">Elige uno o más cultivos</span>
        <div class="ob-chips" role="group" aria-label="Cultivos">
          ${OB_CROPS.map((crop) => {
            const on = d.crops.includes(crop.id);
            return `<button type="button" class="ob-chip ${on ? "is-on" : ""}" data-action="ob-crop" data-crop="${crop.id}" aria-pressed="${on}">
              ${icon(on ? "check" : crop.icon)}<span>${esc(crop.name)}</span>
            </button>`;
          }).join("")}
        </div>
        ${error ? `<em class="ob-error">${esc(error)}</em>` : `<em class="ob-hint">Repartiremos tu terreno en partes iguales entre los cultivos. Luego podrás ajustarlo.</em>`}
      </div>
      ${obSelect("sowStatus", "¿Ya sembraste?", [
        { value: "sown", label: "Sí, ya sembré" },
        { value: "planned", label: "Todavía no, voy a sembrar" },
      ])}
      ${obField("sowDate", sown ? "¿Cuándo sembraste?" : "¿Cuándo piensas sembrar?", { type: "date" })}`;
  }

  const crops = d.crops.map((id) => OB_CROPS.find((crop) => crop.id === id)?.name).filter(Boolean).join(", ");
  const rows = [
    ["Nombre", d.fullName.trim()],
    ["Celular", d.phone],
    ["Ubicación", `${d.district.trim()}, ${d.province}`],
    ["Sector", d.sector.trim()],
    ["Terreno", `${d.areaValue} ${d.unit === "m2" ? "m²" : d.unit === "topo" ? "topos" : "ha"} · ${d.irrigation}`],
    ["Cultivos", crops],
    [d.sowStatus === "sown" ? "Sembrado" : "Siembra prevista", fmtShortDate(d.sowDate)],
  ];
  return `<dl class="detail-list">
      ${rows
        .map(([label, value]) => `<div class="detail-list__row"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)
        .join("")}
    </dl>
    <div class="ob-block">
      <span class="ob-block__label">¿Cómo quieres recibir avisos?</span>
      <label class="ob-check is-locked">
        <input type="checkbox" checked disabled />
        <span class="ob-check__box">${icon("check")}</span>
        <span class="ob-check__text"><strong>Avisos en la app</strong><small>Siempre activos.</small></span>
      </label>
      <label class="ob-check">
        <input type="checkbox" data-ob="whatsapp" ${d.whatsapp ? "checked" : ""} />
        <span class="ob-check__box">${icon("check")}</span>
        <span class="ob-check__text"><strong>Avisos por WhatsApp</strong><small>Estado de tus pedidos y alertas de helada.</small></span>
      </label>
      <label class="ob-check ${ob.errors.terms ? "has-error" : ""}">
        <input type="checkbox" data-ob="terms" ${d.terms ? "checked" : ""} />
        <span class="ob-check__box">${icon("check")}</span>
        <span class="ob-check__text"><strong>Acepto el uso de mis datos</strong><small>Para el registro de mi chacra, mis ventas y el seguimiento de mis compras.</small></span>
      </label>
      ${ob.errors.terms ? `<em class="ob-error">${esc(ob.errors.terms)}</em>` : ""}
    </div>`;
}

function obErrorBanner() {
  return `<div class="app-banner app-banner--error" role="alert">
    <span class="app-banner__icon">${icon("alertCircle")}</span>
    <span class="app-banner__body">
      <strong>No se pudo crear tu cuenta</strong>
      <span>Revisa tu conexión e intenta de nuevo.</span>
    </span>
    <button type="button" class="retry-mini" data-action="ob-retry">${icon("refresh")} Reintentar</button>
  </div>`;
}

function obForm() {
  const ob = demo.onboard;
  const step = ob.step;
  const last = step === OB_STEPS.length;
  return `<div class="ob">
    <div class="ob__top">
      <div class="ob__bars" aria-hidden="true">
        ${OB_STEPS.map((_, index) => `<span class="${index < step ? "is-on" : ""}"></span>`).join("")}
      </div>
      <p class="ob__label">Paso ${step} de ${OB_STEPS.length} · ${esc(OB_STEPS[step - 1])}</p>
      <h1 class="ob__title">${esc(OB_TITLES[step - 1])}</h1>
    </div>
    <div class="ob__scroll">
      ${demo.offline ? offlineStrip() : ""}
      ${obStepBody(step)}
    </div>
    <div class="ob__foot">
      <button type="button" class="btn btn--ghost ob__back" data-action="ob-back">${icon("arrowLeft")} Atrás</button>
      <button type="button" class="btn btn--primary" data-action="${last ? "ob-finish" : "ob-next"}">
        ${last ? `${icon("checkCircle")} Crear mi cuenta` : `Continuar ${icon("arrowRight")}`}
      </button>
    </div>
  </div>`;
}

function renderOnboarding() {
  const ob = demo.onboard;
  const previous = demo.root.querySelector(".ob__scroll");
  const scrollTop = previous && ob.renderedStep === ob.step ? previous.scrollTop : 0;

  let overlays = "";
  if (demo.flash?.type === "saving") overlays += savingBanner();
  if (ob.failed && demo.flash?.type !== "saving") overlays += obErrorBanner();

  demo.root.innerHTML = `<div class="phone"><div class="phone__screen">
    ${statusBar()}
    ${ob.step === 0 ? obWelcome() : obForm()}
    ${overlays}
  </div></div>`;

  const phone = demo.root.querySelector(".phone");
  phone?.classList.toggle("phone--large-type", demo.prefs.font === "large");
  const scroller = demo.root.querySelector(".ob__scroll");
  if (scroller) scroller.scrollTop = scrollTop;
  ob.renderedStep = ob.step;

  updateDemoControls();
  const status = document.getElementById("demo-status");
  if (status) {
    status.textContent = `Ahora: ${
      ob.step === 0 ? "Bienvenida" : `Registro · Paso ${ob.step} de ${OB_STEPS.length}`
    } · ${demo.offline ? "Sin conexión" : "Con señal"}${demo.error ? " · Error" : ""}`;
  }
}

/* ---------- validación y alta de la cuenta ---------- */

function validateOnboardStep(step) {
  const d = demo.onboard.data;
  const errors = {};

  if (step === 1) {
    if (d.fullName.trim().split(/\s+/).filter(Boolean).length < 2) errors.fullName = "Escribe tu nombre y tu apellido.";
    if (!/^\d{8}$/.test(d.dni)) errors.dni = "El DNI tiene 8 números.";
    if (!/^9\d{8}$/.test(d.phone)) errors.phone = "El celular tiene 9 números y empieza con 9.";
    if (!/^\d{4}$/.test(d.pin)) errors.pin = "El PIN tiene 4 números.";
  }
  if (step === 2) {
    if (!d.district.trim()) errors.district = "Escribe el distrito.";
    if (!d.sector.trim()) errors.sector = "Escribe tu comunidad o sector.";
  }
  if (step === 3) {
    const area = Number(String(d.areaValue).replace(",", "."));
    if (!area || area <= 0) errors.areaValue = "Escribe un tamaño mayor a 0.";
    else if (area > 100000) errors.areaValue = "Revisa el número.";
  }
  if (step === 4) {
    if (!d.crops.length) errors.crops = "Elige al menos un cultivo.";
    if (!d.sowDate) errors.sowDate = "Elige una fecha.";
  }
  if (step === 5) {
    if (!d.terms) errors.terms = "Necesitamos tu permiso para continuar.";
  }
  return errors;
}

function cropLotCode(cropName, seq) {
  const base = cropName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(" ")[0].slice(0, 4).toUpperCase();
  return `${base}-2026-${pad(seq, 3)}`;
}

function buildRegisteredCrops(d, plot) {
  const templates = cloneCrops();
  const count = d.crops.length;
  const perCrop = plot.area_value / count;
  const sown = d.sowStatus === "sown";

  return d.crops.map((id, index) => {
    const def = OB_CROPS.find((crop) => crop.id === id);
    const template = templates.find((crop) => crop.id === id);
    const area = fmtArea(perCrop, plot.area_unit);
    const price = template ? template.price : OB_PRICE[id] || 1.5;
    const eventFields = [
      { label: "Área", value: area },
      { label: "Ubicación", value: `${plot.district} · ${plot.sector}` },
    ];

    const crop = template
      ? { ...template }
      : {
          id,
          name: def.name,
          icon: def.icon,
          price,
          previousPrice: Number((price * 0.97).toFixed(2)),
          trend: "up",
          series: [0.92, 0.93, 0.95, 0.94, 0.97, 0.98, 1].map((f) => Number((price * f).toFixed(2))),
          updated: "Actualizado hoy, 6:00 a. m.",
          stored: "Guardado el 4 dic, 6:00 p. m.",
          buyers: [
            { name: "Mercado Mayorista", offer: `S/ ${(price + 0.05).toFixed(2)} x kilo`, meta: "El Tambo · Pago al día", tag: "Mejor oferta" },
            { name: "Restaurante El Huerto", offer: `S/ ${Math.max(0.1, price - 0.03).toFixed(2)} x kilo`, meta: `${plot.district} · Recoge en chacra`, tag: "Cerca" },
          ],
        };

    return {
      ...crop,
      status: sown ? "En cultivo" : "Por sembrar",
      planted: fmtShortDate(d.sowDate),
      area,
      location: plot.district,
      lot: cropLotCode(def.name, index + 1),
      passport: {
        harvest: harvestEstimate(d.sowDate),
        inputs: "Sin insumos registrados",
        alerts: "Sin alertas activas",
      },
      events: [
        {
          id: `${id}-registro`,
          type: "sow",
          date: "Hoy",
          text: sown ? `Registraste tu ${def.name.toLowerCase()}` : `Registraste tu lote de ${def.name.toLowerCase()}`,
          fields: eventFields,
        },
      ],
    };
  });
}

function registerAccount(data, { sample = false } = {}) {
  const db = demo.db;
  const userId = `usr_${pad(db.users.length + 1)}`;
  const plotId = `plt_${pad(db.plots.length + 1)}`;
  const area = Number(String(data.areaValue).replace(",", "."));

  db.users.push({
    id: userId,
    full_name: data.fullName.trim(),
    dni: data.dni,
    phone: data.phone,
    pin_set: true, // el PIN real se guardaría como hash en el servidor
    notify_app: true,
    notify_whatsapp: !!data.whatsapp,
    accepted_terms: !!data.terms,
    is_sample: sample,
    sync_status: demo.offline ? "pendiente" : "sincronizado",
    created_at: "2026-12-05",
  });

  const plot = {
    id: plotId,
    user_id: userId,
    department: data.department,
    province: data.province,
    district: data.district.trim(),
    sector: data.sector.trim(),
    reference: data.reference.trim(),
    latitude: data.gps ? -12.064 : null,
    longitude: data.gps ? -75.286 : null,
    area_value: area,
    area_unit: data.unit,
    area_ha: Number(areaToHa(area, data.unit).toFixed(3)),
    irrigation: data.irrigation,
    tenure: data.tenure,
  };
  db.plots.push(plot);

  data.crops.forEach((cropId) => {
    db.plot_crops.push({
      plot_id: plotId,
      crop_id: cropId,
      crop_name: OB_CROPS.find((crop) => crop.id === cropId)?.name || cropId,
      sowing_status: data.sowStatus === "sown" ? "sembrado" : "por_sembrar",
      sowing_date: data.sowDate,
    });
  });

  demo.profile = {
    userId,
    plotId,
    fullName: data.fullName.trim(),
    firstName: firstNameOf(data.fullName),
    dni: data.dni,
    phone: data.phone,
    district: plot.district,
    sector: plot.sector,
    province: plot.province,
  };

  demo.prefs.whatsapp = !!data.whatsapp;
  WEATHER.place = plot.district;
  demo.crops = buildRegisteredCrops(data, plot);
  demo.cropId = demo.crops[0].id;
  demo.tab = "home";
  demo.sheet = null;
  demo.stage = "app";
  scheduleAutoAlert();
  if (window.Push) window.Push.onAppReady();
}

function scheduleAutoAlert() {
  window.clearTimeout(demo.orderTimers.autoAlert);
  demo.orderTimers.autoAlert = window.setTimeout(() => {
    if (demo.stage === "app") simulateEvent("buyer");
  }, 30000);
}

function enterWithSample() {
  const data = {
    ...freshOnboard().data,
    fullName: "Juan Quispe",
    dni: "00000000",
    phone: "900000000",
    district: "Chupaca",
    sector: "Sector Chupaca",
    areaValue: "2",
    terms: true,
    crops: ["yungay", "canchan", "maiz"],
  };
  registerAccount(data, { sample: true });
  demo.crops = cloneCrops(); // el ejemplo conserva los cultivos y datos originales del demo
  demo.cropId = demo.crops[0].id;
  demo.onboard = freshOnboard();
  renderDemo();
}

function finishOnboarding() {
  if (demo.busy) return;
  const ob = demo.onboard;

  if (demo.error) {
    ob.failed = true;
    renderDemo();
    return;
  }

  ob.failed = false;
  demo.busy = true;
  demo.flash = { type: "saving" };
  renderDemo();

  window.setTimeout(() => {
    registerAccount(ob.data);
    const name = demo.profile.firstName;
    demo.onboard = freshOnboard();
    demo.busy = false;
    demo.flash = {
      type: "note",
      title: `¡Bienvenido, ${name}!`,
      sub: demo.offline ? "Cuenta guardada en tu celular. Se enviará con señal." : "Tu cuenta y tu terreno ya están registrados.",
      iconName: "checkCircle",
    };
    renderDemo();
    window.setTimeout(() => {
      if (demo.flash?.type === "note") {
        demo.flash = null;
        renderDemo();
      }
    }, 2600);
  }, 900);
}

function onboardAction(action, button) {
  const ob = demo.onboard;

  if (action === "ob-start") {
    ob.step = 1;
  } else if (action === "ob-sample") {
    enterWithSample();
    return;
  } else if (action === "ob-back") {
    ob.errors = {};
    ob.step = Math.max(0, ob.step - 1);
  } else if (action === "ob-next") {
    const errors = validateOnboardStep(ob.step);
    ob.errors = errors;
    if (!Object.keys(errors).length) ob.step += 1;
  } else if (action === "ob-crop") {
    const id = button.dataset.crop;
    ob.data.crops = ob.data.crops.includes(id) ? ob.data.crops.filter((item) => item !== id) : [...ob.data.crops, id];
    delete ob.errors.crops;
  } else if (action === "ob-gps") {
    ob.data.gps = !ob.data.gps;
  } else if (action === "ob-finish") {
    const errors = validateOnboardStep(ob.step);
    ob.errors = errors;
    if (Object.keys(errors).length) {
      renderDemo();
      return;
    }
    finishOnboarding();
    return;
  } else if (action === "ob-retry") {
    demo.error = false;
    ob.failed = false;
    finishOnboarding();
    return;
  }

  renderDemo();
}

function bindOnboarding(root) {
  bindTransport(root);
  root.addEventListener("input", (event) => {
    const field = event.target.closest("[data-ob]");
    if (!field || demo.stage === "app" || field.type === "checkbox") return;
    const key = field.dataset.ob;
    let value = field.value;
    if (key === "dni" || key === "phone" || key === "pin") {
      value = value.replace(/\D/g, "");
      if (field.value !== value) field.value = value;
    }
    demo.onboard.data[key] = value;
  });

  root.addEventListener("change", (event) => {
    const field = event.target.closest("[data-ob]");
    if (!field || demo.stage === "app") return;
    const key = field.dataset.ob;
    demo.onboard.data[key] = field.type === "checkbox" ? field.checked : field.value;
    if (key === "terms" && field.checked) delete demo.onboard.errors.terms;
    if (key === "sowStatus") renderDemo();
  });
}

/* ---------- Mis compras: historial, detalle y seguimiento ---------- */

function findOrder(id) {
  return demo.db.orders.find((order) => order.id === id);
}

function unreadCount() {
  return demo.db.notifications.filter((item) => item.order_id && !item.read).length;
}

function ordersCard() {
  if (!demo.root || demo.stage !== "app") return "";
  const orders = demo.db.orders;
  const last = orders[orders.length - 1];
  const unread = unreadCount();
  const sub = last
    ? `${last.id} · ${last.status === "cancelado" ? "Cancelado" : ORDER_STEPS[last.step].short}`
    : "Aquí verás el historial y el seguimiento de tus compras";

  return `<button type="button" class="group-card ord-card" data-action="orders">
    <span class="group-card__icon">${icon("package")}</span>
    <span class="group-card__body">
      <strong>Mis compras</strong>
      <span>${esc(sub)}</span>
    </span>
    ${unread ? `<span class="ord-badge" aria-label="${unread} avisos nuevos">${unread}</span>` : ""}
    <span class="group-card__chev">${icon("chevronRight")}</span>
  </button>`;
}

function orderChip(order) {
  if (order.status === "cancelado") return `<span class="chip chip--red">Cancelado · reembolso</span>`;
  const step = ORDER_STEPS[order.step];
  const tone = order.step >= 4 ? "chip--green" : "chip--amber";
  return `<span class="chip ${tone}">${esc(step.short)}</span>`;
}

function orderRow(order) {
  const unread = demo.db.notifications.filter((item) => item.order_id === order.id && !item.read).length;
  return `<button type="button" class="ord-row" data-action="order-open" data-order="${esc(order.id)}">
    <span class="icon-tile">${icon("package")}</span>
    <span class="ord-row__body">
      <strong>${esc(order.product_name)} · ${order.qty} ${order.qty === 1 ? "saco" : "sacos"}</strong>
      <span class="ord-row__meta">${esc(order.id)} · S/ ${order.total.toFixed(2)}</span>
      ${orderChip(order)}
    </span>
    ${unread ? `<span class="ord-badge">${unread}</span>` : ""}
    <span class="sheet-option__chevron">${icon("chevronRight")}</span>
  </button>`;
}

function ordersSheet() {
  const orders = demo.db.orders.slice().reverse();
  const body = orders.length
    ? `<p class="sheet-note">Toca una compra para ver su seguimiento.</p>
       <div class="ord-list">${orders.map(orderRow).join("")}</div>`
    : `<div class="ord-empty">
         <span class="ord-empty__icon">${icon("package")}</span>
         <strong>Aún no tienes compras</strong>
         <p>Cuando pagues tu parte de una compra en grupo, aquí verás el seguimiento paso a paso.</p>
         <button type="button" class="btn btn--primary" data-action="orders-group">${icon("users")} Ir a la compra en grupo</button>
       </div>`;

  return sheetShell("Mis compras", body, { sub: "Historial y seguimiento", className: "sheet--tall" });
}

function orderTimeline(order) {
  const events = demo.db.order_events.filter((item) => item.order_id === order.id);
  return `<ol class="ord-steps">
    ${ORDER_STEPS.map((step, index) => {
      const done = index <= order.step;
      const current = index === order.step;
      const event = events.find((item) => item.step === index);
      return `<li class="ord-step ${done ? "is-done" : ""} ${current ? "is-current" : ""}">
        <span class="ord-step__dot">${done ? icon("check") : ""}</span>
        <span class="ord-step__body">
          <strong>${esc(step.label)}</strong>
          <span>${esc(step.desc)}</span>
          <em>${done ? esc(event?.at || step.when) : `Previsto: ${esc(step.when)}`}</em>
        </span>
      </li>`;
    }).join("")}
  </ol>`;
}

function orderNotifications(order) {
  const list = demo.db.notifications.filter((item) => item.order_id === order.id).slice().reverse();
  return `<ul class="ord-notifs">
    ${list
      .map(
        (item) => `<li>
          <span class="ord-notifs__icon">${icon("bell")}</span>
          <span class="ord-notifs__body">
            <strong>${esc(item.title)}</strong>
            <span>${esc(item.body)}</span>
            <em>${esc(item.sent_at)} · ${item.channels.map((c) => (c === "whatsapp" ? "WhatsApp" : "App")).join(" y ")}</em>
          </span>
        </li>`
      )
      .join("")}
  </ul>`;
}

function orderSheet(id) {
  const order = findOrder(id);
  if (!order) return "";

  if (!demo.offline && order.sync === "pendiente") order.sync = "sincronizado";
  demo.db.notifications.forEach((item) => {
    if (item.order_id === order.id) item.read = true;
  });

  const rows = [
    ["N.º de pedido", order.id],
    ["Producto", order.product_name],
    ["Cantidad", `${order.qty} ${order.qty === 1 ? "saco" : "sacos"}`],
    ["Precio por saco", `S/ ${order.unit_price.toFixed(2)}`],
    ["Total pagado", `S/ ${order.total.toFixed(2)}`],
    ["Compra en grupo", order.group_name],
    ["Punto de entrega", order.delivery_point],
    ["Fecha de compra", order.created_label],
    ["Estado en la nube", order.sync === "pendiente" ? "Pendiente de envío" : "Sincronizado"],
  ];
  const cancelled = order.status === "cancelado";
  const blocked = orderBlocked(order);
  if (cancelled) {
    rows.push(["Reembolso", `S/ ${order.total.toFixed(2)}`], ["Motivo", order.cancel_reason || "Compra cancelada"]);
  }
  const finished = order.step >= ORDER_STEPS.length - 1;
  const orderGroup = order.group_id && findGroup(order.group_id);
  const ownGroup = !!(orderGroup && orderGroup.organizer_user_id);

  return sheetShell(
    "Seguimiento",
    `<div class="ord-hero">
      <span class="ord-hero__icon">${icon(cancelled ? "close" : finished ? "checkCircle" : "package")}</span>
      <div>
        <strong>${esc(order.product_name)} · ${order.qty} ${order.qty === 1 ? "saco" : "sacos"}</strong>
        ${orderChip(order)}
      </div>
    </div>
    ${cancelled ? `<div class="saving-banner saving-banner--bad">${icon("alertCircle")}<span><strong>Compra cancelada.</strong> ${esc(order.cancel_reason || "")}. Te devolvemos S/ ${order.total.toFixed(2)}.</span></div>` : ""}
    ${blocked && !cancelled ? `<div class="saving-banner">${icon("users")}<span><strong>Esperando al grupo.</strong> Tu pedido sigue cuando se junte la meta de ${orderGroup.goal} sacos.</span></div>` : ""}
    <h3 class="ord-h">Paso a paso</h3>
    ${orderTimeline(order)}
    <h3 class="ord-h">Avisos que recibiste</h3>
    ${orderNotifications(order)}
    <h3 class="ord-h">Detalles de la compra</h3>
    <dl class="detail-list">
      ${rows.map(([label, value]) => `<div class="detail-list__row"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}
    </dl>
    ${
      finished || cancelled
        ? ""
        : `<button type="button" class="btn btn--ghost ord-next" data-action="order-next">${icon("refresh")} ${blocked ? "Simular que el grupo llegó a la meta" : "Simular siguiente aviso"}</button>
           <p class="sheet-note ord-demo-note">Solo para el demo: en la app real el estado cambia solo y te llega el aviso.</p>`
    }
    ${ownGroup ? "" : waButton("organizer", order.id, "Hablar con el organizador")}
    <button type="button" class="btn btn--primary ord-all" data-action="orders">${icon("package")} Ver todas mis compras</button>`,
    { sub: order.id, className: "sheet--tall" }
  );
}

/* Aviso de WhatsApp que manda quien inició la compra cuando se llega a la meta: hay que pagar. */
function groupDoneText(order) {
  const g = order.group_id ? findGroup(order.group_id) : null;
  const rule = ruleFor("group_done");
  if (!g || (rule && !rule.enabled)) return null;
  if (g.organizer_user_id && g.organizer_user_id === order.user_id) return null; // el organizador no se avisa a sí mismo
  return [
    "¡El grupo llegó a la meta!",
    `${firstNameOf(g.organizer_name)} te avisa por WhatsApp: ya se juntaron los ${g.goal} sacos. Paga S/ ${order.total.toFixed(2)} para confirmar tu pedido ${order.id}.`,
  ];
}

function pushOrderEvent(order, stepIndex) {
  const step = ORDER_STEPS[stepIndex];
  const db = demo.db;
  const at = step.when;
  const texts = [
    [
      "Pago confirmado",
      `Recibimos S/ ${order.total.toFixed(2)} por ${order.qty} ${order.qty === 1 ? "saco" : "sacos"} de ${order.product_name}. Tu pedido es ${order.id}.`,
    ],
    groupDoneText(order) || ["¡El grupo llegó a la meta!", "Ya se juntaron todos los sacos del grupo. Haremos el pedido al proveedor."],
    ["Estamos preparando tu pedido", `Tu pedido ${order.id} está en preparación.`],
    ["Tu pedido va en camino", `Llegará a ${order.delivery_point}.`],
    ["Ya puedes recoger tu pedido", `Recógelo en ${order.delivery_point}. Lleva tu DNI.`],
    ["Pedido entregado", "Gracias por comprar en grupo. Registra tu siembra en la app."],
  ][stepIndex];

  db.order_events.push({
    id: `evt_${pad(db.order_events.length + 1)}`,
    order_id: order.id,
    step: stepIndex,
    status: step.id,
    label: step.label,
    at,
  });
  db.notifications.push({
    id: `ntf_${pad(db.notifications.length + 1)}`,
    order_id: order.id,
    user_id: order.user_id,
    title: texts[0],
    body: texts[1],
    channels: demo.prefs.whatsapp ? ["app", "whatsapp"] : ["app"],
    sent_at: at,
    read: false,
  });
  order.status = step.id;
  order.step = stepIndex;
  return texts;
}

function scheduleNextStep(order) {
  window.clearTimeout(demo.orderTimers[order.id]);
  if (order.status === "cancelado" || order.step >= ORDER_STEPS.length - 1 || orderBlocked(order)) return;
  demo.orderTimers[order.id] = window.setTimeout(() => advanceOrder(order), 9000);
}

function advanceOrder(order) {
  if (demo.stage !== "app" || order.status === "cancelado" || order.step >= ORDER_STEPS.length - 1) return;
  const texts = pushOrderEvent(order, order.step + 1);
  scheduleNextStep(order);

  if (demo.busy) {
    renderDemo();
    return;
  }
  showNote(texts[0], texts[1], "bell");
}

function openNewOrder(product, qty, total, group = null, { silent = false } = {}) {
  const db = demo.db;
  const profile = demo.profile;
  const order = {
    id: `PED-2026-${pad(db.orders.length + 1)}`,
    user_id: profile?.userId || null,
    plot_id: profile?.plotId || null,
    group_id: group ? group.id : null,
    group_code: group ? group.id : "GRP-CHUPACA-2026-12",
    group_name: group ? `${group.sector} · meta ${group.goal} sacos` : "Sector Chupaca · meta 40 sacos",
    organizer_name: group ? group.organizer_name : COLLECTIVE_ORGANIZER.name,
    product_id: product.id,
    product_name: product.name,
    qty,
    unit_price: product.price,
    total,
    payment_method: "pago_en_app",
    delivery_point: group ? group.pickup_point : `Centro de acopio de ${profile?.district || "Chupaca"}`,
    status: "paid",
    step: 0,
    sync: demo.offline ? "pendiente" : "sincronizado",
    created_label: "Hoy, 9:41 a. m.",
    created_at: "2026-12-05T09:41:00-05:00",
  };
  db.orders.push(order);
  const texts = pushOrderEvent(order, 0);
  scheduleNextStep(order);

  if (silent) return order;
  demo.sheet = { type: "order", id: order.id };
  showNote(texts[0], "Te avisaremos en cada paso de tu pedido.", "bell");
  return order;
}

function handleExtraAction(action, button) {
  if (demo.stage !== "app") {
    if (action.startsWith("ob-")) onboardAction(action, button);
    return true;
  }

  if (action.startsWith("tr-")) return handleTransportAction(action, button);
  if (["notifs", "notif-open", "notif-read-all", "rules", "rule-toggle", "sim-event", "requests", "br-open", "br-offer", "sale-new", "sale-create", "sale-open", "push-test"].includes(action)) return handleAlertAction(action, button);
  if (action === "group" || action === "orders-group" || action.startsWith("gr-") || action.startsWith("confirm-")) return handleGroupAction(action, button);
  if (action.startsWith("wa-") && action !== "wa-reply" && handleWhatsAppAction(action, button)) return true;

  if (action === "orders") {
    if (demo.busy) return true;
    demo.sheet = { type: "orders" };
    renderDemo();
    return true;
  }
  if (action === "order-open") {
    demo.sheet = { type: "order", id: button.dataset.order };
    renderDemo();
    return true;
  }
  if (action === "order-next") {
    const order = findOrder(demo.sheet?.id);
    if (order && orderBlocked(order)) fillGroup(findGroup(order.group_id));
    else if (order) advanceOrder(order);
    return true;
  }
  return false;
}

/* =========================================================
   AGREGADO · Transporte compartido: lista, detalle, reservar e iniciar uno
   ========================================================= */

Object.assign(ICONS, {
  star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  plus2: '<path d="M12 5v14M5 12h14"/>',
});

const SACK_KG = 50; // 1 saco ≈ 50 kg
const TR_REF_PRICE = 0.25; // flete individual de referencia (S/ por kilo)
const TR_DESTINATIONS = ["Lima", "Huancayo", "Jauja", "Tarma", "Cerro de Pasco"];
const TR_DAYS = ["Mañana", "Pasado mañana", "Lun 7 dic", "Mar 8 dic"];
const TR_TIMES = ["5:00 a. m.", "6:00 a. m.", "8:00 a. m.", "2:00 p. m.", "8:00 p. m."];
const TR_VEHICLES = ["Camioneta 1.5 t", "Camión 5 t", "Camión 10 t"];
const TR_SORTS = [
  { id: "price", label: "Más barato" },
  { id: "near", label: "Más cerca" },
  { id: "soon", label: "Sale primero" },
];

const TRANSPORT_SEED = [
  { id: "TRP-0001", driver: "Don Marcos Yauri", vehicle: "Camión 10 t", origin: "Chupaca", destination: "Lima", depart: "Mañana, 5:00 a. m.", depart_order: 1, arrive: "Mañana, 12:00 m.", price_per_kg: 0.1, capacity: 20, taken: 12, pickup_point: "Chupaca · Mercado", distance_km: 2, rating: 4.8, trips: 64, cargo: "Papa, maíz, haba y otros granos" },
  { id: "TRP-0002", driver: "Rosa Lazo", vehicle: "Camioneta 1.5 t", origin: "Chupaca", destination: "Huancayo", depart: "Mañana, 6:30 a. m.", depart_order: 2, arrive: "Mañana, 8:00 a. m.", price_per_kg: 0.06, capacity: 10, taken: 4, pickup_point: "Pucará · Plaza", distance_km: 5, rating: 4.6, trips: 41, cargo: "Cualquier cultivo, hasta 1.5 t" },
  { id: "TRP-0003", driver: "Transportes Los Andes", vehicle: "Camión 5 t", origin: "El Tambo", destination: "Lima", depart: "Pasado mañana, 4:00 a. m.", depart_order: 3, arrive: "Pasado mañana, 11:00 a. m.", price_per_kg: 0.12, capacity: 40, taken: 31, pickup_point: "El Tambo · Terminal", distance_km: 9, rating: 4.9, trips: 128, cargo: "Papa y tubérculos, con toldo" },
  { id: "TRP-0004", driver: "Flete Jauja Express", vehicle: "Camión 10 t", origin: "Jauja", destination: "Lima", depart: "Mañana, 8:00 p. m.", depart_order: 1.5, arrive: "Pasado mañana, 3:00 a. m.", price_per_kg: 0.09, capacity: 24, taken: 24, pickup_point: "Jauja · Grifo central", distance_km: 28, rating: 4.5, trips: 77, cargo: "Granos y menestras" },
  { id: "TRP-0005", driver: "Camión Mantaro", vehicle: "Camión 5 t", origin: "Concepción", destination: "Huancayo", depart: "Lun 7 dic, 6:00 a. m.", depart_order: 4, arrive: "Lun 7 dic, 7:30 a. m.", price_per_kg: 0.05, capacity: 20, taken: 6, pickup_point: "Concepción · Mercado", distance_km: 14, rating: 4.4, trips: 22, cargo: "Cualquier cultivo" },
];

Object.assign(demo.db, { transports: [], transport_bookings: [] });
demo.trPrefs = { sort: "price", dest: "all" };
demo.tform = null;

function seedTransports() {
  demo.db.transports.length = 0;
  TRANSPORT_SEED.forEach((item) =>
    demo.db.transports.push({ ...item, min_sacks: Math.ceil(item.capacity * 0.5), owner_user_id: null, status: "abierto" })
  );
  demo.trPrefs = { sort: "price", dest: "all" };
  demo.tform = null;
}
seedTransports();

function findTransport(id) {
  return demo.db.transports.find((item) => item.id === id);
}

function myBooking(transportId) {
  return demo.db.transport_bookings.find(
    (item) => item.transport_id === transportId && item.is_mine && item.status === "reservado"
  );
}

function trFree(item) {
  return Math.max(0, item.capacity - item.taken);
}

function trPrice(value) {
  return `S/ ${value.toFixed(2)}`;
}

function trSorted() {
  const { sort, dest } = demo.trPrefs;
  const list = demo.db.transports.filter((item) => dest === "all" || item.destination === dest);
  const key = { price: "price_per_kg", near: "distance_km", soon: "depart_order" }[sort];
  return list.slice().sort((a, b) => (a.status === "cancelado") - (b.status === "cancelado") || a[key] - b[key]);
}

function trRow(item, tags) {
  const free = trFree(item);
  const booking = myBooking(item.id);
  const chips = [];
  if (item.status === "cancelado") {
    return `<button type="button" class="tr-row is-cancelled" data-action="tr-open" data-transport="${esc(item.id)}">
      <span class="tr-row__top"><span class="icon-tile">${icon("truck")}</span><span class="tr-row__body"><strong>${esc(item.origin)} → ${esc(item.destination)}</strong><span>${esc(item.depart)}</span></span><span class="chip chip--red">Cancelado</span></span>
    </button>`;
  }
  if (item.owner_user_id) chips.push(`<span class="chip chip--green">Tuyo</span>`);
  if (booking) chips.push(`<span class="chip chip--green">Reservaste ${booking.sacks}</span>`);
  if (tags.cheapest === item.id) chips.push(`<span class="chip chip--amber">Más barato</span>`);
  if (tags.nearest === item.id) chips.push(`<span class="chip chip--amber">Más cerca</span>`);
  chips.push(
    free === 0
      ? `<span class="chip chip--red">Lleno</span>`
      : `<span class="chip chip--gray">${free} ${free === 1 ? "saco libre" : "sacos libres"}</span>`
  );

  return `<button type="button" class="tr-row" data-action="tr-open" data-transport="${esc(item.id)}">
    <span class="tr-row__top">
      <span class="icon-tile">${icon("truck")}</span>
      <span class="tr-row__body">
        <strong>${esc(item.origin)} → ${esc(item.destination)}</strong>
        <span>${esc(item.depart)}</span>
        <span>${esc(item.pickup_point)} · ${item.distance_km ? `a ${item.distance_km} km de ti` : "en tu zona"}</span>
      </span>
      <span class="tr-row__price"><strong>${trPrice(item.price_per_kg)}</strong><small>por kilo</small></span>
    </span>
    <span class="tr-row__chips">${chips.join("")}</span>
  </button>`;
}

function transportListSheet() {
  const { sort, dest } = demo.trPrefs;
  const list = trSorted();
  const open = list.filter((item) => trFree(item) > 0);
  const tags = {
    cheapest: open.length > 1 ? open.slice().sort((a, b) => a.price_per_kg - b.price_per_kg)[0].id : null,
    nearest: open.length > 1 ? open.slice().sort((a, b) => a.distance_km - b.distance_km)[0].id : null,
  };

  return sheetShell(
    "Transporte compartido",
    `<div class="tr-sorts" role="group" aria-label="Ordenar por">
      ${TR_SORTS.map(
        (item) => `<button type="button" class="tr-sort ${sort === item.id ? "is-on" : ""}" data-action="tr-sort" data-value="${item.id}" aria-pressed="${sort === item.id}">${item.label}</button>`
      ).join("")}
    </div>
    <label class="field ob-field tr-dest">
      <span>¿A dónde llevas tu cosecha?</span>
      <select class="sheet-select" data-tr-dest>
        <option value="all" ${dest === "all" ? "selected" : ""}>Todos los destinos</option>
        ${TR_DESTINATIONS.map((name) => `<option value="${esc(name)}" ${dest === name ? "selected" : ""}>${esc(name)}</option>`).join("")}
      </select>
    </label>
    <button type="button" class="btn btn--ghost tr-new-btn" data-action="tr-new">${icon("plus")} Iniciar mi propio transporte</button>
    <p class="sheet-note">${list.length} ${list.length === 1 ? "opción" : "opciones"}. Toca una para ver los detalles.</p>
    <div class="tr-list">
      ${list.length ? list.map((item) => trRow(item, tags)).join("") : `<p class="tr-empty">No hay transportes a ese destino todavía. ¡Inicia el primero!</p>`}
    </div>`,
    { sub: "Elige por precio, cercanía o salida", className: "sheet--tall" }
  );
}

function transportDetailSheet(id, qty, confirm) {
  const item = findTransport(id);
  if (!item) return "";
  const free = trFree(item);
  const booking = myBooking(item.id);
  const pct = Math.round((item.taken / item.capacity) * 100);
  const saving = Math.max(0, Math.round((1 - item.price_per_kg / TR_REF_PRICE) * 100));
  const units = Math.max(1, Math.min(free || 1, Math.floor(Number(qty) || 1)));
  const perSack = SACK_KG * item.price_per_kg;
  const bookings = demo.db.transport_bookings.filter((row) => row.transport_id === item.id && row.status === "reservado");

  const rows = [
    ["Conductor", item.driver],
    ["Vehículo", item.vehicle],
    ["Punto de recojo", item.pickup_point],
    ["Distancia", item.distance_km ? `A ${item.distance_km} km de ti` : "En tu zona"],
    ["Salida", item.depart],
    ["Llegada", `${item.destination} · ${item.arrive}`],
    ["Carga que acepta", item.cargo],
    ["Cupo", `${item.taken} de ${item.capacity} sacos`],
  ];

  let action = "";
  if (item.status === "cancelado") {
    action = `<div class="tr-mine"><span class="chip chip--red">Transporte cancelado</span><span>El viaje ya no sale. Elige otro de la lista o inicia el tuyo.</span></div>`;
  } else if (item.owner_user_id && confirm === "cancel-transport") {
    action = confirmBox(
      "¿Cancelar tu transporte?",
      "Se avisará a quienes se habían unido y sus reservas quedarán canceladas.",
      "Sí, cancelar el viaje",
      "transport"
    );
  } else if (booking) {
    action = `<div class="tr-mine">
        <span class="chip chip--green">${icon("checkCircle")} Tienes un espacio reservado</span>
        <strong>${booking.sacks} ${booking.sacks === 1 ? "saco" : "sacos"} · ${trPrice(booking.total)}</strong>
        <span>Te avisaremos antes de la salida.</span>
      </div>
      <button type="button" class="btn btn--ghost" data-action="tr-cancel">${icon("close")} Cancelar mi reserva</button>`;
  } else if (item.owner_user_id) {
    action = `<div class="tr-mine"><span class="chip chip--green">${icon("truck")} Este transporte lo iniciaste tú</span><span>Cupo mínimo para salir: ${item.min_sacks} sacos. Si no se junta, puedes cancelarlo.</span></div>
      <button type="button" class="btn btn--ghost" data-action="tr-deadline">${icon("clock")} Simular hora de salida (demo)</button>
      <button type="button" class="btn btn--danger-outline" data-action="confirm-ask" data-what="cancel-transport">${icon("close")} Cancelar mi transporte</button>`;
  } else if (free === 0) {
    action = `<div class="tr-mine"><span class="chip chip--red">Transporte lleno</span><span>Elige otro o inicia el tuyo.</span></div>`;
  } else {
    action = `<label class="sheet-field">
        <span class="sheet-label">¿Cuántos sacos llevas? (1 saco ≈ ${SACK_KG} kg)</span>
        <input class="sheet-input" type="number" min="1" max="${free}" value="${units}" data-tr-qty />
      </label>
      <div class="contribution-card">
        <span>Pagarías</span>
        <strong data-tr-total>${trPrice(units * perSack)}</strong>
      </div>
      <button type="button" class="btn btn--primary" data-action="tr-reserve">${icon("truck")} Reservar espacio</button>`;
  }

  return sheetShell(
    "Detalle del transporte",
    `<div class="route-card">
      <div class="route-card__places">
        <span class="route-place"><span class="route-place__dot"></span><strong>${esc(item.origin)}</strong><span>Origen</span></span>
        <span class="route-card__line"><span class="route-card__truck">${icon("truck")}</span></span>
        <span class="route-place route-place--end"><span class="route-place__dot"></span><strong>${esc(item.destination)}</strong><span>Destino</span></span>
      </div>
      <p class="route-card__meta">${icon("clock")} Sale ${esc(item.depart.toLowerCase())}</p>
    </div>
    <div class="tr-price">
      <div><span>Precio</span><strong>${trPrice(item.price_per_kg)}</strong><small>por kilo</small></div>
      <div><span>Por saco</span><strong>${trPrice(perSack)}</strong><small>de ${SACK_KG} kg</small></div>
    </div>
    ${saving ? `<div class="saving-banner">${icon("checkCircle")}<span><strong>Ahorras ${saving}%</strong> frente al flete individual (S/ ${TR_REF_PRICE.toFixed(2)} por kilo).</span></div>` : ""}
    <div class="collective-progress" aria-label="${pct}% del cupo"><i style="width:${pct}%"></i></div>
    <p class="collective-progress__label"><span>${item.taken} de ${item.capacity} sacos</span><span>${free === 0 ? "Lleno" : `Quedan ${free}`}</span></p>
    <p class="tr-rating">${item.trips ? `${icon("star")} <strong>${item.rating.toFixed(1)}</strong> · ${item.trips} viajes` : "Transporte nuevo, sin viajes todavía"}</p>
    <dl class="detail-list">
      ${rows.map(([label, value]) => `<div class="detail-list__row"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}
    </dl>
    ${bookings.length > 1 || (item.owner_user_id && bookings.length) ? `<h3 class="ord-h">Quiénes van</h3>
      <ul class="ord-notifs">${bookings.map((row) => `<li><span class="ord-notifs__icon">${icon("user")}</span><span class="ord-notifs__body"><strong>${esc(row.farmer_name)}</strong><span>${row.sacks} ${row.sacks === 1 ? "saco" : "sacos"}</span></span></li>`).join("")}</ul>` : ""}
    ${action}
    ${item.owner_user_id || item.status === "cancelado" ? "" : waButton("driver", item.id, "Escribir al chofer por WhatsApp")}
    <button type="button" class="btn btn--ghost tr-back" data-action="tr-back">${icon("arrowLeft")} Ver todos los transportes</button>`,
    { sub: `${item.origin} → ${item.destination}`, className: "sheet--tall" }
  );
}

function defaultTform() {
  const profile = demo.profile;
  return {
    errors: {},
    data: {
      destination: "Lima",
      day: "Mañana",
      time: "5:00 a. m.",
      pickup: profile ? `${profile.district} · ${profile.sector}` : "",
      vehicle: "Camión 5 t",
      capacity: "20",
      mine: "5",
      price: "0.10",
      cargo: "",
    },
  };
}

function trField(key, label, { type = "text", placeholder = "", inputmode = "", hint = "" } = {}) {
  const f = demo.tform;
  const error = f.errors[key];
  return `<label class="field ob-field ${error ? "has-error" : ""}">
    <span>${esc(label)}</span>
    <input type="${type}" data-tf="${key}" value="${esc(f.data[key])}" placeholder="${esc(placeholder)}" ${inputmode ? `inputmode="${inputmode}"` : ""} autocomplete="off" />
    ${error ? `<em class="ob-error">${esc(error)}</em>` : hint ? `<em class="ob-hint">${esc(hint)}</em>` : ""}
  </label>`;
}

function trSelect(key, label, options) {
  const f = demo.tform;
  return `<label class="field ob-field">
    <span>${esc(label)}</span>
    <select class="sheet-select" data-tf="${key}">
      ${options.map((o) => `<option value="${esc(o)}" ${f.data[key] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}
    </select>
  </label>`;
}

function transportNewSheet() {
  if (!demo.tform) demo.tform = defaultTform();
  const origin = demo.profile?.district || "tu zona";
  return sheetShell(
    "Iniciar un transporte",
    `<p class="sheet-note">Publica tu viaje desde ${esc(origin)} y otros agricultores podrán unirse y repartir el costo.</p>
    <div class="sheet-form">
      ${trSelect("destination", "¿A dónde vas?", TR_DESTINATIONS)}
      <div class="ob-pair">
        ${trSelect("day", "Día de salida", TR_DAYS)}
        ${trSelect("time", "Hora", TR_TIMES)}
      </div>
      ${trField("pickup", "Punto de recojo", { placeholder: "Ej. Pucará · Plaza" })}
      ${trSelect("vehicle", "Vehículo", TR_VEHICLES)}
      <div class="ob-pair">
        ${trField("capacity", "Cupo total (sacos)", { inputmode: "numeric" })}
        ${trField("mine", "Tus sacos", { inputmode: "numeric" })}
      </div>
      ${trField("price", "Precio por kilo (S/)", { inputmode: "decimal", hint: `Con S/ 0.10 por kilo ahorras 60% frente al flete individual.` })}
      ${trField("cargo", "Carga que aceptas (opcional)", { placeholder: "Ej. Papa y maíz" })}
      <button type="button" class="btn btn--primary" data-action="tr-create">${icon("checkCircle")} Publicar mi transporte</button>
      <button type="button" class="btn btn--ghost tr-back" data-action="tr-back">${icon("arrowLeft")} Volver a la lista</button>
    </div>`,
    { sub: "Tú pones la ruta, otros se unen", className: "sheet--tall" }
  );
}

function validateTform() {
  const d = demo.tform.data;
  const errors = {};
  const capacity = Number(d.capacity);
  const mine = Number(d.mine);
  const price = Number(String(d.price).replace(",", "."));
  if (!d.pickup.trim()) errors.pickup = "Escribe dónde recogerás la carga.";
  if (!Number.isInteger(capacity) || capacity < 1 || capacity > 200) errors.capacity = "Entre 1 y 200 sacos.";
  if (!Number.isInteger(mine) || mine < 0 || mine > (capacity || 0)) errors.mine = "No puede pasar del cupo.";
  if (!(price >= 0.01 && price <= 1)) errors.price = "Entre S/ 0.01 y S/ 1.00.";
  return errors;
}

function notifyTransport(userId, transportId, title, body) {
  const db = demo.db;
  db.notifications.push({
    id: `ntf_${pad(db.notifications.length + 1)}`,
    order_id: null,
    transport_id: transportId,
    user_id: userId,
    title,
    body,
    channels: demo.prefs.whatsapp ? ["app", "whatsapp"] : ["app"],
    sent_at: "Hoy",
    read: true,
  });
}

function createTransport() {
  const errors = validateTform();
  demo.tform.errors = errors;
  if (Object.keys(errors).length) {
    renderDemo();
    return;
  }
  const d = demo.tform.data;
  const db = demo.db;
  const profile = demo.profile;
  const capacity = Number(d.capacity);
  const mine = Number(d.mine);
  const item = {
    id: `TRP-${pad(db.transports.length + 1)}`,
    owner_user_id: profile?.userId || null,
    driver: profile?.fullName || "Tú",
    vehicle: d.vehicle,
    origin: profile?.district || "Tu zona",
    destination: d.destination,
    depart: `${d.day}, ${d.time}`,
    depart_order: 0.5,
    arrive: "Por confirmar",
    price_per_kg: Number(String(d.price).replace(",", ".")),
    capacity,
    taken: mine,
    pickup_point: d.pickup.trim(),
    distance_km: 0,
    rating: 5,
    trips: 0,
    cargo: d.cargo.trim() || "Cualquier cultivo",
    min_sacks: Math.ceil(capacity * 0.5),
    status: "abierto",
  };
  db.transports.push(item);
  if (mine > 0) {
    db.transport_bookings.push({
      id: `RES-${pad(db.transport_bookings.length + 1)}`,
      transport_id: item.id,
      user_id: profile?.userId || null,
      farmer_name: profile?.fullName || "Tú",
      is_mine: false, // es el dueño; no cuenta como reserva de pasajero
      sacks: mine,
      kg: mine * SACK_KG,
      total: 0,
      status: "reservado",
    });
  }
  notifyTransport(profile?.userId || null, item.id, "Transporte publicado", `${item.origin} → ${item.destination} · ${item.depart}`);
  broadcast({ kind: "transport", title: `Transporte a ${item.destination} · ${item.depart}`, target: { type: "transport", id: item.id }, own: true, record: item });

  demo.tform = null;
  demo.sheet = { type: "transport-detail", id: item.id, qty: 1 };
  showNote("Transporte publicado", "Te avisaremos cuando otro agricultor se una.", "truck");

  // Demo: simula que un vecino se une unos segundos después.
  window.clearTimeout(demo.orderTimers[`tr-${item.id}`]);
  demo.orderTimers[`tr-${item.id}`] = window.setTimeout(() => {
    const current = findTransport(item.id);
    if (!current || demo.stage !== "app" || trFree(current) < 1) return;
    const sacks = Math.min(3, trFree(current));
    current.taken += sacks;
    db.transport_bookings.push({
      id: `RES-${pad(db.transport_bookings.length + 1)}`,
      transport_id: current.id,
      user_id: null,
      farmer_name: "Rosa Lazo",
      is_mine: false,
      sacks,
      kg: sacks * SACK_KG,
      total: Number((sacks * SACK_KG * current.price_per_kg).toFixed(2)),
      status: "reservado",
    });
    const body = `Rosa Lazo llevará ${sacks} ${sacks === 1 ? "saco" : "sacos"} en tu transporte.`;
    notifyTransport(profile?.userId || null, current.id, "Se unió un agricultor", body);
    if (current.taken >= current.capacity) window.setTimeout(() => onTransportComplete(current), 1500);
    if (demo.busy) renderDemo();
    else showNote("Se unió un agricultor", body, "truck");
  }, 8000);
}

function reserveTransport() {
  const item = findTransport(demo.sheet?.id);
  if (!item || item.status === "cancelado" || myBooking(item.id) || item.owner_user_id) return;
  const free = trFree(item);
  const sacks = Math.max(1, Math.min(free, Math.floor(Number(demo.sheet.qty) || 1)));
  if (free < 1) return;
  const db = demo.db;
  const total = Number((sacks * SACK_KG * item.price_per_kg).toFixed(2));
  item.taken += sacks;
  db.transport_bookings.push({
    id: `RES-${pad(db.transport_bookings.length + 1)}`,
    transport_id: item.id,
    user_id: demo.profile?.userId || null,
    farmer_name: demo.profile?.fullName || "Tú",
    is_mine: true,
    sacks,
    kg: sacks * SACK_KG,
    total,
    status: "reservado",
    sync: demo.offline ? "pendiente" : "sincronizado",
  });
  notifyTransport(demo.profile?.userId || null, item.id, "Espacio reservado", `${sacks} ${sacks === 1 ? "saco" : "sacos"} · ${item.origin} → ${item.destination} · ${item.depart}`);
  if (window.Push) window.Push.join(item, sacks);
  if (item.taken >= item.capacity) {
    window.setTimeout(() => onTransportComplete(item), 2500);
  }
  showNote("Espacio reservado", `${sacks} ${sacks === 1 ? "saco" : "sacos"} · ${item.origin} → ${item.destination}`, "truck");
}

function cancelTransportBooking() {
  const item = findTransport(demo.sheet?.id);
  const booking = item && myBooking(item.id);
  if (!booking) return;
  booking.status = "cancelado";
  item.taken = Math.max(0, item.taken - booking.sacks);
  if (window.Push) window.Push.leave(item);
  notifyTransport(demo.profile?.userId || null, item.id, "Reserva cancelada", `${item.origin} → ${item.destination}`);
  showNote("Reserva cancelada", "El espacio quedó libre otra vez.", "close");
}

function handleTransportAction(action, button) {
  if (action === "tr-sort") {
    demo.trPrefs.sort = button.dataset.value;
  } else if (action === "tr-open") {
    demo.sheet = { type: "transport-detail", id: button.dataset.transport, qty: 1 };
  } else if (action === "tr-back") {
    demo.tform = null;
    demo.sheet = { type: "transport" };
  } else if (action === "tr-new") {
    demo.tform = defaultTform();
    demo.sheet = { type: "transport-new" };
  } else if (action === "tr-create") {
    createTransport();
    return true;
  } else if (action === "tr-reserve") {
    if (demo.busy) return true;
    reserveTransport();
    return true;
  } else if (action === "tr-deadline") {
    const current = findTransport(demo.sheet?.id);
    if (current) simulateDeparture(current);
    return true;
  } else if (action === "tr-cancel") {
    if (demo.busy) return true;
    cancelTransportBooking();
    return true;
  }
  renderDemo();
  return true;
}

function bindTransport(root) {
  root.addEventListener("input", (event) => {
    const waText = event.target.closest("[data-wa-text]");
    if (waText && demo.sheet?.type === "wa-contact") {
      demo.sheet.text = waText.value;
      return;
    }
    const sf = event.target.closest("[data-sf]");
    if (sf && demo.sform) {
      demo.sform.data[sf.dataset.sf] = sf.value;
      return;
    }
    const brKg = event.target.closest("[data-br-kg]");
    if (brKg && demo.sheet?.type === "buyer-request") {
      const req = demo.db.buyer_requests.find((x) => x.id === demo.sheet.id);
      demo.sheet.kg = Math.max(1, Math.min(req.kg, Math.floor(Number(brKg.value) || 1)));
      const tot = root.querySelector("[data-br-total]");
      if (tot) tot.textContent = trPrice(demo.sheet.kg * req.price_per_kg);
      return;
    }
    const gf = event.target.closest("[data-gf]");
    if (gf && demo.gform) {
      demo.gform.data[gf.dataset.gf] = gf.value;
      return;
    }
    const gq = event.target.closest("[data-gr-qty]");
    if (gq && demo.sheet?.type === "group-detail") {
      const grp = findGroup(demo.sheet.id);
      demo.sheet.qty = Math.max(1, Math.min(Math.max(1, grFree(grp)), Math.floor(Number(gq.value) || 1)));
      const tot = root.querySelector("[data-gr-total]");
      if (tot) tot.textContent = trPrice(demo.sheet.qty * grp.unit_price);
      return;
    }
    const field = event.target.closest("[data-tf]");
    if (field && demo.tform) {
      demo.tform.data[field.dataset.tf] = field.value;
      return;
    }
    const qty = event.target.closest("[data-tr-qty]");
    if (qty && demo.sheet?.type === "transport-detail") {
      const item = findTransport(demo.sheet.id);
      const max = Math.max(1, trFree(item));
      demo.sheet.qty = Math.max(1, Math.min(max, Math.floor(Number(qty.value) || 1)));
      const total = root.querySelector("[data-tr-total]");
      if (total) total.textContent = trPrice(demo.sheet.qty * SACK_KG * item.price_per_kg);
    }
  });
  root.addEventListener("change", (event) => {
    const sfc = event.target.closest("[data-sf]");
    if (sfc && demo.sform) {
      demo.sform.data[sfc.dataset.sf] = sfc.value;
      return;
    }
    const gfc = event.target.closest("[data-gf]");
    if (gfc && demo.gform) {
      demo.gform.data[gfc.dataset.gf] = gfc.value;
      return;
    }
    const field = event.target.closest("[data-tf]");
    if (field && demo.tform) {
      demo.tform.data[field.dataset.tf] = field.value;
      return;
    }
    const dest = event.target.closest("[data-tr-dest]");
    if (dest) {
      demo.trPrefs.dest = dest.value;
      renderDemo();
      return;
    }
  });
}

/* =========================================================
   AGREGADO · Tratos por WhatsApp (comprador, organizador, chofer)
   ========================================================= */

const COLLECTIVE_ORGANIZER = { name: "Teófilo Rojas", role: "Organizó la compra en grupo", place: "Sector Chupaca" };

Object.assign(demo.db, { whatsapp_contacts: [] });

function inDemoApp() {
  return !!(demo.root && demo.stage === "app");
}

/* Número de ejemplo estable a partir de un texto (el demo no tiene teléfonos reales). */
function fakePhone(seed) {
  let h = 7;
  for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) % 100000000;
  const digits = `9${String(h).padStart(8, "0")}`.slice(0, 9);
  return `+51 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
}

function waButton(kind, ref, label) {
  if (!inDemoApp()) return "";
  return `<button type="button" class="btn btn--wa wa-go" data-action="wa-open" data-kind="${esc(kind)}" data-ref="${esc(ref)}">
    ${icon("whatsapp")} ${esc(label)}
  </button>`;
}

function buildWaContact(kind, ref) {
  const p = demo.profile;
  const me = p ? `${p.firstName}, de ${p.district}` : "un agricultor";
  const crop = currentCrop();

  if (kind === "buyer" || kind === "sale") {
    const buyer = crop.buyers.find((item) => item.name === ref) || crop.buyers[0];
    const text =
      kind === "sale"
        ? `Hola, soy ${me}. Acepté su oferta de ${buyer.offer} por mi ${crop.name} (lote ${crop.lot}). ¿Coordinamos la entrega y el pago?`
        : `Hola, soy ${me}. Vi su oferta de ${buyer.offer} por ${crop.name} (lote ${crop.lot}). ¿Podemos conversar el trato?`;
    return { name: buyer.name, role: "Comprador", phone: fakePhone(buyer.name), text, ref: buyer.name };
  }

  if (kind === "buyerreq") {
    const r = demo.db.buyer_requests.find((x) => x.id === ref);
    return { name: r.buyer_name, role: "Comprador", phone: fakePhone(r.buyer_name), ref: r.id, text: `Hola, soy ${me}. Vi su pedido de ${r.kg} kg de ${r.crop_name} (S/ ${r.price_per_kg.toFixed(2)} por kilo) en Mantaro Integral. Tengo disponible. ¿Coordinamos entrega y pago?` };
  }

  if (kind === "buyerlead") {
    const lead = demo.db.sale_leads.find((x) => x.id === ref);
    const listing = demo.db.sale_listings.find((x) => x.id === lead.listing_id);
    return { name: lead.buyer_name, role: "Comprador interesado", phone: fakePhone(lead.buyer_name), ref: lead.id, text: `Hola, soy ${me}. Vi que le interesa mi ${listing.crop_name} (${lead.kg} kg). ¿Coordinamos precio y entrega?` };
  }

  if (kind === "driver") {
    const item = findTransport(ref);
    const booking = item && myBooking(item.id);
    const sacks = booking ? booking.sacks : demo.sheet?.qty || 1;
    return {
      name: item.driver,
      role: `Chofer · ${item.vehicle}`,
      phone: fakePhone(item.driver),
      text: `Hola${/^(Transportes|Flete|Camión)/.test(item.driver) ? "" : ` ${item.driver.replace(/^Don /, "").split(" ")[0]}`}, soy ${me}. Quiero llevar ${sacks} ${sacks === 1 ? "saco" : "sacos"} de ${crop.name} a ${item.destination} (${item.depart}). ¿Todavía hay cupo y dónde nos encontramos?`,
      ref: item.id,
    };
  }

  // organizador de la compra en grupo (con o sin pedido)
  const order = findOrder(ref);
  const group = findGroup(ref) || (order && findGroup(order.group_id)) || null;
  const orgName = group ? group.organizer_name : COLLECTIVE_ORGANIZER.name;
  const first = orgName.split(" ")[0];
  let text;
  if (order) {
    text = `Hola ${first}, soy ${me}. Pagué mi parte del pedido ${order.id} (${order.qty} ${order.qty === 1 ? "saco" : "sacos"} de ${order.product_name}). ¿Me confirma la fecha de entrega?`;
  } else {
    const qty = Math.max(1, Number(demo.sheet?.qty) || 1);
    const name = group ? group.product_name : "semillas";
    text = `Hola ${first}, soy ${me}. Quiero unirme a su compra en grupo de ${name} (${qty} ${qty === 1 ? "saco" : "sacos"}). ¿Cómo coordinamos el pago y el recojo?`;
  }
  return { name: orgName, role: "Organizó la compra en grupo", place: group ? group.sector : COLLECTIVE_ORGANIZER.place, phone: fakePhone(orgName), text, ref: group ? group.id : order ? order.id : "compra-grupal" };
}

function waContactSheet(sheet) {
  return sheetShell(
    "WhatsApp",
    `<div class="wa-contact">
      <span class="wa-contact__avatar">${icon("whatsapp")}</span>
      <div class="wa-contact__body">
        <strong>${esc(sheet.name)}</strong>
        <span>${esc(sheet.role)}${sheet.place ? ` · ${esc(sheet.place)}` : ""}</span>
        <em>${esc(sheet.phone)} · número de ejemplo</em>
      </div>
    </div>
    <label class="sheet-field">
      <span class="sheet-label">Mensaje listo para enviar (puedes cambiarlo)</span>
      <textarea class="sheet-input wa-text" rows="5" data-wa-text>${esc(sheet.text)}</textarea>
    </label>
    <p class="sheet-note">Se abrirá WhatsApp con este mensaje. Ahí cierran el trato: precio, fecha y lugar.</p>
    <button type="button" class="btn btn--wa" data-action="wa-send">${icon("whatsapp")} Abrir WhatsApp</button>
    <button type="button" class="btn btn--ghost wa-back" data-action="wa-back">${icon("arrowLeft")} Volver</button>`,
    { sub: `Hablar con ${sheet.name}`, className: "sheet--tall" }
  );
}

function handleWhatsAppAction(action, button) {
  if (action === "wa-open") {
    if (demo.busy) return true;
    const contact = buildWaContact(button.dataset.kind, button.dataset.ref);
    const prev = demo.sheet ? JSON.parse(JSON.stringify(demo.sheet)) : null;
    demo.sheet = { type: "wa-contact", kind: button.dataset.kind, prev, ...contact };
    renderDemo();
    return true;
  }
  if (action === "wa-back") {
    demo.sheet = demo.sheet?.prev || null;
    renderDemo();
    return true;
  }
  if (action === "wa-send") {
    const sheet = demo.sheet;
    if (!sheet || sheet.type !== "wa-contact") return true;
    const db = demo.db;
    db.whatsapp_contacts.push({
      id: `wa_${pad(db.whatsapp_contacts.length + 1)}`,
      user_id: demo.profile?.userId || null,
      context: sheet.kind,
      reference: sheet.ref,
      contact_name: sheet.name,
      contact_phone: sheet.phone,
      message: sheet.text,
      channel: "whatsapp",
      created_at: "2026-12-05",
    });
    window.open(`https://wa.me/?text=${encodeURIComponent(sheet.text)}`, "_blank", "noopener");
    showNote("Abriendo WhatsApp", `Chat con ${sheet.name}.`, "checkCircle");
    return true;
  }
  return false;
}

/* =========================================================
   AGREGADO · Compras en grupo: lista, iniciar un evento y cancelarlo
   ========================================================= */

const GR_PRODUCTS = ["Semillas Papa", "Fertilizante NPK", "Semillas Maíz", "Semillas Haba", "Abono orgánico", "Insumos para fumigar"];
const GR_DEADLINES = ["Jue 10 dic", "Lun 14 dic", "Vie 18 dic", "Lun 21 dic"];

const GROUP_SEED = [
  { id: "GRP-0001", product_name: "Semillas Papa", unit_price: 16.4, goal: 40, joined: 35, organizer_name: "Teófilo Rojas", sector: "Sector Chupaca", pickup_point: "Centro de acopio de Chupaca", deadline: "Jue 10 dic", deadline_order: 1 },
  { id: "GRP-0002", product_name: "Fertilizante NPK", unit_price: 12.0, goal: 30, joined: 12, organizer_name: "Marcela Quispe", sector: "Pucará", pickup_point: "Local comunal de Pucará", deadline: "Lun 14 dic", deadline_order: 2 },
  { id: "GRP-0003", product_name: "Semillas Maíz", unit_price: 14.0, goal: 50, joined: 21, organizer_name: "Jorge Ramos", sector: "Concepción", pickup_point: "Mercado de Concepción", deadline: "Vie 18 dic", deadline_order: 3 },
];

Object.assign(demo.db, { group_buys: [] });
demo.gform = null;

function seedGroups() {
  demo.db.group_buys.length = 0;
  GROUP_SEED.forEach((item) =>
    demo.db.group_buys.push({ ...item, discount_pct: 15, organizer_user_id: null, status: "abierto", cancel_reason: null })
  );
  demo.gform = null;
}
seedGroups();

function findGroup(id) {
  return demo.db.group_buys.find((item) => item.id === id);
}

function grFree(group) {
  return Math.max(0, group.goal - group.joined);
}

function myGroupOrder(group) {
  return demo.db.orders.find((order) => order.group_id === group.id && order.status !== "cancelado");
}

function orderBlocked(order) {
  const group = order.group_id && findGroup(order.group_id);
  return !!group && order.step === 0 && order.status !== "cancelado" && group.status === "abierto" && group.joined < group.goal;
}

function grChips(group) {
  const chips = [];
  if (group.status === "cancelado") return `<span class="chip chip--red">Cancelado</span>`;
  if (group.organizer_user_id) chips.push(`<span class="chip chip--green">Tuyo</span>`);
  else if (myGroupOrder(group)) chips.push(`<span class="chip chip--green">Te uniste</span>`);
  chips.push(
    group.joined >= group.goal
      ? `<span class="chip chip--green">Meta lista</span>`
      : `<span class="chip chip--gray">Faltan ${grFree(group)} sacos</span>`
  );
  return chips.join("");
}

function groupRow(group) {
  const pct = Math.round((group.joined / group.goal) * 100);
  return `<button type="button" class="tr-row gr-row ${group.status === "cancelado" ? "is-cancelled" : ""}" data-action="gr-open" data-group="${esc(group.id)}">
    <span class="tr-row__top">
      <span class="icon-tile">${icon("users")}</span>
      <span class="tr-row__body">
        <strong>${esc(group.product_name)}</strong>
        <span>Organiza ${esc(group.organizer_name)} · ${esc(group.sector)}</span>
        <span>Cierra ${esc(group.deadline)}</span>
      </span>
      <span class="tr-row__price"><strong>${trPrice(group.unit_price)}</strong><small>por saco</small></span>
    </span>
    <span class="collective-progress"><i style="width:${pct}%"></i></span>
    <span class="tr-row__chips"><span class="chip chip--gray">${group.joined} de ${group.goal} sacos</span>${grChips(group)}</span>
  </button>`;
}

function groupsSheet() {
  const list = demo.db.group_buys.slice().sort((a, b) => (a.status === "cancelado") - (b.status === "cancelado") || a.deadline_order - b.deadline_order);
  return sheetShell(
    "Compras en grupo",
    `<button type="button" class="btn btn--ghost tr-new-btn" data-action="gr-new">${icon("plus")} Iniciar una compra en grupo</button>
    <p class="sheet-note">Entre más agricultores se unen, más barato sale. Toca una para ver los detalles.</p>
    <div class="tr-list">${list.map(groupRow).join("")}</div>`,
    { sub: "Únete a una o inicia la tuya", className: "sheet--tall" }
  );
}

function confirmBox(title, text, yes, what) {
  return `<div class="confirm-box" role="alertdialog">
    <strong>${esc(title)}</strong>
    <p>${esc(text)}</p>
    <button type="button" class="btn btn--danger-solid" data-action="confirm-yes" data-what="${what}">${esc(yes)}</button>
    <button type="button" class="btn btn--ghost" data-action="confirm-no">No, mantenerlo</button>
  </div>`;
}

function groupDetailSheet(id, qty, confirm) {
  const group = findGroup(id);
  if (!group) return "";
  const free = grFree(group);
  const pct = Math.round((group.joined / group.goal) * 100);
  const mine = !!group.organizer_user_id;
  const joinedOrder = myGroupOrder(group);
  const units = Math.max(1, Math.min(free || 1, Math.floor(Number(qty) || 1)));
  const rows = [
    ["Producto", group.product_name],
    ["Organiza", group.organizer_name],
    ["Zona", group.sector],
    ["Precio por saco", trPrice(group.unit_price)],
    ["Ahorro", `${group.discount_pct}% frente a comprar solo`],
    ["Meta", `${group.goal} sacos`],
    ["Fecha límite", group.deadline],
    ["Entrega en", group.pickup_point],
  ];

  let action = "";
  if (group.status === "cancelado") {
    action = `<div class="tr-mine"><span class="chip chip--red">Evento cancelado</span><span>${esc(group.cancel_reason || "El organizador canceló la compra.")}</span><span>Quienes ya pagaron recibieron su dinero de vuelta.</span></div>`;
  } else if (confirm === "cancel-group") {
    action = confirmBox(
      "¿Cancelar este evento?",
      "Se avisará a todos los participantes y se devolverá el dinero de quienes ya pagaron.",
      "Sí, cancelar el evento",
      "group"
    );
  } else if (mine) {
    action = `<div class="tr-mine"><span class="chip chip--green">${icon("users")} Este evento lo iniciaste tú</span>
        <span>Si no se llena a tiempo puedes cancelarlo.</span></div>
      <button type="button" class="btn btn--ghost" data-action="gr-deadline">${icon("clock")} Simular fecha límite (demo)</button>
      <button type="button" class="btn btn--danger-outline" data-action="confirm-ask" data-what="cancel-group">${icon("close")} Cancelar el evento</button>`;
  } else if (joinedOrder) {
    action = `<div class="tr-mine"><span class="chip chip--green">${icon("checkCircle")} Ya te uniste</span>
        <strong>${joinedOrder.qty} ${joinedOrder.qty === 1 ? "saco" : "sacos"} · S/ ${joinedOrder.total.toFixed(2)}</strong></div>
      <button type="button" class="btn btn--primary" data-action="order-open" data-order="${esc(joinedOrder.id)}">${icon("package")} Ver mi pedido</button>`;
  } else if (free === 0) {
    action = `<div class="tr-mine"><span class="chip chip--green">Meta lista</span><span>Este grupo ya está completo.</span></div>`;
  } else {
    action = `<label class="sheet-field">
        <span class="sheet-label">¿Cuántos sacos quieres? (quedan ${free})</span>
        <input class="sheet-input" type="number" min="1" max="${free}" value="${units}" data-gr-qty />
      </label>
      <div class="contribution-card"><span>Tu parte</span><strong data-gr-total>${trPrice(units * group.unit_price)}</strong></div>
      <button type="button" class="btn btn--primary" data-action="gr-join">${icon("money")} Pagar mi parte</button>`;
  }

  return sheetShell(
    "Compra en grupo",
    `<div class="collective-head">
      <span class="collective-head__icon">${icon("users")}</span>
      <div class="collective-head__body"><span class="eyebrow">${esc(group.sector)}</span><strong>${group.joined} de ${group.goal} sacos</strong></div>
      <span class="chip ${group.joined >= group.goal ? "chip--green" : ""}">${group.joined >= group.goal ? "Meta lista" : `${group.discount_pct}% ahorro`}</span>
    </div>
    <div class="collective-progress" aria-label="${pct}% completado"><i style="width:${pct}%"></i></div>
    <p class="collective-progress__label"><span>${group.joined} de ${group.goal} sacos</span><span>${group.joined >= group.goal ? "Grupo completo" : `Faltan ${free} sacos`}</span></p>
    <dl class="detail-list">
      ${rows.map(([label, value]) => `<div class="detail-list__row"><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join("")}
    </dl>
    ${action}
    ${mine || group.status === "cancelado" ? "" : waButton("organizer", group.id, "Hablar con el organizador")}
    <button type="button" class="btn btn--ghost tr-back" data-action="gr-back">${icon("arrowLeft")} Ver todas las compras</button>`,
    { sub: group.product_name, className: "sheet--tall" }
  );
}

function defaultGform() {
  const p = demo.profile;
  return {
    errors: {},
    data: { product: "Semillas Papa", goal: "30", mine: "5", price: "16.40", deadline: "Lun 14 dic", pickup: p ? `${p.district} · ${p.sector}` : "" },
  };
}

function grField(key, label, { inputmode = "", placeholder = "", hint = "" } = {}) {
  const f = demo.gform;
  const error = f.errors[key];
  return `<label class="field ob-field ${error ? "has-error" : ""}">
    <span>${esc(label)}</span>
    <input type="text" data-gf="${key}" value="${esc(f.data[key])}" placeholder="${esc(placeholder)}" ${inputmode ? `inputmode="${inputmode}"` : ""} autocomplete="off" />
    ${error ? `<em class="ob-error">${esc(error)}</em>` : hint ? `<em class="ob-hint">${esc(hint)}</em>` : ""}
  </label>`;
}

function groupNewSheet() {
  if (!demo.gform) demo.gform = defaultGform();
  const f = demo.gform;
  const select = (key, label, options) => `<label class="field ob-field"><span>${esc(label)}</span>
    <select class="sheet-select" data-gf="${key}">${options.map((o) => `<option value="${esc(o)}" ${f.data[key] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></label>`;
  return sheetShell(
    "Iniciar compra en grupo",
    `<p class="sheet-note">Tú organizas: pones el producto y la meta. Si no se llena a tiempo, puedes cancelarla.</p>
    <div class="sheet-form">
      ${select("product", "¿Qué quieres comprar?", GR_PRODUCTS)}
      <div class="ob-pair">
        ${grField("goal", "Meta (sacos)", { inputmode: "numeric" })}
        ${grField("mine", "Tus sacos", { inputmode: "numeric" })}
      </div>
      ${grField("price", "Precio por saco (S/)", { inputmode: "decimal", hint: "Precio que te dio el proveedor para el grupo." })}
      ${select("deadline", "Fecha límite para unirse", GR_DEADLINES)}
      ${grField("pickup", "Lugar de entrega", { placeholder: "Ej. Local comunal" })}
      <button type="button" class="btn btn--primary" data-action="gr-create">${icon("checkCircle")} Publicar mi compra en grupo</button>
      <button type="button" class="btn btn--ghost tr-back" data-action="gr-back">${icon("arrowLeft")} Volver a la lista</button>
    </div>`,
    { sub: "Tú organizas, otros se unen", className: "sheet--tall" }
  );
}

function slug(text) {
  return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function createGroup() {
  const f = demo.gform;
  const d = f.data;
  const goal = Number(d.goal);
  const mine = Number(d.mine);
  const price = Number(String(d.price).replace(",", "."));
  const errors = {};
  if (!Number.isInteger(goal) || goal < 2 || goal > 500) errors.goal = "Entre 2 y 500 sacos.";
  if (!Number.isInteger(mine) || mine < 0 || mine > (goal || 0)) errors.mine = "No puede pasar de la meta.";
  if (!(price > 0 && price <= 1000)) errors.price = "Escribe un precio válido.";
  if (!d.pickup.trim()) errors.pickup = "Escribe dónde entregarán.";
  f.errors = errors;
  if (Object.keys(errors).length) {
    renderDemo();
    return;
  }

  const db = demo.db;
  const profile = demo.profile;
  const group = {
    id: `GRP-${pad(db.group_buys.length + 1)}`,
    product_name: d.product,
    unit_price: price,
    goal,
    joined: 0,
    organizer_name: profile?.fullName || "Tú",
    organizer_user_id: profile?.userId || null,
    sector: profile?.sector || "Tu zona",
    pickup_point: d.pickup.trim(),
    deadline: d.deadline,
    deadline_order: 0.5,
    discount_pct: 15,
    status: "abierto",
    cancel_reason: null,
  };
  db.group_buys.push(group);

  if (mine > 0) {
    group.joined = mine;
    openNewOrder({ id: slug(d.product), name: d.product, price }, mine, mine * price, group, { silent: true });
  }
  notifyTransport(profile?.userId || null, null, "Compra en grupo publicada", `${group.product_name} · meta ${goal} sacos · cierra ${group.deadline}`);
  broadcast({ kind: "group", title: `Compra en grupo de ${group.product_name} · cierra ${group.deadline}`, target: { type: "group", id: group.id }, own: true, record: group });

  demo.gform = null;
  demo.sheet = { type: "group-detail", id: group.id, qty: 1 };
  showNote("Compra en grupo publicada", "Te avisaremos cuando otros se unan.", "users");

  window.clearTimeout(demo.orderTimers[`gr-${group.id}`]);
  demo.orderTimers[`gr-${group.id}`] = window.setTimeout(() => {
    const g = findGroup(group.id);
    if (!g || g.status !== "abierto" || demo.stage !== "app" || grFree(g) < 1) return;
    const sacks = Math.min(4, grFree(g));
    g.joined += sacks;
    const body = `Marcela Quispe compró ${sacks} ${sacks === 1 ? "saco" : "sacos"} en tu compra en grupo.`;
    notifyTransport(profile?.userId || null, null, "Se unió un agricultor", body);
    if (g.joined >= g.goal) window.setTimeout(() => onGroupComplete(g), 1500);
    if (demo.busy) renderDemo();
    else showNote("Se unió un agricultor", body, "users");
  }, 8000);
}

function joinGroup() {
  const group = findGroup(demo.sheet?.id);
  if (!group || group.status !== "abierto" || myGroupOrder(group) || group.organizer_user_id) return;
  const free = grFree(group);
  if (free < 1) return;
  const qty = Math.max(1, Math.min(free, Math.floor(Number(demo.sheet.qty) || 1)));
  group.joined += qty;
  openNewOrder({ id: slug(group.product_name), name: group.product_name, price: group.unit_price }, qty, qty * group.unit_price, group);
  if (window.Push) window.Push.join(group, qty); // el servidor suma y avisa a todos cuando se llega a la meta
  if (group.joined >= group.goal) window.setTimeout(() => onGroupComplete(group), 4000);
}

function onGroupComplete(group, opts = {}) {
  if (group.status !== "abierto") return;
  group.status = "completo";
  // Los participantes reciben el aviso del organizador (ver groupDoneText): ya se completó y deben pagar.
  demo.db.orders
    .filter((order) => order.group_id === group.id && order.step === 0 && order.status !== "cancelado")
    .forEach((order) => advanceOrder(order));

  // Si el organizador soy yo: aviso automático por WhatsApp a todos los que se unieron.
  const uid = demo.profile?.userId || null;
  const rule = ruleFor("group_done");
  if (uid && group.organizer_user_id === uid && rule?.enabled) {
    rule.sent += 1;
    const text = `Se juntaron los ${group.goal} sacos. Avisamos por WhatsApp a los participantes para que paguen su parte.`;
    notifyTransport(uid, null, "Compra en grupo completa", text);
    if (!opts.fromServer && group.sync_id && window.Push) window.Push.complete(group);
    if (demo.busy) renderDemo();
    else showNote("¡Compra completa!", text, "users");
  }
}

/* Camión lleno: aviso automático por WhatsApp para que cada uno esté listo con sus productos. */
function onTransportComplete(item, opts = {}) {
  if (item.completed || item.status === "cancelado") return;
  item.completed = true;
  const rule = ruleFor("transport_done");
  if (rule && !rule.enabled) return;
  const uid = demo.profile?.userId || null;
  let title = "";
  let text = "";
  if (uid && item.owner_user_id === uid) {
    if (rule) rule.sent += 1;
    title = "¡Transporte completo!";
    text = `Se llenaron los ${item.capacity} cupos. Avisamos por WhatsApp a quienes van contigo para que estén listos con sus productos.`;
    if (!opts.fromServer && item.sync_id && window.Push) window.Push.complete(item);
  } else {
    const booking = myBooking(item.id);
    if (!booking) return;
    title = "Transporte completo";
    text = `${item.driver} te avisa por WhatsApp: ya se llenaron los ${item.capacity} cupos del viaje a ${item.destination}. Sale ${String(item.depart).replace(/\.$/, "")}. Ten tus ${booking.sacks} ${booking.sacks === 1 ? "saco" : "sacos"} listos en ${item.pickup_point}.`;
  }
  notifyTransport(uid, item.id, title, text);
  if (demo.busy) renderDemo();
  else showNote(title, text, "truck");
}

function fillGroup(group) {
  group.joined = group.goal;
  onGroupComplete(group);
}

function cancelGroup(group, reason) {
  if (group.status === "cancelado") return;
  group.status = "cancelado";
  group.cancel_reason = reason;
  window.clearTimeout(demo.orderTimers[`gr-${group.id}`]);
  const db = demo.db;
  db.orders
    .filter((order) => order.group_id === group.id && order.status !== "cancelado")
    .forEach((order) => {
      window.clearTimeout(demo.orderTimers[order.id]);
      order.status = "cancelado";
      order.cancel_reason = reason;
      order.refund = order.total;
      db.order_events.push({ id: `evt_${pad(db.order_events.length + 1)}`, order_id: order.id, step: order.step, status: "cancelado", label: "Compra cancelada", at: "Hoy" });
      db.notifications.push({
        id: `ntf_${pad(db.notifications.length + 1)}`,
        order_id: order.id,
        transport_id: null,
        user_id: order.user_id,
        title: "Compra en grupo cancelada",
        body: `${reason}. Te devolvemos S/ ${order.total.toFixed(2)}.`,
        channels: demo.prefs.whatsapp ? ["app", "whatsapp"] : ["app"],
        sent_at: "Hoy",
        read: false,
      });
    });
  showNote("Compra en grupo cancelada", `${reason}. Se avisó a los participantes.`, "close");
}

function handleGroupAction(action, button) {
  if (action === "group" || action === "orders-group") {
    demo.sheet = { type: "groups" };
  } else if (action === "gr-open") {
    demo.sheet = { type: "group-detail", id: button.dataset.group, qty: 1 };
  } else if (action === "gr-back") {
    demo.gform = null;
    demo.sheet = { type: "groups" };
  } else if (action === "gr-new") {
    demo.gform = defaultGform();
    demo.sheet = { type: "group-new" };
  } else if (action === "gr-create") {
    createGroup();
    return true;
  } else if (action === "gr-join") {
    if (demo.busy) return true;
    joinGroup();
    return true;
  } else if (action === "gr-deadline") {
    const group = findGroup(demo.sheet?.id);
    if (group && group.status === "abierto") {
      if (group.joined < group.goal) cancelGroup(group, "No se juntaron todos los sacos a tiempo");
      else {
        onGroupComplete(group);
        showNote("¡Meta lista!", "Se completó el grupo y se hará el pedido al proveedor.", "checkCircle");
      }
      return true;
    }
  } else if (action === "confirm-ask") {
    demo.sheet.confirm = button.dataset.what;
  } else if (action === "confirm-no") {
    demo.sheet.confirm = null;
  } else if (action === "confirm-yes") {
    const what = button.dataset.what;
    demo.sheet.confirm = null;
    if (what === "group") {
      const group = findGroup(demo.sheet.id);
      if (group) cancelGroup(group, "El organizador canceló la compra");
      return true;
    }
    if (what === "sale") {
      const listing = demo.db.sale_listings.find((x) => x.id === demo.sheet.id);
      if (listing) {
        listing.status = "cancelada";
        window.clearTimeout(demo.orderTimers[`sl-${listing.id}`]);
        showNote("Publicación cancelada", "Ya no aparece para los compradores.", "close");
      }
      return true;
    }
    if (what === "transport") {
      const item = findTransport(demo.sheet.id);
      if (item) cancelTransport(item, "El conductor canceló el viaje");
      return true;
    }
  }
  renderDemo();
  return true;
}

/* ---------- Transporte: cancelar el viaje propio ---------- */

function cancelTransport(item, reason) {
  if (item.status === "cancelado") return;
  item.status = "cancelado";
  window.clearTimeout(demo.orderTimers[`tr-${item.id}`]);
  demo.db.transport_bookings
    .filter((row) => row.transport_id === item.id && row.status === "reservado")
    .forEach((row) => {
      row.status = "cancelado";
    });
  notifyTransport(demo.profile?.userId || null, item.id, "Transporte cancelado", `${item.origin} → ${item.destination} · ${reason}`);
  showNote("Transporte cancelado", `${reason}. Se avisó a quienes se habían unido.`, "close");
}

function simulateDeparture(item) {
  if (item.status === "cancelado") return;
  if (item.taken < item.min_sacks) {
    cancelTransport(item, "No se juntó el cupo mínimo para salir");
  } else {
    showNote("¡Sale a tu hora!", `Se juntaron ${item.taken} sacos. Buen viaje a ${item.destination}.`, "truck");
  }
}

/* =========================================================
   AGREGADO · Avisos automáticos (notificaciones a todos los usuarios)
   ========================================================= */

const RULE_DEFS = [
  { id: "rule_group", kind: "group", trigger: "Alguien inicia una compra en grupo", audience: "Agricultores de la zona", base: 124 },
  { id: "rule_transport", kind: "transport", trigger: "Alguien inicia un transporte compartido", audience: "Agricultores con cosecha cerca", base: 86 },
  { id: "rule_buyer", kind: "buyer", trigger: "Un comprador pide un producto", audience: "Agricultores que siembran ese cultivo", base: 37 },
  { id: "rule_sale", kind: "sale", trigger: "Alguien publica su cosecha a la venta", audience: "Compradores registrados", base: 18 },
  { id: "rule_frost", kind: "frost", trigger: "Alerta de helada en la zona", audience: "Todos los agricultores de la zona", base: 210 },
  { id: "rule_price", kind: "price", trigger: "Sube el precio de un cultivo", audience: "Agricultores con ese cultivo", base: 58 },
  { id: "rule_group_done", kind: "group_done", trigger: "Se completa la meta de una compra en grupo", audience: "Quienes compraron: WhatsApp del organizador para que paguen", base: 22 },
  { id: "rule_transport_done", kind: "transport_done", trigger: "Se llenan los cupos de un transporte", audience: "Quienes reservaron: WhatsApp del chofer para que estén listos", base: 9 },
];
const KIND_ICON = { group_done: "checkCircle", transport_done: "checkCircle", group: "users", transport: "truck", buyer: "search", sale: "money", frost: "alert", price: "arrowUp", order: "package" };
const BR_SEED = [
  { id: "BRQ-0001", buyer_name: "Restaurante El Huerto", crop_name: "Maíz", kg: 400, price_per_kg: 1.25, destination: "Huancayo", deadline: "Vie 11 dic" },
  { id: "BRQ-0002", buyer_name: "Mercado Mayorista de Huancayo", crop_name: "Papa Yungay", kg: 2000, price_per_kg: 1.22, destination: "Huancayo", deadline: "Lun 14 dic" },
  { id: "BRQ-0003", buyer_name: "Acopiadora Andes", crop_name: "Haba", kg: 800, price_per_kg: 2.0, destination: "Jauja", deadline: "Mar 15 dic" },
];

Object.assign(demo.db, { app_notifications: [], broadcasts: [], automation_rules: [], buyer_requests: [], buyer_offers: [], sale_listings: [], sale_leads: [] });
demo.pushTimer = null;
demo.sform = null;

function seedAlerts() {
  const db = demo.db;
  ["app_notifications", "broadcasts", "buyer_offers", "sale_listings", "sale_leads", "automation_rules", "buyer_requests"].forEach((t) => {
    db[t].length = 0;
  });
  RULE_DEFS.forEach((r) =>
    db.automation_rules.push({ id: r.id, kind: r.kind, trigger: r.trigger, audience: r.audience, recipients: r.base, enabled: true, sent: 0 })
  );
  BR_SEED.forEach((item) => db.buyer_requests.push({ ...item, status: "abierto" }));
  demo.sform = null;
}
seedAlerts();

function ruleFor(kind) {
  return demo.db.automation_rules.find((r) => r.kind === kind);
}

function unreadFeed() {
  return demo.db.app_notifications.filter((n) => n.direction === "in" && !n.read).length;
}

function addFeed(row) {
  const db = demo.db;
  const n = { id: `app_${pad(db.app_notifications.length + 1)}`, read: false, created_at: "Ahora", ...row };
  db.app_notifications.push(n);
  return n;
}

function showPush(n) {
  if (demo.stage !== "app") return;
  if (demo.busy) {
    renderDemo();
    return;
  }
  window.clearTimeout(demo.pushTimer);
  demo.flash = { type: "push", id: n.id };
  renderDemo();
  demo.pushTimer = window.setTimeout(() => {
    if (demo.flash?.type === "push" && demo.flash.id === n.id) {
      demo.flash = null;
      renderDemo();
    }
  }, 6500);
}

/* Disparador central: registra el aviso masivo y, si llega al usuario, lo muestra. */
function broadcast({ kind, title, body, target, own = false, record = null }) {
  const rule = ruleFor(kind);
  const db = demo.db;
  const recipients = rule.enabled ? rule.recipients : 0;
  db.broadcasts.push({
    id: `bcs_${pad(db.broadcasts.length + 1)}`,
    rule_id: rule.id,
    kind,
    title,
    target_type: target.type,
    target_id: target.id || null,
    recipients,
    status: rule.enabled ? "enviado" : "pausado",
    direction: own ? "saliente" : "entrante",
    created_at: "2026-12-05",
  });
  if (!rule.enabled) return null;
  rule.sent += 1;
  if (own) {
    if (window.Push) window.Push.publish({ kind, record, target }); // aviso real a los demás celulares
    return addFeed({ direction: "out", kind, title: `Avisaste a ${recipients} ${kind === "sale" ? "compradores" : "agricultores"}`, body: title, target, read: true });
  }
  const n = addFeed({ direction: "in", kind, title, body, target });
  showPush(n);
  return n;
}

function openTarget(t) {
  demo.flash = null;
  if (t.type === "group" && findGroup(t.id)) demo.sheet = { type: "group-detail", id: t.id, qty: 1 };
  else if (t.type === "transport" && findTransport(t.id)) demo.sheet = { type: "transport-detail", id: t.id, qty: 1 };
  else if (t.type === "buyer-request") demo.sheet = { type: "buyer-request", id: t.id, kg: null };
  else if (t.type === "sale") demo.sheet = { type: "sale-detail", id: t.id };
  else if (t.type === "order") demo.sheet = { type: "order", id: t.id };
  else if (t.type === "frost") demo.sheet = { type: "frost" };
  else if (t.type === "market") {
    demo.sheet = null;
    demo.tab = "vender";
    if (demo.crops.some((c) => c.id === t.id)) demo.cropId = t.id;
  } else demo.sheet = null;
}

/* ---------- Eventos simulados de otros usuarios ---------- */

function simulateEvent(kind) {
  const db = demo.db;
  const p = demo.profile;
  const crop = currentCrop();
  const district = p?.district || "Chupaca";
  let n = null;

  if (kind === "group") {
    const g = { id: `GRP-${pad(db.group_buys.length + 1)}`, product_name: "Abono orgánico", unit_price: 18, goal: 24, joined: 6, organizer_name: "Elena Rojas", organizer_user_id: null, sector: p?.sector || "Tu zona", pickup_point: `Local comunal de ${district}`, deadline: "Lun 14 dic", deadline_order: 2.5, discount_pct: 15, status: "abierto", cancel_reason: null };
    db.group_buys.push(g);
    n = broadcast({ kind, title: "Nueva compra en grupo cerca de ti", body: `Elena Rojas organiza ${g.product_name} a S/ 18.00 el saco. Faltan ${grFree(g)} sacos.`, target: { type: "group", id: g.id } });
  } else if (kind === "transport") {
    const t = { id: `TRP-${pad(db.transports.length + 1)}`, owner_user_id: null, driver: "Camión Los Pinos", vehicle: "Camión 5 t", origin: district, destination: "Lima", depart: "Mañana, 6:00 a. m.", depart_order: 1.2, arrive: "Mañana, 1:00 p. m.", price_per_kg: 0.08, capacity: 30, taken: 10, pickup_point: `${district} · Plaza`, distance_km: 3, rating: 4.7, trips: 35, cargo: "Papa, maíz y granos", min_sacks: 15, status: "abierto" };
    db.transports.push(t);
    n = broadcast({ kind, title: "Nuevo transporte a Lima", body: `Sale mañana 6:00 a. m. desde ${district}. S/ 0.08 por kilo, quedan ${trFree(t)} sacos.`, target: { type: "transport", id: t.id } });
  } else if (kind === "buyer") {
    const r = { id: `BRQ-${pad(db.buyer_requests.length + 1)}`, buyer_name: "Mercado Mayorista de Huancayo", crop_name: crop.name, kg: 600, price_per_kg: Number((crop.price + 0.08).toFixed(2)), destination: "Huancayo", deadline: "Vie 11 dic", status: "abierto" };
    db.buyer_requests.push(r);
    n = broadcast({ kind, title: `Un comprador busca ${crop.name}`, body: `${r.buyer_name} paga S/ ${r.price_per_kg.toFixed(2)} por kilo por ${r.kg} kg.`, target: { type: "buyer-request", id: r.id } });
  } else if (kind === "frost") {
    n = broadcast({ kind, title: "Alerta de helada esta noche", body: `Bajará a -2 °C en ${district}. Protege tu ${crop.name}.`, target: { type: "frost" } });
  } else if (kind === "price") {
    const before = crop.price;
    crop.previousPrice = before;
    crop.price = Number((before * 1.08).toFixed(2));
    crop.series = [...crop.series.slice(1), crop.price];
    crop.trend = "up";
    crop.updated = "Actualizado ahora";
    n = broadcast({ kind, title: `Sube el precio de ${crop.name}`, body: `De S/ ${before.toFixed(2)} a S/ ${crop.price.toFixed(2)} por kilo. Buen momento para vender.`, target: { type: "market", id: crop.id } });
  }

  if (!n) showNote("Aviso automático pausado", "Esa regla está desactivada en Reglas de avisos.", "bell");
}

/* ---------- Centro de avisos y reglas ---------- */

function bellButton() {
  if (!inDemoApp()) return "";
  const unread = unreadFeed();
  return `<button type="button" class="greeting__settings greeting__bell" data-action="notifs" aria-label="Avisos${unread ? `, ${unread} nuevos` : ""}">
    ${icon("bell")}${unread ? `<span class="ord-badge greeting__badge">${unread}</span>` : ""}
  </button>`;
}

function pushBanner(id) {
  const n = demo.db.app_notifications.find((item) => item.id === id);
  if (!n) return "";
  return `<button type="button" class="app-banner app-banner--note app-banner--tap" data-action="notif-open" data-notif="${esc(n.id)}">
    <span class="app-banner__icon">${icon(KIND_ICON[n.kind] || "bell")}</span>
    <span class="app-banner__body"><strong>${esc(n.title)}</strong><span>${esc(n.body)}</span></span>
    <span class="ntf-open">Abrir</span>
  </button>`;
}

function notifRow(n) {
  return `<button type="button" class="ntf-row ${n.read ? "" : "is-unread"}" data-action="notif-open" data-notif="${esc(n.id)}">
    <span class="ntf-ico ntf-ico--${n.kind}">${icon(KIND_ICON[n.kind] || "bell")}</span>
    <span class="ntf-row__body">
      <strong>${esc(n.title)}</strong>
      <span>${esc(n.body)}</span>
      <em>${n.direction === "out" ? "Enviado por tu evento" : "Aviso automático"} · ${esc(n.created_at)}</em>
    </span>
    ${n.read ? "" : `<span class="ntf-dot" aria-label="Nuevo"></span>`}
  </button>`;
}

function runPushTest() {
  const MSG = {
    ok: ["Aviso en camino", "En 15 segundos te llega. Cierra la app o bloquea el celular.", "bell"],
    web: ["Solo en la app instalada", "Los avisos reales funcionan en el APK, no en el navegador.", "alert"],
    config: ["Falta configurar", "Completa los datos del servidor en push.js.", "alert"],
    token: ["Activa las notificaciones", "Acepta el permiso de notificaciones y vuelve a probar.", "alert"],
    red: ["Sin conexión", "Conéctate a internet y vuelve a probar.", "alert"],
  };
  if (!window.Push) return;
  window.Push.test(15).then((r) => {
    const [t, s, i] = MSG[r] || MSG.red;
    showNote(t, s, i);
  });
}

function notifsSheet() {
  const list = demo.db.app_notifications.slice().reverse();
  const SIM = [
    ["group", "Alguien inicia una compra en grupo"],
    ["transport", "Alguien inicia un transporte"],
    ["buyer", "Un comprador pide mi cultivo"],
    ["frost", "Llega una alerta de helada"],
    ["price", "Sube el precio de mi cultivo"],
  ];
  return sheetShell(
    "Avisos",
    `<div class="ntf-actions">
      <button type="button" class="btn btn--ghost" data-action="notif-read-all">${icon("check")} Marcar todo como leído</button>
      <button type="button" class="btn btn--ghost" data-action="rules">${icon("settings")} Reglas de avisos</button>
    </div>
    ${list.length ? `<div class="ntf-list">${list.map(notifRow).join("")}</div>` : `<div class="ord-empty"><span class="ord-empty__icon">${icon("bell")}</span><strong>Aún no tienes avisos</strong><p>Cuando alguien inicie un evento, un comprador pida tu cultivo o haya una helada, te avisaremos aquí.</p></div>`}
    <h3 class="ord-h">Probar avisos automáticos (demo)</h3>
    <p class="sheet-note">Cada botón simula lo que haría otro usuario. Te llega el aviso y al tocarlo te lleva al evento.</p>
    <div class="ntf-sim">
      ${SIM.map(([kind, label]) => `<button type="button" class="btn btn--ghost" data-action="sim-event" data-kind="${kind}">${icon(KIND_ICON[kind])} ${label}</button>`).join("")}
    </div>
    <h3 class="ord-h">Probar aviso real al celular</h3>
    <p class="sheet-note">Te llega una notificación de verdad en 15 segundos. Cierra la app o bloquea el celular para comprobarlo; al tocarla, te lleva al evento.</p>
    <div class="ntf-sim">
      <button type="button" class="btn btn--ghost" data-action="push-test">${icon("bell")} Enviarme un aviso real</button>
    </div>`,
    { sub: unreadFeed() ? `${unreadFeed()} nuevos` : "Todo al día", className: "sheet--tall" }
  );
}

function rulesSheet() {
  return sheetShell(
    "Reglas de avisos",
    `<p class="sheet-note">Estos avisos salen solos, sin que nadie los envíe. Apaga los que no quieras recibir o enviar.</p>
    <div class="ntf-list">
      ${demo.db.automation_rules
        .map(
          (r) => `<div class="rule-row">
            <span class="ntf-ico ntf-ico--${r.kind}">${icon(KIND_ICON[r.kind])}</span>
            <span class="ntf-row__body">
              <strong>${esc(r.trigger)}</strong>
              <span>Avisa a: ${esc(r.audience)} (≈ ${r.recipients})</span>
              <em>${r.sent} ${r.sent === 1 ? "aviso enviado" : "avisos enviados"}</em>
            </span>
            <button type="button" class="sw ${r.enabled ? "is-on" : ""}" role="switch" aria-checked="${r.enabled}" aria-label="${esc(r.trigger)}" data-action="rule-toggle" data-rule="${esc(r.id)}"><i></i></button>
          </div>`
        )
        .join("")}
    </div>
    <button type="button" class="btn btn--ghost tr-back" data-action="notifs">${icon("arrowLeft")} Volver a los avisos</button>`,
    { sub: "Automatizaciones activas", className: "sheet--tall" }
  );
}

/* ---------- Pedidos de compradores y publicar cosecha ---------- */

function userHasCrop(name) {
  return demo.crops.some((c) => c.name === name);
}

function requestsCard() {
  if (!inDemoApp()) return "";
  const open = demo.db.buyer_requests.filter((r) => r.status === "abierto").length;
  return `<button type="button" class="group-card ord-card" data-action="requests">
    <span class="group-card__icon">${icon("store")}</span>
    <span class="group-card__body"><strong>Pedidos de compradores</strong><span>${open} buscan productos. Publica tu cosecha para vender.</span></span>
    <span class="group-card__chev">${icon("chevronRight")}</span>
  </button>`;
}

function requestRow(r) {
  const offer = demo.db.buyer_offers.find((o) => o.request_id === r.id && o.status === "enviada");
  const chips = [];
  if (offer) chips.push(`<span class="chip chip--green">Oferta enviada</span>`);
  if (userHasCrop(r.crop_name)) chips.push(`<span class="chip chip--amber">Tienes este cultivo</span>`);
  return `<button type="button" class="tr-row" data-action="br-open" data-request="${esc(r.id)}">
    <span class="tr-row__top">
      <span class="icon-tile">${icon("store")}</span>
      <span class="tr-row__body"><strong>${esc(r.buyer_name)}</strong><span>Busca ${r.kg} kg de ${esc(r.crop_name)}</span><span>Entrega en ${esc(r.destination)} · hasta ${esc(r.deadline)}</span></span>
      <span class="tr-row__price"><strong>${trPrice(r.price_per_kg)}</strong><small>por kilo</small></span>
    </span>
    ${chips.length ? `<span class="tr-row__chips">${chips.join("")}</span>` : ""}
  </button>`;
}

function listingRow(l) {
  const leads = demo.db.sale_leads.filter((x) => x.listing_id === l.id).length;
  return `<button type="button" class="tr-row ${l.status === "cancelada" ? "is-cancelled" : ""}" data-action="sale-open" data-listing="${esc(l.id)}">
    <span class="tr-row__top">
      <span class="icon-tile">${icon("money")}</span>
      <span class="tr-row__body"><strong>${esc(l.crop_name)} · ${l.kg} kg</strong><span>Disponible ${esc(l.available_from.toLowerCase())}</span></span>
      <span class="tr-row__price"><strong>${trPrice(l.price_per_kg)}</strong><small>por kilo</small></span>
    </span>
    <span class="tr-row__chips">${l.status === "cancelada" ? `<span class="chip chip--red">Cancelada</span>` : `<span class="chip chip--green">Publicada</span><span class="chip chip--gray">${leads} ${leads === 1 ? "interesado" : "interesados"}</span>`}</span>
  </button>`;
}

function requestsSheet() {
  const reqs = demo.db.buyer_requests.filter((r) => r.status === "abierto").slice().reverse();
  const mine = demo.db.sale_listings.slice().reverse();
  return sheetShell(
    "Pedidos de compradores",
    `<button type="button" class="btn btn--ghost tr-new-btn" data-action="sale-new">${icon("plus")} Publicar mi cosecha para vender</button>
    ${mine.length ? `<h3 class="ord-h">Mis publicaciones</h3><div class="tr-list">${mine.map(listingRow).join("")}</div>` : ""}
    <h3 class="ord-h">Compradores que buscan</h3>
    <div class="tr-list">${reqs.map(requestRow).join("")}</div>`,
    { sub: "Ofrece tu cosecha o publica la tuya", className: "sheet--tall" }
  );
}

function requestDetailSheet(id, kgValue) {
  const r = demo.db.buyer_requests.find((x) => x.id === id);
  if (!r) return "";
  const offer = demo.db.buyer_offers.find((o) => o.request_id === r.id && o.status === "enviada");
  const kg = Math.max(1, Math.min(r.kg, Math.floor(Number(kgValue) || Math.min(r.kg, 300))));
  const has = userHasCrop(r.crop_name);
  const rows = [
    ["Comprador", r.buyer_name],
    ["Producto", r.crop_name],
    ["Cantidad que busca", `${r.kg} kg`],
    ["Paga", `${trPrice(r.price_per_kg)} por kilo`],
    ["Entrega en", r.destination],
    ["Fecha límite", r.deadline],
  ];
  const action = offer
    ? `<div class="tr-mine"><span class="chip chip--green">${icon("checkCircle")} Ya enviaste tu oferta</span><strong>${offer.kg} kg · ${trPrice(offer.total)}</strong><span>El comprador te escribirá o puedes hablarle por WhatsApp.</span></div>`
    : `<label class="sheet-field"><span class="sheet-label">¿Cuántos kilos ofreces?</span><input class="sheet-input" type="number" min="1" max="${r.kg}" value="${kg}" data-br-kg /></label>
       <div class="contribution-card"><span>Recibirías</span><strong data-br-total>${trPrice(kg * r.price_per_kg)}</strong></div>
       <button type="button" class="btn btn--primary" data-action="br-offer">${icon("money")} Ofrecer mi cosecha</button>`;
  return sheetShell(
    "Pedido de comprador",
    `${has ? `<div class="saving-banner">${icon("sprout")}<span><strong>Tienes ${esc(r.crop_name)}.</strong> Este pedido es para ti.</span></div>` : ""}
    <dl class="detail-list">${rows.map(([l, v]) => `<div class="detail-list__row"><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    ${action}
    ${waButton("buyerreq", r.id, "Hablar con el comprador por WhatsApp")}
    <button type="button" class="btn btn--ghost tr-back" data-action="requests">${icon("arrowLeft")} Ver todos los pedidos</button>`,
    { sub: r.buyer_name, className: "sheet--tall" }
  );
}

function defaultSform() {
  const crop = currentCrop();
  return { errors: {}, data: { crop: crop.name, kg: "300", price: String(crop.price.toFixed(2)), from: "Mañana" } };
}

function saleNewSheet() {
  if (!demo.sform) demo.sform = defaultSform();
  const f = demo.sform;
  const field = (key, label, hint = "") => `<label class="field ob-field ${f.errors[key] ? "has-error" : ""}"><span>${esc(label)}</span>
    <input type="text" data-sf="${key}" value="${esc(f.data[key])}" inputmode="decimal" autocomplete="off" />
    ${f.errors[key] ? `<em class="ob-error">${esc(f.errors[key])}</em>` : hint ? `<em class="ob-hint">${esc(hint)}</em>` : ""}</label>`;
  const select = (key, label, options) => `<label class="field ob-field"><span>${esc(label)}</span><select class="sheet-select" data-sf="${key}">${options.map((o) => `<option value="${esc(o)}" ${f.data[key] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></label>`;
  return sheetShell(
    "Publicar mi cosecha",
    `<p class="sheet-note">Los compradores registrados recibirán un aviso y podrán escribirte.</p>
    <div class="sheet-form">
      ${select("crop", "¿Qué vendes?", demo.crops.map((c) => c.name))}
      <div class="ob-pair">${field("kg", "Kilos disponibles")}${field("price", "Precio por kilo (S/)")}</div>
      ${select("from", "Disponible desde", ["Hoy", "Mañana", "Lun 7 dic", "Mar 8 dic"])}
      <button type="button" class="btn btn--primary" data-action="sale-create">${icon("checkCircle")} Publicar para vender</button>
      <button type="button" class="btn btn--ghost tr-back" data-action="requests">${icon("arrowLeft")} Volver</button>
    </div>`,
    { sub: "Tú publicas, ellos te escriben", className: "sheet--tall" }
  );
}

function saleDetailSheet(id, confirm) {
  const l = demo.db.sale_listings.find((x) => x.id === id);
  if (!l) return "";
  const leads = demo.db.sale_leads.filter((x) => x.listing_id === l.id);
  const rows = [["Cultivo", l.crop_name], ["Cantidad", `${l.kg} kg`], ["Precio", `${trPrice(l.price_per_kg)} por kilo`], ["Disponible", l.available_from], ["Estado", l.status === "cancelada" ? "Cancelada" : "Publicada"]];
  let action = "";
  if (l.status === "cancelada") action = `<div class="tr-mine"><span class="chip chip--red">Publicación cancelada</span></div>`;
  else if (confirm === "cancel-sale") action = confirmBox("¿Cancelar esta publicación?", "Ya no aparecerá para los compradores.", "Sí, cancelar publicación", "sale");
  else action = `<button type="button" class="btn btn--danger-outline" data-action="confirm-ask" data-what="cancel-sale">${icon("close")} Cancelar publicación</button>`;
  return sheetShell(
    "Mi publicación",
    `<dl class="detail-list">${rows.map(([a, b]) => `<div class="detail-list__row"><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
    <h3 class="ord-h">Compradores interesados</h3>
    ${leads.length ? `<ul class="ord-notifs">${leads.map((x) => `<li><span class="ord-notifs__icon">${icon("store")}</span><span class="ord-notifs__body"><strong>${esc(x.buyer_name)}</strong><span>Quiere ${x.kg} kg</span></span></li>`).join("")}</ul>
      ${waButton("buyerlead", leads[leads.length - 1].id, `WhatsApp con ${leads[leads.length - 1].buyer_name}`)}` : `<p class="sheet-note">Aún nadie se interesó. Te avisaremos cuando llegue alguien.</p>`}
    ${action}
    <button type="button" class="btn btn--ghost tr-back" data-action="requests">${icon("arrowLeft")} Ver pedidos y publicaciones</button>`,
    { sub: `${l.crop_name} · ${l.kg} kg`, className: "sheet--tall" }
  );
}

function createListing() {
  const f = demo.sform;
  const d = f.data;
  const kg = Number(String(d.kg).replace(",", "."));
  const price = Number(String(d.price).replace(",", "."));
  const errors = {};
  if (!(kg >= 1 && kg <= 100000)) errors.kg = "Escribe los kilos.";
  if (!(price > 0 && price <= 100)) errors.price = "Precio inválido.";
  f.errors = errors;
  if (Object.keys(errors).length) {
    renderDemo();
    return;
  }
  const db = demo.db;
  const listing = { id: `SAL-${pad(db.sale_listings.length + 1)}`, user_id: demo.profile?.userId || null, crop_name: d.crop, kg, price_per_kg: price, available_from: d.from, status: "activa", created_at: "2026-12-05" };
  db.sale_listings.push(listing);
  broadcast({ kind: "sale", title: `${listing.crop_name} · ${kg} kg a ${trPrice(price)} por kilo`, target: { type: "sale", id: listing.id }, own: true, record: listing });
  demo.sform = null;
  demo.sheet = { type: "sale-detail", id: listing.id };
  showNote("Cosecha publicada", "Avisamos a los compradores registrados.", "money");

  window.clearTimeout(demo.orderTimers[`sl-${listing.id}`]);
  demo.orderTimers[`sl-${listing.id}`] = window.setTimeout(() => {
    const l = db.sale_listings.find((x) => x.id === listing.id);
    if (!l || l.status !== "activa" || demo.stage !== "app") return;
    const lead = { id: `lead_${pad(db.sale_leads.length + 1)}`, listing_id: l.id, buyer_name: "Restaurante El Huerto", kg: Math.max(1, Math.round(l.kg / 2)) };
    db.sale_leads.push(lead);
    const n = addFeed({ direction: "in", kind: "buyer", title: "Un comprador quiere tu cosecha", body: `${lead.buyer_name} pide ${lead.kg} kg de ${l.crop_name}.`, target: { type: "sale", id: l.id } });
    showPush(n);
  }, 8000);
}

function offerToRequest() {
  const r = demo.db.buyer_requests.find((x) => x.id === demo.sheet?.id);
  if (!r || demo.db.buyer_offers.find((o) => o.request_id === r.id && o.status === "enviada")) return;
  const kg = Math.max(1, Math.min(r.kg, Math.floor(Number(demo.sheet.kg) || Math.min(r.kg, 300))));
  const db = demo.db;
  db.buyer_offers.push({ id: `off_${pad(db.buyer_offers.length + 1)}`, request_id: r.id, user_id: demo.profile?.userId || null, kg, total: Number((kg * r.price_per_kg).toFixed(2)), status: "enviada", sync: demo.offline ? "pendiente" : "sincronizado" });
  showNote("Oferta enviada", `${kg} kg a ${r.buyer_name}.`, "money");
}

function handleAlertAction(action, button) {
  if (action === "notifs") {
    demo.sheet = { type: "notifs" };
  } else if (action === "notif-open") {
    const n = demo.db.app_notifications.find((item) => item.id === button.dataset.notif);
    if (n) {
      n.read = true;
      openTarget(n.target);
    }
  } else if (action === "notif-read-all") {
    demo.db.app_notifications.forEach((n) => {
      n.read = true;
    });
  } else if (action === "rules") {
    demo.sheet = { type: "rules" };
  } else if (action === "rule-toggle") {
    const rule = demo.db.automation_rules.find((r) => r.id === button.dataset.rule);
    if (rule) {
      rule.enabled = !rule.enabled;
      if (window.Push) window.Push.syncSoon();
    }
  } else if (action === "sim-event") {
    simulateEvent(button.dataset.kind);
    return true;
  } else if (action === "requests") {
    demo.sform = null;
    demo.sheet = { type: "buyer-requests" };
  } else if (action === "br-open") {
    demo.sheet = { type: "buyer-request", id: button.dataset.request, kg: null };
  } else if (action === "br-offer") {
    if (demo.busy) return true;
    offerToRequest();
    return true;
  } else if (action === "sale-new") {
    demo.sform = defaultSform();
    demo.sheet = { type: "sale-new" };
  } else if (action === "sale-create") {
    createListing();
    return true;
  } else if (action === "sale-open") {
    demo.sheet = { type: "sale-detail", id: button.dataset.listing };
  } else if (action === "push-test") {
    runPushTest();
    return true;
  }
  renderDemo();
  return true;
}

function queue(fn, delay) {
  const timer = window.setTimeout(fn, delay);
  demo.timers.push(timer);
  return timer;
}

function clearTimers() {
  demo.timers.forEach((timer) => window.clearTimeout(timer));
  demo.timers = [];
}

function currentCrop() {
  return getCrop(demo.crops, demo.cropId);
}

function renderDemo() {
  if (!demo.root) return;
  if (demo.stage !== "app") {
    renderOnboarding();
    return;
  }

  let content = "";
  let overlays = "";

  if (demo.tab === "home") {
    content = homeMarkup({
      crops: demo.crops,
      cropId: demo.cropId,
      offline: demo.offline,
    });
  } else if (demo.tab === "lote") {
    content = loteMarkup({
      crops: demo.crops,
      cropId: demo.cropId,
      offline: demo.offline,
    });
  } else {
    content = venderMarkup({
      crops: demo.crops,
      cropId: demo.cropId,
      offline: demo.offline,
    });
  }

  if (demo.flash?.type === "saving") overlays += savingBanner();
  if (demo.flash?.type === "success") overlays += successBanner(demo.offline);
  if (demo.flash?.type === "push") overlays += pushBanner(demo.flash.id);
  if (demo.flash?.type === "note") {
    overlays += noteBanner(demo.flash.title, demo.flash.sub, demo.flash.iconName);
  }
  if (demo.error && demo.flash?.type !== "saving" && demo.flash?.type !== "success") {
    overlays += errorBanner();
  }

  if (demo.sheet?.type === "frost") overlays += frostSheet(currentCrop());
  if (demo.sheet?.type === "register") {
    overlays += registerSheet(demo.sheet, demo.crops);
  }
  if (demo.sheet?.type === "passport") overlays += passportSheet(currentCrop());
  if (demo.sheet?.type === "buyers") overlays += buyersSheet(currentCrop());
  if (demo.sheet?.type === "collective") overlays += collectiveSheet(demo.sheet);
  if (demo.sheet?.type === "transport") overlays += transportListSheet();
  if (demo.sheet?.type === "transport-detail") overlays += transportDetailSheet(demo.sheet.id, demo.sheet.qty, demo.sheet.confirm);
  if (demo.sheet?.type === "notifs") overlays += notifsSheet();
  if (demo.sheet?.type === "rules") overlays += rulesSheet();
  if (demo.sheet?.type === "buyer-requests") overlays += requestsSheet();
  if (demo.sheet?.type === "buyer-request") overlays += requestDetailSheet(demo.sheet.id, demo.sheet.kg);
  if (demo.sheet?.type === "sale-new") overlays += saleNewSheet();
  if (demo.sheet?.type === "sale-detail") overlays += saleDetailSheet(demo.sheet.id, demo.sheet.confirm);
  if (demo.sheet?.type === "groups") overlays += groupsSheet();
  if (demo.sheet?.type === "group-detail") overlays += groupDetailSheet(demo.sheet.id, demo.sheet.qty, demo.sheet.confirm);
  if (demo.sheet?.type === "group-new") overlays += groupNewSheet();
  if (demo.sheet?.type === "transport-new") overlays += transportNewSheet();
  if (demo.sheet?.type === "settings") overlays += settingsSheet(demo.prefs);
  if (demo.sheet?.type === "whatsapp") overlays += whatsappSheet();
  if (demo.sheet?.type === "wa-contact") overlays += waContactSheet(demo.sheet);
  if (demo.sheet?.type === "orders") overlays += ordersSheet();
  if (demo.sheet?.type === "order") overlays += orderSheet(demo.sheet.id);
  if (demo.sheet?.type === "sale") {
    overlays += saleSheet(currentCrop(), demo.sheet.buyer);
  }
  if (demo.sheet?.type === "event") {
    const event = currentCrop().events.find((item) => item.id === demo.sheet.eventId);
    overlays += eventSheet(currentCrop(), event);
  }

  demo.root.innerHTML = phoneShell(demo.tab, content, overlays);
  const phone = demo.root.querySelector(".phone");
  phone?.classList.toggle("phone--large-type", demo.prefs.font === "large");
  updateDemoControls();
}

function updateDemoControls() {
  const labels = { home: "Inicio", lote: "Mis Lotes", vender: "Vender" };
  const crop = currentCrop();

  const offlineButton = document.querySelector('[data-demo="offline"]');
  if (offlineButton) {
    offlineButton.setAttribute("aria-pressed", String(demo.offline));
    offlineButton.innerHTML = demo.offline
      ? `${icon("checkCircle")} Volver con señal`
      : `${icon("cloudOff")} Probar sin conexión`;
  }

  const errorButton = document.querySelector('[data-demo="error"]');
  if (errorButton) {
    errorButton.setAttribute("aria-pressed", String(demo.error));
    errorButton.innerHTML = demo.error
      ? `${icon("checkCircle")} Quitar error`
      : `${icon("alert")} Probar error`;
  }

  const status = document.getElementById("demo-status");
  if (status) {
    status.textContent = `Ahora: ${labels[demo.tab]} · ${crop.name} · ${
      demo.offline ? "Sin conexión" : "Con señal"
    }${demo.error ? " · Error" : ""}`;
  }
}

function makeEvent(kind, crop, firstValue, secondValue) {
  const data = {
    sow: {
      text: `Sembraste ${crop.name.toLowerCase()}`,
      firstLabel: "Cultivo",
      firstFallback: crop.name,
      secondLabel: "Semilla",
      secondFallback: "No indicado",
    },
    input: {
      text: `Aplicaste ${firstValue || "un insumo"}`,
      firstLabel: "Insumo",
      firstFallback: "Insumo",
      secondLabel: "Cantidad",
      secondFallback: "No indicado",
    },
    water: {
      text: `Regaste ${crop.name.toLowerCase()}`,
      firstLabel: "Riego",
      firstFallback: firstValue || "Riego",
      secondLabel: "Duración",
      secondFallback: "No indicado",
    },
    harvest: {
      text: `Cosechaste ${crop.name.toLowerCase()}`,
      firstLabel: "Cosecha",
      firstFallback: firstValue || crop.name,
      secondLabel: "Cantidad",
      secondFallback: "No indicado",
    },
  }[kind];

  return {
    id: `event-${Date.now()}`,
    type: kind,
    date: "Hoy",
    text: data.text,
    fields: [
      { label: data.firstLabel, value: firstValue || data.firstFallback },
      { label: data.secondLabel, value: secondValue || data.secondFallback },
    ],
  };
}

function openRegister() {
  if (demo.busy) return;
  demo.sheet = {
    type: "register",
    step: 1,
    cropId: demo.cropId,
    kind: null,
  };
  renderDemo();
}

function handleRegisterSave() {
  if (demo.busy || !demo.sheet || demo.sheet.type !== "register") return;

  const { cropId, kind } = demo.sheet;
  const crop = getCrop(demo.crops, cropId);
  const firstValue = document.getElementById("reg-value")?.value.trim() || "";
  const secondValue = document.getElementById("reg-amount")?.value.trim() || "";
  const event = makeEvent(kind, crop, firstValue, secondValue);

  crop.events.unshift(event);
  if (kind === "harvest") crop.status = "Cosechado";
  demo.cropId = crop.id;
  demo.sheet = null;
  demo.busy = true;
  demo.flash = { type: "saving" };
  renderDemo();

  queue(() => {
    demo.flash = { type: "success" };
    renderDemo();

    queue(() => {
      demo.flash = null;
      demo.busy = false;
      renderDemo();
    }, 2000);
  }, 700);
}

function handleRetry() {
  if (demo.busy) return;

  clearTimers();
  demo.busy = true;
  demo.error = false;
  demo.flash = { type: "saving" };
  renderDemo();

  queue(() => {
    demo.flash = { type: "success" };
    renderDemo();

    queue(() => {
      demo.flash = null;
      demo.busy = false;
      renderDemo();
    }, 2000);
  }, 700);
}

function showNote(title, sub, iconName = "checkCircle") {
  if (demo.busy) return;

  clearTimers();
  demo.flash = { type: "note", title, sub, iconName };
  renderDemo();

  queue(() => {
    if (demo.flash?.type === "note") {
      demo.flash = null;
      renderDemo();
    }
  }, 2600);
}


function handleCollectivePay(state, sheet) {
  const product = COLLECTIVE_PURCHASE.products.find((p) => p.id === (sheet?.productId || "semillasPapa")) || COLLECTIVE_PURCHASE.products[0];
  const qty = Math.max(0, Math.min(COLLECTIVE_PURCHASE.total, Math.floor(Number(sheet?.qty) || 0)));
  if (qty <= 0) {
    state.note = { tone: "warn", text: "Ingresa una cantidad para calcular tu parte." };
    return;
  }
  const total = qty * product.price;
  openNewOrder(product, qty, total);
}
function resetDemo() {
  clearTimers();
  demo.tab = "home";
  demo.cropId = "yungay";
  demo.crops = cloneCrops();
  demo.offline = false;
  demo.error = false;
  demo.sheet = null;
  demo.flash = null;
  demo.busy = false;
  demo.prefs = { lang: "es", font: "normal", whatsapp: true };
  resetExtra();
  renderDemo();
}

function onDemoPhoneClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;

  if (handleExtraAction(action, button)) return;

  if (action === "tab") {
    if (demo.busy) return;
    demo.tab = button.dataset.tab;
    demo.sheet = null;
    renderDemo();
    return;
  }

  if (action === "open-crop") {
    if (demo.busy) return;
    demo.cropId = button.dataset.crop;
    demo.tab = "lote";
    demo.sheet = null;
    renderDemo();
    return;
  }

  if (action === "register") {
    openRegister();
    return;
  }

  if (action === "reg-crop") {
    if (!demo.sheet || demo.sheet.type !== "register") return;
    demo.cropId = button.dataset.crop;
    demo.sheet = {
      ...demo.sheet,
      cropId: button.dataset.crop,
      step: 2,
    };
    renderDemo();
    return;
  }

  if (action === "reg-kind") {
    if (!demo.sheet || demo.sheet.type !== "register") return;
    demo.sheet = {
      ...demo.sheet,
      kind: button.dataset.kind,
      step: 3,
    };
    renderDemo();
    return;
  }

  if (action === "reg-back") {
    if (!demo.sheet || demo.sheet.type !== "register") return;
    demo.sheet = {
      ...demo.sheet,
      step: Math.max(1, demo.sheet.step - 1),
    };
    renderDemo();
    return;
  }

  if (action === "reg-save") {
    handleRegisterSave();
    return;
  }

  if (action === "close-sheet") {
    demo.sheet = null;
    renderDemo();
    return;
  }

  if (action === "frost") {
    if (demo.busy) return;
    demo.sheet = { type: "frost" };
    renderDemo();
    return;
  }

  if (action === "passport") {
    if (demo.busy) return;
    demo.sheet = { type: "passport" };
    renderDemo();
    return;
  }

  if (action === "transport") {
    if (demo.busy) return;
    demo.sheet = { type: "transport" };
    renderDemo();
    return;
  }

  if (action === "find-buyer") {
    if (demo.busy) return;
    demo.sheet = { type: "buyers" };
    renderDemo();
    return;
  }

  if (action === "event") {
    if (demo.busy) return;
    demo.sheet = { type: "event", eventId: button.dataset.eventId };
    renderDemo();
    return;
  }

  if (action === "group") {
    if (demo.busy) return;
    demo.sheet = { type: "collective", productId: "semillasPapa", qty: 5 };
    renderDemo();
    return;
  }

  if (action === "settings") {
    if (demo.busy) return;
    demo.sheet = { type: "settings" };
    renderDemo();
    return;
  }

  if (action === "set-lang") {
    demo.prefs.lang = button.dataset.value;
    renderDemo();
    return;
  }

  if (action === "set-font") {
    demo.prefs.font = button.dataset.value;
    renderDemo();
    return;
  }

  if (action === "toggle-whatsapp") {
    demo.prefs.whatsapp = !demo.prefs.whatsapp;
    renderDemo();
    return;
  }

  if (action === "whatsapp-preview") {
    demo.sheet = { type: "whatsapp" };
    renderDemo();
    return;
  }

  if (action === "wa-reply") {
    const reply = button.dataset.reply === "proteger" ? "Cómo proteger" : "Ignorar";
    demo.sheet = null;
    showNote(`Respuesta enviada: ${reply}`, "Mantaro Integral responderá por WhatsApp.");
    return;
  }

  if (action === "accept-offer") {
    if (demo.busy) return;
    demo.sheet = { type: "sale", buyer: button.dataset.buyer };
    renderDemo();
    return;
  }

    if (action === "collective-pay") {
    if (demo.busy) return;
    handleCollectivePay(demo, demo.sheet || {});
    renderDemo();
    return;
  }

  if (action === "reserve") {
    demo.sheet = null;
    showNote("Espacio reservado", "Camión compartido a Lima · salida mañana.");
    return;
  }

  if (action === "download-contract") {
    demo.sheet = null;
    showNote("Contrato descargado", "Revisa el archivo en tu celular.");
    return;
  }

  if (action === "retry") {
    handleRetry();
  }
}

function initDemo(root) {
  demo.root = root;
  renderDemo();

  root.addEventListener("click", onDemoPhoneClick);
  bindOnboarding(root);
  root.addEventListener("change", (event) => {
    const select = event.target.closest("[data-crop-select]");
    if (select && !demo.busy) {
      demo.cropId = select.value;
      demo.sheet = null;
      renderDemo();
      return;
    }
    if (demo.sheet?.type === "collective") {
      const product = event.target.closest("[data-collective-product]");
      const qtyInput = event.target.closest("[data-collective-qty]");
      if (product) {
        demo.sheet.productId = product.value;
        renderDemo();
        return;
      }
      if (qtyInput) {
        demo.sheet.qty = Math.max(0, Math.min(COLLECTIVE_PURCHASE.total, Math.floor(Number(qtyInput.value) || 0)));
        renderDemo();
      }
    }
  });
  root.addEventListener("input", (event) => {
    if (demo.sheet?.type !== "collective") return;
    const qtyInput = event.target.closest("[data-collective-qty]");
    if (!qtyInput) return;
    demo.sheet.qty = Math.max(0, Math.min(COLLECTIVE_PURCHASE.total, Math.floor(Number(qtyInput.value) || 0)));
    renderDemo();
  });

  const offlineButton = document.querySelector('[data-demo="offline"]');
  if (offlineButton) {
    offlineButton.addEventListener("click", () => {
      clearTimers();
      demo.busy = false;
      demo.flash = null;
      demo.offline = !demo.offline;
      renderDemo();
    });
  }

  const errorButton = document.querySelector('[data-demo="error"]');
  if (errorButton) {
    errorButton.addEventListener("click", () => {
      clearTimers();
      demo.busy = false;
      demo.flash = null;
      demo.error = !demo.error;
      renderDemo();
    });
  }

  const resetButton = document.querySelector('[data-demo="reset"]');
  if (resetButton) {
    resetButton.addEventListener("click", resetDemo);
  }
}

function initGallery() {
  document.querySelectorAll("[data-screen]").forEach((slot) => {
    const screen = slot.dataset.screen;
    const state = slot.dataset.state || "normal";
    slot.innerHTML = renderScreen(screen, state);
    const phone = slot.querySelector(".phone");
    if (phone) {
      phone.setAttribute("inert", "");
      phone.setAttribute("aria-hidden", "true");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initGallery();
  const demoRoot = document.getElementById("demo-phone");
  if (demoRoot) initDemo(demoRoot);
});






