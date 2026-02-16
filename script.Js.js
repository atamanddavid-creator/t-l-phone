let panier=[];
let Total =0;
function Ajouterpanier(nom,prix){panier.push({nom:nom, prix:prix});
Total += prix;
afficherpanier();
}
function afficherpanier(){
    const listepanier =document.getElementById("listepanier");
    listepanier.innerHTML ="";
    panier.forEach((_produit,_index)=>{
        const li =
        document.createElement("li");
        li.textContent= 'USD{ produit.nom}-USD{produit.prix} USD';
    listepanier.appendChild(li);
    })
    document.getElementById("Total").textContent = Total;

    }