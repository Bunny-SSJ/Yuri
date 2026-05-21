const particlesContainer = document.getElementById('particlesContainer');

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const randomLeft = Math.random() * 100;
    particle.style.left = `${randomLeft}%`;
    
    const duration = 5 + Math.random() * 6;
    particle.style.animationDuration = `${duration}s`;
    
    const size = 40 + Math.random() * 50;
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
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createParticle(), i * 150);
    }
    
    setInterval(() => {
        createParticle();
    }, 600);
}

function setupQuadrantButtons() {
    const buttons = document.querySelectorAll('.quadrant-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const quadrantId = btn.getAttribute('data-quadrant');
            
            switch(quadrantId) {
                case '1':
                    window.location.href = 'first.html';
                    break;
                case '2':
                    window.location.href = 'second.html';
                    break;
                case '3':
                    window.location.href = 'tre.html';
                    break;
                case '4':
                    window.location.href = 'vip.html';
                    break;
                case '5':
                case '6':
                default:
                    showPlaceholderMessage(quadrantId);
                    break;
            }
        });
    });
    
    const cards = document.querySelectorAll('.quadrant-card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('quadrant-btn') && !card.classList.contains('coming-soon-card')) {
                const btn = card.querySelector('.quadrant-btn');
                if (btn && !btn.disabled) {
                    btn.click();
                }
            }
        });
    });
}

function showPlaceholderMessage(quadrantId) {
    const messages = {
        5: "🔮 Nuove Avventure - Presto disponibile! Torna a trovarci 🔮",
        6: "⭐ Sorprese Speciali - Sto preparando qualcosa di magico per te ⭐"
    };
    
    const toast = document.createElement('div');
    toast.textContent = messages[quadrantId] || "✨ Contenuto in arrivo! ✨";
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = 'rgba(0,0,0,0.9)';
    toast.style.color = '#ffccff';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '50px';
    toast.style.fontSize = '0.9rem';
    toast.style.fontWeight = '500';
    toast.style.zIndex = '1000';
    toast.style.border = '1px solid #ff66aa';
    toast.style.backdropFilter = 'blur(10px)';
    toast.style.fontFamily = 'inherit';
    toast.style.textAlign = 'center';
    toast.style.maxWidth = '90%';
    toast.style.whiteSpace = 'normal';
    toast.style.wordBreak = 'break-word';
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => {
            if (toast && toast.remove) toast.remove();
        }, 300);
    }, 3000);
}

function init() {
    startParticleSystem();
    setupQuadrantButtons();
}

init();