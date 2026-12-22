/* =========================================================
   Go Go Wash — Main JavaScript File
   Handles:
   1. Mobile navigation toggle
   2. Dynamic footer year
   3. Service table category filtering (services.html)
   4. Live booking price/time estimator (booking.html)
   5. Booking form validation & confirmation card (booking.html)
   6. FAQ accordion toggle (about.html)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initFooterYear();
  initServiceFilters();
  initBookingForm();
  initFaqAccordion();
});

/* 1. Mobile Navigation Toggle */
function initMobileNav() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-links");

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.textContent = isOpen ? "✕" : "☰";
  });
}

/* 2. Dynamic Footer Year */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* 3. Services Table Category Filter (pages/services.html) */
function initServiceFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const rows = document.querySelectorAll("#services-table tbody tr");
  const countEl = document.getElementById("service-count");

  if (!filterButtons.length || !rows.length) return;

  function updateCount(visible) {
    if (!countEl) return;
    countEl.textContent =
      visible === 1 ? "Showing 1 package" : "Showing " + visible + " packages";
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selected = button.getAttribute("data-filter");

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      let visibleCount = 0;
      rows.forEach(function (row) {
        const category = row.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        row.classList.toggle("hidden-row", !shouldShow);
        if (shouldShow) visibleCount += 1;
      });

      updateCount(visibleCount);
    });
  });

  updateCount(rows.length);
}

/* 4 & 5. Booking Form Live Estimator + Validation + Confirmation */
function initBookingForm() {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const SERVICE_CATALOG = {
    "Express Exterior Wash": { price: 800, time: "20 min", washAdjust: true },
    "Standard Full Service": { price: 1500, time: "40 min", washAdjust: true },
    "Deep Detailing Package": { price: 3500, time: "90 min", washAdjust: true },
    "Mineral Oil Change": { price: 3200, time: "25 min", washAdjust: false },
    "Synthetic Oil Change": { price: 5800, time: "30 min", washAdjust: false },
    "Wash + Oil Combo (Mineral)": { price: 4400, time: "55 min", washAdjust: true },
    "Wash + Oil Combo (Synthetic)": { price: 6900, time: "55 min", washAdjust: true }
  };

  const VEHICLE_SURCHARGE = {
    "Sedan": 0,
    "Hatchback": 0,
    "SUV / Crossover": 300,
    "Pickup / Van": 500
  };

  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const phoneInput = document.getElementById("customer-phone");
  const vehicleSelect = document.getElementById("vehicle-type");
  const dateInput = document.getElementById("booking-date");
  const slotSelect = document.getElementById("time-slot");
  const notesInput = document.getElementById("booking-notes");
  const confirmationCard = document.getElementById("confirmation-card");
  const confirmationDetails = document.getElementById("confirmation-details");
  const newBookingBtn = document.getElementById("new-booking-btn");

  const estService = document.getElementById("est-service");
  const estVehicle = document.getElementById("est-vehicle");
  const estDuration = document.getElementById("est-duration");
  const estSurcharge = document.getElementById("est-surcharge");
  const estTotal = document.getElementById("est-total");

  // Prevent selecting dates in the past
  const today = new Date();
  const isoToday =
    today.getFullYear() +
    "-" +
    String(today.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(today.getDate()).padStart(2, "0");
  if (dateInput) {
    dateInput.setAttribute("min", isoToday);
  }

  function getSelectedService() {
    const checked = form.querySelector('input[name="service"]:checked');
    return checked ? checked.value : "";
  }

  function formatPKR(amount) {
    return "PKR " + amount.toLocaleString("en-PK");
  }

  function updateEstimate() {
    const serviceName = getSelectedService();
    const vehicleName = vehicleSelect.value;
    const serviceInfo = SERVICE_CATALOG[serviceName];

    estService.textContent = serviceName || "Not selected";
    estVehicle.textContent = vehicleName || "Not selected";

    if (!serviceInfo) {
      estDuration.textContent = "—";
      estSurcharge.textContent = "PKR 0";
      estTotal.textContent = "PKR 0";
      return { total: 0, surcharge: 0, duration: "—" };
    }

    const rawExtra = VEHICLE_SURCHARGE[vehicleName] || 0;
    const surcharge = serviceInfo.washAdjust ? rawExtra : 0;
    const total = serviceInfo.price + surcharge;

    estDuration.textContent = serviceInfo.time;
    estSurcharge.textContent = formatPKR(surcharge);
    estTotal.textContent = formatPKR(total);

    return { total: total, surcharge: surcharge, duration: serviceInfo.time };
  }

  function setError(id, message, inputEl) {
    const errEl = document.getElementById(id);
    if (errEl) errEl.textContent = message;
    if (inputEl) {
      inputEl.classList.toggle("input-error", Boolean(message));
    }
  }

  function clearAllErrors() {
    setError("err-name", "", nameInput);
    setError("err-email", "", emailInput);
    setError("err-phone", "", phoneInput);
    setError("err-vehicle", "", vehicleSelect);
    setError("err-service", "", null);
    setError("err-date", "", dateInput);
    setError("err-slot", "", slotSelect);
  }

  function validateForm() {
    clearAllErrors();
    let isValid = true;
    let firstInvalid = null;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 3) {
      setError("err-name", "Please enter your full name (at least 3 characters).", nameInput);
      isValid = false;
      firstInvalid = firstInvalid || nameInput;
    }

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      setError("err-email", "Please enter a valid email address (e.g., name@example.com).", emailInput);
      isValid = false;
      firstInvalid = firstInvalid || emailInput;
    }

    const phoneVal = phoneInput.value.trim();
    if (phoneVal !== "") {
      const cleaned = phoneVal.replace(/[\s-]/g, "");
      if (!/^(\+92|0)3\d{9}$/.test(cleaned)) {
        setError("err-phone", "Enter a valid mobile number (e.g., 0300-1234567) or leave blank.", phoneInput);
        isValid = false;
        firstInvalid = firstInvalid || phoneInput;
      }
    }

    if (!vehicleSelect.value) {
      setError("err-vehicle", "Please select your vehicle type.", vehicleSelect);
      isValid = false;
      firstInvalid = firstInvalid || vehicleSelect;
    }

    if (!getSelectedService()) {
      setError("err-service", "Please choose one service package.", null);
      isValid = false;
      if (!firstInvalid) {
        firstInvalid = form.querySelector('input[name="service"]');
      }
    }

    if (!dateInput.value) {
      setError("err-date", "Please pick a preferred appointment date.", dateInput);
      isValid = false;
      firstInvalid = firstInvalid || dateInput;
    } else if (dateInput.value < isoToday) {
      setError("err-date", "Appointment date cannot be in the past.", dateInput);
      isValid = false;
      firstInvalid = firstInvalid || dateInput;
    }

    if (!slotSelect.value) {
      setError("err-slot", "Please select a preferred time slot.", slotSelect);
      isValid = false;
      firstInvalid = firstInvalid || slotSelect;
    }

    if (!isValid && firstInvalid) {
      firstInvalid.focus();
    }

    return isValid;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  // Listen for changes to update price estimate live
  vehicleSelect.addEventListener("change", updateEstimate);
  form.querySelectorAll('input[name="service"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      setError("err-service", "", null);
      updateEstimate();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validateForm()) {
      confirmationCard.classList.remove("show");
      return;
    }

    const estimate = updateEstimate();
    const refNumber =
      "GGW-" +
      today.getFullYear() +
      "-" +
      String(Math.floor(1000 + Math.random() * 9000));

    const serviceName = getSelectedService();
    const notesText = notesInput.value.trim() || "None provided";
    const phoneText = phoneInput.value.trim() || "Not provided";

    confirmationDetails.innerHTML =
      "<div><strong>Booking Ref:</strong> " + escapeHtml(refNumber) + "</div>" +
      "<div><strong>Customer:</strong> " + escapeHtml(nameInput.value.trim()) + "</div>" +
      "<div><strong>Email:</strong> " + escapeHtml(emailInput.value.trim()) + "</div>" +
      "<div><strong>Phone:</strong> " + escapeHtml(phoneText) + "</div>" +
      "<div><strong>Vehicle:</strong> " + escapeHtml(vehicleSelect.value) + "</div>" +
      "<div><strong>Package:</strong> " + escapeHtml(serviceName) + "</div>" +
      "<div><strong>Date &amp; Time:</strong> " + escapeHtml(dateInput.value) + " (" + escapeHtml(slotSelect.value) + ")</div>" +
      "<div><strong>Estimated Total:</strong> " + escapeHtml(formatPKR(estimate.total)) + " (" + escapeHtml(estimate.duration) + ")</div>" +
      "<div><strong>Notes:</strong> " + escapeHtml(notesText) + "</div>";

    confirmationCard.classList.add("show");
    confirmationCard.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  form.addEventListener("reset", function () {
    setTimeout(function () {
      clearAllErrors();
      confirmationCard.classList.remove("show");
      updateEstimate();
    }, 0);
  });

  if (newBookingBtn) {
    newBookingBtn.addEventListener("click", function () {
      form.reset();
      nameInput.focus();
    });
  }

  // Pre-select package if linked from services.html (?service=...)
  const params = new URLSearchParams(window.location.search);
  const preselected = params.get("service");
  if (preselected && SERVICE_CATALOG[preselected]) {
    const match = form.querySelector(
      'input[name="service"][value="' + preselected + '"]'
    );
    if (match) match.checked = true;
  }

  updateEstimate();
}

/* 6. FAQ Accordion (pages/about.html) */
function initFaqAccordion() {
  const faqButtons = document.querySelectorAll(".faq-question");
  if (!faqButtons.length) return;

  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const item = button.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });
}
