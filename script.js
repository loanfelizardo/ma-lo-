const boutonNon = document.getElementById('bouton-non');
const boutonOui = document.getElementById('bouton-oui');
const titre = document.querySelector('h1');
const image = document.getElementById('image-valentine');

let tailleActuelleOui = 1;

/**
 * FONCTION POUR LA FUITE DU BOUTON NON
 */
function fuiteLaser(e) {
    // Agrandir le bouton Oui progressivement
    tailleActuelleOui += 0.15;
    boutonOui.style.transform = `scale(${tailleActuelleOui})`;

    // Détacher le bouton Non du flux normal au premier survol
    if (boutonNon.style.position !== 'absolute') {
        const rect = boutonNon.getBoundingClientRect();
        boutonNon.style.left = rect.left + 'px';
        boutonNon.style.top = rect.top + 'px';
        boutonNon.style.position = 'absolute';
        boutonNon.style.margin = '0';
    }

    // Calcul de la fuite (Laser) autour du curseur
    const distanceFuite = 150; 
    const angle = Math.random() * Math.PI * 2;
    
    let newX = e.clientX + Math.cos(angle) * distanceFuite;
    let newY = e.clientY + Math.sin(angle) * distanceFuite;

    // Sécurité pour ne pas sortir de l'écran
    const marge = 30;
    const maxX = window.innerWidth - boutonNon.offsetWidth - marge;
    const maxY = window.innerHeight - boutonNon.offsetHeight - marge;

    newX = Math.max(marge, Math.min(newX, maxX));
    newY = Math.max(marge, Math.min(newY, maxY));

    // Application du mouvement glissé
    boutonNon.style.left = `${newX}px`;
    boutonNon.style.top = `${newY}px`;
}

/**
 * FONCTION DE VICTOIRE (Clic sur Oui)
 */
function victoire() {
    // 1. Cacher le bouton Non
    boutonNon.style.display = 'none';
    
    // 2. Réinitialiser et centrer le bouton Oui
    boutonOui.style.position = "static";
    boutonOui.style.transform = "scale(1.2)";
    boutonOui.style.margin = "20px auto";
    boutonOui.style.display = "block";

    // 3. Changer le texte et l'image
    titre.innerHTML = "Parfait, je savais que tu dirais oui ! ❤️";
    if (image) {
        // REMPLACE "ton-image.jpg" par le nom exact de ton fichier
        image.src = "nous.jpg"; 
    }

    // 4. Lancer la pluie de cœurs
    for (let i = 0; i < 50; i++) {
        creerCoeur();
    }
    for (let i = 0; i < 50; i++) {
        // On attend un tout petit peu entre chaque coeur pour un effet plus joli
        setTimeout(creerCoeur, i * 50); 
    }
}

/**
 * GÉNÉRATION D'UN CŒUR ANIMÉ
 */
function creerCoeur() {
    const coeur = document.createElement('div');
    coeur.classList.add('coeur'); // Assure-toi d'avoir le CSS .coeur
    coeur.innerHTML = '❤️';
    
    coeur.style.left = Math.random() * 100 + 'vw';
    coeur.style.fontSize = Math.random() * 20 + 10 + 'px';
    
    const duree = Math.random() * 3 + 2;
    coeur.style.animationDuration = duree + 's';
    coeur.style.opacity = Math.random();

    document.body.appendChild(coeur);

    // Supprimer le cœur après l'animation pour ne pas alourdir la page
    setTimeout(() => {
        coeur.remove();
    }, duree * 1000);
}

// 5. Écouteurs d'événements
boutonNon.addEventListener('mouseover', fuiteLaser);
boutonOui.addEventListener('click', victoire);