const fullText = `Ed ecco un'altra nota – inaspettata, vero?
Questo più che altro è un promemoria per il futuro. Non siamo andati quasi da nessuna parte, e io voglio creare dei bellissimi ricordi con te. Voglio andare al mare, fumare qualcosa insieme con i tuoi amici (o i miei – anche se i maschi mi fanno un po' paura, abbi pietà), guardare film e cucinare insieme. Non sarebbe male, vero?
Sarà un testo corto, ma vorrei andare con te in un hotel o un Airbnb, visitare città nuove (perché io non ho visto un bel niente, tienilo presente). So che per te è difficile dormire lontano da casa, quindi non so se accetterai le mie proposte, quindi.... plssssss qwq. 
Ah, sì: voglio anche venire in contrada e dormire più volte da te o da me, se possibile. Ok la smetto di fare la lista della spesa :P.
So benissimo che sei una ragazza molto impegnata, quindi non sarà facile. E io devo imparare a organizzare meglio le cose. Per ora dirigo tutto io. Spero solo di passare tanti bei momenti con te.
Mi sono finite le cose da dire… Emmh.
Sei bellissima. Ti amo. Mwah.`;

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

const romanticIcons = ['💙', '💧', '💎','💕'];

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
    
    particle.style.opacity = 0.3 + Math.random() * 0.6;
    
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