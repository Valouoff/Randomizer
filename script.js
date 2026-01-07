let listes = JSON.parse(localStorage.getItem("listes")) || [];

function sauvegarder() {
    localStorage.setItem("listes", JSON.stringify(listes));
}

function ajouterListe() {
    listes.push({
        elements: [],
        resultat: "",
        equipes: null,
        nbEquipes: 2,
    });
    sauvegarder();
    afficher();
}

function supprimerListe(index) {
    listes.splice(index, 1);
    sauvegarder();
    afficher();
}

function ajouterElement(index) {
    const input = document.getElementById(`input-${index}`);
    const valeur = input.value.trim();
    if (!valeur) return;

    listes[index].elements.push(valeur);
    listes[index].equipes = null;
    input.value = "";
    sauvegarder();
    afficher();
}

function supprimerElement(i, j) {
    listes[i].elements.splice(j, 1);
    listes[i].equipes = null;
    sauvegarder();
    afficher();
}

function choisirAleatoire(index) {
    const e = listes[index].elements;
    listes[index].equipes = null;

    listes[index].resultat = e.length
        ? e[Math.floor(Math.random() * e.length)]
        : "Liste vide";

    sauvegarder();
    afficher();
}

function creerEquipes(index) {
    const joueurs = [...listes[index].elements];
    const nbEquipes = parseInt(listes[index].nbEquipes);

    if (joueurs.length < 2 || nbEquipes < 2 || nbEquipes > joueurs.length) return;

    for (let i = joueurs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [joueurs[i], joueurs[j]] = [joueurs[j], joueurs[i]];
    }

    const equipes = Array.from({ length: nbEquipes }, () => []);
    joueurs.forEach((j, i) => equipes[i % nbEquipes].push(j));

    listes[index].equipes = equipes;
    listes[index].resultat = "";
    sauvegarder();
    afficher();
}

function changerNbEquipes(index, value) {
    listes[index].nbEquipes = value;
    sauvegarder();
}

/* ======================= AFFICHAGE ======================= */

function afficher() {
    const conteneur = document.getElementById("conteneur");
    conteneur.innerHTML = "";

    listes.forEach((liste, i) => {
        const div = document.createElement("div");
        div.className = "liste";

        /* -------- HEADER -------- */
        const head = document.createElement("div");
        head.className = "headCard";

        const h2 = document.createElement("h2");
        h2.textContent = `Liste ${i + 1}`;

        const btnDelete = document.createElement("button");
        btnDelete.className = "delete";
        btnDelete.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10 11v6"/>
                <path d="M14 11v6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
                <path d="M3 6h18"/>
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
        `;
        btnDelete.addEventListener("click", () => supprimerListe(i));

        head.append(h2, btnDelete);

        /* -------- AJOUT -------- */
        const add = document.createElement("div");
        add.className = "addElement";

        const input = document.createElement("input");
        input.placeholder = "Ajouter un joueur";
        input.id = `input-${i}`;

        const btnAdd = document.createElement("button");
        btnAdd.className = "btn";
        btnAdd.textContent = "Ajouter";
        btnAdd.addEventListener("click", () => ajouterElement(i));

        add.append(input, btnAdd);

        /* -------- ACTIONS -------- */
        const actions = document.createElement("div");
        actions.className = "actions";

        const btnRandom = document.createElement("button");
        btnRandom.className = "btn ghost";
        btnRandom.textContent = "🎲 Aléatoire";
        btnRandom.addEventListener("click", () => choisirAleatoire(i));

        const createEquipe = document.createElement("div");
        createEquipe.className = "createEquipe";

        const btnEquipe = document.createElement("button");
        btnEquipe.className = "btn ghost";
        btnEquipe.textContent = "👥 Créer des équipes";
        btnEquipe.addEventListener("click", () => creerEquipes(i));

        const inputNb = document.createElement("input");
        inputNb.type = "number";
        inputNb.min = 2;
        inputNb.value = liste.nbEquipes;
        inputNb.style.width = "60px";
        inputNb.addEventListener("change", e =>
            changerNbEquipes(i, e.target.value)
        );

        createEquipe.append(btnEquipe, inputNb);
        actions.append(btnRandom, createEquipe);

        /* -------- LISTE -------- */
        const ul = document.createElement("ul");
        ul.className = "items";

        liste.elements.forEach((el, j) => {
            const li = document.createElement("li");

            const span = document.createElement("span");
            span.textContent = el;

            const del = document.createElement("button");
            del.className = "delete";
            del.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10 11v6"/>
                    <path d="M14 11v6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/>
                    <path d="M3 6h18"/>
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
            `;
            del.addEventListener("click", () => supprimerElement(i, j));

            li.append(span, del);
            ul.append(li);
        });

        /* -------- STRUCTURE PRINCIPALE -------- */
        div.append(head, add, actions, ul);

        /* -------- RESULTAT (EN BAS) -------- */
        if (liste.resultat) {
            const p = document.createElement("p");
            p.className = "result";

            const span = document.createElement("span");
            span.textContent = liste.resultat;

            p.textContent = "Résultat : ";
            p.append(span);
            div.append(p);
        }

        /* -------- ÉQUIPES (EN BAS) -------- */
        if (Array.isArray(liste.equipes)) {
            const eqDiv = document.createElement("div");
            eqDiv.className = "equipes";

            const title = document.createElement("p");
            title.className = "titleEquipe";
            title.textContent = "Équipes :";
            eqDiv.append(title);

            liste.equipes.forEach((eq, idx) => {
                const p = document.createElement("p");
                p.className = "equipe";

                const span = document.createElement("span");
                span.textContent = eq.join(", ");

                p.textContent = `Équipe ${idx + 1} : `;
                p.append(span);
                eqDiv.append(p);
            });

            div.append(eqDiv);
        }

        conteneur.append(div);
    });
}

afficher();
