// =========================
// STARFIELD (ULTRA OPTIMIZED)
// =========================
const canvas = document.getElementById('starfield');
const isMobile = window.matchMedia("(max-width: 768px)").matches;
const isLowPower = isMobile || window.innerWidth < 1024;

if (canvas && !isLowPower) {
    const ctx = canvas.getContext('2d');

    let W, H;
    let frame = 0;
    let animationId;

    // 🔥 MUCHO MÁS LIVIANO
    const STAR_COUNT = 70;

    const stars = [];
    const shooters = [];

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random(),
            y: Math.random(),
            r: Math.random() * 1 + 0.2,
            a: Math.random() * 0.6 + 0.2,
            tw: Math.random() * Math.PI * 2,
            sp: Math.random() * 0.003 + 0.001
        });
    }

    function newShooter() {
        return {
            x: Math.random() * W * 0.7,
            y: Math.random() * H * 0.3,
            len: Math.random() * 80 + 60,
            speed: Math.random() * 3 + 3,
            angle: Math.PI / 6,
            life: 1,
            fade: 0.02
        };
    }

    // 🔥 LIMITADOR DE FPS (CLAVE)
    let lastTime = 0;
    const FPS = 30;
    const interval = 1000 / FPS;

    let running = true;

    document.addEventListener('visibilitychange', () => {
        running = !document.hidden;
        if (running) draw();
    });

    function draw(time = 0) {
        if (!running) return;

        if (time - lastTime < interval) {
            animationId = requestAnimationFrame(draw);
            return;
        }

        lastTime = time;

        ctx.clearRect(0, 0, W, H);

        // estrellas
        stars.forEach(s => {
            s.tw += s.sp;
            const a = s.a * (0.6 + 0.4 * Math.sin(s.tw));

            ctx.beginPath();
            ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,220,255,${a})`;
            ctx.fill();
        });

        // menos frecuencia de estrellas fugaces
        if (frame % 350 === 0 && Math.random() > 0.6) {
            shooters.push(newShooter());
        }

        for (let i = shooters.length - 1; i >= 0; i--) {
            const s = shooters[i];

            const dx = Math.cos(s.angle) * s.len;
            const dy = Math.sin(s.angle) * s.len;

            const g = ctx.createLinearGradient(s.x, s.y, s.x - dx, s.y - dy);
            g.addColorStop(0, `rgba(246,216,96,${s.life})`);
            g.addColorStop(1, 'transparent');

            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x - dx, s.y - dy);
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.2;
            ctx.stroke();

            s.x += Math.cos(s.angle) * s.speed;
            s.y += Math.sin(s.angle) * s.speed;
            s.life -= s.fade;

            if (s.life <= 0) shooters.splice(i, 1);
        }

        frame++;
        animationId = requestAnimationFrame(draw);
    }

    draw();
}