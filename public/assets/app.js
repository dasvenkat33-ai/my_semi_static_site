(() => {
  const DEFAULT_RATES = {
    AED: 1,
    USD: 0.272294,
    EUR: 0.251,
    GBP: 0.215,
    SAR: 1.0211,
    CNY: 1.97
  };

  const NAV_ITEMS = [
    { href: "/index.html", label: "Home", page: "home" },
    { href: "/about.html", label: "About", page: "about" },
    { href: "/divisions.html", label: "Divisions", page: "divisions" },
    { href: "/education.html", label: "Education", page: "education" },
    { href: "/contact.html", label: "Contact", page: "contact" }
  ];

  const PAGE_IMAGES = {
    home: [
      { src: "/images/hmimg1.png", title: "Global Trade & Procurement", desc: "Cross-border sourcing, commercial supply, and structured trade execution." },
      { src: "/images/hmimg2.png", title: "Heavy Equipment & Industrial", desc: "Cranes, transport logistics, and project machinery solutions across the region." },
      { src: "/images/hmimg3.png", title: "Regional Operations & Delivery", desc: "Reliable dispatch and coordinated fulfillment from Dubai to international markets." }
    ],
    about: [
      { src: "/images/p5_100.png", title: "Executive Leadership", desc: "Experienced leadership guiding multi-sector growth and operational governance." },
      { src: "/images/p9_145.png", title: "Strategic Partnerships", desc: "Long-term supplier and client relationships built on transparency and delivery." },
      { src: "/images/p9_147.png", title: "Dubai & Regional Presence", desc: "Headquartered in Dubai with active commercial links across key trade corridors." }
    ],
        divisions: [
      {
        src: "/images/1.png",
        title: "Trading & Commercial Supply",
        desc: "We source and deliver commercial commodities and industrial supplies across regional and international markets."
      },
      {
        src: "/images/2.png",
        title: "Heavy Lifting & Transport",
        desc: "We provide specialized heavy lifting and oversized transport coordination for demanding project requirements."
      },
      {
        src: "/images/3.png",
        title: "Project & Fleet Solutions",
        desc: "We supply tailored equipment and fleet arrangements to keep construction and infrastructure schedules on track."
      },
      {
        src: "/images/4.png",
        title: "Cross-Border Logistics",
        desc: "We manage customs documentation, freight routing, and multi-leg cargo movement across borders."
      },
      {
        src: "/images/5.png",
        title: "Education Support Services",
        desc: "We procure admissions for students in Internationally recognized universities for Medical Education and other streams of education."
      },
      {
        src: "/images/6.png",
        title: "Human Resources Recruitment and Consulting",
        desc: "We connect organizations with qualified talent and advisory support tailored to operational hiring needs."
      },
      {
        src: "/images/7.png",
        title: "E-Commerce",
        desc: "We build and operate online retail channels focused on streamlined sourcing, fulfillment, and customer delivery."
      }
    ],
    education: [
      { src: "/images/p7_118.png", title: "Trade & Commercial Training", desc: "Practical guidance on documentation, cross-border workflows, and market standards.", priceAed: 2500 },
      { src: "/images/p7_122.png", title: "Technical & Operational Briefings", desc: "Structured sessions covering equipment coordination, safety, and execution.", priceAed: 3500 },
      { src: "/images/p7_126.png", title: "Workshops & Capability Building", desc: "Hands-on learning programs designed for teams, partners, and emerging professionals.", priceAed: 4500 }
    ],
    contact: [
      { src: "/images/p6_103.png", title: "Corporate Desk", desc: "Direct inquiries for trade proposals, partnerships, and division specifications." }
    ]
  };

  const ALL_EXTRACTED_IMAGES = [
    "hmimg1.png", "hmimg2.png", "hmimg3.png",
    "p1_1.png", "p1_2.png", "p1_3.png", "p2_10.png", "p2_11.png", "p2_25.png",
    "p4_65.png", "p5_100.png", "p5_101.png", "p5_102.png", "p6_103.png", "p7_118.png",
    "p7_122.png", "p7_126.png", "p9_142.png", "p9_145.png", "p9_146.png", "p9_147.png",
    "p9_148.png", "p9_149.png", "p9_150.png", "p10_151.png"
  ];

  const state = {
    page: "home",
    currency: localStorage.getItem("retaj_currency") || "AED",
    rates: { ...DEFAULT_RATES },
    settings: {
      site_name: "RETAJ INTERNATIONAL GROUP",
      logo_url: "/images/logo.svg",
      tagline: "Multi-Division International Trade, Industrial Supply & Logistics",
      email: "info@retajtrading.com",
      location: "Dubai, United Arab Emirates"
    },
    sections: []
  };

  function escapeHtml(value = "") {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function formatMoney(aedAmount) {
    if (typeof aedAmount !== "number" || Number.isNaN(aedAmount)) return "";
    const rate = state.rates[state.currency] ?? DEFAULT_RATES[state.currency] ?? 1;
    const converted = aedAmount * rate;
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: state.currency,
        maximumFractionDigits: 0
      }).format(converted);
    } catch {
      return `${state.currency} ${Math.round(converted).toLocaleString()}`;
    }
  }

  function renderBrandLogo() {
    const brandLink = document.querySelector("a.brand");
    if (!brandLink) return;

    const configuredLogo = (state.settings.logo_url || state.settings.logo || "").trim();
    const primarySrc = configuredLogo || "/images/logo.svg";
    const fallbackSrc = primarySrc.endsWith(".svg") ? "/images/logo.jpeg" : "/images/logo.svg";
    const siteName = escapeHtml(state.settings.site_name || "RETAJ INTERNATIONAL GROUP");

    brandLink.innerHTML = `
      <img
        src="${escapeHtml(primarySrc)}"
        alt="${siteName} Logo"
        class="brand-logo"
        onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${escapeHtml(fallbackSrc)}';}else{this.style.display='none';}"
      />
      <span class="brand-text">${siteName}</span>
    `;
  }

  function renderNav(activePage) {
    const navWrap = document.querySelector(".nav-wrap");
    const nav = document.getElementById("main-nav");
    if (!nav) return;

    if (navWrap && !document.getElementById("mobile-nav-toggle")) {
      const btn = document.createElement("button");
      btn.id = "mobile-nav-toggle";
      btn.type = "button";
      btn.className = "mobile-nav-toggle";
      btn.setAttribute("aria-label", "Toggle navigation menu");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", "main-nav");
      btn.innerHTML = `
        <span class="hamburger-bars" aria-hidden="true">
          <span></span><span></span><span></span>
        </span>
        <span class="hamburger-label">Menu</span>
      `;
      btn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
      navWrap.insertBefore(btn, nav);
    }

    nav.innerHTML = NAV_ITEMS.map((item) => {
      const isActive = item.page === activePage ? ' class="active"' : "";
      return `<a href="${escapeHtml(item.href)}"${isActive}>${escapeHtml(item.label)}</a>`;
    }).join("");

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        const toggle = document.getElementById("mobile-nav-toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function removeCurrencySwitcher() {
    const existing = document.getElementById("retaj-currency-switcher");
    if (existing) existing.remove();
    document.querySelectorAll(".currency-bar, #currency-switcher, [data-currency-switcher], select.currency-select").forEach((el) => el.remove());

    const header = document.querySelector("header");
    if (header) {
      header.querySelectorAll("label, span, div").forEach((node) => {
        if (node.children.length === 0 && /^\s*currency\s*:?\s*$/i.test(node.textContent || "")) {
          node.remove();
        }
      });
    }
  }

  function ensureFooter() {
    let footer = document.querySelector("footer");
    if (!footer) {
      footer = document.createElement("footer");
      document.body.appendChild(footer);
    }
    const name = escapeHtml(state.settings.site_name || "Retaj International Group");
    const tagline = escapeHtml(state.settings.tagline || "International Trade, Industrial Supply & Logistics");
    const location = escapeHtml(state.settings.location || "Dubai, United Arab Emirates");
    const email = escapeHtml(state.settings.email || "info@retajtrading.com");

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>${name}</h4>
            <p>${tagline}</p>
            <p>${location}</p>
          </div>
          <div>
            <h4>Navigation</h4>
            ${NAV_ITEMS.map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`).join("")}
          </div>
          <div>
            <h4>Location</h4>
            <p>Assalam Building, Near Union Metro Station Exit 2<br/>Deira Dubai, United Arab Emirates.</p>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${name}. All rights reserved. | <a href="/privacy-policy.html">Privacy Policy</a></span>
        </div>
      </div>
    `;
  }

  function renderHome(main) {
    const cards = PAGE_IMAGES.home;
    main.innerHTML = `
      <section class="hero-section hero-video-section">
        <video class="hero-bg-video" autoplay muted loop playsinline preload="auto" poster="/images/hmimg1.png">
          <source src="/images/hmvideo.mp4" type="video/mp4" />
        </video>
        <div class="hero-video-overlay"></div>
        <div class="container hero-video-content">
          <div class="hero-copy-box">
            <span class="hero-eyebrow">UAE &amp; International Operations</span>
            <h1>${escapeHtml(state.settings.site_name || "Retaj International Group")}</h1>
            <p>${escapeHtml(state.settings.tagline || "Delivering structured commercial supply, heavy equipment coordination, and cross-border trade solutions with clarity and reliability.")}</p>
            <div class="btn-row">
              <a class="btn btn-primary" href="/divisions.html">Explore Divisions</a>
              <a class="btn btn-outline-light" href="/contact.html">Request Inquiry</a>
            </div>
          </div>
        </div>
      </section>

      <section class="page-band">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Core Capabilities</span>
            <h2 class="section-title">Structured Operations Across Key Sectors</h2>
            <p class="section-subtitle">Built on direct supplier coordination, clear documentation, and responsive execution.</p>
          </div>
          <div class="cards-grid">
            ${cards.map((item) => `
              <article class="card">
                <div class="card-img-wrap">
                  <img src="${item.src}" alt="${escapeHtml(item.title)}" />
                </div>
                <div class="card-body">
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.desc)}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderAbout(main) {
    const items = PAGE_IMAGES.about;
    main.innerHTML = `
      <section class="hero-section">
        <div class="container">
          <span class="hero-eyebrow">About</span>
          <h1>Built on Discipline, Trust &amp; Execution</h1>
          <p>Retaj International Group operates with a practical, results-driven approach to commercial supply, equipment sourcing, and regional trade.</p>
        </div>
      </section>
      <section class="page-band">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Who We Are</span>
            <h2 class="section-title">Leadership &amp; Regional Footprint</h2>
          </div>
          <div class="cards-grid">
            ${items.map((item) => `
              <article class="card">
                <div class="card-img-wrap">
                  <img src="${item.src}" alt="${escapeHtml(item.title)}" />
                </div>
                <div class="card-body">
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.desc)}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderDivisions(main) {
    const items = PAGE_IMAGES.divisions;
    main.innerHTML = `
      <section class="hero-section">
        <div class="container">
          <span class="hero-eyebrow">Business Divisions</span>
          <h1>Commercial &amp; Industrial Solutions</h1>
          <p>Integrated trade, heavy equipment coordination, and cross-border logistics capabilities.</p>
        </div>
      </section>
      <section class="page-band">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Active Lines</span>
            <h2 class="section-title">Divisions</h2>
          </div>
          <div class="cards-grid">
            ${items.map((item) => `
              <article class="card">
                <div class="card-img-wrap">
                  <img src="${item.src}" alt="${escapeHtml(item.title)}" />
                </div>
                <div class="card-body">
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.desc)}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

    function renderEducation(main) {
    main.innerHTML = `
      <section class="hero-section">
        <div class="container">
          <span class="hero-eyebrow">2027 Intake Academic Reference</span>
          <h1>International MBBS Universities &amp; Fee Schedules</h1>
          <p>Official country-wise directory and fee schedules for accredited 6-year English-medium medical programs across Armenia, Azerbaijan, and Belarus.</p>
        </div>
      </section>
      <section class="page-band">
        <div class="container" id="mbbs-portal-root">
          <div id="mbbs-fx-toolbar" class="mbbs-block"></div>
          <div id="mbbs-comparison-slider" class="mbbs-block"></div>
          <div id="mbbs-master-directory" class="mbbs-block"></div>
          <div id="mbbs-schedules-terms" class="mbbs-block"></div>
        </div>
      </section>
    `;
    if (typeof window.initEducationMbbsPortal === "function") {
      window.initEducationMbbsPortal();
    }
  }

  function renderContact(main) {
    const feature = PAGE_IMAGES.contact[0];
    main.innerHTML = `
      <section class="hero-section">
        <div class="container">
          <span class="hero-eyebrow">Get In Touch</span>
          <h1>Connect With Retaj International Group</h1>
          <p>Reach out regarding trade inquiries, equipment schedules, or division partnerships.</p>
        </div>
      </section>
      <section class="page-band">
        <div class="container split-block">
          <div class="form-card">
            <h2 class="section-title" style="margin-bottom:16px;">Send an Inquiry</h2>
            <form id="retaj-contact-form" onsubmit="event.preventDefault(); alert('Thank you. Your inquiry has been noted.'); this.reset();">
              <div class="form-group">
                <label for="c-name">Full Name</label>
                <input id="c-name" type="text" required placeholder="Your name" />
              </div>
              <div class="form-group">
                <label for="c-email">Email Address</label>
                <input id="c-email" type="email" required placeholder="name@company.com" />
              </div>
              <div class="form-group">
                <label for="c-msg">Message / Requirements</label>
                <textarea id="c-msg" required placeholder="Share your inquiry details..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Submit Inquiry</button>
            </form>
          </div>
          <div>
            <div class="split-media" style="margin-bottom:18px;">
              <img src="${feature.src}" alt="${escapeHtml(feature.title)}" />
            </div>
            <h3 style="margin:0 0 8px;color:var(--navy-900);">${escapeHtml(feature.title)}</h3>
            <p style="margin:0 0 8px;color:var(--text-secondary);">${escapeHtml(feature.desc)}</p>
            <p style="margin:0;color:var(--text-secondary);"><strong>Location:</strong> ${escapeHtml(state.settings.location || "Dubai, United Arab Emirates")}</p>
            <p style="margin:4px 0 0;color:var(--text-secondary);"><strong>Email:</strong> ${escapeHtml(state.settings.email || "info@retajtrading.com")}</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderPage(page) {
    state.page = page || "home";
    renderBrandLogo();
    renderNav(state.page);
    removeCurrencySwitcher();
    ensureFooter();

    let main = document.querySelector("main");
    if (!main) {
      main = document.createElement("main");
      const header = document.querySelector("header");
      if (header && header.nextSibling) {
        header.parentNode.insertBefore(main, header.nextSibling);
      } else {
        document.body.appendChild(main);
      }
    }

    if (state.page === "about") {
      renderAbout(main);
    } else if (state.page === "divisions") {
      renderDivisions(main);
    } else if (state.page === "education") {
      renderEducation(main);
    } else if (state.page === "contact") {
      renderContact(main);
    } else {
      renderHome(main);
    }
  }

  async function loadBackendData(page) {
    try {
      const [contentRes, ratesRes] = await Promise.allSettled([
        fetch(`/api/public/content?page=${encodeURIComponent(page)}`),
        fetch("/api/public/rates")
      ]);

      if (contentRes.status === "fulfilled" && contentRes.value.ok) {
        const data = await contentRes.value.json();
        if (data?.settings && typeof data.settings === "object") {
          state.settings = { ...state.settings, ...data.settings };
        }
        if (Array.isArray(data?.sections)) {
          state.sections = data.sections;
        }
      }

      if (ratesRes.status === "fulfilled" && ratesRes.value.ok) {
        const rateData = await ratesRes.value.json();
        if (rateData?.rates && typeof rateData.rates === "object") {
          state.rates = { ...DEFAULT_RATES, ...rateData.rates };
        }
      }
    } catch {
      // Keep defaults if offline or API returns non-JSON
    }
  }

  const RetajApp = {
    async init(page = "home") {
      renderPage(page);
      await loadBackendData(page);
      renderPage(page);
    }
  };

  window.RetajApp = RetajApp;
})();









