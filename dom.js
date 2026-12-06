
// on récupère les éléments de la page 
// getElementById cherche dans le HTML l'élément qui a cet id

const formulaire = document.getElementById("formulaire-avis"); 
const erreur = document.getElementById("erreur");               
const remerciement = document.getElementById("remerciement"); 


// on dit quoi faire quand on envoie le formulaire 
/* addEventListener ("submit") veut dire : écoute l'envoi du formulaire et exécute la fonction ci-dessous*/
 

formulaire.addEventListener("submit", function (evenement) {
evenement.preventDefault();
 
  /* Normalement, envoyer un formulaire recharge la page preventDefault() empêche ça, pour qu'on reste sur la même page.*/
  
  const prenom = document.getElementById("prenom").value.trim();
  const etape = document.getElementById("etape-preferee").value;

  if (prenom === "" || etape === "") {
    erreur.textContent = "Entrez votre prénom et choisissez une étape.";
    return;
  }
  document.getElementById("titre-merci").textContent = "Merci " + prenom + " !";
  document.getElementById("lien-etape").href = "index.html#" + etape;
  erreur.textContent = "";
  formulaire.classList.add("cache");
  remerciement.classList.remove("cache");
});