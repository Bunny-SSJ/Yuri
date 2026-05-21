const fullText = `Ammetto che non è molto originale come cosa, ora che ci penso, ma vabbè.
Secondo me sei fantastica, non ho altre parole per descriverlo. So che questo è un regalo per il tuo esame e forse è un po' strano, ma volevo dirti che sei veramente magnifica amore. Vedo come ti impegni ogni giorno, come ti diverti e come scleri per studiare un sacco di pagine.
Ammetto che vorrei passare molto più tempo con te (infatti invidio Daniel e Ginevra). Tornando a te, ammetto che a volte dai l'impressione di stancarti di stare con me o che tu non mi voglia affatto attorno. Strana come cosa, dato che io ti vorrei h24 (ovviamente scherzo, però tipo 3/4 giorni su 7 non sarebbero male, ahahah).
Sei davvero una persona molto intelligente e divertente. Sono veramente, ma veramente fortunato a stare con te, e non voglio che tu prenda alla leggera quest'ultima cosa, perché sono veramente tanto ma tanto innamorato.
So di non essere la persona più divertente di sempre, anzi, mi considero molto noioso e tranquillo. Ma dentro di me, ti giuro, esplodo ogni volta che ti vedo (in tutti i sensi 7w7). Hai degli occhi bellissimi e dei capelli che ho sempre ritenuto fantastici (sì, anche quelli corti corti).
Mi sei piaciuta da quando ho scoperto che eri molto interessante. Poi, grazie a dio, ti sei staccata da Haru (ma sono dettagli) e non poteva andare meglio. Ti amo davvero tantissimo e spero che sia reciproco.
Inoltre mi piace tantissimo la tua voce (veramente molto bella, anche quella quando parli in inglese). Leggerai questa cosa dopo l'esame: spero ti piaccia.
Ti amo tantissimo, non smetterò mai di dirlo. Amo quando parli e fai cose da nerd, e quando spieghi qualsiasi cosa con tanto entusiasmo. So di non avere sempre le migliori risposte, ma dentro di me sono così felice. Amo come balli e come ti diverti con i tuoi amici (tranne i casi umani, però ahahah). Sei una persona forte e indipendente, non dimenticarlo mai. E so che sei capace di fare grandi cose.
Non riesco ancora a credere di stare con te. Mi sembra un sogno. Per me tu eri irraggiungibile, e non esagero. Amo anche i tuoi momenti da fan del k-pop, o da pazza scatenata, o da fatta.
Ti amo con tutto il mio cuore Yuri. Sono più o meno 7 mesi che stiamo insieme. Scusami per tutti gli errori che commetto, ma sto migliorando e sto mutando in meglio grazie a te. Sono il ragazzo più felice del mondo. Grazie, amore.`;

let currentIndex = 0;
let isTyping = false;
let typingTimeout = null;

const letterContent = document.getElementById('letterContent');
const cursor = document.getElementById('cursor');

function typeText() {
    if (currentIndex < fullText.length) {
        isTyping = true;
        
        letterContent.textContent += fullText[currentIndex];
        currentIndex++;
        
        const letterPaper = document.querySelector('.letter-paper');
        if (letterPaper) {
            letterPaper.scrollTop = letterPaper.scrollHeight;
        }
        
        typingTimeout = setTimeout(typeText, 5);
    } else {
        isTyping = false;
        setTimeout(() => {
            if (cursor) {
                cursor.style.opacity = '0';
            }
        }, 1500);
    }
}

const particlesContainer = document.getElementById('particlesContainer');

const romanticIcons = ['❤️', '🌸', '💕', '🌺', '💖', '💗',];

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const randomIcon = romanticIcons[Math.floor(Math.random() * romanticIcons.length)];
    particle.textContent = randomIcon;
    particle.style.fontSize = `${20 + Math.random() * 35}px`;
    
    const randomLeft = Math.random() * 100;
    particle.style.left = `${randomLeft}%`;
    
    const duration = 6 + Math.random() * 7;
    particle.style.animationDuration = `${duration}s`;
    
    const delay = Math.random() * 5;
    particle.style.animationDelay = `${delay}s`;
    
    particle.style.opacity = 0.3 + Math.random() * 0.5;
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => {
        if (particle && particle.remove) {
            particle.remove();
        }
    }, (duration + delay) * 1000);
}

function startParticleSystem() {
    for (let i = 0; i < 25; i++) {
        setTimeout(() => createParticle(), i * 150);
    }
    
    setInterval(() => {
        createParticle();
    }, 500);
}

function setupHomeButton() {
    const homeBtn = document.getElementById('homeBtn');
    if (homeBtn) {
        homeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'welcome.html';
        });
    }
}

function init() {
    letterContent.textContent = '';
    currentIndex = 0;
    
    setTimeout(() => {
        typeText();
    }, 500);
    
    startParticleSystem();
    setupHomeButton();
}
init();