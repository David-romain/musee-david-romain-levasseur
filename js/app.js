const boutonEntrer = document.getElementById("entrer");
const boutonContinuer = document.getElementById("continuer");

const boutonRetourEntree = document.getElementById("retour-entree");
const boutonRetourVestibule = document.getElementById("retour-vestibule");

const hero = document.getElementById("hero");
const vestibule = document.getElementById("vestibule");
const planMusee = document.getElementById("plan-musee");

/* Création de l'écran intermédiaire */

const transition = document.createElement("section");

transition.className = "transition-ecran";

transition.innerHTML = `
    <blockquote>
        « Toute sculpture naît deux fois.<br>
        Une première fois dans la matière.<br>
        Une seconde fois dans le regard de celui qui la découvre. »
    </blockquote>
`;

document.body.appendChild(transition);

/* Atelier vers vestibule */

boutonEntrer.addEventListener("click", () => {
    hero.classList.add("disparition");

    setTimeout(() => {
        transition.classList.add("visible");
    }, 700);

    setTimeout(() => {
        transition.classList.remove("visible");
    }, 3700);

    setTimeout(() => {
        vestibule.classList.add("visible");
    }, 4500);
});

/* Vestibule vers atelier */

boutonRetourEntree.addEventListener("click", () => {
    vestibule.classList.remove("visible");

    setTimeout(() => {
        hero.classList.remove("disparition");
    }, 650);
});

/* Vestibule vers plan */

boutonContinuer.addEventListener("click", () => {
    vestibule.classList.remove("visible");

    setTimeout(() => {
        planMusee.classList.add("visible");
    }, 650);
});

/* Plan vers vestibule */

boutonRetourVestibule.addEventListener("click", () => {
    planMusee.classList.remove("visible");

    setTimeout(() => {
        vestibule.classList.add("visible");
    }, 650);
});

/* Test des parcours */

document.querySelectorAll(".carte-parcours").forEach((carte) => {
    carte.addEventListener("click", () => {
        const nomParcours = carte.querySelector("h3").textContent;

        alert(
            `Le parcours « ${nomParcours} » sera la prochaine salle construite.`
        );
    });
});