// Variables globales
// Récupération du canvas et du contexte
let oCanvasHTML = document.getElementById("monCanvas");
let oContexte = oCanvasHTML.getContext("2d");
// Récupération du canvas et du contexte de l'inventaire
let oCanvasInventaire = document.getElementById("canvasInventaire");
let oContexteInventaire = oCanvasInventaire.getContext("2d");

// Récupération de la hauteur et de la largeur du canvas
let nHauteurCanvas = oCanvasHTML.height;
let nLargeurCanvas = oCanvasHTML.width;

//-----------------------------------------------------------------------

// Variables pour les états du jeu
let sEtatJeu = "intro"; // intro, transition, dialogue, jeu, fin

// Création des images
let oImageFondMenu = new Image();
let oImageFondDonjon = new Image();
let oImageTorche1 = new Image();
let oImageTorche2 = new Image();
let oImageInventaire = new Image();

oImageFondMenu.addEventListener("load", imageChargee);
oImageFondDonjon.addEventListener("load", imageChargee);
oImageTorche1.addEventListener("load", imageChargee);
oImageTorche2.addEventListener("load", imageChargee);

oImageFondMenu.src = "assets/img/fond_ecranTitre.png";
oImageFondDonjon.src = "assets/img/placeHolder_dongeon.jpg";
oImageTorche1.src = "assets/img/torche1.png";
oImageTorche2.src = "assets/img/torche2.png";
oImageInventaire.src = "assets/img/UI_Objects.png";

//let oImagePotion = new Image();
//oImagePotion.src = "assets/img/potion.png";

// Image des coeurs et icons
let oImageCoeur = new Image();
let oImageBouclier = new Image();
let oImageCristal = new Image();
let oImageTrefle = new Image();
let oImageFatigue = new Image();
let oImageFragilite = new Image();
let oImageMalchance = new Image();
let oImageConfusion = new Image();
// Images du combat contre le boss
let oImageDragon = new Image();
let oImageDemiCoeur = new Image();
let oImageGuerrier = new Image();

oImageCoeur.src = "assets/img/heart.png";
oImageBouclier.src = "assets/img/icons/bouclier.png";
oImageCristal.src = "assets/img/icons/cristalPro.png";
oImageTrefle.src = "assets/img/icons/trefle.png";
oImageFatigue.src = "assets/img/icons/fatigue.png";
oImageFragilite.src = "assets/img/icons/fragilite.png";
oImageMalchance.src = "assets/img/icons/malchance.png";
oImageConfusion.src = "assets/img/icons/confusion.png";
oImageDragon.src = "assets/img/dragon.png";
oImageDemiCoeur.src = "assets/img/half_heart.png";
oImageGuerrier.src = "assets/img/fighter.png";

const TAILLE_TUILLE = 60;

let salleActuelle;

//Tuiles
let bTilesetCharge = false; // savoir si l'image est chargée

let tileset = new Image();
tileset.src = "assets/img/tileset/map.png";
tileset.addEventListener("load", tilesetChargee);

// index 0,1,2 = sol / mur-haut = 3 / mur-bas = 4 / etc (voir tilesheet pour les positions)
// Layer 1 salle1 : sol
let salleSol1 = [
  [0, 1, 0, 2, 1, 2, 0, 0, 1, 1],
  [1, 1, 2, 1, 0, 1, 2, 0, 1, 2],
  [0, 2, 0, 1, 1, 0, 1, 2, 1, 1],
  [2, 0, 1, 1, 0, 0, 2, 1, 1, 0],
  [1, 0, 1, 1, 1, 2, 1, 0, 1, 1],
  [0, 1, 0, 1, 2, 0, 1, 1, 0, 1],
  [2, 2, 2, 0, 1, 1, 1, 0, 1, 2],
  [1, 1, 0, 1, 1, 0, 1, 2, 1, 1],
  [0, 0, 1, 0, 1, 2, 0, 1, 2, 1],
  [2, 2, 1, 1, 0, 1, 1, 0, 1, 2],
];

// Layer 2 salle1 : murs et objets (-1 quand y a rien a rajouter)
let salleObjets1 = [
  [9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
  [9, 7, 3, 3, 3, 3, 10, 3, 8, 9],
  [9, 7, 12, -1, -1, -1, -1, 16, 8, 9],
  [9, 7, -1, -1, -1, -1, -1, -1, 8, 9],
  [9, 7, -1, -1, 11, -1, -1, 18, 8, 9],
  [9, 7, -1, -1, -1, -1, -1, -1, 8, 9],
  [9, 7, -1, 17, -1, -1, -1, -1, 8, 9],
  [9, 7, 12, -1, -1, -1, -1, 14, 8, 9],
  [9, 6, 4, 4, 4, 4, 4, 4, 5, 9],
  [9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
];

// Salle normale 2
let salleSol2 = [
  [0, 1, 0, 2, 1, 2, 0, 1, 2, 1],
  [1, 0, 3, 1, 0, 1, 2, 3, 1, 1],
  [0, 2, 1, 2, 1, 0, 1, 2, 1, 2],
  [0, 2, 1, 2, 0, 0, 2, 1, 1, 0],
  [1, 0, 1, 0, 0, 2, 1, 0, 1, 1],
  [0, 0, 0, 1, 2, 0, 0, 1, 0, 2],
  [2, 1, 2, 0, 0, 0, 1, 0, 1, 0],
  [2, 1, 0, 2, 1, 0, 0, 2, 1, 1],
  [0, 2, 0, 0, 2, 2, 2, 0, 2, 0],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 0],
];
let salleObjets2 = [
  [9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
  [9, 7, 13, 3, 3, 3, 10, 13, 8, 9],
  [9, 7, -1, -1, -1, -1, -1, 16, 8, 9],
  [9, 7, -1, -1, -1, -1, -1, -1, 8, 9],
  [9, 7, 17, -1, -1, -1, -1, -1, 8, 9],
  [9, 7, -1, -1, -1, 11, 16, -1, 8, 9],
  [9, 7, -1, -1, -1, -1, -1, -1, 8, 9],
  [9, 7, 15, -1, -1, -1, -1, 18, 8, 9],
  [9, 6, 4, 4, 4, 4, 4, 4, 5, 9],
  [9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
];

// Salle normale 3
let salleSol3 = [
  [0, 1, 0, 2, 1, 2, 0, 1, 2, 1],
  [1, 0, 3, 1, 0, 1, 2, 2, 1, 0],
  [0, 2, 1, 2, 1, 0, 1, 2, 1, 2],
  [2, 0, 1, 2, 0, 2, 2, 0, 0, 0],
  [1, 0, 1, 0, 0, 2, 1, 0, 1, 2],
  [0, 2, 0, 1, 2, 1, 1, 1, 2, 2],
  [2, 1, 2, 0, 0, 1, 2, 0, 1, 0],
  [0, 1, 0, 2, 1, 2, 0, 2, 2, 1],
  [0, 2, 0, 1, 1, 2, 1, 0, 2, 0],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 0],
];
let salleObjets3 = [
  [9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
  [9, 7, 13, 3, 3, 3, 10, 3, 8, 9],
  [9, 7, -1, 16, -1, -1, -1, 14, 8, 9],
  [9, 7, 18, -1, -1, -1, -1, 17, 8, 9],
  [9, 7, 17, -1, -1, -1, 11, -1, 8, 9],
  [9, 7, 12, -1, -1, -1, -1, -1, 8, 9],
  [9, 7, -1, -1, -1, 16, -1, -1, 8, 9],
  [9, 7, 15, -1, -1, -1, -1, 18, 8, 9],
  [9, 6, 4, 4, 4, 4, 4, 4, 5, 9],
  [9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
];

// Salle sombre 1
let salleSol4 = [
  [20, 21, 20, 22, 21, 22, 20, 21, 22, 21],
  [21, 20, 23, 21, 20, 21, 22, 23, 21, 20],
  [20, 22, 21, 22, 21, 20, 21, 22, 21, 22],
  [22, 20, 21, 22, 20, 22, 22, 20, 20, 20],
  [21, 20, 21, 20, 20, 22, 21, 20, 21, 22],
  [20, 22, 20, 21, 22, 21, 21, 21, 22, 22],
  [22, 22, 22, 20, 20, 21, 22, 20, 21, 20],
  [20, 21, 20, 22, 21, 22, 20, 22, 22, 21],
  [20, 22, 20, 21, 21, 22, 21, 20, 22, 20],
  [21, 20, 21, 21, 20, 21, 21, 20, 21, 20],
];
let salleObjets4 = [
  [29, 29, 29, 29, 29, 29, 29, 29, 29, 29],
  [29, 27, 33, 30, 23, 23, 10, 33, 28, 29],
  [29, 27, 36, -1, -1, -1, -1, 34, 28, 29],
  [29, 27, -1, -1, -1, -1, -1, 37, 28, 29],
  [29, 27, 37, -1, 11, -1, -1, -1, 28, 29],
  [29, 27, 35, -1, -1, -1, -1, -1, 28, 29],
  [29, 27, -1, -1, -1, 36, -1, 37, 28, 29],
  [29, 27, 36, -1, -1, -1, -1, 38, 28, 29],
  [29, 26, 24, 24, 24, 24, 24, 24, 25, 29],
  [29, 29, 29, 29, 29, 29, 29, 29, 29, 29],
];

// Salle sombre 2
let salleSol5 = [
  [20, 21, 20, 22, 21, 22, 20, 21, 22, 21],
  [21, 20, 23, 21, 20, 21, 22, 23, 21, 21],
  [20, 22, 21, 22, 21, 20, 21, 22, 21, 22],
  [20, 22, 21, 22, 20, 20, 22, 21, 21, 20],
  [21, 20, 21, 20, 20, 22, 21, 20, 21, 21],
  [20, 20, 20, 21, 22, 20, 20, 21, 20, 22],
  [22, 21, 22, 20, 20, 20, 21, 20, 21, 20],
  [22, 21, 20, 22, 21, 20, 20, 22, 21, 21],
  [20, 22, 20, 20, 22, 22, 22, 20, 22, 20],
  [21, 20, 21, 21, 20, 21, 21, 20, 21, 20],
];
let salleObjets5 = [
  [29, 29, 29, 29, 29, 29, 29, 29, 29, 29],
  [29, 27, 33, 30, 23, 23, 10, 33, 28, 29],
  [29, 27, 36, -1, -1, -1, -1, 37, 28, 29],
  [29, 27, -1, 34, -1, -1, -1, 34, 28, 29],
  [29, 27, 35, -1, -1, 11, -1, -1, 28, 29],
  [29, 27, -1, 37, -1, -1, 36, -1, 28, 29],
  [29, 27, 35, -1, -1, -1, -1, -1, 28, 29],
  [29, 27, 36, -1, -1, 37, -1, 38, 28, 29],
  [29, 26, 24, 24, 24, 24, 24, 24, 25, 29],
  [29, 29, 29, 29, 29, 29, 29, 29, 29, 29],
];

// Salle sombre 3
let salleSol6 = [
  [20, 21, 20, 22, 21, 22, 20, 20, 21, 21],
  [21, 21, 23, 21, 20, 21, 22, 23, 21, 22],
  [20, 22, 20, 21, 21, 20, 21, 22, 21, 21],
  [22, 20, 21, 21, 20, 20, 22, 21, 21, 20],
  [21, 20, 21, 21, 21, 22, 21, 20, 21, 21],
  [20, 21, 20, 21, 22, 20, 21, 21, 20, 21],
  [22, 22, 22, 20, 21, 21, 21, 20, 21, 22],
  [21, 21, 20, 21, 21, 20, 21, 22, 21, 21],
  [20, 20, 21, 20, 21, 22, 20, 21, 22, 21],
  [22, 22, 21, 21, 20, 21, 21, 20, 21, 22],
];
let salleObjets6 = [
  [29, 29, 29, 29, 29, 29, 29, 29, 29, 29],
  [29, 27, 33, 30, 23, 23, 10, 33, 28, 29],
  [29, 27, 36, -1, 34, -1, -1, 36, 28, 29],
  [29, 27, -1, -1, -1, -1, -1, -1, 28, 29],
  [29, 27, 37, -1, 36, -1, 34, -1, 28, 29],
  [29, 27, 35, -1, -1, -1, 11, -1, 28, 29],
  [29, 27, 35, 34, -1, -1, -1, 37, 28, 29],
  [29, 27, 38, 37, -1, -1, -1, 38, 28, 29],
  [29, 26, 24, 24, 24, 24, 24, 24, 25, 29],
  [29, 29, 29, 29, 29, 29, 29, 29, 29, 29],
];

// Salles des étages 1 à 4
let aSallesNormales = [
  { sol: salleSol1, objets: salleObjets1 },
  { sol: salleSol2, objets: salleObjets2 },
  { sol: salleSol3, objets: salleObjets3 },
];

// Salles des étages 5 à 10
let aSallesSombres = [
  { sol: salleSol4, objets: salleObjets4 },
  { sol: salleSol5, objets: salleObjets5 },
  { sol: salleSol6, objets: salleObjets6 },
];

// Salle actuellement affichée
let salleSol = salleSol1;
let salleObjets = salleObjets1;

let nSallePrecedenteNormale = -1;
let nSallePrecedenteSombre = -1;
let bMessageEtage5 = false;

// Étage actuel
let nEtageActuel = 1;
let nSallesTraversees = 1;
let nDebutConfusion = 0;

choisirSalleEtage();

let personnage = {
  x: 390,
  y: 430,
  largeur: 50,
  hauteur: 50,
  image: new Image(),
  src: "assets/img/tileset/mc.png",
  vitesse: 1.5,
};
personnage.image.src = personnage.src;

let touches = {};

//  Objets présents dans l'inventaire
let aInventaire = [];

//  Nombre maximum d'objets
const MAX_OBJETS_INVENTAIRE = 10;

// Variables pour les points de vie
let nCoeurs = 3; // Nombre de coeurs actuels
const MAX_COEURS = 5; // Nombre maximum de coeurs

// Variables du boss
let nCoeursDragon = 5;
let sEtapeBoss = "intro";
let sMessageBoss = "";
let bCristalActif = false;

// Liste des bonus possibles
let aBonus = [
  "Potion de soin",
  "Bouclier",
  "Cristal protecteur",
  "Trèfle porte-bonheur",
];

// Liste des malédictions possibles
let aMaledictions = [
  "Poison",
  "Fatigue",
  "Fragilité",
  "Malchance",
  "Confusion",
];

// Liste des événements neutres possibles
let aEvenementsNeutres = ["Le coffre est vide..."];

//  Variables pour les bonus
let bBouclier = false;
let bCristalProtecteur = false;
let bTrefle = false;

// Variables pour les malédictions
let bFragilite = false;
let bMalchance = false;
let bConfusion = false;

//  Indique si ces objets ont déjà été obtenus pendant la partie
let bFatigueObtenue = false;
let bCristalObtenu = false;

/*
// Créer une image de test
let oImagePotion = new Image(); 
oImagePotion.src = "assets/img/potion.png"; 
ajouterObjetInventaire("Potion de soin", oImagePotion);
*/

// Variables pour les interactions
let bProcheCoffre = false;
let bProchePorte = false;
let bCoffreOuvert = false;
let bDialogueCoffre = false;
let bProchePorteRouge = false;

// Message affiché dans la fenêtre du coffre
let sMessageCoffre = "";

// Création des sons
let oMusiqueMenu = new Audio("assets/audio/Menu.mp3");
let oSonBouton = new Audio("assets/audio/MenuSelect.wav");
let oSonVictoire = new Audio("assets/audio/Victory.mp3");
let oSonGameOver = new Audio("assets/audio/GameOver.mp3");
let oMusiqueDonjon = new Audio("assets/audio/SpookyDungeon.mp3");
let oMusiqueBoss = new Audio("assets/audio/BossTheme.WAV");
let oSonPowerUp = new Audio("assets/audio/PowerUp.mp3");
let oSonPowerDown = new Audio("assets/audio/PowerDown.mp3");

oMusiqueMenu.loop = true;
oMusiqueDonjon.loop = true;
oMusiqueBoss.loop = true;
oMusiqueDonjon.volume = 0.2; // Volume à 20 %

// Variables pour le chargement des images
let nImagesChargees = 0;

// Variables pour l'animation de la torche
let nCompteurAnimation = 0;
let bTorcheImage1 = true;

// Variables pour les boutons
let bSourisSurJouer = false;
let bSourisSurRetour = false;

// Position et dimensions du bouton Jouer
let nBoutonJouerX = 120;
let nBoutonJouerY = 355;
let nBoutonJouerLargeur = 260;
let nBoutonJouerHauteur = 65;

// Position et dimensions du bouton Retour
let nBoutonRetourX = 300;
let nBoutonRetourY = 400;
let nBoutonRetourLargeur = 300;
let nBoutonRetourHauteur = 65;

// Variables pour la transition du titre
let nDecalageTitre = 0;

// Variables pour le texte d'introduction
let sTexteIntroduction =
  "Une tour mystérieuse se dresse devant vous. À son sommet se cache un dragon, et votre\nobjectif est simple : le vaincre !\n\nMais le chemin ne sera pas de tout repos. Vous devrez traverser 10 étages, chacun composé\nde salles générées aléatoirement.\n\nPrenez garde à ce qui vous attend :\nUne Bénédiction : pour vous renforcer.\nUne Malédiction : pour vous mettre à l'épreuve.\nUn événement inattendu : qui pourrait bien vous surprendre !\n\nÀ partir du 5e étage, un choix s'offre à vous : continuer votre ascension ou affronter\ndirectement le boss final.\n\nPréparez-vous, aventurier. Votre quête commence maintenant !";
let nCaractereTexte = 0;
let nCompteurTexte = 0;
let bTexteTermine = false;

// Variables pour les boutons du dialogue
let nBoutonSkipX = 720;
let nBoutonSkipY = 15;
let nBoutonSkipLargeur = 145;
let nBoutonSkipHauteur = 45;

let nBoutonContinuerX = 300;
let nBoutonContinuerY = 510;
let nBoutonContinuerLargeur = 300;
let nBoutonContinuerHauteur = 55;

let bSourisSurSkip = false;
let bSourisSurContinuer = false;

//-----------------------------------------------------------------------

// Fonction appelée lorsqu'une image est chargée
function imageChargee() {
  nImagesChargees++;

  if (nImagesChargees === 4) {
    initialiser();
  }
}

function tilesetChargee() {
  bTilesetCharge = true;
}

// Arrêter les musiques du jeu
function arreterMusiquesJeu() {
  oMusiqueMenu.pause();
  oMusiqueDonjon.pause();
  oMusiqueBoss.pause();
}

// Fonction d'initialisation du jeu
function initialiser() {
  //setInterval(boucleJeu, 1000 / 60);
  requestAnimationFrame(boucleJeu);

  oCanvasHTML.addEventListener("click", clicCanvas);
  oCanvasHTML.addEventListener("mousemove", sourisCanvas);
  window.addEventListener("keydown", onToucheEnFoncee);
  window.addEventListener("keyup", onToucheRelachee);

  oContexte.imageSmoothingEnabled = false; // rendre le pixel art plus beau et net
  oContexteInventaire.imageSmoothingEnabled = false;

  // Tentative de lancement de la musique du menu
  oMusiqueMenu.volume = 0.35;
  oMusiqueMenu.play();
}

function onToucheEnFoncee(evenement) {
  let toucheClavier = evenement.key.toLowerCase();

  // Touches temporaires pour tester les malédictions
  if (toucheClavier == "1" && sEtatJeu == "jeu") {
    appliquerMalediction("Fatigue");
  }

  if (toucheClavier == "2" && sEtatJeu == "jeu") {
    appliquerMalediction("Confusion");
  }

  if (toucheClavier == "e" && touches.e != true) {
    if (sEtatJeu == "jeu") {
      interagir();
    }
  }

  touches[toucheClavier] = true;
}

function onToucheRelachee(evenement) {
  let toucheClavier = evenement.key.toLowerCase();
  touches[toucheClavier] = false;
}

// Démarrer le combat contre le boss
function demarrerBoss() {
  sEtatJeu = "boss";
  nCoeursDragon = 5;
  sEtapeBoss = "intro";
  bCristalActif = false;

  sMessageBoss =
    "Après avoir traversé la tour, vous faites enfin face au dragon!";

  oMusiqueDonjon.pause();
  oMusiqueBoss.currentTime = 0;
  oMusiqueBoss.play();
}

function interagir() {
  // Fermer la fenêtre du coffre
  if (bDialogueCoffre == true) {
    bDialogueCoffre = false;
    bMessageEtage5 = false;
  }
  // Ouvrir le coffre
  else if (bProcheCoffre == true && bCoffreOuvert == false) {
    bCoffreOuvert = true;
    bDialogueCoffre = true;
    genererContenuCoffre();
  }
  // Prendre la porte rouge pour aller directement au boss
  else if (bProchePorteRouge == true && nEtageActuel >= 5) {
    demarrerBoss();
  }
  // Entrer par la porte normale
  else if (bProchePorte == true) {
    // Si on est à l'étage 10, aller au boss
    if (nEtageActuel == 10) {
      demarrerBoss();
    }
    // Sinon, passer à l'étage suivant
    else {
      nEtageActuel++;

      // Choisir une nouvelle salle selon l'étage
      choisirSalleEtage();
      nSallesTraversees++;

      // Replacer le personnage au départ
      personnage.x = 390;
      personnage.y = 430;

      // Réinitialiser les interactions de la salle
      bCoffreOuvert = false;
      bDialogueCoffre = false;
      sMessageCoffre = "";

      bProcheCoffre = false;
      bProchePorte = false;
      bProchePorteRouge = false;

      //  Afficher le message spécial à l'arrivée à l'étage 5
      if (nEtageActuel == 5) {
        bDialogueCoffre = true;
        bMessageEtage5 = true;
        sMessageCoffre =
          "La porte rouge mène directement au boss final.\nLa porte normale permet de continuer votre ascension !";
      }
    }
  }
}

// Attaque du joueur
function attaquerDragon() {
  nCoeursDragon--;

  if (nCoeursDragon <= 0) {
    nCoeursDragon = 0;
    sEtatJeu = "win";

    arreterMusiquesJeu();
    oSonVictoire.currentTime = 0;
    oSonVictoire.play();
  } else {
    sEtapeBoss = "attaqueJoueur";
    sMessageBoss = "Vous attaquez le dragon ! Il perd un coeur.";
  }
}

// Utiliser le cristal protecteur
function utiliserCristal() {
  bCristalProtecteur = false;
  bCristalActif = true;
  retirerObjetInventaire("Cristal protecteur");

  sEtapeBoss = "attaqueJoueur";
  sMessageBoss =
    "Vous activez votre cristal protecteur. Il vous protégera de la prochaine attaque !";
}

// Attaque du dragon
function attaquerJoueur() {
  // Le cristal annule complètement l'attaque
  if (bCristalActif == true) {
    bCristalActif = false;
    sMessageBoss = "Le cristal bloque l'attaque du dragon !";
  } else {
    let nChanceMiss = 0.2;
    let nChanceCritique = 0.15;

    // Le trèfle augmente les chances que le dragon rate
    if (bTrefle == true) {
      nChanceMiss = 0.45;
    }

    // La malchance augmente les chances de coup critique
    if (bMalchance == true) {
      nChanceCritique = 0.4;
    }

    let nAleatoire = Math.random();

    if (nAleatoire < nChanceMiss) {
      sMessageBoss = "Le dragon attaque, mais il rate son coup !";
    } else {
      let nDegats = 1;

      // Vérifier si le dragon fait un coup critique
      if (Math.random() < nChanceCritique) {
        nDegats = 2;
        sMessageBoss =
          "Coup critique ! Le dragon vous inflige de lourds dégâts !";
      } else {
        sMessageBoss = "Le dragon vous attaque !";
      }

      // La fragilité double les dégâts
      if (bFragilite == true) {
        nDegats = nDegats * 2;
      }

      // Le bouclier divise les dégâts par deux
      if (bBouclier == true) {
        nDegats = nDegats / 2;
      }

      nCoeurs = nCoeurs - nDegats;

      if (nCoeurs <= 0) {
        nCoeurs = 0;
        arreterMusiquesJeu();
        oSonGameOver.currentTime = 0;
        oSonGameOver.play();
        sEtatJeu = "gameover";
      } else if (nDegats == 0.5) {
        sMessageBoss += " Vous perdez un demi-coeur.";
      } else {
        sMessageBoss += " Vous perdez " + nDegats + " coeur(s).";
      }
    }
  }

  // Passer à l'étape qui affiche le résultat de l'attaque
  if (sEtatJeu != "gameover") {
    sEtapeBoss = "attaqueDragon";
  }
}

//  Passer à l'étape suivante du dialogue du boss
function continuerBoss() {
  if (sEtapeBoss == "intro") {
    sEtapeBoss = "joueur";
    sMessageBoss = "Le dragon se prépare à attaquer. À vous de jouer !";
  } else if (sEtapeBoss == "attaqueJoueur") {
    attaquerJoueur();
  } else if (sEtapeBoss == "attaqueDragon") {
    sEtapeBoss = "joueur";
    sMessageBoss = "Le dragon vous observe. Que faites-vous ?";
  }
}

// Fonction qui choisit le contenu du coffre
function genererContenuCoffre() {
  // Créer une liste des bonus disponibles
  let aBonusDisponibles = [];

  for (let i = 0; i < aBonus.length; i++) {
    if (aBonus[i] != "Cristal protecteur" || bCristalObtenu == false) {
      aBonusDisponibles.push(aBonus[i]);
    }
  }

  // Créer une liste des malédictions disponibles
  let aMaledictionsDisponibles = [];

  for (let i = 0; i < aMaledictions.length; i++) {
    if (aMaledictions[i] != "Fatigue" || bFatigueObtenue == false) {
      aMaledictionsDisponibles.push(aMaledictions[i]);
    }
  }

  let nTypeContenu = Math.floor(Math.random() * 3);

  // Bonus
  if (nTypeContenu == 0) {
    let nIndex = Math.floor(Math.random() * aBonusDisponibles.length);
    let sNomObjet = aBonusDisponibles[nIndex];

    appliquerBonus(sNomObjet);
    oSonPowerUp.currentTime = 0;
    oSonPowerUp.play();
    sMessageCoffre = "Vous avez trouvé : " + sNomObjet + " !";
  }

  // Malédiction
  else if (nTypeContenu == 1) {
    let nIndex = Math.floor(Math.random() * aMaledictionsDisponibles.length);
    let sNomObjet = aMaledictionsDisponibles[nIndex];

    appliquerMalediction(sNomObjet);
    oSonPowerDown.currentTime = 0;
    oSonPowerDown.play();
    sMessageCoffre = "Vous avez trouvé : " + sNomObjet + " !";
  }

  // Événement neutre
  else {
    let nIndex = Math.floor(Math.random() * aEvenementsNeutres.length);
    sMessageCoffre = aEvenementsNeutres[nIndex];
  }
}

// Choisir une salle aléatoire selon l'étage
function choisirSalleEtage() {
  let aSallesDisponibles;
  let aIndicesDisponibles = [];
  let nSallePrecedente;

  // Étages 1 à 4
  if (nEtageActuel <= 4) {
    aSallesDisponibles = aSallesNormales;
    nSallePrecedente = nSallePrecedenteNormale;
  }
  // Étages 5 à 10
  else {
    aSallesDisponibles = aSallesSombres;
    nSallePrecedente = nSallePrecedenteSombre;
  }

  // Garder seulement les salles différentes de la précédente
  for (let i = 0; i < aSallesDisponibles.length; i++) {
    if (i != nSallePrecedente) {
      aIndicesDisponibles.push(i);
    }
  }

  // Choisir une salle parmi les salles disponibles
  let nIndexAleatoire = Math.floor(Math.random() * aIndicesDisponibles.length);

  let nSalleAleatoire = aIndicesDisponibles[nIndexAleatoire];

  // Utiliser les tableaux de la salle choisie
  salleSol = aSallesDisponibles[nSalleAleatoire].sol;
  salleObjets = aSallesDisponibles[nSalleAleatoire].objets;
  // Enregistrer le numéro de la salle actuelle
  if (nEtageActuel <= 4) {
    nSalleActuelle = nSalleAleatoire + 1;
  } else {
    nSalleActuelle = nSalleAleatoire + 4;
  }

  // Enregistrer la salle choisie
  if (nEtageActuel <= 4) {
    nSallePrecedenteNormale = nSalleAleatoire;
  } else {
    nSallePrecedenteSombre = nSalleAleatoire;
  }
}

// Fonction de la boucle de jeu
function boucleJeu() {
  oContexte.clearRect(0, 0, nLargeurCanvas, nHauteurCanvas);

  if (sEtatJeu == "intro") {
    afficherTitre();
  } else if (sEtatJeu == "transition") {
    afficherTitre();
    animerTransition();
  } else if (sEtatJeu == "dialogue") {
    afficherDialogue();
  } else if (sEtatJeu == "jeu") {
    afficherJeu();
    dessinerPersonnage();
    verifierInteractionProche();
    afficherInteraction();
    afficherInventaire();
    afficherCoeurs();
    afficherCompteurSalle();
  } else if (sEtatJeu == "boss") {
    afficherBoss();
  } else if (sEtatJeu == "gameover" || sEtatJeu == "win") {
    afficherFin();
  }

  // Afficher l'inventaire uniquement pendant le jeu
  document.getElementById("canvasInventaire").style.display =
    sEtatJeu == "jeu" ? "block" : "none";

  requestAnimationFrame(boucleJeu);
}

function reinitialiserJeu() {
  sEtatJeu = "intro";
  nDecalageTitre = 0;

  // Réinitialiser le personnage
  personnage.x = 390;
  personnage.y = 430;

  nEtageActuel = 1;
  choisirSalleEtage();

  nSallesTraversees = 1;

  touches = {};
  bCoffreOuvert = false;

  nCoeurs = 3;
  personnage.vitesse = 1.5;

  // Vider l'inventaire
  aInventaire = [];

  // Réinitialiser les objets uniques
  bFatigueObtenue = false;
  bCristalObtenu = false;

  bBouclier = false;
  bCristalProtecteur = false;
  bTrefle = false;

  bFragilite = false;
  bMalchance = false;
  bConfusion = false;

  // Réinitialiser le dialogue d'introduction
  nCaractereTexte = 0;
  nCompteurTexte = 0;
  bTexteTermine = false;

  nCoeursDragon = 5;
  sEtapeBoss = "intro";
  sMessageBoss = "";
  bCristalActif = false;

  // Réinitialiser les sons
  arreterMusiquesJeu();

  // Arrêter les sons de fin
  oSonVictoire.pause();
  oSonVictoire.currentTime = 0;

  oSonGameOver.pause();
  oSonGameOver.currentTime = 0;

  // Réinitialiser les musiques
  oMusiqueMenu.currentTime = 0;
  oMusiqueDonjon.currentTime = 0;
  oMusiqueBoss.currentTime = 0;

  // Rejouer la musique du menu
  oMusiqueMenu.play();
}

// Fonction qui fait glisser les éléments du titre vers la gauche
function animerTransition() {
  nDecalageTitre = nDecalageTitre + 20;

  if (nDecalageTitre >= 900) {
    sEtatJeu = "dialogue";
    nCaractereTexte = 0;
    nCompteurTexte = 0;
    bTexteTermine = false;
  }
}

// Fonction qui affiche l'écran titre
function afficherTitre() {
  oContexte.drawImage(oImageFondMenu, 0, 0, nLargeurCanvas, nHauteurCanvas);

  // Le décalage permet de faire glisser le titre et les boutons
  oContexte.save();
  oContexte.translate(-nDecalageTitre, 0);

  // Afficher le titre du jeu
  oContexte.font = "bold 58px 'Redaction 50'";
  oContexte.fillStyle = "#E9C77B";
  oContexte.textAlign = "left";
  oContexte.fillText("DARK", 85, 90);
  oContexte.fillText("ASCEND", 95, 155);

  // Afficher la torche avec son animation
  if (bTorcheImage1 == true) {
    oContexte.drawImage(oImageTorche1, 0, -30, 75, 185);
  } else {
    oContexte.drawImage(oImageTorche2, 0, -30, 75, 185);
  }

  nCompteurAnimation++;

  if (nCompteurAnimation % 15 === 0) {
    bTorcheImage1 = !bTorcheImage1;
  }

  // Dessiner le bouton Jouer (hover)
  if (bSourisSurJouer == true) {
    oContexte.fillStyle = "#9341d7";
  } else {
    oContexte.fillStyle = "#402d70";
  }

  oContexte.fillRect(
    nBoutonJouerX,
    nBoutonJouerY,
    nBoutonJouerLargeur,
    nBoutonJouerHauteur,
  );

  oContexte.font = "30px 'Redaction 50'";
  oContexte.fillStyle = "#FFF0D0";
  oContexte.textAlign = "center";
  oContexte.fillText(
    "JOUER",
    nBoutonJouerX + nBoutonJouerLargeur / 2,
    nBoutonJouerY + 43,
  );

  oContexte.restore();
}

// Fonction qui affiche le dialogue d'introduction
function afficherDialogue() {
  // Le fond de la tour reste visible
  oContexte.drawImage(oImageFondMenu, 0, 0, nLargeurCanvas, nHauteurCanvas);

  // Rectangle violet foncé transparent
  oContexte.fillStyle = "rgba(30, 15, 55, 0.88)";
  oContexte.fillRect(70, 70, 760, 510);

  // Titre du dialogue
  oContexte.font = "bold 30px 'Redaction 50'";
  oContexte.fillStyle = "#E9C77B";
  oContexte.textAlign = "center";
  oContexte.fillText("VOTRE AVENTURE COMMENCE", nLargeurCanvas / 2, 110);

  // Faire apparaître les caractères progressivement
  nCompteurTexte++;

  if (nCompteurTexte % 2 === 0 && bTexteTermine == false) {
    nCaractereTexte++;

    if (nCaractereTexte >= sTexteIntroduction.length) {
      nCaractereTexte = sTexteIntroduction.length;
      bTexteTermine = true;
    }
  }

  // Afficher le texte avec ses retours à la ligne
  let sTexteAffiche = sTexteIntroduction.substring(0, nCaractereTexte);
  let aLignesTexte = sTexteAffiche.split("\n");

  oContexte.font = "18px 'Redaction 50'";
  oContexte.fillStyle = "#FFFFFF";
  oContexte.textAlign = "left";

  for (let i = 0; i < aLignesTexte.length; i++) {
    oContexte.fillText(aLignesTexte[i], 105, 145 + i * 25);
  }

  // Bouton SKIP toujours visible
  if (bSourisSurSkip == true) {
    oContexte.fillStyle = "#9341d7";
  } else {
    oContexte.fillStyle = "#402d70";
  }

  oContexte.fillRect(
    nBoutonSkipX,
    nBoutonSkipY,
    nBoutonSkipLargeur,
    nBoutonSkipHauteur,
  );

  oContexte.font = "22px 'Redaction 50'";
  oContexte.fillStyle = "#FFF0D0";
  oContexte.textAlign = "center";
  oContexte.fillText(
    "SKIP",
    nBoutonSkipX + nBoutonSkipLargeur / 2,
    nBoutonSkipY + 31,
  );

  // Le bouton Continuer apparaît seulement à la fin du texte
  if (bTexteTermine == true) {
    if (bSourisSurContinuer == true) {
      oContexte.fillStyle = "#9341d7";
    } else {
      oContexte.fillStyle = "#402d70";
    }

    oContexte.fillRect(
      nBoutonContinuerX,
      nBoutonContinuerY,
      nBoutonContinuerLargeur,
      nBoutonContinuerHauteur,
    );

    oContexte.font = "25px 'Redaction 50'";
    oContexte.fillStyle = "#FFF0D0";
    oContexte.fillText("CONTINUER", nLargeurCanvas / 2, nBoutonContinuerY + 36);
  }
}

// Fonction qui affiche les coeurs
function afficherCoeurs() {
  //  Vérifier si l'image est chargée
  if (oImageCoeur.complete && oImageCoeur.naturalWidth > 0) {
    // Afficher les coeurs selon les points de vie actuels
    for (let i = 0; i < nCoeurs; i++) {
      oContexte.drawImage(oImageCoeur, 160 + i * 45, 0, 40, 40);
    }
  }

  // Afficher l'icône et le temps restant de la confusion
  if (bConfusion == true) {
    let nTempsRestant = Math.ceil(
      (10000 - (Date.now() - nDebutConfusion)) / 1000,
    );

    // Afficher l'image de confusion
    if (oImageConfusion.complete && oImageConfusion.naturalWidth > 0) {
      oContexte.drawImage(oImageConfusion, 410, 0, 40, 40);
    }

    // Afficher le compte à rebours
    oContexte.font = "18px 'Redaction 50'";
    oContexte.fillStyle = "#FFFFFF";
    oContexte.textAlign = "left";
    oContexte.fillText(nTempsRestant + " s", 480, 27);
  }
}

// Fonction qui affiche le numéro de la salle
//  Afficher le nombre de salles traversées
function afficherCompteurSalle() {
  oContexte.font = "bold 25px 'Redaction 50'";
  oContexte.fillStyle = "#E9C77B";
  oContexte.textAlign = "right";

  oContexte.fillText("SALLE " + nSallesTraversees, nLargeurCanvas - 170, 32);
}

// Fonction appelée lorsqu'un clic est détecté sur le canvas
function clicCanvas(evenement) {
  let nPositionXCurseur = evenement.offsetX;
  let nPositionYCurseur = evenement.offsetY;

  if (sEtatJeu == "intro") {
    let bBoutonTouche = verifierBouton(
      nPositionXCurseur,
      nPositionYCurseur,
      nBoutonJouerX,
      nBoutonJouerY,
      nBoutonJouerLargeur,
      nBoutonJouerHauteur,
    );

    if (bBoutonTouche == true) {
      // Son du bouton
      oSonBouton.currentTime = 0;
      oSonBouton.play();

      // Démarrer la transition
      sEtatJeu = "transition";
      nDecalageTitre = 0;
    }
  } else if (sEtatJeu == "dialogue") {
    let bBoutonSkipTouche = verifierBouton(
      nPositionXCurseur,
      nPositionYCurseur,
      nBoutonSkipX,
      nBoutonSkipY,
      nBoutonSkipLargeur,
      nBoutonSkipHauteur,
    );

    if (bBoutonSkipTouche == true) {
      oSonBouton.currentTime = 0;
      oSonBouton.play();
      oMusiqueMenu.pause();
      oMusiqueDonjon.currentTime = 0;
      oMusiqueDonjon.play();
      sEtatJeu = "jeu";
    } else if (bTexteTermine == true) {
      let bBoutonContinuerTouche = verifierBouton(
        nPositionXCurseur,
        nPositionYCurseur,
        nBoutonContinuerX,
        nBoutonContinuerY,
        nBoutonContinuerLargeur,
        nBoutonContinuerHauteur,
      );

      if (bBoutonContinuerTouche == true) {
        oSonBouton.currentTime = 0;
        oSonBouton.play();
        oMusiqueMenu.pause();
        sEtatJeu = "jeu";
      }
    }
  } else if (sEtatJeu == "boss") {
    // Continuer le dialogue du boss
    if (
      sEtapeBoss == "intro" ||
      sEtapeBoss == "attaqueJoueur" ||
      sEtapeBoss == "attaqueDragon"
    ) {
      let bBoutonContinuer = verifierBouton(
        nPositionXCurseur,
        nPositionYCurseur,
        620,
        520,
        170,
        50,
      );

      if (bBoutonContinuer == true) {
        continuerBoss();
      }
    }

    // Actions du joueur
    else if (sEtapeBoss == "joueur") {
      let bBoutonAttaquer = verifierBouton(
        nPositionXCurseur,
        nPositionYCurseur,
        110,
        510,
        220,
        55,
      );

      let bBoutonCristal = verifierBouton(
        nPositionXCurseur,
        nPositionYCurseur,
        480,
        510,
        310,
        55,
      );

      if (bBoutonAttaquer == true) {
        attaquerDragon();
      } else if (bBoutonCristal == true && bCristalProtecteur == true) {
        utiliserCristal();
      }
    }
  } else if (sEtatJeu == "gameover" || sEtatJeu == "win") {
    let bBoutonTouche = verifierBouton(
      nPositionXCurseur,
      nPositionYCurseur,
      nBoutonRetourX,
      nBoutonRetourY,
      nBoutonRetourLargeur,
      nBoutonRetourHauteur,
    );

    if (bBoutonTouche == true) {
      oSonBouton.currentTime = 0;
      oSonBouton.play();

      reinitialiserJeu();
    }
  }
}

function afficherJeu() {
  //oContexte.drawImage(oImageFondDonjon, 0, 0, nLargeurCanvas, nHauteurCanvas);
  if (bTilesetCharge == true) {
    dessinerSalle();
  }
}

function afficherFin() {
  oContexte.drawImage(oImageFondMenu, 0, 0, nLargeurCanvas, nHauteurCanvas);

  oContexte.fillStyle = "rgba(30, 15, 55, 0.88)";
  oContexte.fillRect(70, 150, 760, 300);

  oContexte.font = "bold 55px 'Redaction 50'";
  oContexte.fillStyle = "#E9C77B";
  oContexte.textAlign = "center";

  // Afficher le bon message selon la fin
  if (sEtatJeu == "win") {
    oContexte.fillText("VICTOIRE !", nLargeurCanvas / 2, 270);
    oContexte.font = "22px 'Redaction 50'";
    oContexte.fillText("Vous avez vaincu le dragon !", nLargeurCanvas / 2, 320);
  } else {
    oContexte.fillText("GAME OVER", nLargeurCanvas / 2, 270);
    oContexte.font = "22px 'Redaction 50'";
    oContexte.fillText(
      "Votre aventure prend fin ici...",
      nLargeurCanvas / 2,
      320,
    );
  }

  // Bouton Retour
  if (bSourisSurRetour == true) {
    oContexte.fillStyle = "#B77932";
  } else {
    oContexte.fillStyle = "#70452D";
  }

  oContexte.fillRect(
    nBoutonRetourX,
    nBoutonRetourY,
    nBoutonRetourLargeur,
    nBoutonRetourHauteur,
  );

  oContexte.font = "28px 'Redaction 50'";
  oContexte.fillStyle = "#FFF0D0";
  oContexte.fillText("RETOUR AU MENU", nLargeurCanvas / 2, nBoutonRetourY + 43);
}

// Afficher les coeurs du combat
function afficherCoeursBoss(nNombreCoeurs, nPositionX, nPositionY) {
  let nCoeursEntiers = Math.floor(nNombreCoeurs);

  // Afficher les coeurs complets
  for (let i = 0; i < nCoeursEntiers; i++) {
    if (oImageCoeur.complete && oImageCoeur.naturalWidth > 0) {
      oContexte.drawImage(oImageCoeur, nPositionX + i * 35, nPositionY, 30, 30);
    }
  }
  // Afficher le demi-coeur s'il y en a un
  if (nNombreCoeurs % 1 != 0) {
    if (oImageDemiCoeur.complete && oImageDemiCoeur.naturalWidth > 0) {
      oContexte.drawImage(
        oImageDemiCoeur,
        nPositionX + nCoeursEntiers * 35,
        nPositionY,
        30,
        30,
      );
    }
  }
}

// Afficher l'écran du boss
function afficherBoss() {
  // Fond du combat
  oContexte.drawImage(oImageFondMenu, 0, 0, nLargeurCanvas, nHauteurCanvas);

  // Dragon à gauche
  if (oImageDragon.complete && oImageDragon.naturalWidth > 0) {
    oContexte.drawImage(oImageDragon, 10, 120, 380, 340);
  }

  // Personnage à droite
  if (oImageGuerrier.complete && oImageGuerrier.naturalWidth > 0) {
    oContexte.drawImage(oImageGuerrier, 620, 160, 250, 280);
  }

  // Coeurs du dragon
  oContexte.font = "20px 'Redaction 50'";
  oContexte.fillStyle = "#FFF0D0";
  oContexte.textAlign = "left";
  oContexte.fillText("DRAGON", 100, 60);
  afficherCoeursBoss(nCoeursDragon, 100, 70);

  // Coeurs du joueur
  oContexte.textAlign = "right";
  oContexte.fillText("JOUEUR", 800, 60);
  afficherCoeursBoss(nCoeurs, 650, 70);

  // Boîte de dialogue
  oContexte.fillStyle = "rgba(30, 15, 55, 0.88)";
  oContexte.fillRect(70, 390, 760, 210);

  oContexte.font = "20px 'Redaction 50'";
  oContexte.fillStyle = "#FFFFFF";
  oContexte.textAlign = "left";
  oContexte.fillText(sMessageBoss, 105, 440);

  // Bouton continuer pour les étapes de dialogue
  if (
    sEtapeBoss == "intro" ||
    sEtapeBoss == "attaqueJoueur" ||
    sEtapeBoss == "attaqueDragon"
  ) {
    oContexte.fillStyle = "#402d70";
    oContexte.fillRect(620, 520, 170, 50);

    oContexte.font = "20px 'Redaction 50'";
    oContexte.fillStyle = "#FFF0D0";
    oContexte.textAlign = "center";
    oContexte.fillText("CONTINUER", 705, 552);
  }

  // Boutons du tour du joueur
  if (sEtapeBoss == "joueur") {
    oContexte.fillStyle = "#402d70";
    oContexte.fillRect(110, 510, 220, 55);

    oContexte.fillStyle = "#FFF0D0";
    oContexte.textAlign = "center";
    oContexte.fillText("ATTAQUER", 220, 545);

    // Afficher le bouton du cristal seulement si on le possède
    if (bCristalProtecteur == true) {
      oContexte.fillStyle = "#402d70";
      oContexte.fillRect(480, 510, 310, 55);

      oContexte.fillStyle = "#FFF0D0";
      oContexte.fillText("UTILISER LE CRISTAL", 635, 545);
    }
  }
}

function dessinerSalle() {
  let nDecalageX = (nLargeurCanvas - 10 * TAILLE_TUILLE) / 2;
  let nDecalageY = (nHauteurCanvas - 10 * TAILLE_TUILLE) / 2;

  // Dessiner le sol
  for (let ligne = 0; ligne < salleSol.length; ligne++) {
    for (let col = 0; col < salleSol[ligne].length; col++) {
      let typeTuile = salleSol[ligne][col];
      let nX = (typeTuile % 5) * 16;
      let nY = Math.floor(typeTuile / 5) * 16;

      oContexte.drawImage(
        tileset,
        nX,
        nY,
        16,
        16,
        nDecalageX + col * TAILLE_TUILLE,
        nDecalageY + ligne * TAILLE_TUILLE,
        TAILLE_TUILLE,
        TAILLE_TUILLE,
      );
    }
  }

  // Dessiner les murs et les objets
  for (let ligne = 0; ligne < salleObjets.length; ligne++) {
    for (let col = 0; col < salleObjets[ligne].length; col++) {
      let typeTuile = salleObjets[ligne][col];
      if (typeTuile != -1) {
        let nX = (typeTuile % 5) * 16;
        let nY = Math.floor(typeTuile / 5) * 16;

        oContexte.drawImage(
          tileset,
          nX,
          nY,
          16,
          16,
          nDecalageX + col * TAILLE_TUILLE,
          nDecalageY + ligne * TAILLE_TUILLE,
          TAILLE_TUILLE,
          TAILLE_TUILLE,
        );
      }
    }
  }
}

function dessinerPersonnage() {
  // Déplacement vers la gauche
  if (touches.a == true) {
    if (bConfusion == true) {
      personnage.x += personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.x -= personnage.vitesse;
      }
    } else {
      personnage.x -= personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.x += personnage.vitesse;
      }
    }
  }

  // Déplacement vers la droite
  if (touches.d == true) {
    if (bConfusion == true) {
      personnage.x -= personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.x += personnage.vitesse;
      }
    } else {
      personnage.x += personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.x -= personnage.vitesse;
      }
    }
  }

  // Déplacement vers le haut
  if (touches.w == true) {
    if (bConfusion == true) {
      personnage.y += personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.y -= personnage.vitesse;
      }
    } else {
      personnage.y -= personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.y += personnage.vitesse;
      }
    }
  }

  // Déplacement vers le bas
  if (touches.s == true) {
    if (bConfusion == true) {
      personnage.y -= personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.y += personnage.vitesse;
      }
    } else {
      personnage.y += personnage.vitesse;
      if (verifierCollisionSalle() == true) {
        personnage.y -= personnage.vitesse;
      }
    }
  }
  // Dessiner le personnage
  if (personnage.image.complete && personnage.image.naturalWidth > 0) {
    oContexte.drawImage(
      personnage.image,
      personnage.x,
      personnage.y,
      personnage.largeur,
      personnage.hauteur,
    );
  }
}

function verifierCollisionSalle() {
  let nDecalageX = (nLargeurCanvas - 10 * TAILLE_TUILLE) / 2;
  let nDecalageY = (nHauteurCanvas - 10 * TAILLE_TUILLE) / 2;

  for (let ligne = 0; ligne < salleObjets.length; ligne++) {
    for (let col = 0; col < salleObjets[ligne].length; col++) {
      let typeTuile = salleObjets[ligne][col];

      // Vérifier seulement les murs et le coffre
      if (
        typeTuile == 3 ||
        typeTuile == 4 ||
        typeTuile == 5 ||
        typeTuile == 6 ||
        typeTuile == 7 ||
        typeTuile == 8 ||
        typeTuile == 10 ||
        typeTuile == 11 ||
        typeTuile == 13 ||
        typeTuile == 18 ||
        typeTuile == 20 ||
        typeTuile == 23 ||
        typeTuile == 24 ||
        typeTuile == 25 ||
        typeTuile == 26 ||
        typeTuile == 27 ||
        typeTuile == 28 ||
        typeTuile == 30 ||
        typeTuile == 31 ||
        typeTuile == 33 ||
        typeTuile == 38
      ) {
        let tuile = {
          x: nDecalageX + col * TAILLE_TUILLE,
          y: nDecalageY + ligne * TAILLE_TUILLE,
          largeur: TAILLE_TUILLE,
          hauteur: TAILLE_TUILLE,
        };

        if (detecterCollision(personnage, tuile) == true) {
          return true;
        }
      }
    }
  }
  return false;
}

function detecterCollision(objet1, objet2) {
  if (
    objet1.x < objet2.x + objet2.largeur &&
    objet1.x + objet1.largeur > objet2.x &&
    objet1.y < objet2.y + objet2.hauteur &&
    objet1.y + objet1.hauteur > objet2.y
  ) {
    return true;
  } else {
    return false;
  }
}

function verifierInteractionProche() {
  bProcheCoffre = false;
  bProchePorte = false;
  bProchePorteRouge = false;

  let nDecalageX = (nLargeurCanvas - 10 * TAILLE_TUILLE) / 2;
  let nDecalageY = (nHauteurCanvas - 10 * TAILLE_TUILLE) / 2;

  // Zone autour du personnage
  let zonePersonnage = {
    x: personnage.x - 20,
    y: personnage.y - 20,
    largeur: personnage.largeur + 40,
    hauteur: personnage.hauteur + 40,
  };

  for (let ligne = 0; ligne < salleObjets.length; ligne++) {
    for (let col = 0; col < salleObjets[ligne].length; col++) {
      let typeTuile = salleObjets[ligne][col];

      // Vérifier les portes, le coffre et la porte rouge
      if (typeTuile == 10 || typeTuile == 11 || typeTuile == 30) {
        let tuile = {
          x: nDecalageX + col * TAILLE_TUILLE,
          y: nDecalageY + ligne * TAILLE_TUILLE,
          largeur: TAILLE_TUILLE,
          hauteur: TAILLE_TUILLE,
        };

        if (detecterCollision(zonePersonnage, tuile) == true) {
          if (typeTuile == 10) {
            bProchePorte = true;
          }
          if (typeTuile == 30) {
            bProchePorteRouge = true;
          }
          if (typeTuile == 11 && bCoffreOuvert == false) {
            bProcheCoffre = true;
          }
        }
      }
    }
  }
}

function afficherInteraction() {
  // Texte pour interagir avec le coffre ou la porte
  if (
    bProcheCoffre == true ||
    bProchePorte == true ||
    bProchePorteRouge == true
  ) {
    oContexte.font = "20px 'Redaction 50'";
    oContexte.fillStyle = "#FFF0D0";
    oContexte.textAlign = "center";
    oContexte.fillText(
      "E pour interagir",
      personnage.x + personnage.largeur / 2,
      personnage.y - 15,
    );
  }

  // Bulle de dialogue du coffre
  if (bDialogueCoffre == true) {
    oContexte.fillStyle = "rgba(30, 15, 55, 0.8)";
    oContexte.fillRect(150, 400, 600, 150);

    oContexte.font = "bold 25px 'Redaction 50'";
    oContexte.fillStyle = "#E9C77B";
    oContexte.textAlign = "center";

    // Afficher le titre seulement pour les coffres
    if (bMessageEtage5 == false) {
      oContexte.fillText("COFFRE OUVERT", nLargeurCanvas / 2, 440);
    }

    oContexte.font = "20px 'Redaction 50'";
    oContexte.fillStyle = "#FFFFFF";

    // Message spécial de l'étage 5 sur deux lignes
    if (bMessageEtage5 == true) {
      oContexte.fillText(
        "La porte rouge mène directement au boss final.",
        nLargeurCanvas / 2,
        465,
      );
      oContexte.fillText(
        "La porte normale permet de continuer votre ascension !",
        nLargeurCanvas / 2,
        495,
      );
    } else {
      oContexte.fillText(sMessageCoffre, nLargeurCanvas / 2, 485);
    }

    oContexte.font = "15px 'Redaction 50'";
    oContexte.fillText("Appuyez sur E pour fermer", nLargeurCanvas / 2, 525);
  }
}

//Fonction pour perdre un coeur
function perdreCoeur() {
  if (nCoeurs > 0) {
    nCoeurs--;
  }

  // Game Over si le joueur n'a plus de coeurs
  if (nCoeurs <= 0) {
    nCoeurs = 0;
    arreterMusiquesJeu();
    oSonGameOver.currentTime = 0;
    oSonGameOver.play();
    sEtatJeu = "gameover";
  }
}

// Fonction pour récupérer un coeur
function recupererCoeur() {
  if (nCoeurs < MAX_COEURS) {
    nCoeurs++;
  }
}

function appliquerBonus(sNomObjet) {
  if (sNomObjet == "Potion de soin") {
    recupererCoeur();
  } else if (sNomObjet == "Bouclier") {
    if (bFragilite == true) {
      bFragilite = false;
      retirerObjetInventaire("Fragilité");
    } else if (bBouclier == false) {
      bBouclier = true;
      ajouterObjetInventaire(sNomObjet, oImageBouclier);
    }
  } else if (sNomObjet == "Cristal protecteur") {
    if (bCristalObtenu == false) {
      bCristalProtecteur = true;
      bCristalObtenu = true;
      ajouterObjetInventaire(sNomObjet, oImageCristal);
    }
  } else if (sNomObjet == "Trèfle porte-bonheur") {
    if (bMalchance == true) {
      bMalchance = false;
      retirerObjetInventaire("Malchance");
    } else if (bTrefle == false) {
      bTrefle = true;
      ajouterObjetInventaire(sNomObjet, oImageTrefle);
    }
  }
}

function appliquerMalediction(sNomObjet) {
  if (sNomObjet == "Poison") {
    perdreCoeur();
  } else if (sNomObjet == "Fatigue") {
    if (bFatigueObtenue == false) {
      bFatigueObtenue = true;
      personnage.vitesse = 0.75;
      ajouterObjetInventaire(sNomObjet, oImageFatigue);
    }
  } else if (sNomObjet == "Fragilité") {
    if (bBouclier == true) {
      bBouclier = false;
      retirerObjetInventaire("Bouclier");
    } else if (bFragilite == false) {
      bFragilite = true;
      ajouterObjetInventaire(sNomObjet, oImageFragilite);
    }
  } else if (sNomObjet == "Malchance") {
    if (bTrefle == true) {
      bTrefle = false;
      retirerObjetInventaire("Trèfle porte-bonheur");
    } else if (bMalchance == false) {
      bMalchance = true;
      ajouterObjetInventaire(sNomObjet, oImageMalchance);
    }
  } else if (sNomObjet == "Confusion") {
    bConfusion = true;
    nDebutConfusion = Date.now();
    setTimeout(terminerConfusion, 10000);
  }
}

// Fonction qui termine la confusion
function terminerConfusion() {
  bConfusion = false;
  nDebutConfusion = 0;
}

// Fonction pour retirer un objet de l'inventaire
function retirerObjetInventaire(sNomObjet) {
  for (let i = 0; i < aInventaire.length; i++) {
    if (aInventaire[i].nom == sNomObjet) {
      aInventaire.splice(i, 1);
      break;
    }
  }
}

// Fonction qui affiche l'inventaire
function afficherInventaire() {
  // Effacer le canvas de l'inventaire
  oContexteInventaire.clearRect(
    0,
    0,
    oCanvasInventaire.width,
    oCanvasInventaire.height,
  );

  // Afficher le cadre de l'inventaire
  if (oImageInventaire.complete && oImageInventaire.naturalWidth > 0) {
    oContexteInventaire.drawImage(
      oImageInventaire,
      0,
      0,
      oCanvasInventaire.width,
      oCanvasInventaire.height,
    );
  }

  //  Dimensions de chaque emplacement
  let nLargeurCase = oCanvasInventaire.width / 2;
  let nHauteurCase = oCanvasInventaire.height / 5;

  // Parcourir les objets de l'inventaire
  for (let i = 0; i < aInventaire.length; i++) {
    let oObjet = aInventaire[i];

    // Calculer la position de l'objet
    let nColonne = i % 2;
    let nLigne = Math.floor(i / 2);

    // Calculer la position de l'objet
    let nEspaceHorizontal = 130;
    let nEspaceVertical = 90;

    let nPositionX = 80 + nColonne * nEspaceHorizontal;
    let nPositionY = 50 + nLigne * nEspaceVertical;

    // Afficher l'icône de l'objet
    if (oObjet.image.complete && oObjet.image.naturalWidth > 0) {
      oContexteInventaire.drawImage(
        oObjet.image,
        nPositionX - 10,
        nPositionY + 80,
        80,
        60,
      );
    }
  }
}

// Fonction qui ajoute un objet dans l'inventaire
function ajouterObjetInventaire(sNomObjet, oImageObjet) {
  // Vérifier si l'inventaire est plein
  if (aInventaire.length < MAX_OBJETS_INVENTAIRE) {
    // Ajouter l'objet dans l'inventaire
    aInventaire.push({
      nom: sNomObjet,
      image: oImageObjet,
    });
    return true;
  }
  return false;
}

// Fonction qui vérifie si le curseur se trouve dans un bouton
function verifierBouton(
  nPositionX,
  nPositionY,
  nBoutonX,
  nBoutonY,
  nLargeurBouton,
  nHauteurBouton,
) {
  if (
    nPositionX >= nBoutonX &&
    nPositionX <= nBoutonX + nLargeurBouton &&
    nPositionY >= nBoutonY &&
    nPositionY <= nBoutonY + nHauteurBouton
  ) {
    return true;
  }
  return false;
}

// Fonction appelée lorsque la souris bouge sur le canvas
function sourisCanvas(evenement) {
  let nPositionXCurseur = evenement.offsetX;
  let nPositionYCurseur = evenement.offsetY;

  // Vérifier le survol du bouton Jouer
  if (sEtatJeu == "intro") {
    bSourisSurJouer = verifierBouton(
      nPositionXCurseur,
      nPositionYCurseur,
      nBoutonJouerX,
      nBoutonJouerY,
      nBoutonJouerLargeur,
      nBoutonJouerHauteur,
    );
  } else {
    bSourisSurJouer = false;
  }

  // Vérifier le survol du bouton Retour
  if (sEtatJeu == "gameover" || sEtatJeu == "win") {
    bSourisSurRetour = verifierBouton(
      nPositionXCurseur,
      nPositionYCurseur,
      nBoutonRetourX,
      nBoutonRetourY,
      nBoutonRetourLargeur,
      nBoutonRetourHauteur,
    );
  } else {
    bSourisSurRetour = false;
  }

  // Vérifier le survol du bouton SKIP
  if (sEtatJeu == "dialogue") {
    bSourisSurSkip = verifierBouton(
      nPositionXCurseur,
      nPositionYCurseur,
      nBoutonSkipX,
      nBoutonSkipY,
      nBoutonSkipLargeur,
      nBoutonSkipHauteur,
    );
  } else {
    bSourisSurSkip = false;
  }

  // Vérifier le survol du bouton Continuer
  if (sEtatJeu == "dialogue" && bTexteTermine == true) {
    bSourisSurContinuer = verifierBouton(
      nPositionXCurseur,
      nPositionYCurseur,
      nBoutonContinuerX,
      nBoutonContinuerY,
      nBoutonContinuerLargeur,
      nBoutonContinuerHauteur,
    );
  } else {
    bSourisSurContinuer = false;
  }
}
