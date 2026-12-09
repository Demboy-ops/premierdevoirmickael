// Création de l'écran Matrix
const matrixEcran = document.createElement("div");
matrixEcran.id = "matrix-ecran";

matrixEcran.innerHTML = `
    <canvas id="matrix"></canvas>
    <p>Chargement...</p>
`;

document.body.appendChild(matrixEcran);


// Récupération du canvas
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");


// Fonction pour lancer la pluie Matrix
function lancerMatrix() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const lettres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const taille = 20;

    const colonnes = Math.floor(canvas.width / taille);
    const gouttes = [];

    // Position de départ des colonnes
    for (let i = 0; i < colonnes; i++) {
        gouttes[i] = 0;
    }


    function dessiner() {

        // Fond légèrement transparent
        ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Texte vert
        ctx.fillStyle = "#00ff41";
        ctx.font = taille + "px monospace";

        for (let i = 0; i < gouttes.length; i++) {

            const lettre =
                lettres[Math.floor(Math.random() * lettres.length)];

            ctx.fillText(
                lettre,
                i * taille,
                gouttes[i] * taille
            );

            // Remet certaines colonnes en haut
            if (
                gouttes[i] * taille > canvas.height &&
                Math.random() > 0.97
            ) {
                gouttes[i] = 0;
            }

            gouttes[i]++;
        }
    }


    setInterval(dessiner, 40);
}


// On récupère toutes les cartes
const cartes = document.querySelectorAll(".carte");

cartes.forEach(function(carte) {

    carte.addEventListener("click", function(event) {

        // On récupère le lien AVANT de faire quoi que ce soit
        const lien = carte.getAttribute("href");

        // Si le lien n'existe pas, on laisse le navigateur fonctionner normalement
        if (!lien) {
            return;
        }

        // On bloque temporairement l'ouverture de la page
        event.preventDefault();

        // Affiche immédiatement Matrix
        matrixEcran.style.display = "block";

        // Lance la pluie
        lancerMatrix();

        // Après 1 seconde, on ouvre le projet
        setTimeout(function() {
            window.location.href = lien;
        }, 1000);

    });

});