import { setupReel } from "./reel.js";

if (!("popover" in HTMLElement.prototype)) import("@oddbird/popover-polyfill");

(function () {
  const WA_BASE = "https://wa.me/6281511977397?text=";

  const WA_TEXT = {
    id: {
      adult: "Halo Pak Antok, mohon penawaran Rental Kart Dewasa 200 cc atau 270 cc.",
      cadet: "Halo Pak Antok, mohon penawaran Cadet 160 cc.",
      custom: "Halo Pak Antok, saya ingin mendiskusikan konfigurasi Racing & Custom.",
      general: "Halo GEGAZ Karting, saya ingin menanyakan informasi unit dan penawaran harga.",
      unit: "Halo Pak Antok, saya tertarik membeli unit gokart GEGAZ (Cadet 160 cc / Dewasa 200 cc / 270 cc / Racing Custom). Mohon kirimkan penawaran lengkap.",
      spec: "Halo Pak Antok, mohon kirimkan spec sheet resmi unit gokart GEGAZ beserta detail dimensi dan opsi warna.",
      business: "Halo Pak Antok, saya berencana membuka sirkuit gokart rental (min. 10 unit). Mohon jadwal konsultasi paket bisnis siap jalan, kebutuhan lahan, dan estimasi biaya.",
      visit: "Halo GEGAZ Karting, saya ingin menanyakan pengadaan armada event/korporat, ketersediaan suku cadang, atau jadwal kunjungan workshop di Sertajaya, Cikarang."
    },
    en: {
      adult: "Hello Mr. Antok, please quote the Adult Rental Kart (200 cc or 270 cc).",
      cadet: "Hello Mr. Antok, please quote the Cadet 160 cc.",
      custom: "Hello Mr. Antok, I would like to discuss a custom kart build.",
      general: "Hello GEGAZ Karting, I would like to ask about your kart models and pricing.",
      unit: "Hello Mr. Antok, I am interested in buying GEGAZ karts (Cadet 160 cc / Adult 200 cc / 270 cc / Racing Custom). Please share a full quote.",
      spec: "Hello Mr. Antok, please share the official spec sheet for GEGAZ karts including detailed dimensions and color options.",
      business: "Hello Mr. Antok, I am planning to open a rental kart circuit (starting at 10 karts). Please share details for track planning, site area guidance, and cost estimate.",
      visit: "Hello GEGAZ Karting, I would like to ask about corporate/event fleet supply, spare parts availability, or scheduling a workshop visit in Sertajaya, Cikarang."
    }
  };

  const SHARED_COPY = {
    id: {
      preloaderKicker: "CIKARANG · SEJAK 2009",
      cursorExplore: "JELAJAH",
      cursorSwipe: "GESER",
      cursorSelect: "PILIH",
      cursorQuote: "TANYA",
      skip: "Langsung ke konten utama",
      navLabel: "Navigasi utama",
      langLabel: "Pilih bahasa",
      navProducts: "Produk",
      dropAdult: "Rental Dewasa",
      dropCadet: "Cadet Anak",
      dropRacing: "Racing & Custom",
      dropAll: "Semua Produk & Spek",
      navBusiness: "Paket Bisnis",
      navContact: "Kontak",
      navFactory: "Pabrik & Profil",
      headerCta: "Minta Penawaran",
      menuOpen: "Menu",
      menuClose: "Tutup",
      themeToDark: "Aktifkan tema gelap",
      themeToLight: "Aktifkan tema terang",
      ctaTitle: "Butuh penawaran unit, armada event, atau diskusi lahan sirkuit?",
      ctaBody: "Kirim kebutuhan jumlah armada, kota lokasi, atau pertanyaan suku cadang langsung ke Antok Suryanto melalui WhatsApp. Workshop buka Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup).",
      ctaPrefix: "Chat WhatsApp",
      ctaOr: "Atau email:",
      footDesc: "PT GEGAZ Gokart Manufactura (GEGAZ Karting). Manufaktur gokart sejak 2009, paket sirkuit siap jalan, dan armada event dari Sertajaya, Cikarang, Kab. Bekasi.",
      footNavHead: "Navigasi",
      footHome: "Beranda",
      footContactHead: "Kontak Langsung",
      footHours: "Senin - Sabtu, 08.00 - 17.00 WIB (Minggu tutup)",
      footLocHead: "Workshop & Sosial",
      footAddr: "Sertajaya, Cikarang, Kab. Bekasi, Jawa Barat",
      footMaps: "Buka Pin Workshop di Google Maps",
      footNote: "Workshop manufaktur aktif. Sirkuit publik lama sudah tidak beroperasi.",
      prev: "Sebelumnya",
      next: "Berikutnya"
    },
    en: {
      preloaderKicker: "CIKARANG · EST. 2009",
      cursorExplore: "EXPLORE",
      cursorSwipe: "SWIPE",
      cursorSelect: "SELECT",
      cursorQuote: "QUOTE",
      skip: "Skip to main content",
      navLabel: "Main navigation",
      langLabel: "Select language",
      navProducts: "Products",
      dropAdult: "Adult Rental",
      dropCadet: "Cadet (Junior)",
      dropRacing: "Racing & Custom",
      dropAll: "All Karts & Specs",
      navBusiness: "Business Package",
      navContact: "Contact",
      navFactory: "Factory & Heritage",
      headerCta: "Request Quote",
      menuOpen: "Menu",
      menuClose: "Close",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
      ctaTitle: "Need a unit quote, event fleet, or circuit consultation?",
      ctaBody: "Send your fleet size, project city, or spare parts inquiry directly to Antok Suryanto on WhatsApp. Workshop hours: Monday - Saturday, 08:00 - 17:00 WIB (Closed Sunday).",
      ctaPrefix: "Chat WhatsApp",
      ctaOr: "Or email:",
      footDesc: "PT GEGAZ Gokart Manufactura (GEGAZ Karting). Building karts in Cikarang since 2009 for rental circuits and corporate events.",
      footNavHead: "Navigation",
      footHome: "Home",
      footContactHead: "Direct Contact",
      footHours: "Monday - Saturday, 08:00 - 17:00 WIB (Closed Sunday)",
      footLocHead: "Workshop & Social",
      footAddr: "Sertajaya, Cikarang, Bekasi, West Java",
      footMaps: "Open Workshop Pin in Google Maps",
      footNote: "Active manufacturing workshop. The former public rental circuit is closed.",
      prev: "Prev",
      next: "Next"
    }
  };

  let currentLang = "id";
  let currentTheme = document.documentElement.getAttribute("data-theme") || "light";

  function getMergedDict(lang) {
    const pageCopy = (window.GEGAZ_PAGE_COPY && window.GEGAZ_PAGE_COPY[lang]) || {};
    return Object.assign({}, SHARED_COPY[lang] || SHARED_COPY.id, pageCopy);
  }
  window.GEGAZ_GET_COPY = () => getMergedDict(currentLang);

  function updateThemeButtonLabel() {
    const dict = getMergedDict(currentLang);
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const isDark = currentTheme === "dark";
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    btn.setAttribute("aria-label", isDark ? dict.themeToLight : dict.themeToDark);
  }

  function applyTheme(theme, persist) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    const metaCs = document.querySelector('meta[name="color-scheme"]');
    if (metaCs) metaCs.setAttribute("content", currentTheme);
    if (persist) {
      try { localStorage.setItem("gegaz-theme", currentTheme); } catch {}
    }
    updateThemeButtonLabel();
  }

  // Floating transparent-to-solid header on Home (/)
  function syncFloatingHeader() {
    if (document.documentElement.getAttribute("data-page") !== "index") return;
    document.documentElement.classList.toggle("is-scrolled", window.scrollY >= 60);
  }
  if (document.documentElement.getAttribute("data-page") === "index") {
    syncFloatingHeader();
    window.addEventListener("scroll", syncFloatingHeader, { passive: true });
    window.addEventListener("pageshow", syncFloatingHeader);
  }

  // Cinematic Session Preloader (once per session, skipped under reduced motion / noscript)
  function initPreloader() {
    const preloader = document.getElementById("site-preloader");
    if (!preloader) return;
    const root = document.documentElement;
    if (!root.classList.contains("has-intro")) {
      preloader.hidden = true;
      return;
    }

    const countEl = document.getElementById("preloader-count");
    const fillEl = document.getElementById("preloader-fill");
    const heroImg = document.getElementById("hero-source-img");
    const duration = 820;
    const start = performance.now();
    let done = false;

    const heroReady = heroImg
      ? Promise.race([
          (heroImg.complete && heroImg.naturalWidth > 0
            ? (heroImg.decode ? heroImg.decode().catch(() => {}) : Promise.resolve())
            : new Promise((res) => {
                heroImg.addEventListener("load", () => {
                  (heroImg.decode ? heroImg.decode().catch(() => {}) : Promise.resolve()).finally(res);
                }, { once: true });
                heroImg.addEventListener("error", res, { once: true });
              })),
          new Promise((res) => setTimeout(res, 380))
        ])
      : Promise.resolve();

    function finishIntro() {
      if (done) return;
      done = true;
      try { sessionStorage.setItem("gegaz-intro", "1"); } catch {}
      if (countEl) countEl.textContent = "100";
      if (fillEl) fillEl.style.transform = "scaleX(1)";
      preloader.classList.add("is-exiting");
      document.dispatchEvent(new CustomEvent("gegaz:introexit"));
      setTimeout(() => {
        root.classList.remove("has-intro");
        preloader.classList.remove("is-exiting");
        preloader.hidden = true;
      }, 560);
    }

    function step(now) {
      if (done) return;
      const elapsed = now - start;
      const p = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.min(99, Math.floor(eased * 100));
      if (countEl) countEl.textContent = String(val).padStart(2, "0");
      if (fillEl) fillEl.style.transform = "scaleX(" + Math.max(0.04, eased) + ")";
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        heroReady.then(finishIntro);
      }
    }

    requestAnimationFrame(step);
    setTimeout(finishIntro, 1800);
  }

  // Smooth Motorsport Page Shutter Transition for internal MPA navigation
  function initPageShutter() {
    const shutter = document.getElementById("page-shutter");
    if (!shutter) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    window.addEventListener("pageshow", () => {
      shutter.classList.remove("is-covering");
    });

    document.addEventListener("click", (e) => {
      if (reduced.matches || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.("a[href]");
      if (!link) return;
      if (link.target === "_blank" || link.hasAttribute("download")) return;
      const rawHref = link.getAttribute("href") || "";
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) return;
      let dest;
      try { dest = new URL(link.href, location.href); } catch { return; }
      if (dest.origin !== location.origin) return;
      if (dest.pathname === location.pathname && dest.search === location.search) return;

      e.preventDefault();
      shutter.classList.add("is-covering");
      setTimeout(() => {
        window.location.href = dest.href;
      }, 270);
    });
  }

  const fleet = document.getElementById("fleet");
  function updateEstimate() {
    if (!fleet) return;
    const count = fleet.valueAsNumber;
    const en = currentLang === "en";
    const pct = Math.round((count / 50) * 100);
    const amount = (count * 35_000_000).toLocaleString(en ? "en-US" : "id-ID");
    document.getElementById("quantity").textContent = count;
    document.querySelector("output[for=fleet]").value = (en ? "IDR\u00A0" : "Rp\u00A0") + amount;
    const capPct = document.getElementById("cap-pct");
    if (capPct) capPct.textContent = pct + "%";
    const capFill = document.getElementById("cap-fill");
    if (capFill) capFill.style.transform = "scaleX(" + (pct / 100) + ")";
    document.querySelectorAll(".fleet-tick").forEach(btn => {
      btn.setAttribute("aria-pressed", Number(btn.dataset.qty) === count ? "true" : "false");
    });
    const message = en
      ? `Hello Mr. Antok, please quote a fleet of ${count} karts and share the business package details.`
      : `Halo Pak Antok, mohon penawaran untuk ${count} unit gokart beserta rincian paket bisnis.`;
    document.getElementById("fleet-quote").href = WA_BASE + encodeURIComponent(message);
  }
  if (fleet) {
    fleet.disabled = false;
    fleet.addEventListener("input", updateEstimate);
    document.querySelectorAll(".fleet-tick").forEach(btn => {
      btn.addEventListener("click", () => {
        fleet.value = btn.dataset.qty;
        updateEstimate();
      });
    });
    window.addEventListener("pageshow", updateEstimate);
  }

  // Interactive Garage Kart Switcher (/)
  const GARAGE_MODELS = [
    {
      wordmark: "ADULT 270",
      tagKey: "g0Tag",
      nameKey: "prod1Name",
      descKey: "prod1Line",
      specs: ["g0s1", "g0s2", "g0s3", "g0s4"],
      waKind: "adult",
      waCtaKey: "gWaCta0",
      specHref: "/products#produk-dewasa",
      showNote: false
    },
    {
      wordmark: "CADET 160",
      tagKey: "g1Tag",
      nameKey: "prod2Name",
      descKey: "prod2Line",
      specs: ["g1s1", "g1s2", "g1s3", "g1s4"],
      waKind: "cadet",
      waCtaKey: "gWaCta1",
      specHref: "/products#produk-cadet",
      showNote: true
    },
    {
      wordmark: "RACING OD32",
      tagKey: "g2Tag",
      nameKey: "prod3Name",
      descKey: "prod3Line",
      specs: ["g2s1", "g2s2", "g2s3", "g2s4"],
      waKind: "custom",
      waCtaKey: "gWaCta2",
      specHref: "/products#produk-racing",
      showNote: false
    }
  ];

  let activeGarageIndex = 0;
  function renderGarageCopy(idx) {
    const root = document.querySelector("[data-garage]");
    if (!root) return;
    const model = GARAGE_MODELS[idx] || GARAGE_MODELS[0];
    const dict = getMergedDict(currentLang);

    const setText = (id, key) => {
      const el = document.getElementById(id);
      if (el && dict[key] !== undefined) el.textContent = dict[key];
    };
    const wm = document.getElementById("garage-wordmark");
    if (wm) wm.textContent = model.wordmark;
    const corner = document.getElementById("garage-corner-tag");
    if (corner) corner.textContent = "0" + (idx + 1) + " / 03";

    setText("garage-tag", model.tagKey);
    setText("garage-name", model.nameKey);
    setText("garage-desc", model.descKey);
    setText("garage-s1", model.specs[0]);
    setText("garage-s2", model.specs[1]);
    setText("garage-s3", model.specs[2]);
    setText("garage-s4", model.specs[3]);

    const note = document.getElementById("garage-note");
    if (note) note.hidden = !model.showNote;

    const waBtn = document.getElementById("garage-wa-cta");
    if (waBtn) {
      waBtn.setAttribute("data-wa", model.waKind);
      const msg = (WA_TEXT[currentLang] && WA_TEXT[currentLang][model.waKind]) || WA_TEXT.id.general;
      waBtn.setAttribute("href", WA_BASE + encodeURIComponent(msg));
      if (dict[model.waCtaKey] !== undefined) waBtn.textContent = dict[model.waCtaKey];
    }

    const specLink = document.getElementById("garage-spec-link");
    if (specLink) specLink.setAttribute("href", model.specHref);
  }

  function initInteractiveGarage() {
    const root = document.querySelector("[data-garage]");
    if (!root) return;
    const tabs = [...root.querySelectorAll("[data-garage-tab]")];
    const slides = [...root.querySelectorAll("[data-garage-slide]")];
    const panel = document.getElementById("garage-panel");
    const stage = root.querySelector("[data-garage-stage]");

    function selectModel(nextIdx, focusTab) {
      const normalized = (nextIdx + GARAGE_MODELS.length) % GARAGE_MODELS.length;
      const prevIdx = activeGarageIndex;
      activeGarageIndex = normalized;

      tabs.forEach((t, i) => {
        const selected = i === normalized;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.setAttribute("tabindex", selected ? "0" : "-1");
      });
      if (panel && tabs[normalized]) {
        panel.setAttribute("aria-labelledby", tabs[normalized].id);
      }

      // Ensure target image loads eagerly immediately on selection
      const targetImg = slides[normalized]?.querySelector("img");
      if (targetImg && targetImg.loading === "lazy") targetImg.loading = "eager";

      renderGarageCopy(normalized);

      if (prevIdx !== normalized) {
        slides.forEach((s, i) => s.classList.toggle("is-active", i === normalized));
        document.dispatchEvent(new CustomEvent("gegaz:garagechange", {
          detail: { prev: prevIdx, next: normalized }
        }));
      }
      if (focusTab && tabs[normalized]) tabs[normalized].focus();
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectModel(idx, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); selectModel(idx + 1, true); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); selectModel(idx - 1, true); }
        else if (e.key === "Home") { e.preventDefault(); selectModel(0, true); }
        else if (e.key === "End") { e.preventDefault(); selectModel(tabs.length - 1, true); }
      });
    });

    // Touch & pointer swipe on the visual stage
    if (stage) {
      let startX = 0;
      let startY = 0;
      stage.addEventListener("pointerdown", (e) => {
        startX = e.clientX;
        startY = e.clientY;
      }, { passive: true });
      stage.addEventListener("pointerup", (e) => {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          selectModel(dx < 0 ? activeGarageIndex + 1 : activeGarageIndex - 1, false);
        }
      }, { passive: true });
    }
  }

  function applyLang(lang, persist) {
    currentLang = lang === "en" ? "en" : "id";
    const dict = getMergedDict(currentLang);
    document.documentElement.lang = currentLang;
    document.title = dict.title;
    document.querySelector('[property="og:title"]').content = dict.title;
    document.querySelector('[property="og:description"]').content = dict.desc;
    document.querySelector('[property="og:locale"]').content = currentLang === "id" ? "id_ID" : "en_US";
    const status = document.querySelector("#form-status");
    if (status && !status.hidden) status.textContent = status.dataset.state === "error" ? dict.formErr : dict.formSuccess;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.desc) metaDesc.setAttribute("content", dict.desc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-wa]").forEach((el) => {
      const kind = el.getAttribute("data-wa");
      const msg = (WA_TEXT[currentLang] && WA_TEXT[currentLang][kind]) || WA_TEXT.id.general;
      el.setAttribute("href", WA_BASE + encodeURIComponent(msg));
    });

    renderGarageCopy(activeGarageIndex);
    updateEstimate();
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.lang === currentLang ? "true" : "false");
    });

    if (persist) {
      try { localStorage.setItem("gegaz-lang", currentLang); } catch {}
    }
    updateThemeButtonLabel();
    document.dispatchEvent(new CustomEvent("gegaz:langchange", { detail: { lang: currentLang } }));
  }

  // Init theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark", true);
    });
  }

  window.addEventListener("storage", (e) => {
    if (e.key === "gegaz-theme" && (e.newValue === "light" || e.newValue === "dark")) {
      applyTheme(e.newValue, false);
    }
    if (e.key === "gegaz-lang" && (e.newValue === "id" || e.newValue === "en")) {
      applyLang(e.newValue, false);
    }
  });

  // Init language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  // Init Popover API Produk dropdown
  const dropTrigger = document.getElementById("produk-trigger");
  const dropMenu = document.getElementById("produk-menu");
  if (dropMenu && dropTrigger) {
    dropMenu.addEventListener("toggle", (e) => {
      dropTrigger.setAttribute("aria-expanded", e.newState === "open" ? "true" : "false");
    });
    dropMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (typeof dropMenu.hidePopover === "function" && dropTrigger.getAttribute("aria-expanded") === "true") {
          dropMenu.hidePopover();
        }
      });
    });
  }

  // Init Mobile Drawer
  const menuOpen = document.getElementById("menu-open");
  const menuClose = document.getElementById("menu-close");
  const drawer = document.getElementById("mobile-drawer");
  if (menuOpen && menuClose && drawer) {
    menuOpen.addEventListener("click", () => {
      drawer.showModal();
      menuOpen.setAttribute("aria-expanded", "true");
      menuClose.focus();
    });
    drawer.addEventListener("close", () => menuOpen.setAttribute("aria-expanded", "false"));
    menuClose.addEventListener("click", () => drawer.close());
    drawer.querySelectorAll("a").forEach(link => link.addEventListener("click", () => drawer.close()));
    matchMedia("(min-width: 1024px)").addEventListener("change", event => {
      if (event.matches && drawer.open) drawer.close();
    });
  }

  const pin = document.querySelector(".copy-coords");
  pin?.addEventListener("click", async () => {
    const coords = "-6.296392, 107.181776";
    const label = pin.querySelector(".copy-coords-label") || pin;
    try {
      await navigator.clipboard.writeText(coords);
      label.textContent = getMergedDict(currentLang).copied;
      pin.dataset.copied = "true";
      setTimeout(() => {
        label.textContent = getMergedDict(currentLang).copyPin;
        delete pin.dataset.copied;
      }, 2400);
    } catch {
      window.prompt(getMergedDict(currentLang).manual, coords);
    }
  });

  // Init Interactive Wheel Rim Before/After Slider (/products Tab 04)
  const rimCompare = document.querySelector("[data-rim-compare]");
  if (rimCompare) {
    const handle = rimCompare.querySelector("[data-rim-handle]");
    let currentPct = 50;
    let dragging = false;

    function setRimPosition(pct, markUser) {
      const clamped = Math.max(5, Math.min(95, Math.round(pct * 10) / 10));
      currentPct = clamped;
      rimCompare.style.setProperty("--wipe", clamped + "%");
      if (handle) handle.setAttribute("aria-valuenow", String(Math.round(clamped)));
      if (markUser) rimCompare.dataset.userDragged = "true";
    }

    function pctFromClientX(clientX) {
      const rect = rimCompare.getBoundingClientRect();
      if (!rect.width) return currentPct;
      return ((clientX - rect.left) / rect.width) * 100;
    }

    rimCompare.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragging = true;
      rimCompare.setPointerCapture?.(e.pointerId);
      setRimPosition(pctFromClientX(e.clientX), true);
      handle?.focus({ preventScroll: true });
    });

    rimCompare.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      setRimPosition(pctFromClientX(e.clientX), true);
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      try { rimCompare.releasePointerCapture?.(e.pointerId); } catch {}
    };
    rimCompare.addEventListener("pointerup", endDrag);
    rimCompare.addEventListener("pointercancel", endDrag);

    handle?.addEventListener("keydown", (e) => {
      const step = e.shiftKey ? 15 : 5;
      if (e.key === "ArrowLeft") { e.preventDefault(); setRimPosition(currentPct - step, true); }
      else if (e.key === "ArrowRight") { e.preventDefault(); setRimPosition(currentPct + step, true); }
      else if (e.key === "Home") { e.preventDefault(); setRimPosition(10, true); }
      else if (e.key === "End") { e.preventDefault(); setRimPosition(90, true); }
    });

    rimCompare._setWipe = (pct) => setRimPosition(pct, false);
    setRimPosition(50, false);
  }

  // Init WAI-ARIA Hardware Tabs (/products)
  const tablist = document.querySelector('.hw-tablist[role="tablist"]');
  if (tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    function positionIndicator() {
      const active = tablist.querySelector('[aria-selected="true"]');
      if (!active) return;
      tablist.style.setProperty("--tab-x", active.offsetLeft + "px");
      tablist.style.setProperty("--tab-y", active.offsetTop + active.offsetHeight + "px");
      tablist.style.setProperty("--tab-width", active.offsetWidth + "px");
    }
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(positionIndicator);
      [tablist, ...tabs].forEach(element => observer.observe(element));
    }
    document.addEventListener("gegaz:langchange", () => requestAnimationFrame(positionIndicator));
    positionIndicator();
    function activateTab(tab, focusIt) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", selected ? "true" : "false");
        t.setAttribute("tabindex", selected ? "0" : "-1");
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
      positionIndicator();
      document.dispatchEvent(new CustomEvent("gegaz:tabchange", { detail: { id: tab.id } }));
      if (focusIt) tab.focus();
    }
    if (!CSS.supports?.("animation-timeline", "scroll(self inline)")) {
      const syncTabFade = () => {
        const maxScroll = Math.max(0, tablist.scrollWidth - tablist.clientWidth);
        tablist.classList.toggle("more-start", tablist.scrollLeft > 4);
        tablist.classList.toggle("at-end", maxScroll <= 4 || tablist.scrollLeft >= maxScroll - 4);
      };
      tablist.addEventListener("scroll", syncTabFade, { passive: true });
      window.addEventListener("resize", syncTabFade);
      syncTabFade();
    }
    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activateTab(next, true);
        }
      });
    });
  }

  // Init WhatsApp Redirect Inquiry Form (/contact)
  const waForm = document.getElementById("wa-inquiry-form");
  if (waForm) {
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("form-submit-btn");
    const submitLabel = document.getElementById("form-submit-label") || submitBtn;
    const nameEl = document.getElementById("f-name");
    const orgEl = document.getElementById("f-org");
    const topicEl = document.getElementById("f-topic");
    const msgEl = document.getElementById("f-msg");
    const requiredFields = [nameEl, topicEl, msgEl].filter(Boolean);

    requiredFields.forEach((field) => {
      const clearErr = () => {
        if ((field.value || "").trim()) {
          field.removeAttribute("aria-invalid");
          field.removeAttribute("aria-describedby");
        }
      };
      field.addEventListener("input", clearErr);
      field.addEventListener("change", clearErr);
    });

    waForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = getMergedDict(currentLang);
      const name = (nameEl.value || "").trim();
      const org = (orgEl.value || "").trim();
      const topic = topicEl.value ? topicEl.selectedOptions[0].textContent.trim() : "";
      const msg = (msgEl.value || "").trim();

      const invalid = [];
      requiredFields.forEach((field) => {
        const empty = !(field.value || "").trim();
        if (empty) {
          field.setAttribute("aria-invalid", "true");
          field.setAttribute("aria-describedby", "form-status");
          invalid.push(field);
        } else {
          field.removeAttribute("aria-invalid");
          field.removeAttribute("aria-describedby");
        }
      });

      if (invalid.length > 0) {
        statusBox.hidden = false;
        statusBox.setAttribute("data-state", "error");
        statusBox.textContent = dict.formErr;
        invalid[0].focus();
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = dict.formPreparing;
      const lines = [
        currentLang === "en" ? "Hello GEGAZ Karting, inquiry via website:" : "Halo GEGAZ Karting, inquiry dari website:",
        (currentLang === "en" ? "Name: " : "Nama: ") + name,
        org ? ((currentLang === "en" ? "City / Company: " : "Kota / Perusahaan: ") + org) : "",
        (currentLang === "en" ? "Topic: " : "Kebutuhan: ") + topic,
        (currentLang === "en" ? "Details: " : "Detail: ") + msg
      ].filter(Boolean);

      const url = WA_BASE + encodeURIComponent(lines.join("\n"));
      statusBox.hidden = false;
      statusBox.setAttribute("data-state", "success");
      statusBox.textContent = dict.formSuccess;
      submitBtn.disabled = false;
      submitLabel.textContent = dict.formSubmit;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  initInteractiveGarage();
  initPageShutter();

  // Apply initial theme & language
  applyTheme(currentTheme, false);
  let savedLang = "id";
  try {
    const stored = localStorage.getItem("gegaz-lang");
    if (stored === "en" || stored === "id") savedLang = stored;
  } catch {}
  if (savedLang === "en") {
    applyLang("en", false);
  } else {
    currentLang = "id";
    renderGarageCopy(activeGarageIndex);
    updateEstimate();
    updateThemeButtonLabel();
  }

  initPreloader();
  requestAnimationFrame(setupReel);

  // Preload below-the-fold images ahead of viewport arrival
  let preloadStarted = false;
  function startImagePreloader() {
    if (preloadStarted || !("IntersectionObserver" in window)) return;
    preloadStarted = true;
    const targets = document.querySelectorAll(
      "[data-build-story], [data-garage], [data-pullback-showcase], [data-reel-root], .turnkey-media-editorial, .archive-grid-4, .split-media, .shipping-bento, .roster"
    );
    if (!targets.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll('img[loading="lazy"]').forEach((img) => {
          img.loading = "eager";
          if (img.complete && img.naturalWidth > 0) img.decode?.().catch(() => {});
        });
        io.unobserve(entry.target);
      });
    }, { rootMargin: "900px 0px" });
    targets.forEach((el) => io.observe(el));
  }

  let motionBooted = false;
  function bootMotion() {
    startImagePreloader();
    if (motionBooted) return;
    motionBooted = true;
    import("./motion.js").then(({ startMotion }) => startMotion()).catch(() => {});
  }
  requestAnimationFrame(bootMotion);
})();
