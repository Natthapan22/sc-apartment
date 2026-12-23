(function () {
  var config = window.SC_CONFIG;
  var dict = window.SC_I18N;
  var lang = "th";
  var requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "jp" || requested === "th") lang = requested;
  var themeSaved = null;
  try {
    themeSaved = localStorage.getItem("sc-theme");
  } catch (e) {}
  var galleryCat = "room";
  var galleryExpanded = false;
  var nearbyCat = "shop";
  var planZone = "sleep";
  var viewTime = "";
  var lightboxIndex = 0;
  var visiblePhotos = [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lastQuote = { rent: 0, advance: 0, total: 0 };
  var touchX = 0;
  var videoReady = false;

  var amenityIcons = {
    wifi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5c4-4 10-4 14 0"/><path d="M8 15.5c2.4-2.3 5.6-2.3 8 0"/><circle cx="12" cy="18.5" r="1"/></svg>',
    parking: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 16V8h4a3 3 0 0 1 0 6H9"/></svg>',
    motoParking: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="17.5" cy="16.5" r="2.5"/><path d="M9 16.5h5l2-5h3M8 11.5h4l-2 5"/></svg>',
    lift: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M12 8v8M9.5 10.5 12 8l2.5 2.5M9.5 13.5 12 16l2.5-2.5"/></svg>',
    cctv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10h11l5-3v10l-5-3H4z"/><path d="M7 14v4h5"/></svg>',
    security: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v6c0 4.5 3 7.2 7 8.5 4-1.3 7-4 7-8.5V6z"/></svg>',
    keycard: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 12h5"/></svg>',
    fingerprint: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 11v3a4 4 0 0 1-4 4"/><path d="M8 11a4 4 0 0 1 8 0v2"/><path d="M6 12a6 6 0 0 1 12 0"/><path d="M12 17v2"/></svg>',
  };

  function t(key) {
    return dict[lang][key];
  }

  function money(n) {
    return Number(n).toLocaleString(lang === "en" ? "en-US" : lang === "jp" ? "ja-JP" : "th-TH");
  }

  function isPlaceholderContact() {
    return /X/i.test(config.contact.phoneTel) || /YOUR_LINE_ID/.test(config.contact.lineUrl);
  }

  function applyI18n() {
    document.documentElement.lang = dict[lang].htmlLang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[lang][key]) el.textContent = dict[lang][key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[lang][key]) el.setAttribute("placeholder", dict[lang][key]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[lang][key]) el.setAttribute("aria-label", dict[lang][key]);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    document.getElementById("brandName").textContent = config.name[lang];
    document.title = config.seo.title[lang];
    setMeta("description", config.seo.description[lang]);
    setMeta("og:title", config.seo.title[lang], true);
    setMeta("og:description", config.seo.description[lang], true);
    applyTheme(currentTheme(), false);
    moveLangPill();
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", t(theme === "dark" ? "themeToLight" : "themeToDark"));
    }
    setMeta("theme-color", theme === "dark" ? "#141210" : "#f7f4ee");
    if (persist) {
      try {
        localStorage.setItem("sc-theme", theme);
      } catch (e) {}
      themeSaved = theme;
    }
  }

  function setMeta(name, content, isProp) {
    var sel = isProp ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]';
    var el = document.querySelector(sel);
    if (el) el.setAttribute("content", content);
  }

  function absUrl(path) {
    return config.seo.siteUrl.replace(/\/?$/, "/") + path.replace(/^\//, "");
  }

  function applySeo() {
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", config.seo.siteUrl);
    setMeta("og:url", config.seo.siteUrl, true);
    setMeta("og:image", absUrl(config.seo.ogImage), true);
    var ld = {
      "@context": "https://schema.org",
      "@type": ["ApartmentComplex", "LocalBusiness"],
      name: config.name.th,
      alternateName: [config.name.en, "SC Apartment Sriracha", "เอสซี อพาร์ทเม้นท์"],
      description: config.seo.description.th,
      url: config.seo.siteUrl,
      image: absUrl(config.seo.ogImage),
      telephone: config.contact.phoneDisplay,
      email: config.contact.email,
      sameAs: [config.contact.facebookUrl],
      address: {
        "@type": "PostalAddress",
        streetAddress: config.address.streetAddress,
        addressLocality: config.address.addressLocality,
        addressRegion: config.address.addressRegion,
        postalCode: config.address.postalCode,
        addressCountry: config.address.addressCountry,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: config.geo.lat,
        longitude: config.geo.lng,
      },
      amenityFeature: config.amenities
        .filter(function (item) {
          return item.enabled;
        })
        .map(function (item) {
          return {
            "@type": "LocationFeatureSpecification",
            name: dict.th.amenity[item.id],
            value: true,
          };
        }),
    };
    document.getElementById("jsonld").textContent = JSON.stringify(ld);
  }

  function fillAskNote() {
    var el = document.getElementById("calcAsk");
    if (!el) return;
    el.textContent = "";
    el.appendChild(document.createTextNode(t("askBefore")));
    var tel = document.createElement("a");
    tel.className = "js-tel";
    tel.href = "tel:" + config.contact.phoneTel;
    tel.textContent = config.contact.phoneDisplay;
    el.appendChild(tel);
    el.appendChild(document.createTextNode(t("askMid")));
    var line = document.createElement("a");
    line.className = "js-line";
    line.href = config.contact.lineUrl;
    line.target = "_blank";
    line.rel = "noopener";
    line.textContent = config.contact.lineId;
    el.appendChild(line);
  }

  function bindContact() {
    document.querySelectorAll(".js-line").forEach(function (el) {
      el.setAttribute("href", config.contact.lineUrl);
    });
    document.querySelectorAll(".js-tel").forEach(function (el) {
      el.setAttribute("href", "tel:" + config.contact.phoneTel);
    });
    document.querySelectorAll(".js-facebook").forEach(function (el) {
      el.setAttribute("href", config.contact.facebookUrl);
    });
    document.getElementById("placeholderWarn").hidden = !isPlaceholderContact();
    document.getElementById("contactPhone").textContent = config.contact.phoneDisplay;
    document.getElementById("contactLineId").textContent = config.contact.lineId;
    document.getElementById("contactMaps").setAttribute("href", config.maps.directionsUrl);
    document.getElementById("contactFacebook").setAttribute("href", config.contact.facebookUrl);
    document.getElementById("contactFacebookName").textContent = config.contact.facebookName;
    var emailLink = document.getElementById("contactEmail");
    emailLink.textContent = config.contact.email;
    emailLink.setAttribute("href", "mailto:" + config.contact.email);
    document.getElementById("footerText").textContent =
      config.name[lang] + " · " + config.address[lang];
    fillAskNote();
    var rooms = config.gallery.filter(function (item) {
      return item.category === "room";
    });
    if (rooms[0]) {
      document.getElementById("heroPhoto").alt = rooms[0].alt[lang];
    }
  }

  function renderGallery() {
    visiblePhotos = config.gallery.filter(function (item) {
      return item.category === galleryCat;
    });
    var shown = galleryExpanded ? visiblePhotos : visiblePhotos.slice(0, 6);
    var grid = document.getElementById("galleryGrid");
    grid.innerHTML = "";
    shown.forEach(function (item, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      if (index === 0) btn.className = "is-feature";
      var img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt[lang];
      img.loading = index === 0 ? "eager" : "lazy";
      img.width = 1152;
      img.height = 864;
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLightbox(index);
      });
      grid.appendChild(btn);
    });
    var more = document.getElementById("galleryMore");
    if (visiblePhotos.length > 6 && !galleryExpanded) {
      more.hidden = false;
      more.textContent = t("galleryMore").replace("{n}", String(visiblePhotos.length));
    } else {
      more.hidden = true;
    }
    moveTabPill();
  }

  function openLightbox(index) {
    lightboxIndex = index;
    var box = document.getElementById("lightbox");
    var photo = visiblePhotos[lightboxIndex];
    document.getElementById("lbImage").src = photo.src;
    document.getElementById("lbImage").alt = photo.alt[lang];
    document.getElementById("lbCount").textContent =
      lightboxIndex + 1 + " / " + visiblePhotos.length;
    box.hidden = false;
    box.classList.add("open");
    document.body.classList.add("lb-open");
  }

  function closeLightbox() {
    var box = document.getElementById("lightbox");
    box.classList.remove("open");
    box.hidden = true;
    document.body.classList.remove("lb-open");
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + visiblePhotos.length) % visiblePhotos.length;
    openLightbox(lightboxIndex);
  }

  function renderPrice() {
    var depositText =
      Number(config.pricing.depositMonths) > 0
        ? t("depositValue")
        : typeof config.pricing.depositAmount === "number"
          ? money(config.pricing.depositAmount) + " " + (lang === "en" ? "THB" : lang === "jp" ? "バーツ" : "บาท")
          : t("inquire");
    var html = "";
    html += stat(t("roomType"), t("studio"));
    html += stat(t("yearly"), t("yearlyRange"));
    html += stat(
      t("shortTerm"),
      t("month1") + " " + money(config.pricing.shortTerm[1]) + "<br>" + t("month3") + " " + money(config.pricing.shortTerm[3]) + "<br>" + t("month6") + " " + money(config.pricing.shortTerm[6]),
      true
    );
    html += stat(t("advance"), t("advanceValue"));
    html += stat(t("deposit"), depositText);
    html += stat(t("electric"), config.pricing.electricPerUnit + " " + t("unit"));
    html += stat(t("water"), config.pricing.waterPerUnit + " " + t("unit"));
    html += stat(t("internet"), t("wifiFree"));
    document.getElementById("priceGrid").innerHTML = html;

    renderNearby();

    document.getElementById("amenityList").innerHTML = config.amenities
      .filter(function (item) {
        return item.enabled;
      })
      .map(function (item) {
        return (
          '<div class="amenity">' +
          (amenityIcons[item.id] || "") +
          "<span>" +
          dict[lang].amenity[item.id] +
          "</span></div>"
        );
      })
      .join("");

    document.getElementById("travelList").innerHTML = nearbyHtml(config.nearby);
  }

  function nearbyHtml(places) {
    return places
      .map(function (place) {
        return (
          '<article class="near-item"><header><b>' +
          place.name[lang] +
          '</b><span class="dist">' +
          place.distanceLabel[lang] +
          '</span></header><p class="note">' +
          place.time[lang] +
          "</p></article>"
        );
      })
      .join("");
  }

  function renderNearby() {
    var places =
      nearbyCat === "commute"
        ? config.nearby
        : config.nearby.filter(function (place) {
            return place.category === nearbyCat;
          });
    document.getElementById("nearList").innerHTML = nearbyHtml(places);
    document.querySelectorAll("#nearTabs [data-near]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-near") === nearbyCat ? "true" : "false");
    });
  }

  function stat(label, value, short) {
    return (
      '<div class="stat' +
      (short ? " is-short" : "") +
      '"><span>' +
      label +
      "</span><b>" +
      value +
      "</b></div>"
    );
  }

  function fillLevels() {
    var select = document.getElementById("levelSelect");
    var current = select.value;
    var levels = window.SC_CALC.enabledLevels(config);
    select.innerHTML = levels
      .map(function (level) {
        return '<option value="' + level.id + '">' + level.name[lang] + "</option>";
      })
      .join("");
    if (current) select.value = current;
    if (!select.value && levels[0]) select.value = levels[0].id;
    var months = Number(document.getElementById("contractSelect").value) || 1;
    document.getElementById("levelPills").innerHTML = levels
      .map(function (level) {
        var rent = window.SC_CALC.quote(config, level.id, months).rent;
        return (
          '<button type="button" data-level="' +
          level.id +
          '" aria-pressed="' +
          (select.value === level.id ? "true" : "false") +
          '">' +
          level.name[lang] +
          " · " +
          money(rent) +
          "</button>"
        );
      })
      .join("");
  }

  function syncContractPills() {
    var value = document.getElementById("contractSelect").value;
    document.querySelectorAll("#contractPills [data-contract]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-contract") === value ? "true" : "false");
    });
  }

  function currentQuote() {
    return window.SC_CALC.quote(
      config,
      document.getElementById("levelSelect").value,
      Number(document.getElementById("contractSelect").value)
    );
  }

  function animateNumber(el, from, to) {
    if (!el) return;
    if (reduceMotion || from === to) {
      el.textContent = money(to);
      return;
    }
    var start = performance.now();
    var dur = 420;
    function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = money(Math.round(from + (to - from) * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderCalc() {
    var q = currentQuote();
    var depositText = q.deposit == null ? t("inquire") : money(q.deposit);
    var html = "";
    html += '<div class="stat"><span>' + t("monthlyRent") + '</span><b class="num" id="calcRent">' + money(q.rent) + "</b></div>";
    html += '<div class="stat"><span>' + t("advancePay") + '</span><b class="num" id="calcAdvance">' + money(q.advance) + "</b></div>";
    html += stat(t("deposit"), depositText);
    html +=
      '<div class="total"><span>' +
      t("estimateTotal") +
      '</span><b id="calcTotal">' +
      (q.total == null ? money(q.advance) + " + " + t("inquire") : money(q.total)) +
      "</b></div>";
    html +=
      '<p class="note">' +
      t("electric") +
      " " +
      q.electricPerUnit +
      " " +
      t("unit") +
      " · " +
      t("water") +
      " " +
      q.waterPerUnit +
      " " +
      t("unit") +
      " · " +
      t("wifiFree") +
      "</p>";
    html += '<p class="note">' + t("utilitiesNote") + "</p>";
    if (q.deposit == null) html += '<p class="note">' + t("depositPending") + "</p>";
    if (q.yearlyNote) html += '<p class="note">' + t("yearlyStartNote") + "</p>";
    document.getElementById("calcResult").innerHTML = html;
    if (lastQuote.rent) {
      animateNumber(document.getElementById("calcRent"), lastQuote.rent, q.rent);
      animateNumber(document.getElementById("calcAdvance"), lastQuote.advance, q.advance);
      if (q.total != null) animateNumber(document.getElementById("calcTotal"), lastQuote.total, q.total);
    }
    lastQuote = { rent: q.rent, advance: q.advance, total: q.total == null ? q.advance : q.total };
    syncContractPills();
  }

  function lineSummary() {
    var q = currentQuote();
    var contractLabel =
      q.contractMonths === 12 ? t("yearContract") : t("month" + q.contractMonths);
    var lines = [
      t("lineMsgIntro"),
      t("lineMsgContract") + ": " + contractLabel,
      t("lineMsgRoom") + ": " + q.level.name[lang],
      t("lineMsgRent") + ": " + money(q.rent),
      t("lineMsgAdvance") + ": " + money(q.advance),
      t("lineMsgDeposit") + ": " + (q.deposit == null ? t("inquire") : money(q.deposit)),
      t("lineMsgTotal") + ": " + (q.total == null ? money(q.advance) + " + " + t("inquire") : money(q.total)),
      t("lineMsgUtil"),
    ];
    var month = document.getElementById("moveInMonth").value;
    if (month) lines.push(t("lineMsgMoveIn") + ": " + month);
    if (viewTime) {
      var viewLabel =
        viewTime === "morning" ? t("viewMorning") : viewTime === "afternoon" ? t("viewAfternoon") : t("viewEvening");
      lines.push(t("lineMsgView") + ": " + viewLabel);
    }
    lines.push(t("lineMsgViewAsk"));
    return lines.join("\n");
  }

  function safeHttpUrl(value) {
    var raw = String(value || "").trim();
    if (!raw) return "";
    try {
      var url = new URL(raw, location.href);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
    } catch (err) {}
    return "";
  }

  function youtubeId(url) {
    var match = String(url).match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    return match ? match[1] : "";
  }

  function renderVideoTour() {
    var box = document.getElementById("videoTour");
    var url = safeHttpUrl(config.videoTourUrl);
    box.hidden = !url;
    if (!url) {
      document.getElementById("videoFrame").hidden = true;
      document.getElementById("videoFrame").innerHTML = "";
      videoReady = false;
    }
  }

  function playVideoTour() {
    var url = safeHttpUrl(config.videoTourUrl);
    var frame = document.getElementById("videoFrame");
    if (!url) return;
    if (!videoReady) {
      var yt = youtubeId(url);
      if (yt) {
        frame.innerHTML =
          '<iframe src="https://www.youtube-nocookie.com/embed/' +
          yt +
          '?autoplay=1" title="' +
          t("videoTour") +
          '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
      } else {
        frame.innerHTML = '<video controls playsinline preload="none" src="' + url + '"></video>';
        frame.querySelector("video").play();
      }
      videoReady = true;
    }
    frame.hidden = false;
  }

  function selectPlanZone(zone) {
    planZone = zone;
    document.querySelectorAll("#floorPlan .plan-zone").forEach(function (el) {
      var on = el.getAttribute("data-zone") === zone;
      el.classList.toggle("is-on", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var titles = { sleep: "zoneSleep", desk: "zoneDesk", bath: "zoneBath", balcony: "zoneBalcony" };
    var texts = {
      sleep: "zoneSleepText",
      desk: "zoneDeskText",
      bath: "zoneBathText",
      balcony: "zoneBalconyText",
    };
    document.getElementById("planDetailTitle").textContent = t(titles[zone] || "zoneSleep");
    document.getElementById("planDetailText").textContent = t(texts[zone] || "zoneSleepText");
  }

  function renderReviews() {
    var link = document.getElementById("reviewsLink");
    var url = safeHttpUrl(config.googleMapsReviewsUrl);
    if (!url) {
      link.hidden = true;
      link.removeAttribute("href");
      return;
    }
    link.hidden = false;
    link.href = url;
  }

  function renderFaq() {
    document.getElementById("faqList").innerHTML = config.faq
      .map(function (item) {
        return (
          "<details><summary>" +
          item.q[lang] +
          '</summary><div class="faq-body"><p>' +
          item.a[lang] +
          "</p></div></details>"
        );
      })
      .join("");
  }

  function renderMap() {
    document.getElementById("addressText").textContent = config.address[lang];
    document.getElementById("mapFrame").src = config.maps.embedUrl;
    document.getElementById("mapsLink").href = config.maps.directionsUrl;
    renderReviews();
  }

  function moveLangPill() {
    var order = { th: 0, en: 1, jp: 2 };
    document.getElementById("langPill").style.transform = "translateX(" + order[lang] * 44 + "px)";
  }

  function moveTabPill() {
    var selected = document.querySelector('.tabs [aria-selected="true"]');
    var pill = document.getElementById("tabPill");
    if (!selected || !pill) return;
    pill.style.width = selected.offsetWidth + "px";
    pill.style.transform = "translateX(" + (selected.offsetLeft - 4) + "px)";
  }

  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? (window.scrollY / max) * 100 : 0;
    document.getElementById("scrollProgress").style.width = p + "%";
  }

  function updateSpy() {
    var ids = ["gallery", "plan", "price", "map", "faq"];
    var current = "";
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 140) current = id;
    });
    document.querySelectorAll(".nav [data-spy]").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-spy") === current);
    });
  }

  function setFloatBar(show) {
    document.querySelectorAll(".sticky-bar, .fab").forEach(function (el) {
      el.classList.toggle("is-shown", show);
    });
  }

  function setupFloatBar() {
    var heroCta = document.querySelector(".hero-actions");
    if (!heroCta || !("IntersectionObserver" in window)) {
      setFloatBar(true);
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          setFloatBar(!entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    io.observe(heroCta);
  }

  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.16 }
    );
    nodes.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 40, 160) + "ms";
      io.observe(el);
    });
  }

  function renderAll() {
    applyI18n();
    applySeo();
    bindContact();
    renderGallery();
    renderVideoTour();
    renderPrice();
    fillLevels();
    renderCalc();
    renderFaq();
    renderMap();
    selectPlanZone(planZone);
    document.querySelectorAll("#viewTimePills [data-view]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-view") === viewTime ? "true" : "false");
    });
    document.getElementById("lbClose").setAttribute("aria-label", t("close"));
    document.getElementById("lbPrev").setAttribute("aria-label", t("prev"));
    document.getElementById("lbNext").setAttribute("aria-label", t("next"));
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      lang = btn.getAttribute("data-lang");
      renderAll();
    });
  });

  document.getElementById("themeToggle").addEventListener("click", function () {
    applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (ev) {
      if (themeSaved === "light" || themeSaved === "dark") return;
      applyTheme(ev.matches ? "dark" : "light", false);
    });
  }

  document.querySelectorAll(".tabs [data-cat]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      galleryCat = btn.getAttribute("data-cat");
      galleryExpanded = false;
      document.querySelectorAll(".tabs [data-cat]").forEach(function (tab) {
        tab.setAttribute("aria-selected", tab === btn ? "true" : "false");
      });
      renderGallery();
    });
  });

  document.getElementById("galleryMore").addEventListener("click", function () {
    galleryExpanded = true;
    renderGallery();
  });

  document.getElementById("contractPills").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-contract]");
    if (!btn) return;
    document.getElementById("contractSelect").value = btn.getAttribute("data-contract");
    fillLevels();
    renderCalc();
  });
  document.getElementById("nearTabs").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-near]");
    if (!btn) return;
    nearbyCat = btn.getAttribute("data-near");
    renderNearby();
  });
  document.getElementById("viewTimePills").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-view]");
    if (!btn) return;
    var next = btn.getAttribute("data-view");
    viewTime = viewTime === next ? "" : next;
    document.querySelectorAll("#viewTimePills [data-view]").forEach(function (item) {
      item.setAttribute("aria-pressed", item.getAttribute("data-view") === viewTime ? "true" : "false");
    });
  });
  document.getElementById("videoTourBtn").addEventListener("click", playVideoTour);
  document.getElementById("floorPlan").addEventListener("click", function (event) {
    var zone = event.target.closest(".plan-zone");
    if (zone) selectPlanZone(zone.getAttribute("data-zone"));
  });
  document.getElementById("floorPlan").addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    var zone = event.target.closest(".plan-zone");
    if (!zone) return;
    event.preventDefault();
    selectPlanZone(zone.getAttribute("data-zone"));
  });

  document.getElementById("levelPills").addEventListener("click", function (event) {
    var btn = event.target.closest("[data-level]");
    if (!btn) return;
    document.getElementById("levelSelect").value = btn.getAttribute("data-level");
    fillLevels();
    renderCalc();
  });

  document.getElementById("contractSelect").addEventListener("change", renderCalc);
  document.getElementById("levelSelect").addEventListener("change", renderCalc);
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () {
    stepLightbox(-1);
  });
  document.getElementById("lbNext").addEventListener("click", function () {
    stepLightbox(1);
  });
  document.getElementById("lightbox").addEventListener("click", function (event) {
    if (event.target.id === "lightbox") closeLightbox();
  });
  document.getElementById("lightbox").addEventListener(
    "touchstart",
    function (event) {
      touchX = event.changedTouches[0].clientX;
    },
    { passive: true }
  );
  document.getElementById("lightbox").addEventListener(
    "touchend",
    function (event) {
      var dx = event.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) < 40) return;
      stepLightbox(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );
  document.addEventListener("keydown", function (event) {
    if (!document.getElementById("lightbox").classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  function showContactToast(msg) {
    var status = document.getElementById("contactToast");
    status.hidden = false;
    status.textContent = msg;
    clearTimeout(showContactToast.tid);
    showContactToast.tid = setTimeout(function () {
      status.hidden = true;
    }, 2600);
  }

  document.getElementById("copyEmail").addEventListener("click", function () {
    var email = config.contact.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          showContactToast(t("contactCopied"));
        },
        function () {
          showContactToast(email);
        }
      );
    } else {
      showContactToast(email);
    }
  });

  document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("contactName").value.trim();
    var from = document.getElementById("contactFrom").value.trim();
    var subject = document.getElementById("contactSubject").value.trim() || t("contactMailSubject");
    var message = document.getElementById("contactMessage").value.trim();
    if (!message) {
      showContactToast(t("contactNeedMessage"));
      document.getElementById("contactMessage").focus();
      return;
    }
    var body = [];
    if (name) body.push(t("contactMailName") + ": " + name);
    if (from) body.push(t("contactMailFrom") + ": " + from);
    if (body.length) body.push("");
    body.push(message);
    var gmail =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(config.contact.email) +
      "&su=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body.join("\n"));
    window.open(gmail, "_blank", "noopener");
  });

  document.getElementById("sendLine").addEventListener("click", function () {
    var text = lineSummary();
    var status = document.getElementById("copyStatus");
    var lineHref =
      "https://line.me/R/oaMessage/" + config.contact.lineId + "/?" + encodeURIComponent(text);
    var openLine = function () {
      window.open(lineHref, "_blank", "noopener");
    };
    function showToast(msg) {
      status.hidden = false;
      status.textContent = msg;
      clearTimeout(showToast.tid);
      showToast.tid = setTimeout(function () {
        status.hidden = true;
      }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(t("copied"));
          openLine();
        },
        function () {
          showToast(t("copyFail"));
          openLine();
        }
      );
    } else {
      showToast(t("copyFail"));
      openLine();
    }
  });

  window.addEventListener("scroll", function () {
    updateProgress();
    updateSpy();
  }, { passive: true });
  window.addEventListener("resize", moveTabPill);

  renderAll();
  setupReveal();
  setupFloatBar();
  updateProgress();
  updateSpy();
})();
