// Menu burger sur mobile : ouvre / ferme la liste des liens.

const burger = document.querySelector('.nav-burger');
const menu = document.querySelector('.nav-menu');

// Clic sur le burger : on ajoute ou on retire la classe "ouvert" (voir style.css)
burger.addEventListener('click', function () {
    const estOuvert = menu.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', estOuvert); // pour les lecteurs d'écran
});

// Clic sur un lien du menu : on referme le menu
menu.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') {
        menu.classList.remove('ouvert');
        burger.setAttribute('aria-expanded', false);
    }
});

// Accueil : nombre de jours avant le début du stage (12 avril 2027).
const joursRestants = document.getElementById('jours-restants');

if (joursRestants) { // cet élément n'existe que sur index.html
    const debutStage = new Date(2027, 3, 12); // attention : les mois commencent à 0, donc 3 = avril
    const unJour = 24 * 60 * 60 * 1000;        // un jour en millisecondes
    const jours = Math.ceil((debutStage - new Date()) / unJour);

    if (jours > 1) {
        joursRestants.textContent = 'Disponible dans ' + jours + ' jours';
    } else {
        joursRestants.textContent = 'Disponible dès maintenant';
    }
}
