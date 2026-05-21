const CORRECT_PIN = "261025";
const MAX_PIN_LENGTH = 6;

let currentPin = "";

const pinDisplay = document.getElementById('pinDisplay');
const messageArea = document.getElementById('messageArea');
const unlockBtn = document.getElementById('unlockBtn');
const delBtn = document.getElementById('delBtn');
const numpadContainer = document.getElementById('numpadContainer');
const particlesContainer = document.getElementById('particlesContainer');

function updatePinDisplay() {
    if (currentPin.length === 0) {
        pinDisplay.textContent = '______';
    } else {
        pinDisplay.textContent = currentPin;
    }
    if (currentPin.length > 4) {
        pinDisplay.style.fontSize = 'clamp(1.2rem, 5vw, 1.8rem)';
    } else {
        pinDisplay.style.fontSize = '';
    }
}

function appendDigit(digit) {
    if (currentPin.length >= MAX_PIN_LENGTH) {
        messageArea.innerText = `Massimo ${MAX_PIN_LENGTH} cifre patata :P`;
        setTimeout(() => {
            if (messageArea.innerText.includes('Massimo')) messageArea.innerText = '';
        }, 1200);
        return;
    }
    currentPin += digit;
    updatePinDisplay();
    if (messageArea.innerText.includes('') || messageArea.innerText.includes('errato') || messageArea.innerText.includes('Massimo')) {
        messageArea.innerText = '';
    }
}

// Cancella l'ultima cifra
function deleteLastDigit() {
    if (currentPin.length > 0) {
        currentPin = currentPin.slice(0, -1);
        updatePinDisplay();
        if (messageArea.innerText.includes('') || messageArea.innerText.includes('errato')) {
            messageArea.innerText = '';
        }
    } else {
        messageArea.innerText = "Che cazzo stai cancellando? Schizofrenica <3";
        setTimeout(() => {
            if (messageArea.innerText === "Che cazzo stai cancellando? Schizofrenica <3") messageArea.innerText = '';
        }, 800);
    }
}

function verifyAndUnlock() {
    if (currentPin === CORRECT_PIN) {
        messageArea.style.color = "#88ffaa";
        messageArea.innerText = "Yeee, non l'hai dimenticato";
        
        unlockBtn.disabled = true;
        const allNumBtns = document.querySelectorAll('.num-btn, .zero-btn');
        allNumBtns.forEach(btn => btn.disabled = true);
        delBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = "welcome.html";
        }, 600);
    } else {
        messageArea.style.color = "#ff8888";
        messageArea.innerText = "Fra! Dai ritenta, forse è colpa del fumo";
        
        pinDisplay.style.animation = "shake 0.3s ease-in-out";
        pinDisplay.style.border = "1px solid #ff6666";
        setTimeout(() => {
            pinDisplay.style.animation = "";
            pinDisplay.style.border = "";
        }, 300);
    }
}

function generateNumpad() {
    numpadContainer.innerHTML = '';
    
    for (let i = 1; i <= 9; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.classList.add('num-btn');
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            appendDigit(i.toString());
        });
        numpadContainer.appendChild(btn);
    }
    
    const zeroWrapper = document.createElement('div');
    zeroWrapper.className = 'zero-wrapper';
    const zeroBtn = document.createElement('button');
    zeroBtn.textContent = "0";
    zeroBtn.classList.add('zero-btn');
    zeroBtn.addEventListener('click', () => appendDigit('0'));
    zeroWrapper.appendChild(zeroBtn);
    numpadContainer.parentNode.insertBefore(zeroWrapper, numpadContainer.nextSibling);
}

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const randomLeft = Math.random() * 100;
    particle.style.left = `${randomLeft}%`;

    const duration = 4 + Math.random() * 5;
    particle.style.animationDuration = `${duration}s`;

    const size = 80 + Math.random() * 70;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    const delay = Math.random() * 5;
    particle.style.animationDelay = `${delay}s`;
    
    particle.style.opacity = 0.4 + Math.random() * 0.5;
    
    particlesContainer.appendChild(particle);
    setTimeout(() => {
        if (particle && particle.remove) {
            particle.remove();
        }
    }, (duration + delay) * 1000);
}

function startParticleSystem() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => createParticle(), i * 200);
    }
    
    setInterval(() => {
        createParticle();
    }, 800);
}
function bindActions() {
    unlockBtn.addEventListener('click', (e) => {
        e.preventDefault();
        verifyAndUnlock();
    });
    
    delBtn.addEventListener('click', (e) => {
        e.preventDefault();
        deleteLastDigit();
    });
}

function addShakeAnimation() {
    if (!document.querySelector('#shake-style')) {
        const style = document.createElement('style');
        style.id = 'shake-style';
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(style);
    }
}
function init() {
    generateNumpad();
    bindActions();
    updatePinDisplay();
    addShakeAnimation();
    startParticleSystem();
}
init();