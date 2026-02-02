let aujourdHui = new Date(); //obtenir la date actuelle

const naissance = new Date('1999-02-08') // ma date de naissance 

//calculer l'age
let age = aujourdHui.getFullYear() - naissance.getFullYear();

//verifier si le mois actuel est antérieur au mois de naissance
if (aujourdHui.getMonth() < naissance.getMonth() || aujourdHui.getMonth() === naissance.getMonth() && aujourdHui.getDate() < naissance.getDate()) {
    age--;
}

//console.log(age + " " +  "ans") Afficher dans la console
document.getElementById('monage').innerText = age + " " + "ans";