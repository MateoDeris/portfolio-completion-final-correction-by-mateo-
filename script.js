// =========================
// PERFORMANCE SETTINGS
// =========================
const isMobile = window.innerWidth < 768;

// =========================
// NAVBAR SCROLL
// =========================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// =========================
// BURGER MENU
// =========================
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// =========================
// ACTIVE NAV
// =========================
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) {
            current = section.id;
        }
    });

    links.forEach(link => {
        link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + current
        );
    });
});

// =========================
// SMOOTH SCROLL (más fluido)
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            window.scrollTo({
                top: target.offsetTop - 60,
                behavior: 'smooth'
            });
        }

        navLinks.classList.remove('open');
    });
});

// =========================
// ACCORDION
// =========================
const accHeader = document.getElementById('accHeader');
const accBody = document.getElementById('accBody');
const accChevron = document.getElementById('accChevron');

accHeader.addEventListener('click', () => {
    accBody.classList.toggle('open');
    accChevron.classList.toggle('open');
});

// =========================
// SCROLL REVEAL (optimizado)
// =========================
const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// =========================
// QA WIDGET
// =========================
const testBtn = document.getElementById('testBtn');
const bugCard = document.getElementById('bugCard');
const bugMsg = document.getElementById('bugMessage');
const resolveBtn = document.getElementById('resolveBtn');

const bugs = [
    'Error 502 — Bad Gateway detectado',
    'Elemento no encontrado en DOM',
    'Timeout en respuesta de API',
    'Botón de submit no responde',
    'Layout roto en mobile',
    '401 — Credenciales inválidas',
    'Memory leak detectado',
    'CSS no carga — FOUC'
];

testBtn.addEventListener('click', () => {
    bugMsg.textContent = bugs[Math.floor(Math.random() * bugs.length)];
    bugCard.classList.remove('resolved', 'hidden');
    resolveBtn.style.display = '';
    requestAnimationFrame(() => bugCard.classList.add('show'));
});

resolveBtn.addEventListener('click', () => {
    bugMsg.textContent = 'Test passed — Bug resuelto correctamente';
    bugCard.classList.add('resolved');
    resolveBtn.style.display = 'none';
});

// =========================
// STARFIELD (versao completa)
// =========================
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let W, H, frame = 0;
const stars = [], shooters = [];

function resize() {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
}

resize();
window.addEventListener('resize', resize);

for (let i = 0; i < 230; i++) {
    stars.push({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.2 + 0.2,
        a: Math.random() * 0.7 + 0.2,
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.004 + 0.001
    });
}

function newShooter() {
    return {
        x: Math.random() * W * 0.75,
        y: Math.random() * H * 0.35,
        len: Math.random() * 100 + 80,
        speed: Math.random() * 5 + 4,
        angle: Math.PI / 6 + (Math.random() * 0.25 - 0.12),
        life: 1,
        fade: Math.random() * 0.014 + 0.011
    };
}

function draw() {
    ctx.clearRect(0, 0, W, H);

    stars.forEach(s => {
        s.tw += s.sp;
        const a = s.a * (0.55 + 0.45 * Math.sin(s.tw));
        ctx.beginPath();
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,220,255,${a})`;
        ctx.fill();
    });

    if (frame % 200 === 0 && Math.random() > 0.35) {
        shooters.push(newShooter());
    }

    for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i];
        const dx = Math.cos(s.angle) * s.len;
        const dy = Math.sin(s.angle) * s.len;
        const g = ctx.createLinearGradient(s.x, s.y, s.x - dx, s.y - dy);
        g.addColorStop(0, `rgba(246,216,96,${s.life * 0.88})`);
        g.addColorStop(0.3, `rgba(246,216,96,${s.life * 0.35})`);
        g.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - dx, s.y - dy);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.life -= s.fade;
        if (s.life <= 0) shooters.splice(i, 1);
    }

    frame++;
    requestAnimationFrame(draw);
}

draw();