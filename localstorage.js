function monbutton(){
    //creation de la liste
    //permet de saisir la valeur ecrit dans l'input
    const moninput = document.querySelector("#moninput");
    const mestaches = document.querySelector("#mestaches");
    const valeur_moninput = moninput.value;
    //permet de ne pas ajouter dans la liste un element vide si on a rien saisiie et de ne pas ajouter de l'espace
    if(moninput.value.trim() === ""){
        return;
    }
    const nouvelles_taches = document.createElement("li");
    //recupere le texte ecrit dans l'input
    nouvelles_taches.textContent = valeur_moninput;
    //ajouter li dans ul
    mestaches.appendChild(nouvelles_taches);
    //creation du bouton supprimer
    const button_supprimer = document.createElement("button");
    button_supprimer.textContent = "supprimer";
    //on ajoute la classe liste sur le button pour du style
    button_supprimer.classList.add("btn-supprimer");
    button_supprimer.onclick = function(){
        nouvelles_taches.remove();
        sauvegarder_taches();
    }
    nouvelles_taches.appendChild(button_supprimer);
sauvegarder_taches();
//quand on tape notre valeur et on appuie sur ajouter, ca redevient un input vide
    moninput.value = "";
    
     
}
    
     //localstorage
    //on sauvegarde touts les taches
    function sauvegarder_taches(){
        const taches = [];
        //on sauvegarde touts les li dans #mestaches
        document.querySelectorAll("#mestaches li").forEach(li => {
            //on recupere uniquement le texte de la tache, sans le texte du button supprimer
            const texte = li.firstChild.textContent
            //on pousse les textes qui se trouvent dans li dans taches
            taches.push(texte);
        })
        //on transforme le tableau en texte json pour le localstorage
        localStorage.setItem("mestaches", JSON.stringify(taches));
        }
        window.onload = function(){
        const taches_sauvegarder = JSON.parse(localStorage.getItem("mestaches")) || [];
        taches_sauvegarder.forEach(texte => {
            document.querySelector("#moninput").value = texte;
            monbutton();
        
   })
    };

    
    
    
