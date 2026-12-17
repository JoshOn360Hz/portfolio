const wave = document.querySelector('#wave');
const ctx = wave.getContext('2d');

function resizeWave() {
    const scale = Math.min(devicePixelRatio, 2);
    wave.width = wave.clientWidth * scale;
    wave.height = wave.clientHeight * scale;
    ctx.scale(wave.width / 900, wave.height / 450);

    const ink = ctx.createLinearGradient(0, 0, 900, 0);
    ink.addColorStop(0, 'transparent');
    ink.addColorStop(.27, '#636cff');
    ink.addColorStop(.49, '#ba95ff');
    ink.addColorStop(.7, '#6c80ff');
    ink.addColorStop(1, '#48eaff');
    ctx.strokeStyle = ink;
    drawWave();
}

function drawWave() {
    ctx.clearRect(0, 0, 900, 450);
    const phase = elapsed * Math.PI * 2 / 18000;
    const sway = 16 * Math.sin(phase);
    const lift = 12 * Math.sin(phase * 1.5);
    for (let i = 0; i <= 48; i++) {
        const t = i / 48;
        ctx.globalAlpha = .28 + .52 * t;
        ctx.beginPath();
        ctx.moveTo(0, 275 + 110*t);
        ctx.bezierCurveTo(240, 340 - 330*t, 285 + sway, 40 + 470*t - lift, 525 + sway, 210 + 80*t + lift);
        ctx.bezierCurveTo(700 + sway, 334 - 285*t + lift, 750 - sway, 310 - 330*t - sway, 905, 85 + 200*t);
        ctx.stroke();
    }
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let elapsed = 0;
let lastFrame = 0;
let frame;
let visible = false;

function animate(now) {
    elapsed += Math.min(now - lastFrame, 100);
    lastFrame = now;
    drawWave();
    frame = requestAnimationFrame(animate);
}

function updateMotion() {
    cancelAnimationFrame(frame);
    if (visible && !reducedMotion.matches && !document.hidden) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(animate);
    }
}

new ResizeObserver(resizeWave).observe(wave);
new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
}).observe(wave);
reducedMotion.addEventListener('change', updateMotion);
document.addEventListener('visibilitychange', updateMotion);
