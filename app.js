const WHATSAPP_NO = "916264728320";

// 1. Rocket Launch Shutter Intro
window.addEventListener("load", () => {
  const shutter = document.getElementById("shutter");
  setTimeout(() => {
    shutter.classList.add("launch-up");
  }, 1300);
});

// 2. Custom Rocket Cursor Movement
const rocketCursor = document.getElementById("rocketCursor");
let lastX = 0;
let lastY = 0;

document.addEventListener("mousemove", (e) => {
  rocketCursor.style.left = e.clientX + "px";
  rocketCursor.style.top = e.clientY + "px";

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

// 4. Service Dropdown Accordion Toggle
function toggleAccordion(btn) {
  const card = btn.parentElement;
  const isOpen = card.classList.contains("active");

  document.querySelectorAll(".accordion-card").forEach((c) => {
    c.classList.remove("active");
  });

  if (!isOpen) {
    card.classList.add("active");
  }
}

// 5. FAQ Accordion Toggle
function toggleFaq(btn) {
  const card = btn.parentElement;
  const isOpen = card.classList.contains("active");

  document.querySelectorAll(".faq-card").forEach((c) => {
    c.classList.remove("active");
  });

  if (!isOpen) {
    card.classList.add("active");
  }
}

// 6. Quick Response Bar Handler
function sendQuickResponse() {
  const name = document.getElementById("qrName").value.trim() || "Customer";
  const type = document.getElementById("qrType").value;
  const msg = `Hello GMD Technologies,\nMera naam *${name}* hai.\nMujhe *${type}* ke baare mein quick response chahiye (1 Week Delivery & Zero Hidden Charges).`;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(msg)}`, "_blank");
}

// 7. Slider Category Click Handler
function selectCategory(categoryName) {
  const msg = `Hello GMD Technologies,\nMujhe *${categoryName}* banwani hai (1 Week Delivery + Domain/Hosting/SSL). Please details share karein.`;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(msg)}`, "_blank");
}

// 8. Animated Universe Starfield + Shooting Stars Canvas
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let shootingStar = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  createStars();
}

function createStars() {
  stars = [];
  const count = Math.floor((canvas.width * canvas.height) / 6000);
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

function spawnShootingStar() {
  if (!shootingStar && Math.random() < 0.015) {
    shootingStar = {
      x: Math.random() * canvas.width * 0.8 + canvas.width * 0.2,
      y: Math.random() * canvas.height * 0.3,
      len: Math.random() * 80 + 50,
      speed: Math.random() * 8 + 7,
      alpha: 1
    };
  }
}

function animateUniverse() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Twinkling Stars
  stars.forEach((s) => {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.15) s.speed = -s.speed;

    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
    ctx.fill();
  });

  // Shooting Star
  spawnShootingStar();
  if (shootingStar) {
    ctx.beginPath();
    ctx.moveTo(shootingStar.x, shootingStar.y);
    ctx.lineTo(shootingStar.x - shootingStar.len, shootingStar.y + shootingStar.len * 0.5);
    ctx.strokeStyle = `rgba(56, 189, 248, ${shootingStar.alpha})`;
    ctx.lineWidth = 2;
    ctx.stroke();

    shootingStar.x -= shootingStar.speed;
    shootingStar.y += shootingStar.speed * 0.5;
    shootingStar.alpha -= 0.02;

    if (shootingStar.alpha <= 0) {
      shootingStar = null;
    }
  }

  requestAnimationFrame(animateUniverse);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateUniverse();
