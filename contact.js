// =========================
// CONTACT EL DAWEY - JS
// =========================

// Vérification de l'existence du formulaire

const form = document.getElementById("contactForm");

// =========================
// INITIALISATION
// =========================

if (form) {

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        // =========================
        // RECUPERATION DES DONNEES
        // =========================

        const nom =
            document.getElementById("nom").value.trim();

        const telephone =
            document.getElementById("telephoneClient").value.trim();

        const sujet =
            document.getElementById("sujet").value.trim();

        const message =
            document.getElementById("message").value.trim();

        // =========================
        // VALIDATIONS
        // =========================

        if (!nom || !telephone || !sujet || !message) {

            alert(
                "❌ Veuillez remplir tous les champs."
            );

            return;
        }

        // Minimum message

        if (message.length < 10) {

            alert(
                "❌ Le message doit contenir au moins 10 caractères."
            );

            return;
        }

        // Vérification téléphone

        const phoneRegex = /^[0-9+\s()-]{6,20}$/;

        if (!phoneRegex.test(telephone)) {

            alert(
                "❌ Veuillez saisir un numéro de téléphone valide."
            );

            return;
        }

        // =========================
        // CREATION DU MESSAGE
        // =========================

        const newMessage = {

            id: Date.now(),

            nom: nom,

            telephone: telephone,

            sujet: sujet,

            message: message,

            date: new Date().toLocaleString("fr-FR")

        };

        // =========================
        // SAUVEGARDE LOCALSTORAGE
        // =========================

        let messages =
            JSON.parse(
                localStorage.getItem("messages")
            ) || [];

        messages.push(newMessage);

        localStorage.setItem(
            "messages",
            JSON.stringify(messages)
        );

        // =========================
        // CONFIRMATION
        // =========================

        alert(
            "✅ Votre message a été enregistré avec succès. Nous vous contacterons prochainement."
        );

        // =========================
        // RESET
        // =========================

        form.reset();

    });

}

// =========================
// FUTURE VERSION PHP / MYSQL
// =========================
//
// Plus tard nous remplacerons
// localStorage par une requête
// vers un fichier PHP.
//
// Exemple futur :
//
// fetch('save_message.php', {
//     method: 'POST',
//     body: formData
// });
//
// =========================