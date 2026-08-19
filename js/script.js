document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector("nav");
  if (menuBtn && nav) menuBtn.addEventListener("click", () => nav.classList.toggle("open"));

  // Set minimum date to today
  const today = new Date().toISOString().split("T")[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
    if (!input.value) input.value = today;
  });

  // Quick search on home
  document.querySelectorAll("[data-search-form]").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const data = new FormData(form);
      const from = data.get("from");
      const to = data.get("to");
      const date = data.get("date");
      window.location.href = `trains.html?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`;
    });
  });

  // Train search
  const trainForm = document.querySelector("[data-train-search]");
  const trainResults = document.querySelector("#trainResults");
  const sampleTrains = [
    ["12760", "Charminar Express", "Hyderabad", "Chennai", "18:00", "08:10", "₹450"],
    ["12727", "Godavari Express", "Visakhapatnam", "Hyderabad", "17:20", "06:15", "₹520"],
    ["12739", "Garib Rath", "Secunderabad", "Visakhapatnam", "20:30", "07:30", "₹390"],
    ["12705", "Intercity Express", "Guntur", "Secunderabad", "06:00", "12:15", "₹360"]
  ];
  function showTrains(from = "", to = "") {
    const f = from.trim().toLowerCase(), t = to.trim().toLowerCase();
    const list = sampleTrains.filter(x =>
      (!f || x[2].toLowerCase().includes(f) || x[3].toLowerCase().includes(f)) &&
      (!t || x[2].toLowerCase().includes(t) || x[3].toLowerCase().includes(t))
    );
    const finalList = list.length ? list : sampleTrains;
    trainResults.innerHTML = finalList.map(x => `
      <article class="train-result">
        <div><h3>${x[0]} — ${x[1]}</h3><div class="route">${x[2]} → ${x[3]}</div>
        <div class="meta">Departure ${x[4]} • Arrival ${x[5]} • Available • Fare from ${x[6]}</div></div>
        <a class="btn primary" href="reservation.html?train=${x[0]}">Book Now</a>
      </article>`).join("");
  }
  if (trainForm && trainResults) {
    trainForm.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(trainForm);
      showTrains(d.get("from"), d.get("to"));
    });
    const params = new URLSearchParams(location.search);
    const from = params.get("from"), to = params.get("to");
    if (from) trainForm.elements.from.value = from;
    if (to) trainForm.elements.to.value = to;
    showTrains(from || "", to || "");
  }

  // Reservation
  const reservation = document.querySelector("[data-reservation-form]");
  if (reservation) {
    const p = new URLSearchParams(location.search);
    if (p.get("train")) reservation.elements.train.value = p.get("train");
    reservation.addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(reservation);
      const pnr = String(Math.floor(1000000000 + Math.random() * 8999999999));
      document.querySelector("#bookingMessage").innerHTML = `
        <div class="message success">✅ Reservation successful! Your demo PNR is <strong>${pnr}</strong>. Please save this number.</div>`;
      reservation.reset();
      reservation.elements.train.value = d.get("train");
    });
  }

  // PNR
  const pnrForm = document.querySelector("[data-pnr-form]");
  if (pnrForm) {
    pnrForm.addEventListener("submit", e => {
      e.preventDefault();
      const pnr = new FormData(pnrForm).get("pnr");
      const result = document.querySelector("#pnrResult");
      if (pnr === "2457813690") {
        result.innerHTML = `<div class="status-card"><p class="status-ok">● CONFIRMED</p><h2>PNR: ${pnr}</h2><p><strong>Train:</strong> 12760 Charminar Express</p><p><strong>Route:</strong> Hyderabad → Chennai</p><p><strong>Journey:</strong> Tomorrow</p><p><strong>Passenger:</strong> Anusha G.</p><p><strong>Seat:</strong> S4 / 42</p></div>`;
      } else {
        result.innerHTML = `<div class="message error">❌ Demo PNR not found. Try <strong>2457813690</strong>.</div>`;
      }
    });
  }

  // Cancellation
  const cancelForm = document.querySelector("[data-cancel-form]");
  if (cancelForm) {
    cancelForm.addEventListener("submit", e => {
      e.preventDefault();
      document.querySelector("#cancelMessage").innerHTML =
        `<div class="message success">✅ Cancellation request submitted successfully for this frontend demo.</div>`;
      cancelForm.reset();
    });
  }

  // Login/register/contact demo forms
  const simpleForms = [
    ["[data-login-form]", "#loginMessage", "Login successful! Redirecting to the home page..."],
    ["[data-register-form]", "#registerMessage", "Registration successful! You can now login."],
    ["[data-contact-form]", "#contactMessage", "Your message has been sent successfully."]
  ];
  simpleForms.forEach(([selector, target, text]) => {
    const form = document.querySelector(selector);
    if (form) form.addEventListener("submit", e => {
      e.preventDefault();
      document.querySelector(target).innerHTML = `<div class="message success">✅ ${text}</div>`;
      if (selector === "[data-contact-form]") form.reset();
    });
  });
});
