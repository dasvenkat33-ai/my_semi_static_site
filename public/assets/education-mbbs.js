(function () {
  "use strict";

  const MBBS_UNIVERSITIES = [
    {
      code: "PMU",
      name: "Progress Medical University",
      country: "Armenia",
      city: "Gyumri / Armenia",
      arrivalSector: "Delhi -> Yerevan",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 3500,
      tuitionYear2To6: 3500,
      hostelPerYear: 1000,
      annualCombined: 4500,
      sixYearTuition: 21000,
      sixYearHostel: 6000,
      sixYearCombined: 27000,
      processingInr: 202000,
      stage3Usd: 1500
    },
    {
      code: "YSMU",
      name: "Yerevan State Medical University",
      country: "Armenia",
      city: "Yerevan",
      arrivalSector: "Delhi -> Yerevan",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 5000,
      tuitionYear2To6: 5000,
      hostelPerYear: 1000,
      annualCombined: 6000,
      sixYearTuition: 30000,
      sixYearHostel: 6000,
      sixYearCombined: 36000,
      processingInr: 202000,
      stage3Usd: 1500
    },
    {
      code: "EMA",
      name: "European Medical Academy / Erebuni Medical Academy",
      country: "Armenia",
      city: "Yerevan",
      arrivalSector: "Delhi -> Yerevan",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 3500,
      tuitionYear2To6: 3500,
      hostelPerYear: 1000,
      annualCombined: 4500,
      sixYearTuition: 21000,
      sixYearHostel: 6000,
      sixYearCombined: 27000,
      processingInr: 202000,
      stage3Usd: 1500
    },
    {
      code: "GU",
      name: "Gladzor University (Medical Faculty)",
      country: "Armenia",
      city: "Yerevan",
      arrivalSector: "Delhi -> Yerevan",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 3500,
      tuitionYear2To6: 3500,
      hostelPerYear: 1000,
      annualCombined: 4500,
      sixYearTuition: 21000,
      sixYearHostel: 6000,
      sixYearCombined: 27000,
      processingInr: 202000,
      stage3Usd: 1500
    },
    {
      code: "AMU",
      name: "Azerbaijan Medical University",
      country: "Azerbaijan",
      city: "Baku",
      arrivalSector: "Delhi -> Baku",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 6000,
      tuitionYear2To6: 6000,
      hostelPerYear: 1000,
      annualCombined: 7000,
      sixYearTuition: 36000,
      sixYearHostel: 6000,
      sixYearCombined: 42000,
      processingInr: 202000,
      stage3Usd: 1500
    },
    {
      code: "NSU",
      name: "Nakhchivan State University",
      country: "Azerbaijan",
      city: "Nakhchivan",
      arrivalSector: "Delhi -> Baku",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 4000,
      tuitionYear2To6: 4000,
      hostelPerYear: 1000,
      annualCombined: 5000,
      sixYearTuition: 24000,
      sixYearHostel: 6000,
      sixYearCombined: 30000,
      processingInr: 202000,
      stage3Usd: 1500
    },
    {
      code: "BSMU",
      name: "Belarusian State Medical University",
      country: "Belarus",
      city: "Minsk",
      arrivalSector: "Delhi -> Minsk",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 5400,
      tuitionYear2To6: 5400,
      hostelPerYear: 1000,
      annualCombined: 6400,
      sixYearTuition: 32400,
      sixYearHostel: 6000,
      sixYearCombined: 38400,
      processingInr: 202000,
      stage3Usd: 1500
    },
    {
      code: "GSMU",
      name: "Grodno State Medical University",
      country: "Belarus",
      city: "Grodno",
      arrivalSector: "Delhi -> Minsk",
      duration: "6 Years",
      medium: "English",
      tuitionYear1: 4650,
      tuitionYear2To6: 4650,
      hostelPerYear: 1000,
      annualCombined: 5650,
      sixYearTuition: 27900,
      sixYearHostel: 6000,
      sixYearCombined: 33900,
      processingInr: 202000,
      stage3Usd: 1500
    }
  ];

  const PROCESSING_ITEMS = [
    { sno: 1, component: "Application Form & Registration Cost", currency: "INR", amount: 2000 },
    { sno: 2, component: "Booking Charges (Processing of University Application & Admission Notice)", currency: "INR", amount: 60000 },
    { sno: 3, component: "Registration & Visa Invitation Letter Processing, Documentation, Embassy Formalities & Charges, Visa Processing, Airport Pickup, Campus Assistance, Post-Admission Services, Liaison & Management Charges", currency: "INR", amount: 50000 },
    { sno: 4, component: "One-Way Air Ticket & Travel Assistance (Armenia: Delhi to Yerevan | Azerbaijan: Delhi to Baku | Belarus: Delhi to Minsk)", currency: "INR", amount: 40000 },
    { sno: 5, component: "Admission Advisory & Service Charges", currency: "INR", amount: 50000 }
  ];

  const STAGE_SCHEDULE = [
    { stage: "Stage 1", milestone: "Application Fee (At the time of initial form submission)", currency: "INR", amount: 2000, gst: 0 },
    { stage: "Stage 2", milestone: "Confirmation & Booking Charges (For seat reservation and university admission notice)", currency: "INR", amount: 60000, gst: 0 },
    { stage: "Stage 3", milestone: "Part Payment to University from First-Year Package (After Admission Letter and before Invitation Letter)", currency: "USD", amount: 1500, gst: 0 },
    { stage: "Stage 4", milestone: "Processing Fees & Service Charges (After Invitation Letter and before Visa Stamping)", currency: "INR", amount: 100000, gst: 0 },
    { stage: "Stage 5", milestone: "Flight Ticket Charges (After Visa Stamping for Delhi to Yerevan / Baku / Minsk sector)", currency: "INR", amount: 40000, gst: 0 }
  ];

  const ADMISSION_MILESTONES = [
    { stage: "Stage 1", title: "Application & Offer Letter", detail: "Submission of secondary school transcripts, passport copy, and initial registration fee upon conditional admission letter issuance." },
    { stage: "Stage 2", title: "Invitation Letter & Visa", detail: "Issuance of official Ministry / University invitation letter and processing of student entry visa." },
    { stage: "Stage 3", title: "Arrival & Enrollment", detail: "Payment of 1st-year university tuition fee, hostel accommodation, medical insurance, and residency registration upon campus arrival." },
    { stage: "Stage 4", title: "Years 2 to 6", detail: "Annual tuition and hostel fees payable directly at the start of each subsequent academic year." }
  ];

  const CURRENCIES = [
    { code: "USD", symbol: "$" },
    { code: "AED", symbol: "AED " },
    { code: "INR", symbol: "INR " },
    { code: "EUR", symbol: "EUR " },
    { code: "GBP", symbol: "GBP " },
    { code: "SAR", symbol: "SAR " }
  ];

  const fxState = {
    rates: { USD: 1, AED: 3.6725, INR: 84.5, EUR: 0.92, GBP: 0.79, SAR: 3.75 },
    live: false,
    statusText: "Loading live exchange rates (fallback active: 1 USD = 3.6725 AED / 84.50 INR)"
  };

  let selectedCurrencies = ["USD", "AED", "INR"];
  let selectedIndex = 0;
  let activeCountry = "ALL";

  function fmtNum(val, code) {
    const n = Number(val) || 0;
    if (code === "INR") {
      return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(n));
    }
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n));
  }

  function getSymbol(code) {
    const found = CURRENCIES.find((c) => c.code === code);
    return found ? found.symbol : code + " ";
  }

  function convertAmount(amount, fromCurrency, toCurrency) {
    const rates = fxState.rates || {};
    const fromRate = rates[fromCurrency] || 1;
    const toRate = rates[toCurrency] || 1;
    const inUsd = fromCurrency === "USD" ? amount : amount / fromRate;
    return toCurrency === "USD" ? inUsd : inUsd * toRate;
  }

  function renderCurrencyPills(amount, sourceCurrency) {
    return selectedCurrencies.map((code, idx) => {
      const val = convertAmount(amount, sourceCurrency, code);
      const isPrimary = idx === 0;
      const cls = isPrimary ? "mbbs-fx-pill is-primary" : "mbbs-fx-pill";
      return `<span class="${cls}"><strong>${code}:</strong> ${getSymbol(code)}${fmtNum(val, code)}</span>`;
    }).join("");
  }

  async function loadFxRates() {
    try {
      const resp = await fetch("https://open.er-api.com/v6/latest/USD");
      if (!resp.ok) throw new Error("Network response not ok");
      const data = await resp.json();
      if (data && data.result === "success" && data.rates) {
        fxState.rates = { ...fxState.rates, ...data.rates };
        fxState.live = true;
        fxState.statusText = data.time_last_update_utc
          ? "Live Exchange Rate API (" + data.time_last_update_utc.replace(" +0000", " UTC") + ")"
          : "Live Exchange Rate API Connected";
      }
    } catch {
      fxState.live = false;
      fxState.statusText = "Using reference rates (1 USD = 3.6725 AED | 84.50 INR)";
    }
    renderAll();
  }

  function renderFxToolbar() {
    const el = document.getElementById("mbbs-fx-toolbar");
    if (!el) return;

    const checkboxes = CURRENCIES.map((c) => {
      const checked = selectedCurrencies.includes(c.code);
      return `
        <label class="mbbs-fx-check ${checked ? "is-checked" : ""}">
          <input type="checkbox" value="${c.code}" ${checked ? "checked" : ""} />
          <span>${c.code}</span>
        </label>
      `;
    }).join("");

    const rateLine = selectedCurrencies
      .filter((code) => code !== "USD")
      .map((code) => `1 USD = <strong>${Number(fxState.rates[code] || 1).toFixed(code === "INR" ? 2 : 4)} ${code}</strong>`)
      .join(" | ");

    el.innerHTML = `
      <div class="mbbs-fx-header">
        <div>
          <span class="mbbs-tag">MULTI-CURRENCY EXCHANGE VIEWER</span>
          <h3>View Converted Amounts Across Selected Currencies Simultaneously</h3>
        </div>
        <div class="mbbs-fx-status">
          <span class="mbbs-dot ${fxState.live ? "is-live" : ""}"></span>
          <span>${fxState.statusText}</span>
        </div>
      </div>
      <div class="mbbs-fx-controls">
        <div class="mbbs-fx-checks">${checkboxes}</div>
        <div class="mbbs-fx-rates">${rateLine || "Base Currency: 1 USD = 1.0000 USD"}</div>
      </div>
    `;

    el.querySelectorAll("input[type='checkbox']").forEach((input) => {
      input.addEventListener("change", () => {
        const picked = Array.from(el.querySelectorAll("input[type='checkbox']:checked")).map((i) => i.value);
        if (!picked.length) {
          input.checked = true;
          return;
        }
        selectedCurrencies = picked;
        renderAll();
      });
    });
  }

  function renderComparisonSlider() {
    const el = document.getElementById("mbbs-comparison-slider");
    if (!el) return;

    const u = MBBS_UNIVERSITIES[selectedIndex];
    const hasPrev = selectedIndex > 0;
    const hasNext = selectedIndex < MBBS_UNIVERSITIES.length - 1;
    const prevUni = hasPrev ? MBBS_UNIVERSITIES[selectedIndex - 1] : null;
    const nextUni = hasNext ? MBBS_UNIVERSITIES[selectedIndex + 1] : null;

    const numberButtons = MBBS_UNIVERSITIES.map((item, idx) => `
      <button
        type="button"
        class="mbbs-num-btn ${idx === selectedIndex ? "is-active" : ""}"
        data-idx="${idx}"
        title="${idx + 1}. ${item.code} - ${item.name}"
      >${idx + 1} (${item.code})</button>
    `).join("");

    const tabs = MBBS_UNIVERSITIES.map((item, idx) => `
      <button type="button" class="mbbs-slider-tab ${idx === selectedIndex ? "is-active" : ""}" data-idx="${idx}">
        <span class="tab-code">${idx + 1}. ${item.code}</span>
        <span class="tab-country">${item.country}</span>
      </button>
    `).join("");

    const yearRows = [1, 2, 3, 4, 5, 6].map((yr) => `
      <tr>
        <td><strong>Year ${yr}</strong></td>
        <td>${renderCurrencyPills(u.tuitionYear1, "USD")}</td>
        <td>${renderCurrencyPills(u.hostelPerYear, "USD")}</td>
        <td class="mbbs-col-emphasis">${renderCurrencyPills(u.annualCombined, "USD")}</td>
      </tr>
    `).join("");

    el.innerHTML = `
      <div class="mbbs-section-head">
        <div>
          <span class="mbbs-tag">INTERACTIVE UNIVERSITY COMPARISON SLIDER</span>
          <h2>Slide Across Universities to Compare Fee Schedules</h2>
        </div>
        <div class="mbbs-slider-nav">
          <button
            type="button"
            class="mbbs-step-btn"
            id="mbbs-prev-uni"
            ${hasPrev ? "" : "disabled"}
          >${hasPrev ? "&larr; " + prevUni.code : "&larr; Start"}</button>
          <span class="mbbs-step-count">${selectedIndex + 1} / ${MBBS_UNIVERSITIES.length}</span>
          <button
            type="button"
            class="mbbs-step-btn is-navy"
            id="mbbs-next-uni"
            ${hasNext ? "" : "disabled"}
          >${hasNext ? nextUni.code + " &rarr;" : "End &rarr;"}</button>
        </div>
      </div>

      <div class="mbbs-num-strip" aria-label="University step buttons 1 to 8">${numberButtons}</div>

      <div class="mbbs-range-box">
        <input
          type="range"
          id="mbbs-uni-slider"
          min="0"
          max="${MBBS_UNIVERSITIES.length - 1}"
          step="1"
          value="${selectedIndex}"
          aria-label="University comparison slider"
        />
        <div class="mbbs-slider-tabs">${tabs}</div>
      </div>

      <div class="mbbs-spotlight">
        <div class="mbbs-spotlight-top">
          <div>
            <div class="mbbs-badges">
              <span class="mbbs-badge navy">${u.country}</span>
              <span class="mbbs-badge gold">${u.code}</span>
              <span class="mbbs-badge light">${u.duration} | ${u.medium}</span>
              <span class="mbbs-badge light">Arrival Sector: ${u.arrivalSector}</span>
            </div>
            <h3>${u.name}</h3>
            <p class="mbbs-subnote">Location: ${u.city} &bull; 2027 Intake Academic Reference</p>
          </div>
        </div>

        <div class="mbbs-metrics-grid">
          <div class="mbbs-metric-box">
            <span class="mbbs-metric-label">Annual Tuition (Years 1-6)</span>
            <div class="mbbs-metric-vals">${renderCurrencyPills(u.tuitionYear1, "USD")}</div>
          </div>
          <div class="mbbs-metric-box">
            <span class="mbbs-metric-label">Annual Hostel Accommodation</span>
            <div class="mbbs-metric-vals">${renderCurrencyPills(u.hostelPerYear, "USD")}</div>
          </div>
          <div class="mbbs-metric-box">
            <span class="mbbs-metric-label">Annual Combined (Tuition + Hostel)</span>
            <div class="mbbs-metric-vals">${renderCurrencyPills(u.annualCombined, "USD")}</div>
          </div>
          <div class="mbbs-metric-box is-gold">
            <span class="mbbs-metric-label">6-Year Combined Total (Tuition + Hostel)</span>
            <div class="mbbs-metric-vals">${renderCurrencyPills(u.sixYearCombined, "USD")}</div>
          </div>
          <div class="mbbs-metric-box">
            <span class="mbbs-metric-label">6-Year Tuition Total</span>
            <div class="mbbs-metric-vals">${renderCurrencyPills(u.sixYearTuition, "USD")}</div>
          </div>
          <div class="mbbs-metric-box">
            <span class="mbbs-metric-label">1st-Year Processing &amp; Service (INR 2,02,000.00)</span>
            <div class="mbbs-metric-vals">${renderCurrencyPills(u.processingInr, "INR")}</div>
          </div>
        </div>

        <div class="mbbs-table-wrap">
          <table class="mbbs-table">
            <thead>
              <tr>
                <th>Academic Year</th>
                <th>Tuition Fee (USD Base)</th>
                <th>Hostel Accommodation (USD Base)</th>
                <th>Annual Combined Total</th>
              </tr>
            </thead>
            <tbody>${yearRows}</tbody>
            <tfoot>
              <tr>
                <td><strong>6-Year Total</strong></td>
                <td>${renderCurrencyPills(u.sixYearTuition, "USD")}</td>
                <td>${renderCurrencyPills(u.sixYearHostel, "USD")}</td>
                <td class="mbbs-col-emphasis">${renderCurrencyPills(u.sixYearCombined, "USD")}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    `;

    const slider = document.getElementById("mbbs-uni-slider");
    if (slider) {
      slider.addEventListener("input", (e) => {
        selectedIndex = parseInt(e.target.value, 10) || 0;
        renderComparisonSlider();
        renderMasterTable();
      });
    }

    el.querySelectorAll(".mbbs-num-btn, .mbbs-slider-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedIndex = parseInt(btn.getAttribute("data-idx"), 10) || 0;
        renderComparisonSlider();
        renderMasterTable();
      });
    });

    document.getElementById("mbbs-prev-uni")?.addEventListener("click", () => {
      if (selectedIndex > 0) {
        selectedIndex -= 1;
        renderComparisonSlider();
        renderMasterTable();
      }
    });

    document.getElementById("mbbs-next-uni")?.addEventListener("click", () => {
      if (selectedIndex < MBBS_UNIVERSITIES.length - 1) {
        selectedIndex += 1;
        renderComparisonSlider();
        renderMasterTable();
      }
    });
  }

  function renderMasterTable() {
    const el = document.getElementById("mbbs-master-directory");
    if (!el) return;

    const list = activeCountry === "ALL"
      ? MBBS_UNIVERSITIES
      : MBBS_UNIVERSITIES.filter((u) => u.country.toUpperCase() === activeCountry);

    const rows = list.map((u) => {
      const idx = MBBS_UNIVERSITIES.findIndex((item) => item.code === u.code);
      const isSelected = idx === selectedIndex;
      return `
        <tr class="${isSelected ? "is-selected" : ""}" data-idx="${idx}">
          <td><strong>${u.country}</strong></td>
          <td><strong>${u.code}</strong></td>
          <td>${u.name}</td>
          <td>${u.duration}</td>
          <td>${u.medium}</td>
          <td>${renderCurrencyPills(u.tuitionYear1, "USD")}</td>
          <td>${renderCurrencyPills(u.hostelPerYear, "USD")}</td>
          <td>${renderCurrencyPills(u.annualCombined, "USD")}</td>
          <td class="mbbs-col-emphasis">${renderCurrencyPills(u.sixYearCombined, "USD")}</td>
        </tr>
      `;
    }).join("");

    el.innerHTML = `
      <div class="mbbs-section-head">
        <div>
          <span class="mbbs-tag">MASTER COUNTRY-WISE UNIVERSITY OVERVIEW</span>
          <h2>2027 MBBS Directory (Armenia, Azerbaijan &amp; Belarus)</h2>
        </div>
        <div class="mbbs-filter-group">
          ${["ALL", "ARMENIA", "AZERBAIJAN", "BELARUS"].map((c) => `
            <button type="button" class="mbbs-filter-btn ${activeCountry === c ? "is-active" : ""}" data-country="${c}">
              ${c === "ALL" ? "All (8)" : c.charAt(0) + c.slice(1).toLowerCase()}
            </button>
          `).join("")}
        </div>
      </div>
      <div class="mbbs-table-wrap">
        <table class="mbbs-table mbbs-clickable-rows">
          <thead>
            <tr>
              <th>Country</th>
              <th>Code</th>
              <th>University Name</th>
              <th>Duration</th>
              <th>Medium</th>
              <th>Tuition / Yr</th>
              <th>Hostel / Yr</th>
              <th>Annual Combined</th>
              <th>6-Yr Combined</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    el.querySelectorAll(".mbbs-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCountry = btn.getAttribute("data-country");
        renderMasterTable();
      });
    });

    el.querySelectorAll("tbody tr").forEach((tr) => {
      tr.addEventListener("click", () => {
        const idx = parseInt(tr.getAttribute("data-idx"), 10);
        if (!Number.isNaN(idx)) {
          selectedIndex = idx;
          renderComparisonSlider();
          renderMasterTable();
          document.getElementById("mbbs-comparison-slider")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function renderSchedulesAndTerms() {
    const el = document.getElementById("mbbs-schedules-terms");
    if (!el) return;

    const procRows = PROCESSING_ITEMS.map((item) => `
      <tr>
        <td>${item.sno}</td>
        <td>${item.component}</td>
        <td><strong>INR ${fmtNum(item.amount, "INR")}.00</strong></td>
        <td>${renderCurrencyPills(item.amount, "INR")}</td>
      </tr>
    `).join("");

    const stageRows = STAGE_SCHEDULE.map((row) => `
      <tr>
        <td><strong>${row.stage}</strong></td>
        <td>${row.milestone}</td>
        <td><strong>${row.currency} ${fmtNum(row.amount, row.currency)}.00</strong></td>
        <td>${row.currency} 0.00</td>
        <td>${renderCurrencyPills(row.amount, row.currency)}</td>
      </tr>
    `).join("");

    const milestoneCards = ADMISSION_MILESTONES.map((m) => `
      <div class="mbbs-milestone-card">
        <span class="mbbs-tag">${m.stage}</span>
        <h4>${m.title}</h4>
        <p>${m.detail}</p>
      </div>
    `).join("");

    el.innerHTML = `
      <div class="mbbs-block">
        <div class="mbbs-section-head">
          <div>
            <span class="mbbs-tag">ANNEXURE 1 &bull; FIRST-YEAR PROCESSING &amp; SERVICE CHARGES</span>
            <h2>Country-Wise Processing Fees &amp; Service Charges (INR 2,02,000.00 Total)</h2>
          </div>
        </div>
        <p class="mbbs-lead">First-year processing and administrative charges apply only during the initial year of admission and are uniform across Armenia (Delhi to Yerevan), Azerbaijan (Delhi to Baku), and Belarus (Delhi to Minsk) at INR 2,02,000.00 total (INR 62,000.00 application &amp; booking; INR 1,40,000.00 visa, ticket &amp; service).</p>
        <div class="mbbs-table-wrap">
          <table class="mbbs-table">
            <thead>
              <tr>
                <th>S.No.</th>
                <th>Expense Component (1st Year Only)</th>
                <th>Official Amount</th>
                <th>Multi-Currency View</th>
              </tr>
            </thead>
            <tbody>${procRows}</tbody>
            <tfoot>
              <tr>
                <td colspan="2"><strong>Total First-Year Processing Fees &amp; Service Charges (Per Country)</strong></td>
                <td><strong>INR 2,02,000.00</strong></td>
                <td class="mbbs-col-emphasis">${renderCurrencyPills(202000, "INR")}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div class="mbbs-block">
        <div class="mbbs-section-head">
          <div>
            <span class="mbbs-tag">STAGE-WISE PAYMENT SCHEDULE (2027 INTAKE)</span>
            <h2>Sequential Payment Milestones</h2>
          </div>
        </div>
        <div class="mbbs-table-wrap">
          <table class="mbbs-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Payment Milestone &amp; Timing</th>
                <th>Official Amount</th>
                <th>GST</th>
                <th>Multi-Currency View</th>
              </tr>
            </thead>
            <tbody>${stageRows}</tbody>
          </table>
        </div>
      </div>

      <div class="mbbs-block">
        <div class="mbbs-section-head">
          <div>
            <span class="mbbs-tag">STANDARD ADMISSION MILESTONES</span>
            <h2>Application to Enrollment Process</h2>
          </div>
        </div>
        <div class="mbbs-milestones-grid">${milestoneCards}</div>
      </div>

      <div class="mbbs-terms-box">
        <h3>Terms, Notes &amp; Exclusions (2027 Academic Reference)</h3>
        <ul class="mbbs-terms-list">
          <li><strong>First-Year Applicability:</strong> The INR 2,02,000.00 processing and service charge structure applies solely during the first year of admission; no recurring agency service fees are charged from the second year onwards.</li>
          <li><strong>University Package Deduction:</strong> The Stage 3 remittance of USD 1,500.00 is a partial advance toward the university's first-year package and is credited directly against the total first-year university fees.</li>
<li><strong>Refund Policy:</strong> Processing fees and service charges once paid are non-refundable and non-transferable under any circumstances.</li>
        </ul>
      </div>
    `;
  }

  function renderAll() {
    renderFxToolbar();
    renderComparisonSlider();
    renderMasterTable();
    renderSchedulesAndTerms();
  }

  window.initEducationMbbsPortal = function () {
    if (!document.getElementById("mbbs-portal-root")) return;
    renderAll();
    loadFxRates();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      window.initEducationMbbsPortal();
    });
  } else {
    window.initEducationMbbsPortal();
  }
})();

