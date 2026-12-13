const WHATSAPP_NO = "916264728320";

// 1. Rocket Shutter Launch
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("shutter").classList.add("launch-up");
  }, 1100);
});

// 2. Language Switcher (Default English -> Hindi -> English)
let currentLang = "en";
function toggleLanguage() {
  currentLang = currentLang === "en" ? "hi" : "en";
  const langBtn = document.getElementById("langBtn");
  langBtn.textContent = currentLang === "en" ? "हिंदी" : "EN";

  document.querySelectorAll("[data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
}

// 3. Rocket Cursor
const rocketCursor = document.getElementById("rocketCursor");
let lastX = 0, lastY = 0;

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

// 4. Magic Sparkle on "GMD Technologies" Hover
const magicTitle = document.getElementById("magicTitle");
magicTitle.addEventListener("mousemove", (e) => {
  const spark = document.createElement("span");
  spark.textContent = "✨";
  spark.style.position = "fixed";
  spark.style.left = e.clientX + (Math.random() * 24 - 12) + "px";
  spark.style.top = e.clientY + (Math.random() * 24 - 12) + "px";
  spark.style.fontSize = "13px";
  spark.style.pointerEvents = "none";
  spark.style.zIndex = "9999";
  spark.style.transition = "all 0.7s ease-out";
  document.body.appendChild(spark);

  requestAnimationFrame(() => {
    spark.style.transform = "translateY(-28px) scale(0.3)";
    spark.style.opacity = "0";
  });

  setTimeout(() => spark.remove(), 700);
});

// 5. Dropdown Accordion
function toggleDrop(btn) {
  const item = btn.parentElement;
  const wasOpen = item.classList.contains("active");

  document.querySelectorAll(".drop-item").forEach((el) => {
    el.classList.remove("active");
  });

  if (!wasOpen) {
    item.classList.add("active");
  }
}

// 6. Slider Category WhatsApp Inquiry
function askCategory(cat) {
  const msg = `Hello GMD Technologies, I would like to build a *${cat}* (1-Week Delivery + Domain, Hosting & SSL). Please share details.`;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(msg)}`, "_blank");
}

// 7. Quick Response WhatsApp Form
function sendWhatsApp() {
  const name = document.getElementById("userName").value.trim() || "Client";
  const service = document.getElementById("userService").value;
  const msg = `Hello GMD Technologies, my name is *${name}*. I need a quick response regarding *${service}*.`;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(msg)}`, "_blank");
}

// 8. Subtle Background Stars
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = [];
  const total = Math.floor((canvas.width * canvas.height) / 9000);
  for (let i = 0; i < total; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random(),
      s: Math.random() * 0.015 + 0.004
    });
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach((st) => {
    st.a += st.s;
    if (st.a > 1 || st.a < 0.2) st.s = -st.s;
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${st.a})`;
    ctx.fill();
  });
  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();
