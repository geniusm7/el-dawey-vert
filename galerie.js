// =========================
// GALERIE EL DAWEY
// =========================

// Données galerie
// Plus tard elles viendront de SQLite

const galleryData = [

    {
        type: "photo",
        title: "Préparation du terrain",
        description: "Préparation des zones de plantation.",
        file: "images/plantation1.jpg"
    },

    {
        type: "photo",
        title: "Jeunes plants",
        description: "Plants prêts pour la mise en terre.",
        file: "images/plantation2.jpg"
    },

    {
        type: "photo",
        title: "Mobilisation communautaire",
        description: "Participation des habitants.",
        file: "images/plantation3.jpg"
    },

    {
        type: "video",
        title: "Présentation du projet",
        description: "Vidéo de présentation El Dawey Vert.",
        file: "videos/video1.mp4"
    },

    {
        type: "video",
        title: "Journée de plantation",
        description: "Déroulement des activités.",
        file: "videos/video2.mp4"
    }

];

// =========================
// ELEMENTS HTML
// =========================

const galleryGrid =
    document.getElementById("galleryGrid");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const closeLightbox =
    document.getElementById("closeLightbox");

// =========================
// AFFICHAGE
// =========================

function displayGallery(filter = "all") {

    galleryGrid.innerHTML = "";

    let filteredData = galleryData;

    if (filter !== "all") {

        filteredData =
            galleryData.filter(item =>
                item.type === filter
            );

    }

    filteredData.forEach(item => {

        const card =
            document.createElement("div");

        card.classList.add("gallery-item");

        if (item.type === "photo") {

            card.innerHTML = `
                <img src="${item.file}"
                     alt="${item.title}"
                     class="gallery-image">

                <div class="gallery-content">

                    <span class="media-type">
                        📷 Photo
                    </span>

                    <h3>${item.title}</h3>

                    <p>${item.description}</p>

                </div>
            `;

        } else {

            card.innerHTML = `
                <video controls>

                    <source
                        src="${item.file}"
                        type="video/mp4">

                </video>

                <div class="gallery-content">

                    <span class="media-type">
                        🎥 Vidéo
                    </span>

                    <h3>${item.title}</h3>

                    <p>${item.description}</p>

                </div>
            `;

        }

        galleryGrid.appendChild(card);

    });

    activateLightbox();

}

// =========================
// LIGHTBOX PHOTOS
// =========================

function activateLightbox() {

    const images =
        document.querySelectorAll(".gallery-image");

    images.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.style.display = "flex";

            lightboxImage.src =
                image.src;

        });

    });

}

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});

// =========================
// FILTRES
// =========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        displayGallery(filter);

    });

});

// =========================
// INITIALISATION
// =========================

displayGallery();