// =========================
// EL DAWEY - STATISTIQUES
// =========================

// Objectif global
const OBJECTIF_ARBRES = 600;

// Récupération données
const contributors =
    JSON.parse(localStorage.getItem("contributors")) || [];

// Eléments HTML
const totalPlants =
    document.getElementById("totalPlants");

const totalContributors =
    document.getElementById("totalContributors");

const progressFill =
    document.querySelector(".progress-fill");

const progressText =
    document.getElementById("progressText");

const remainingTrees =
    document.getElementById("remainingTrees");

// =========================
// CALCULS
// =========================

let nombreContributeurs = contributors.length;

let nombrePlants = 0;

contributors.forEach(contributor => {

    nombrePlants += Number(contributor.plants);

});

// Progression
let pourcentage =
    (nombrePlants / OBJECTIF_ARBRES) * 100;

if (pourcentage > 100) {
    pourcentage = 100;
}

let arbresRestants =
    OBJECTIF_ARBRES - nombrePlants;

if (arbresRestants < 0) {
    arbresRestants = 0;
}

// =========================
// AFFICHAGE
// =========================

totalPlants.textContent =
    nombrePlants;

totalContributors.textContent =
    nombreContributeurs;

progressFill.style.width =
    pourcentage + "%";

if (progressText) {

    progressText.textContent =
        pourcentage.toFixed(1) + "% réalisé";

}

if (remainingTrees) {

    remainingTrees.textContent =
        arbresRestants;

} // =========================
// CHART ZONES
// =========================

const zoneChart = document.getElementById('zoneChart');

if (zoneChart) {

    new Chart(zoneChart, {

        type: 'bar',

        data: {

            labels: [
                'Zone A',
                'Zone B',
                'Zone C',
                'Zone D'
            ],

            datasets: [{

                label: 'Nombre d’arbres',

                data: [
                    150,
                    200,
                    120,
                    130
                ],

                backgroundColor: [
                    '#2e7d32',
                    '#388e3c',
                    '#43a047',
                    '#66bb6a'
                ]

            }]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {
                    display: false
                }

            }

        }

    });

}

// =========================
// CHART ESPECES
// =========================

const speciesChart =
    document.getElementById('speciesChart');

if (speciesChart) {

    new Chart(speciesChart, {

        type: 'pie',

        data: {

            labels: [
                'Manguiers',
                'Citronniers',
                'Orangers',
                'Neem',
                'Acacia',
                'Dattiers'
            ],

            datasets: [{

                data: [
                    180,
                    120,
                    100,
                    90,
                    60,
                    50
                ],

                backgroundColor: [
                    '#1b5e20',
                    '#2e7d32',
                    '#388e3c',
                    '#43a047',
                    '#66bb6a',
                    '#81c784'
                ]

            }]
        },

        options: {

            responsive: true

        }

    });

}