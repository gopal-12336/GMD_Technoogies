// 1. Rocket Launch Shutter Intro
window.addEventListener("load", () => {
  const shutter = document.getElementById("shutter");
  setTimeout(() => {
    shutter.classList.add("launch-up");
  }, 1400); // 1.4 sec logo dikhane ke baad rocket ki tarah upar jayega
});

// 2. Custom Rocket Cursor Movement & Sparkle Trail
const rocketCursor = document.getElementById("rocketCursor");
let lastX = 0;
let lastY = 0;

document.addEventListener("mousemove", (e) => {
  rocketCursor.style.left = e.clientX + "px";
  rocketCursor.style.top = e.clientY + "px";

  // Slight tilt based on mouse direction
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 45;
    rocketCursor.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
  }
  lastX = e.clientX;
  lastY = e.clientY;
});

// 3. Magic Sparkle Particles on "GMD Technologies" Hover
const magicTitle = document.getElementById("magicTitle");
magicTitle.addEventListener("mousemove", (e) => {
  const spark = document.createElement("span");
  spark.textContent = ["✨", "⭐", "💫"][Math.floor(Math.random() * 3)];
  spark.style.position = "fixed";
  spark.style.left = e.clientX + (Math.random() * 30 - 15) + "px";
  spark.style.top = e.clientY + (Math.random() * 30 - 15) + "px";
  spark.style.fontSize = "14px";
  spark.style.pointerEvents = "none";
  spark.style.zIndex = "9999";
  spark.style.transition = "all 0.8s ease-out";
  document.body.appendChild(spark);

  requestAnimationFrame(() => {
    spark.style.transform = "translateY(-35px) scale(0.3)";
    spark.style.opacity = "0";
  });

  setTimeout(() => spark.remove(), 800);
});

// 4. Dropdown Accordion Toggle
function toggleAccordion(btn) {
  const card = btn.parentElement;
  const isOpen = card.classList.contains("active");

  // Close all other dropdowns for clean look
  document.querySelectorAll(".accordion-card").forEach((c) => {
    c.classList.remove("active");
  });

  if (!isOpen) {
    card.classList.add("active");
  }
}

// 5. Animated Universe Starfield Canvas
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  createStars();
}

function createStars() {
  stars = [];
  const count = Math.floor((canvas.width * canvas.height) / 6500);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.6 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.02 + 0.005
    });
  }
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach((s) => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.15) s.speed = -s.speed;

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
    ctx.fill();
  });

  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateStars();
