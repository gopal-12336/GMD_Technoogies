"use strict";

const WHATSAPP_NO = "916264728320";

// 1. Safe Rocket Shutter Launch (with guaranteed fail-safe timer)
function openSiteShutter() {
  const shutter = document.getElementById("shutter");
  if (shutter && !shutter.classList.contains("launch-up")) {
    shutter.classList.add("launch-up");
  }
}
window.addEventListener("load", () => setTimeout(openSiteShutter, 1000));
setTimeout(openSiteShutter, 2500); // Fail-safe so shutter never blocks screen

// 2. Image Fallback Handler (Prevents broken image icons)
function imgFallback(imgEl) {
  imgEl.onerror = null;
  imgEl.src =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="200" viewBox="0 0 360 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><rect width="360" height="200" fill="url(#g)"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#38bdf8" font-family="sans-serif" font-weight="bold" font-size="22">GMD Technologies</text></svg>'
    );
}

// 3. Language Switcher (Default English <-> Hindi)
let currentLang = "en";
function toggleLanguage() {
  currentLang = currentLang === "en" ? "hi" : "en";
  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.textContent = currentLang === "en" ? "हिंदी" : "EN";
  }

  document.querySelectorAll("[data-en]").forEach((el) => {
    const text = el.getAttribute(`data-${currentLang}`);
    if (text) el.textContent = text;
  });
}

// 4. Rocket Cursor (Desktop only)
const rocketCursor = document.getElementById("rocketCursor");
let lastX = 0;
let lastY = 0;

if (rocketCursor) {
  document.addEventListener(
    "mousemove",
    (e) => {
      rocketCursor.style.left = e.clientX + "px";
      rocketCursor.style.top = e.clientY + "px";

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 45;
        rocketCursor.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      }
      lastX = e.clientX;
      lastY = e.clientY;
    },
    { passive: true }
  );
}

// 5. Throttled Magic Sparkle on "GMD Technologies" Hover (Anti-lag)
const magicTitle = document.getElementById("magicTitle");
let lastSparkTime = 0;

if (magicTitle) {
  magicTitle.addEventListener(
    "mousemove",
    (e) => {
      const now = Date.now();
      if (now - lastSparkTime < 75) return; // Prevents DOM overload
      lastSparkTime = now;

      const spark = document.createElement("span");
      spark.textContent = "✨";
      spark.style.position = "fixed";
      spark.style.left = e.clientX + (Math.random() * 24 - 12) + "px";
      spark.style.top = e.clientY + (Math.random() * 24 - 12) + "px";
      spark.style.fontSize = "13px";
      spark.style.pointerEvents = "none";
      spark.style.zIndex = "9999";
      spark.style.transition = "transform 0.65s ease-out, opacity 0.65s ease-out";
      document.body.appendChild(spark);

      requestAnimationFrame(() => {
        spark.style.transform = "translateY(-26px) scale(0.3)";
        spark.style.opacity = "0";
      });

      setTimeout(() => spark.remove(), 660);
    },
    { passive: true }
  );
}

// 6. Dropdown Accordion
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

// 7. Slider Category WhatsApp Inquiry
function askCategory(cat) {
  const cleanCat = String(cat).replace(/[<>]/g, "");
  const msg = `Hello GMD Technologies, I would like to build a *${cleanCat}* (1-Week Delivery + Domain, Hosting & SSL). Please share details.`;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

// 8. Quick Response WhatsApp Form (Sanitized Input)
function sendWhatsApp() {
  const rawName = document.getElementById("userName").value.trim();
  const safeName = rawName.replace(/[<>"'/\\]/g, "").slice(0, 60) || "Client";
  const service = document.getElementById("userService").value;
  const msg = `Hello GMD Technologies, my name is *${safeName}*. I need a quick response regarding *${service}*.`;
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}

// 9. Lightweight Background Stars
const canvas = document.getElementById("starfield");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];
    const total = Math.min(140, Math.floor((canvas.width * canvas.height) / 9500));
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
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      st.a += st.s;
      if (st.a > 1 || st.a < 0.2) st.s = -st.s;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${st.a})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}
