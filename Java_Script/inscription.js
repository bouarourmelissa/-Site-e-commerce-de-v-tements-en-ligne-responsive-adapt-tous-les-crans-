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
           if(document.formulaire.numero.value == "")
           {
            alert("Veuillez entrer votre numéro de télephone!");
            document.formulaire.numero.focus();
            return false;
           }
          if(document.formulaire.adresse.value == "")
           {
            alert("Veuillez entrer votre adresse!");
            document.formulaire.adresse.focus();
            return false;
           }
          if(document.formulaire.email.value == "")
           {
            alert("Veuillez entrer votre adresse électronique!");
            document.formulaire.email.focus();
            return false;
           }
          if(document.formulaire.email.value.indexOf('@') == -1)
           {
            alert("Ce n'est pas une adresse électronique valable!");
            document.formulaire.email.focus();
            return false;
           }
          if(document.formulaire.mdps.value == "")
           {
            alert("Veuillez entrer votre mot de passe!");
            document.formulaire.mdps.focus();
            return false;
           }
          if(document.formulaire.ccp.value == "")
           {
            alert("Veuillez entrer votre numéro CCP!");
            document.formulaire.ccp.focus();
            return false;
           }
          if(document.formulaire.post.value == "")
           {
            alert("Veuillez entrer votre code postal!");
            document.formulaire.post.focus();
            return false;
           }
           if(document.formulaire.wilaya.value == "")
           {
            alert("Veuillez entrer votre wilaya!");
            document.formulaire.wilaya.focus();
            return false;
           }
           alert("Votre commander est prise en charge")
         }