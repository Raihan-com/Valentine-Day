// ===== PREMIUM FEATURES =====

// 3D Flip Card with Fireworks
const flipCard = document.getElementById('flipCard');
let hasFlipped = false;

flipCard.addEventListener('click', () => {
    flipCard.classList.toggle('flipped');

    // Trigger fireworks on first flip
    if (!hasFlipped) {
        hasFlipped = true;
        setTimeout(launchFireworks, 400);
    }
});

// Fireworks Effect
function launchFireworks() {
    const colors = ['#FF1744', '#FFD700', '#FF6B9D', '#C2185B', '#667eea', '#764ba2'];
    const fireworkCount = 8;

    for (let i = 0; i < fireworkCount; i++) {
        setTimeout(() => {
            createFirework(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 200);
    }
}

function createFirework(color) {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.5);

    // Create burst particles
    for (let i = 0; i < 30; i++) {
        createFireworkParticle(x, y, color);
    }
}

function createFireworkParticle(x, y, color) {
    const particle = document.createElement('div');
    particle.className = 'firework';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.backgroundColor = color;

    document.body.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 150 + 50;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;

    let posX = x;
    let posY = y;
    let opacity = 1;
    let time = 0;

    const animate = () => {
        time += 0.016;
        posX += vx * 0.016;
        posY += vy * 0.016 + (time * 200);
        opacity -= 0.016;

        particle.style.left = posX + 'px';
        particle.style.top = posY + 'px';
        particle.style.opacity = opacity;

        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };

    requestAnimationFrame(animate);
}

// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    // Prevent scrolling during loading
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        // Re-enable scrolling after loading
        setTimeout(() => {
            document.body.style.overflow = 'auto';
        }, 800);
        // Start typing effect after loading
        setTimeout(startTypingEffect, 500);
    }, 2500);
});

// Typing Effect
const typingMessage = document.getElementById('typingMessage');
const fullMessage = 'Setiap detik bersamamu adalah <strong>hadiah</strong> terindah.<br>Kamu membuat dunia ini lebih <strong>berwarna</strong>,<br>lebih <strong>hangat</strong>, dan penuh <strong>cinta</strong>.';
let charIndex = 0;

function startTypingEffect() {
    if (charIndex < fullMessage.length) {
        typingMessage.innerHTML = fullMessage.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(startTypingEffect, 50);
    }
}

// Rose Petals
const rosePetalsContainer = document.getElementById('rosePetalsContainer');
const petalEmojis = ['🌹', '🌺', '🌸', '💐', '🏵️'];
let petalCount = 0;
const MAX_PETALS = 15;

function createRosePetal() {
    if (petalCount >= MAX_PETALS) return;

    petalCount++;
    const petal = document.createElement('div');
    petal.className = 'rose-petal';
    petal.innerHTML = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (Math.random() * 5 + 8) + 's';
    petal.style.fontSize = (Math.random() * 15 + 15) + 'px';

    rosePetalsContainer.appendChild(petal);

    setTimeout(() => {
        if (petal && petal.parentNode) {
            petal.parentNode.removeChild(petal);
            petalCount--;
        }
    }, 13000);
}

setInterval(createRosePetal, 800);

// Photo Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const photoFrames = document.querySelectorAll('.photo-frame img');

photoFrames.forEach(img => {
    img.addEventListener('click', () => {
        lightboxImage.src = img.src;
        lightbox.classList.add('active');
    });
});

lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// 3D Tilt Effect on Photos
document.querySelectorAll('.photo-frame').forEach(frame => {
    frame.addEventListener('mousemove', (e) => {
        const rect = frame.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        frame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    frame.addEventListener('mouseleave', () => {
        frame.style.transform = '';
    });
});

// ===== ORIGINAL FEATURES =====

// Floating Hearts
const heartsContainer = document.getElementById('heartsContainer');
let heartCount = 0;
const MAX_HEARTS = 8;

function createHeart() {
    if (heartCount >= MAX_HEARTS) return;

    heartCount++;
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        if (heart && heart.parentNode) {
            heart.parentNode.removeChild(heart);
            heartCount--;
        }
    }, 15000);
}

setInterval(createHeart, 2000);

for (let i = 0; i < 5; i++) {
    createHeart();
}

// Show Love Button
function showLove() {
    const response = document.getElementById('response');
    response.classList.add('show');

    for (let i = 0; i < 5; i++) {
        setTimeout(createExplosionHeart, i * 100);
    }
}

function createExplosionHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '💖';
    heart.style.left = '50%';
    heart.style.top = '50%';
    heart.style.position = 'fixed';
    heart.style.transition = 'all 1s ease-out';
    heart.style.transform = `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px)`;
    heart.style.opacity = '0';

    document.body.appendChild(heart);

    void heart.offsetWidth;

    setTimeout(() => {
        if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, 1000);
}
