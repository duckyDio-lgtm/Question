const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const commentEl = document.getElementById('noComment');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeBtn');
const container = document.querySelector('.container');

const messages = [
  'Are you sure?',
  'Pleaseeee',
  'Prettyyy Pleaseeee',
  'Please say yes',
  'Baby pleaseeee'
];
let noCount = 0;

noBtn.addEventListener('click', (e) => {
  noCount++;
  // grow YES button progressively
  const scale = 1 + Math.min(noCount * 0.16, 3);
  yesBtn.style.transform = `scale(${scale})`;

  // show playful comment on the NO side
  commentEl.textContent = messages[(noCount - 1) % messages.length];

  // move NO button to a random spot inside container to be playful
  const rect = container.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const maxX = Math.max(0, rect.width - btnRect.width - 16);
  const maxY = Math.max(0, rect.height - btnRect.height - 16);
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  noBtn.style.position = 'absolute';
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

yesBtn.addEventListener('click', () => {
  launchConfetti();
  overlay.classList.remove('hidden');
});

closeBtn.addEventListener('click', () => {
  overlay.classList.add('hidden');
});

// keep overlay centering accessible via keyboard
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') overlay.classList.add('hidden');
});

// register service worker for PWA / mobile install
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js').catch(() => {});
}

// Simple confetti animation
function launchConfetti() {
  const duration = 4500;
  const end = Date.now() + duration;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.left = 0;
  canvas.style.top = 0;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const colors = ['#ff6b81','#ffd166','#06c2ac','#9b5de5','#ffb4a2'];
  const pieces = [];
  for (let i = 0; i < 350; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: 6 + Math.random() * 10,
      h: 8 + Math.random() * 12,
      vx: (Math.random() - 0.5) * 6,
      vy: 2 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const timeLeft = end - Date.now();
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05; // gravity
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
    });
    if (timeLeft > 0) {
      requestAnimationFrame(frame);
    } else {
      // fade out
      let alpha = 1;
      const fade = setInterval(() => {
        alpha -= 0.08;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = Math.max(0, alpha);
        pieces.forEach((p) => {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
          ctx.restore();
        });
        ctx.globalAlpha = 1;
        if (alpha <= 0) {
          clearInterval(fade);
          document.body.removeChild(canvas);
        }
      }, 50);
    }
  }

  frame();
  // resize handler
  const onResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
  window.addEventListener('resize', onResize);
  setTimeout(() => { window.removeEventListener('resize', onResize); }, duration + 1000);
}
