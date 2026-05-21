const CORRECT_PIN = "101006";
let currentPin = "";
let isUnlocked = false;

const fullText = `Ecco, te pareva che arrivavamo qui.
Qua ti svelerò i miei più oscuri desideri… Dai, non sarà così male.
Innanzitutto, devi SMETTERLA di essere ogni volta dannatamente sexy. Ti giuro, non riesco a non pensare a cose pervertite, tsk. Probabilmente saranno gli anni di astinenza che ho accumulato, ma sei veramente la cosa più figa del mondo. E continuo a non credere che nessuno ti volesse (tanto ci ho vinto io). Vogliamo parlare di quanto sei attraente quando parli di qualcosa di intelligente o che ti piace davvero? Madonna, mi uccido, guarda.
Bene. Ora passiamo alle cose che mi danno fastidio.
Innanzitutto, non te l'ho detto, ma ce l'ho ancora per quella volta che mi hai detto che non so pensare. Possiamo sorvolare, perché è vero (tsk). Un'altra cosa, che avevo già accennato prima: a volte sembra che tu mi mandi a fanculo, che non vuoi stare con me. Ci sta, eh, ma non trattarmi di merda, qwq. Io sono una persona che dà un sacco di affetto, quindi scusami, non ci posso fare nulla (a parte rassegnarmi e dormire ore finché non succede qualcosa di interessante). Ecco, in pratica: a volte non mi sembra di ricevere abbastanza amore da parte tua. Tutto qua.
MA dopo tutto questo… io ti amo da impazzire. (Mi vergogno ancora di quella volta che ti ho visto e non riuscivo a parlare.) Ti amo tanto, tanto.
Bene. Voglio trombare, amo. Eeeeeh, non c'è nulla da fare, sono un caso perso. Voglio leccarti la figa (in particolare il clitoride) e riempirti di succhiotti. Voglio baciarti tante, tante volte. Leccare le tue tette e giocare con i tuoi capezzoli. E voglio anche che tu mi faccia venire con un blowjob :3
Ecco, ora non sono più sicuro di quello che sto scrivendo. Fatto sta che prendi un po' anche tu l'iniziativa. Afferrami il cazzo e baciami. Dai, cazzo. No, dai, sto scherzando.
So che è la tua prima relazione con un ragazzo, quindi fai come meglio credi. Tanto non muoio (questo è un messaggio anche per me, gg).
Ti amo tantissimo e amo ogni cosa di te – dal corpo al modo in cui ti esprimi.`;

let currentIndex = 0;
let typingTimeout = null;

const pinModal = document.getElementById('pinModal');
const vipContainer = document.getElementById('vipContainer');
const pinDisplay = document.getElementById('pinDisplay');
const pinError = document.getElementById('pinError');
const pinNumpad = document.getElementById('pinNumpad');
const pinClearBtn = document.getElementById('pinClearBtn');
const pinEnterBtn = document.getElementById('pinEnterBtn');
const vipContent = document.getElementById('vipContent');
const cursor = document.getElementById('cursor');
const homeBtn = document.getElementById('homeBtn');

function generateNumpad() {
    pinNumpad.innerHTML = '';
    for (let i = 1; i <= 9; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.classList.add('pin-num');
        btn.addEventListener('click', () => appendPinDigit(i.toString()));
        pinNumpad.appendChild(btn);
    }
    const zeroBtn = document.createElement('button');
    zeroBtn.textContent = '0';
    zeroBtn.classList.add('pin-num');
    zeroBtn.addEventListener('click', () => appendPinDigit('0'));
    pinNumpad.appendChild(zeroBtn);
}

function appendPinDigit(digit) {
    if (currentPin.length < 6) {
        currentPin += digit;
        updatePinDisplay();
        pinError.textContent = '';
    }
}

function updatePinDisplay() {
    const display = currentPin.padEnd(6, '_');
    pinDisplay.textContent = display;
}

function clearPin() {
    currentPin = '';
    updatePinDisplay();
    pinError.textContent = '';
}

function checkPin() {
    if (currentPin === CORRECT_PIN) {
        pinModal.style.display = 'none';
        vipContainer.style.display = 'block';
        isUnlocked = true;
        startTyping();
        startParticleSystem();
    } else {
        pinError.textContent = 'Menomale che hai sbagliato';
        currentPin = '';
        updatePinDisplay();
    }
}

function typeText() {
    if (currentIndex < fullText.length) {
        vipContent.textContent += fullText[currentIndex];
        currentIndex++;
        
        const vipPaper = document.querySelector('.vip-paper');
        if (vipPaper) {
            vipPaper.scrollTop = vipPaper.scrollHeight;
        }
        
        typingTimeout = setTimeout(typeText, 5);
    } else {
        setTimeout(() => {
            if (cursor) cursor.style.opacity = '0';
        }, 1500);
    }
}

function startTyping() {
    vipContent.textContent = '';
    currentIndex = 0;
    setTimeout(() => typeText(), 500);
}

const particlesContainer = document.getElementById('particlesContainer');
const goldIcons = [ '💛', '✨', '⭐', '🌟', '💫'];

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const randomIcon = goldIcons[Math.floor(Math.random() * goldIcons.length)];
    particle.textContent = randomIcon;
    particle.style.fontSize = `${20 + Math.random() * 35}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${6 + Math.random() * 8}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particle.style.opacity = 0.3 + Math.random() * 0.5;
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => {
        if (particle && particle.remove) particle.remove();
    }, 14000);
}

function startParticleSystem() {
    for (let i = 0; i < 25; i++) {
        setTimeout(() => createParticle(), i * 150);
    }
    setInterval(() => createParticle(), 600);
}

function setupHomeButton() {
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            window.location.href = 'welcome.html';
        });
    }
}

function init() {
    generateNumpad();
    pinClearBtn.addEventListener('click', clearPin);
    pinEnterBtn.addEventListener('click', checkPin);
    setupHomeButton();
    
    document.addEventListener('keypress', (e) => {
        if (pinModal.style.display !== 'none') {
            if (e.key >= '0' && e.key <= '9') {
                appendPinDigit(e.key);
            } else if (e.key === 'Enter') {
                checkPin();
            }
        }
    });
}

init();