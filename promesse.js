let recherche = document.getElementById('recherche');
let selection = document.getElementById('selction');
let adresse = "impasse du hérisson";


    adresse.addEventListener('keyup' ,() =>{
        let adr
    } 
)

const url = `https://data.geopf.fr/geocodage/completion/?text=${adresse}&maximumResponses=15`; // je cree une const url

fetch(url) // je demande cette url ou je prend l'url
    .then(response => { // je transforme l'url en données
        if (!response.ok) { // si ma reponse n'est OK (bon)
            throw new Error('Erreur HTTP');// alors fait une nouvelle erreur 
       
    } else{ // sinon 
        console.log("cest bon") // affiche c'est bon dans la console 
        console.log(response); // affiche l'url que jai transformer un donnée dans la console
        return response.json(); // retourne les données 
    }

}).then(data => {
    console.log(data);
}).catch(err => {
    console.error(err.message);
});




