// =========================
// CARTE EL DAWEY - VERSION GÉOSPATIALE PRO
// =========================

// Centre de la zone El-Daway
const map = L.map('map').setView([13.8, 8.75], 13);

// Fond OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// =========================
// ZONE GLOBALE (CERCLE)
// =========================
L.circle([13.8, 8.75], {
    color: '#2e7d32',
    fillColor: '#4caf50',
    fillOpacity: 0.15,
    radius: 20000
}).addTo(map).bindPopup("🌍 Zone globale El-Daway");

// =========================
// ZONE A (POLYGONE)
// =========================
const zoneA = L.polygon([
    [13.82, 8.72],
    [13.84, 8.75],
    [13.81, 8.78],
    [13.79, 8.74]
], {
    color: "#2e7d32",
    fillColor: "#66bb6a",
    fillOpacity: 0.5
}).addTo(map);

zoneA.bindPopup(`
    <b>🌱 Zone A</b><br>
    150 arbres plantés<br>
    Manguiers - Neem
`);

// =========================
// ZONE B (POLYGONE)
// =========================
const zoneB = L.polygon([
    [13.78, 8.70],
    [13.80, 8.73],
    [13.77, 8.76],
    [13.75, 8.72]
], {
    color: "#1b5e20",
    fillColor: "#81c784",
    fillOpacity: 0.5
}).addTo(map);

zoneB.bindPopup(`
    <b>🌱 Zone B</b><br>
    200 arbres plantés<br>
    Citronniers - Orangers
`);

// =========================
// ZONE C (POLYGONE)
// =========================
const zoneC = L.polygon([
    [13.83, 8.79],
    [13.85, 8.82],
    [13.81, 8.84],
    [13.79, 8.80]
], {
    color: "#388e3c",
    fillColor: "#a5d6a7",
    fillOpacity: 0.5
}).addTo(map);

zoneC.bindPopup(`
    <b>🌱 Zone C</b><br>
    120 arbres plantés<br>
    Dattiers - Acacia
`);

// =========================
// ZONE D (POLYGONE)
// =========================
const zoneD = L.polygon([
    [13.76, 8.66],
    [13.78, 8.68],
    [13.75, 8.70],
    [13.73, 8.67]
], {
    color: "#4caf50",
    fillColor: "#c8e6c9",
    fillOpacity: 0.5
}).addTo(map);

zoneD.bindPopup(`
    <b>🌱 Zone D</b><br>
    130 arbres plantés<br>
    Zone communautaire
`);