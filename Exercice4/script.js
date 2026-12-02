"use strict";

let liste = document.getElementById("liste");
let bouton = document.getElementById("btn-recents");
let tousLesLivres = [];
fetch("livres.json").then(function(response) 
{
    return response.json();
})
.then(function(livres) 
{
    tousLesLivres = livres;
    liste.innerHTML = "";
    livres.forEach(livre => 
    {
      let carte = document.createElement("div");
      carte.className = "col-md-3 mb-4";

      carte.innerHTML = 
      `
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">${livre.titre}</h5>
            <p class="card-text">Année : ${livre.annee}</p>
            <p class="card-text">Genre : ${livre.genre}</p>
          </div>
        </div>
      `;

      liste.appendChild(carte);
    });
});
function filtrerRomans()
{
    liste.innerHTML = "";
    let romans = tousLesLivres.filter(livre => livre.genre === "Roman");
    romans.forEach(livre => 
    {
      let carte = document.createElement("div");
      carte.className = "col-md-3 mb-4";

      carte.innerHTML = 
      `
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">${livre.titre}</h5>
            <p class="card-text">Année : ${livre.annee}</p>
            <p class="card-text">Genre : ${livre.genre}</p>
          </div>
        </div>
      `;

      liste.appendChild(carte);
    });
}
bouton.addEventListener("click",filtrerRomans);