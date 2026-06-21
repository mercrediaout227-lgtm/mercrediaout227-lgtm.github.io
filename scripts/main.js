// 1. Déclaration initiale (utilisez 'let' si vous prévoyez de modifier la variable plus tard, 
//    sinon 'const' suffit, mais gardez la même cohérence)
let monTitre = document.querySelector("h1"); 

// Met à jour le contenu texte du <h1>
monTitre.textContent = "Hello world !";

const monImage = document.querySelector("img");

monImage.addEventListener("click", () => {
  const maSrc = monImage.getAttribute("src");
  if (maSrc === "images/firefox-icon.png") {
    monImage.setAttribute("src", "images/firefox2.png");
  } else {
    monImage.setAttribute("src", "images/firefox-icon.png");
  }
});

let monBouton = document.querySelector("button");

// SUPPRIMEZ le 'let' ici pour éviter l'erreur de redéclaration
// monTitre = document.querySelector("h1"); 

function definirNomUtilisateur() {
  const monNom = prompt("Veuillez saisir votre nom.");
  if (!monNom) {
    definirNomUtilisateur();
  } else {
    localStorage.setItem("nom", monNom);
    monTitre.textContent = `Mozilla est génial, ${monNom}`;
  }
}

if (!localStorage.getItem("nom")) {
  definirNomUtilisateur();
} else {
  const nomEnregistre = localStorage.getItem("nom");
  monTitre.textContent = `Mozilla est génial, ${nomEnregistre}`;
}

monBouton.addEventListener("click", () => {
  definirNomUtilisateur();
});