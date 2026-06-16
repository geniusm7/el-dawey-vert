// =========================
// EL DAWEY - CONTRIBUTEURS JS
// VERSION PUBLIQUE
// =========================

// Prix d'un plant
const PRIX_PLANT = 1000;

// Nombre total de plants disponibles
const TOTAL_PLANTS = 600;

// =========================
// ELEMENTS DOM
// =========================

const form = document.getElementById("contribForm");

const plantsInput = document.getElementById("plants");

const montantTotal = document.getElementById("montantTotal");

const totalContrib = document.getElementById("totalContrib");
const totalPlants = document.getElementById("totalPlants");
const plantsRestants = document.getElementById("plantsRestants");
const montantCollecte = document.getElementById("montantCollecte");

// =========================
// DONNEES
// =========================

let contributors =
    JSON.parse(localStorage.getItem("contributors")) || [];

// =========================
// CALCUL MONTANT
// =========================

plantsInput.addEventListener("input", () => {

    const nbPlants = Number(plantsInput.value) || 0;

    montantTotal.textContent =
        (nbPlants * PRIX_PLANT).toLocaleString() + " FCFA";

});

// =========================
// MISE A JOUR STATS
// =========================

function updateStats() {

    let totalPlantsCount = 0;

    contributors.forEach(contributor => {

        totalPlantsCount += Number(contributor.plants);

    });

    const totalMontant =
        totalPlantsCount * PRIX_PLANT;

    totalContrib.textContent =
        contributors.length;

    totalPlants.textContent =
        totalPlantsCount;

    plantsRestants.textContent =
        TOTAL_PLANTS - totalPlantsCount;

    montantCollecte.textContent =
        totalMontant.toLocaleString();

}

// =========================
// AJOUT CONTRIBUTION
// =========================

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const nom =
        form.nom.value.trim();

    const telephone =
        form.telephone.value.trim();

    const localisation =
        form.localisation.value.trim();

    const espece =
        form.espece.value;

    const plants =
        Number(form.plants.value);

    const type =
        form.type.value;

    if (!nom ||
        !telephone ||
        !localisation ||
        plants <= 0
    ) {

        alert("Veuillez remplir tous les champs.");

        return;

    }

    const plantsUtilises =
        contributors.reduce(
            (total, c) =>
            total + Number(c.plants),
            0
        );

    const plantsDisponibles =
        TOTAL_PLANTS - plantsUtilises;

    if (plants > plantsDisponibles) {

        alert(
            "Il ne reste que " +
            plantsDisponibles +
            " plants disponibles."
        );

        return;

    }

    const contribution = {

        id: Date.now(),

        nom,
        telephone,
        localisation,
        espece,
        plants,
        type,

        montant: plants * PRIX_PLANT,

        date: new Date().toLocaleDateString("fr-FR")

    };

    contributors.push(contribution);

    localStorage.setItem(
        "contributors",
        JSON.stringify(contributors)
    );

    alert(
        "Merci pour votre contribution ! 🌳"
    );

    form.reset();

    montantTotal.textContent =
        "0 FCFA";

    updateStats();

});

// =========================
// INITIALISATION
// =========================

updateStats();