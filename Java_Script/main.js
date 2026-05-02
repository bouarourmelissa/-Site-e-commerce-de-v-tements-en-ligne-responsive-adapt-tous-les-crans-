              //Menu  max-width:750px   
let menu = document.querySelector("#menu");
let navbar = document.querySelector(".navbar");
menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('open');
}

function verifform()
         {
          if(document.formulaire.nom.value == "")
           {
            alert("Veuillez entrer votre nom!");
            document.formulaire.nom.focus();
            return false;
           }
          if(document.formulaire.prenom.value == "")
           {
            alert("Veuillez entrer votre prénom!");
            document.formulaire.prenom.focus();
            return false;
           }
           if(document.formulaire.email.value == "")
           {
            alert("Veuillez entrer votre adresse éléctronique!");
            document.formulaire.email.focus();
            return false;
           }
           if(document.formulaire.commantaire.value == "")
           {
            alert("Veuillez entrer un commentaire!");
            document.formulaire.commantaire.focus();
            return false;
           }
           alert("Votre commander est prise en charge")
         }