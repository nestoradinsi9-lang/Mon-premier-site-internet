// Bouton mode sombre
const boutonTheme = document.getElementById("theme-btn");

if (boutonTheme) {
    boutonTheme.addEventListener("click", function () {
        document.body.classList.toggle("dark");
    });
}


// Animation des sections au défilement
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {
    sections.forEach(section => {
        const position = section.getBoundingClientRect().top;
        const hauteurEcran = window.innerHeight;

        if (position < hauteurEcran - 100) {
            section.classList.add("visible");
        }
    });
});


// Menu mobile
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
        menu.classList.toggle("ouvert");
    });
}


// Bouton retour en haut
const retourHaut = document.getElementById("retour-haut");

if (retourHaut) {

    window.addEventListener("scroll", function () {
        if (window.scrollY > 200) {
            retourHaut.style.display = "block";
        } else {
            retourHaut.style.display = "none";
        }
    });

    retourHaut.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

}


// Chargement de la page
window.addEventListener("load", function () {
    document.body.classList.add("charge");
});