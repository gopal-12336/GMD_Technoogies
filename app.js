// Replace with your 12-digit WhatsApp number (91 + 10-digit mobile)
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

// 1. Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// 2. Dark / Light Theme Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  themeToggle.textContent = isDark ? "🌙" : "☀️";
});

// 3. Bilingual English / Hindi Toggle
let currentLang = "en";
const langToggle = document.getElementById("langToggle");
langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "hi" : "en";
  langToggle.textContent = currentLang === "en" ? "हिंदी" : "English";

  document.querySelectorAll("[data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
});

// 4. Portfolio Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");

    projectCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 5. Interactive Live Sandbox
const sandboxData = {
  school: `
    <div class="demo-panel">
      <div>
        <h4>🏫 School Staff & Parent Portal Demo</h4>
        <p style="color: var(--text-muted); margin: 10px 0 16px;">
          Teachers punch in once daily with live GPS coordinates + camera selfie. Admins approve leaves & generate salary slips automatically.
        </p>
        <button class="btn btn-primary btn-sm" onclick="simulatePunch()">Simulate GPS Punch-In 📍</button>
      </div>
      <div class="demo-box" id="demoOutput">
        <strong>Live Status:</strong> Ready to Punch-In<br/>
        <small>School Campus Geofence: Active (Chhatarpur / Gulganj)</small>
      </div>
    </div>
  `,
  hospital: `
    <div class="demo-panel">
      <div>
        <h4>🏥 Hospital OPD Appointment Demo</h4>
        <p style="color: var(--text-muted); margin: 10px 0 16px;">
          Patients select department, doctor, and preferred branch, then confirm their slot with an instant ₹200 booking token.
        </p>
        <button class="btn btn-primary btn-sm" onclick="simulateOPD()">Generate Sample OPD Token 🩺</button>
      </div>
      <div class="demo-box" id="demoOutput">
        <strong>Department:</strong> Orthopaedics & General Surgery<br/>
        <small>OPD Timings: 10:00 AM – 2:00 PM | 5:00 PM – 8:00 PM</small>
      </div>
    </div>
  `,
  survey: `
    <div class="demo-panel">
      <div>
        <h4>📍 Surveykshan Field Intelligence Demo</h4>
        <p style="color: var(--text-muted); margin: 10px 0 16px;">
          Field surveyors cannot submit fake entries—GPS location and 4 live camera photos are locked before Excel/PDF export.
        </p>
        <button class="btn btn-primary btn-sm" onclick="simulateSurvey()">Lock GPS & Capture Sample 📷</button>
      </div>
      <div class="demo-box" id="demoOutput">
        <strong>GPS Lock:</strong> 24.9167° N, 79.5812° E (Verified)<br/>
        <small>Photos Captured: 4/4 Mandatory Angles Attached</small>
      </div>
    </div>
  `
};

function switchSandbox(type, btnEl) {
  if (btnEl) {
    document.querySelectorAll(".sb-tab").forEach((t) => t.classList.remove("active"));
    btnEl.classList.add("active");
  }
  document.getElementById("sandboxScreen").innerHTML = sandboxData[type];
}

function openSandbox(type) {
  document.getElementById("sandbox").scrollIntoView({ behavior: "smooth" });
  const tabs = document.querySelectorAll(".sb-tab");
  tabs.forEach((t) => t.classList.remove("active"));
  if (type === "school") tabs[0].classList.add("active");
  if (type === "hospital") tabs[1].classList.add("active");
  if (type === "survey") tabs[2].classList.add("active");
  switchSandbox(type);
}

function simulatePunch() {
  const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  document.getElementById("demoOutput").innerHTML = `
    <strong style="color:#059669;">✅ Punch-In Recorded at ${now}</strong><br/>
    <small>GPS Verified • Selfie Uploaded • Synced to Admin Sheet</small>
  `;
}

function simulateOPD() {
  const token = "OPD-" + Math.floor(100 + Math.random() * 900);
  document.getElementById("demoOutput").innerHTML = `
    <strong style="color:#059669;">✅ Booking Confirmed (${token})</strong><br/>
    <small>₹200 Token Paid • WhatsApp Slip Sent to Patient</small>
  `;
}

function simulateSurvey() {
  document.getElementById("demoOutput").innerHTML = `
    <strong style="color:#059669;">✅ Field Record Locked & Synced</strong><br/>
    <small>Lat/Long Locked • 4 Camera Images Verified • PDF Ready</small>
  `;
}

// Initialize default sandbox tab
switchSandbox("school");

// 6. Interactive Project Cost Calculator
const calcItems = document.querySelectorAll(".calc-item");
const totalCostEl = document.getElementById("totalCost");
const totalDaysEl = document.getElementById("totalDays");
const selectedListEl = document.getElementById("selectedList");

function updateCalculator() {
  let total = 0;
  let days = 0;
  selectedListEl.innerHTML = "";

  calcItems.forEach((item) => {
    if (item.checked) {
      total += parseInt(item.value, 10);
      days += parseInt(item.getAttribute("data-days"), 10);
      const li = document.createElement("li");
      li.textContent = "✓ " + item.getAttribute("data-name");
      selectedListEl.appendChild(li);
    }
  });

  if (total === 0) {
    selectedListEl.innerHTML = "<li>Select at least one feature above</li>";
  }

  totalCostEl.textContent = total.toLocaleString("en-IN");
  totalDaysEl.textContent = days > 0 ? `${days} Days` : "0 Days";
}

calcItems.forEach((item) => item.addEventListener("change", updateCalculator));
updateCalculator();

function sendEstimateWhatsApp() {
  const org = document.getElementById("clientOrg").value.trim() || "My Organization";
  const cost = totalCostEl.textContent;
  const days = totalDaysEl.textContent;
  const features = Array.from(calcItems)
    .filter((i) => i.checked)
    .map((i) => "• " + i.getAttribute("data-name"))
    .join("\n");

  const msg = `Hello GMD Technologies,\nI generated a project estimate on your website for *${org}*:\n\n${features}\n\n*Estimated Total:* ₹${cost}\n*Timeline:* ${days}\n\nPlease share the next steps to get started.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

// 7. Quick Inquiry & Contact Form
function quickInquire(serviceName) {
  const msg = `Hello GMD Technologies, I am interested in *${serviceName}*. Please share details and pricing.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

document.getElementById("inquiryForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("leadName").value.trim();
  const phone = document.getElementById("leadPhone").value.trim();
  const org = document.getElementById("leadOrg").value.trim() || "Not specified";
  const service = document.getElementById("leadService").value;
  const details = document.getElementById("leadMsg").value.trim() || "None";

  const msg = `New Project Inquiry - GMD Technologies\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Organization:* ${org}\n*Service:* ${service}\n*Notes:* ${details}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});
