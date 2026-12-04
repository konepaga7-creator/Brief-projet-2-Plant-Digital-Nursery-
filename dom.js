// 1. On récupère les éléments de la page
const formulaire = document.getElementById("formulaire-avis");
const erreur = document.getElementById("erreur");
const remerciement = document.getElementById("remerciement");

// 2. Quand on clique sur "Envoyer"
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();      // empêche la page de se recharger

  // 3. On lit ce que le visiteur a écrit
  const prenom = document.getElementById("prenom").value.trim();
  const etape = document.getElementById("etape-preferee").value;

  // 4. On vérifie que les champs ne sont pas vides
  if (prenom === "" || etape === "") {
    erreur.textContent = "Entrez votre prénom et choisissez une étape.";
    return;                        // on s'arrête ici
  }

  // 5. On prépare le message de remerciement
  document.getElementById("titre-merci").textContent = "Merci " + prenom + " !";
  document.getElementById("lien-etape").href = "index.html#" + etape;

  // 6. On cache le formulaire et on montre le remerciement
  erreur.textContent = "";
  formulaire.classList.add("cache");
  remerciement.classList.remove("cache");
});