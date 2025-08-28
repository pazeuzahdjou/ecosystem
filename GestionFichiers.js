// créatgion d'un fichier
const fs = require('fs')
fs.writeFile('./mesFichiers/log.txt', 'Bonjour ,je suis un developpeur fullstack',()=>{
    console.log('fichier crée avec succès !')
});


//lecture d'un fichier





fs.readFile('./mesFichiers/log.txt', (erreur, donnee)=>{
    if(erreur){
        console.log(erreur);
    }else
        console.log(donnee.toString()); 
}); 
