// 🌀 NOSTALGIA MATRIX - FUNKY Y2K WEBSITE - JAVASCRIPT 🌀

// ===== MATRIX RAIN EFFECT =====
function createMatrixRain() {
    const container = document.getElementById('matrixBg');
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    
    for (let i = 0; i < 15; i++) {
        const char = document.createElement('div');
        char.textContent = chars[Math.floor(Math.random() * chars.length)];
        char.style.position = 'absolute';
        char.style.left = Math.random() * 100 + '%';
        char.style.top = Math.random() * 100 + '%';
        char.style.fontSize = Math.random() * 20 + 10 + 'px';
        char.style.color = ['#00ff00', '#00ffff', '#ff00ff'][Math.floor(Math.random() * 3)];
        char.style.opacity = Math.random() * 0.3 + 0.1;
        char.style.fontWeight = 'bold';
        char.style.animation = `fall ${Math.random() * 5 + 5}s linear infinite`;
        char.style.pointerEvents = 'none';
        container.appendChild(char);
    }
}

// Add fall animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to { transform: translateY(100vh); }
    }
`;
document.head.appendChild(style);

// ===== CURSOR TRAIL EFFECT =====
document.addEventListener('mousemove', (e) => {
    // Create glowing dots that follow cursor
    if (Math.random() > 0.8) {
        const trail = document.createElement('div');
        trail.style.position = 'fixed';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        trail.style.width = '10px';
        trail.style.height = '10px';
        trail.style.borderRadius = '50%';
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '999';
        
        const colors = ['#ff00ff', '#00ffff', '#00ff00', '#ffff00'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        trail.style.backgroundColor = color;
        trail.style.boxShadow = `0 0 10px ${color}`;
        trail.style.animation = 'fadeOut 0.6s ease-out forwards';
        
        document.body.appendChild(trail);
        setTimeout(() => trail.remove(), 600);
    }
});

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        to { 
            opacity: 0;
            transform: scale(2);
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// ===== CLICK EFFECTS =====
document.addEventListener('click', (e) => {
    // Create expanding ripple on click
    const ripple = document.createElement('div');
    ripple.style.position = 'fixed';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.borderRadius = '50%';
    ripple.style.border = '2px solid #ff00ff';
    ripple.style.pointerEvents = 'none';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.zIndex = '998';
    ripple.style.animation = 'ripple 0.6s ease-out forwards';
    
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    
    // Random screen shake
    if (Math.random() > 0.6) {
        document.body.style.animation = 'screenShake 0.2s ease-out';
        setTimeout(() => {
            document.body.style.animation = 'none';
        }, 200);
    }
});

// Add ripple and shake animations
const clickStyle = document.createElement('style');
clickStyle.textContent = `
    @keyframes ripple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
            transform: translate(-50%, -50%);
        }
    }
    
    @keyframes screenShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(clickStyle);

// ===== RAINBOW EXPLOSION EFFECT =====
function triggerRainbow() {
    document.body.style.animation = 'rainbowFlash 0.5s ease-out';
    
    // Create rainbow particles
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.width = '20px';
        particle.style.height = '20px';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '997';
        
        const colors = ['#ff00ff', '#00ffff', '#00ff00', '#ffff00', '#ff6600'];
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        const angle = (i / 30) * Math.PI * 2;
        const velocity = 5 + Math.random() * 5;
        particle.style.animation = `explode ${1 + Math.random() * 0.5}s ease-out forwards`;
        particle.style.setProperty('--angle', angle);
        particle.style.setProperty('--velocity', velocity);
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1500);
    }
}

// Add rainbow flash and explosion animations
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbowFlash {
        0% { filter: hue-rotate(0deg); }
        50% { filter: hue-rotate(180deg); }
        100% { filter: hue-rotate(360deg); }
    }
    
    @keyframes explode {
        0% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(
                calc(-50% + cos(var(--angle)) * var(--velocity) * 100px),
                calc(-50% + sin(var(--angle)) * var(--velocity) * 100px)
            ) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rainbowStyle);

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Press 'M' for Matrix Mode
    if (e.key.toLowerCase() === 'm') {
        toggleMatrixMode();
    }
    
    // Press 'R' to reset
    if (e.key.toLowerCase() === 'r') {
        location.reload();
    }
    
    // Press 'S' for surprise
    if (e.key.toLowerCase() === 's') {
        triggerSurprise();
    }
});

// ===== MATRIX MODE TOGGLE =====
let matrixModeActive = false;

function toggleMatrixMode() {
    matrixModeActive = !matrixModeActive;
    
    if (matrixModeActive) {
        document.body.style.filter = 'hue-rotate(120deg) saturate(2)';
        showNotification('🔮 MATRIX MODE ACTIVATED 🔮');
    } else {
        document.body.style.filter = 'none';
        showNotification('❌ Matrix Mode Deactivated');
    }
}

// ===== RANDOM SURPRISES =====
function triggerSurprise() {
    const surprises = [
        () => {
            alert('🎉 YOU FOUND A SECRET! 🎉\n\nPress R to reset the universe!');
        },
        () => {
            showNotification('💫 The matrix has you now! 💫');
            document.body.style.animation = 'spin 2s linear';
            setTimeout(() => {
                document.body.style.animation = 'none';
            }, 2000);
        },
        () => {
            showNotification('🌈 RAINBOW OVERLOAD! 🌈');
            triggerRainbow();
        },
        () => {
            alert('404 ERROR: Your life was not found\n\nPress OK to continue living');
        },
        () => {
            showNotification('⚡ LEGENDARY POWER UNLOCKED ⚡');
        }
    ];
    
    const surprise = surprises[Math.floor(Math.random() * surprises.length)];
    surprise();
}

// ===== AUTO SURPRISES =====
setInterval(() => {
    if (Math.random() < 0.15 && !matrixModeActive) {
        showNotification('✨ Something awesome just happened! ✨');
    }
}, 20000);

// ===== FORM SUBMISSION =====
function handleSubmit(e) {
    e.preventDefault();
    
    showNotification('✉️ MESSAGE SENT TO THE VOID ✉️');
    triggerRainbow();
    
    // Reset form
    e.target.reset();
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.background = 'linear-gradient(135deg, #ff00ff, #00ffff)';
    notification.style.color = '#000';
    notification.style.padding = '20px 30px';
    notification.style.borderRadius = '10px';
    notification.style.fontSize = '1.1em';
    notification.style.fontWeight = 'bold';
    notification.style.zIndex = '10000';
    notification.style.animation = 'slideIn 0.5s ease-out';
    notification.style.boxShadow = '0 0 20px rgba(255, 0, 255, 0.6)';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-in';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Add slide animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// ===== PAGE LOAD ANIMATIONS =====
window.addEventListener('load', () => {
    // Hide loading overlay
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.add('hidden');
    
    // Start matrix rain
    createMatrixRain();
    
    // Welcome notification
    showNotification('🌀 WELCOME TO THE NOSTALGIA MATRIX 🌀');
    showNotification('Press M for Matrix Mode | S for Surprise | R to Reset');
});

// ===== SECTION ANIMATIONS ON SCROLL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'slideUp 0.6s ease-out';
        }
    });
});

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
});

// Add slideUp animation
const scrollStyle = document.createElement('style');
scrollStyle.textContent = `
    @keyframes slideUp {
        from {
            transform: translateY(30px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(scrollStyle);

// ===== CONSOLE EASTER EGG =====
console.log('%c🌀 WELCOME TO THE NOSTALGIA MATRIX 🌀', 'color: #00ffff; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #00ffff;');
console.log('%cPress M for Matrix Mode | S for Surprise | R to Reset', 'color: #ff00ff; font-size: 16px;');
console.log('%cYou have entered the digital carnival. Enjoy your stay! 🎪', 'color: #00ff00; font-size: 14px;');
