(function () {
  var config = window.SC_CONFIG;
  var dict = window.SC_I18N;
  var lang = "th";
  var requested = new URLSearchParams(location.search).get("lang");
  if (requested === "en" || requested === "jp" || requested === "th") lang = requested;
  var galleryCat = "room";
  var lightboxIndex = 0;
  var visiblePhotos = [];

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
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    document.getElementById("brandName").textContent = config.name[lang];
    document.title = config.seo.title[lang];
    setMeta("description", config.seo.description[lang]);
    setMeta("og:title", config.seo.title[lang], true);
    setMeta("og:description", config.seo.description[lang], true);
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

  function bindContact() {
    document.querySelectorAll(".js-line").forEach(function (el) {
      el.setAttribute("href", config.contact.lineUrl);
    });
    document.querySelectorAll(".js-tel").forEach(function (el) {
      el.setAttribute("href", "tel:" + config.contact.phoneTel);
    });
    document.getElementById("placeholderWarn").hidden = !isPlaceholderContact();
    document.getElementById("contactPhone").textContent =
      config.contact.phoneDisplay + " · LINE " + config.contact.lineId;
    var emailLink = document.getElementById("contactEmail");
    emailLink.textContent = config.contact.email;
    emailLink.setAttribute("href", "mailto:" + config.contact.email);
    document.getElementById("footerText").textContent =
      config.name[lang] + " · " + config.address[lang];
  }

  function renderGallery() {
    visiblePhotos = config.gallery.filter(function (item) {
      return item.category === galleryCat;
    });
    var grid = document.getElementById("galleryGrid");
    grid.innerHTML = "";
    visiblePhotos.forEach(function (item, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      var img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt[lang];
      img.loading = "lazy";
      img.width = 1152;
      img.height = 864;
      btn.appendChild(img);
      btn.addEventListener("click", function () {
        openLightbox(index);
      });
      grid.appendChild(btn);
    });
  }

  function openLightbox(index) {
    lightboxIndex = index;
    var box = document.getElementById("lightbox");
    var photo = visiblePhotos[lightboxIndex];
    document.getElementById("lbImage").src = photo.src;
    document.getElementById("lbImage").alt = photo.alt[lang];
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
      typeof config.pricing.depositAmount === "number"
        ? money(config.pricing.depositAmount) + " " + (lang === "en" ? "THB" : lang === "jp" ? "バーツ" : "บาท")
        : t("inquire");
    var html = "";
    html += stat(t("roomType"), t("studio"));
    html += stat(t("yearly"), t("yearlyRange"));
    html += stat(t("shortTerm"), t("month1") + " " + money(config.pricing.shortTerm[1]) + " · " + t("month3") + " " + money(config.pricing.shortTerm[3]) + " · " + t("month6") + " " + money(config.pricing.shortTerm[6]));
    html += stat(t("advance"), t("advanceValue"));
    html += stat(t("deposit"), depositText);
    html += stat(t("electric"), config.pricing.electricPerUnit + " " + t("unit"));
    html += stat(t("water"), config.pricing.waterPerUnit + " " + t("unit"));
    html += stat(t("internet"), t("wifiFree"));
    document.getElementById("priceGrid").innerHTML = html;

    document.getElementById("amenityList").innerHTML = config.amenities
      .filter(function (item) {
        return item.enabled;
      })
      .map(function (item) {
        return '<span class="chip">' + dict[lang].amenity[item.id] + "</span>";
      })
      .join("");

    var nearHtml = config.nearby
      .map(function (place) {
        return (
          '<div class="stat"><b>' +
          place.name[lang] +
          "</b>" +
          place.distanceLabel[lang] +
          "<br>" +
          place.time[lang] +
          "</div>"
        );
      })
      .join("");
    document.getElementById("nearList").innerHTML = nearHtml;
    document.getElementById("travelList").innerHTML = nearHtml;
  }

  function stat(label, value) {
    return '<div class="stat"><span>' + label + "</span><b>" + value + "</b></div>";
  }

  function fillLevels() {
    var select = document.getElementById("levelSelect");
    var current = select.value;
    select.innerHTML = window.SC_CALC.enabledLevels(config)
      .map(function (level) {
        return '<option value="' + level.id + '">' + level.name[lang] + "</option>";
      })
      .join("");
    if (current) select.value = current;
  }

  function currentQuote() {
    return window.SC_CALC.quote(
      config,
      document.getElementById("levelSelect").value,
      Number(document.getElementById("contractSelect").value)
    );
  }

  function renderCalc() {
    var q = currentQuote();
    var depositText = q.deposit == null ? t("inquire") : money(q.deposit);
    var totalText = q.total == null ? money(q.advance) + " + " + t("inquire") : money(q.total);
    var html = "";
    html += stat(t("monthlyRent"), money(q.rent));
    html += stat(t("advancePay"), money(q.advance));
    html += stat(t("deposit"), depositText);
    html += '<div class="total"><span>' + t("estimateTotal") + "</span><b>" + totalText + "</b></div>";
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
    return lines.join("\n");
  }

  function renderFaq() {
    document.getElementById("faqList").innerHTML = config.faq
      .map(function (item) {
        return "<details><summary>" + item.q[lang] + "</summary><p>" + item.a[lang] + "</p></details>";
      })
      .join("");
  }

  function renderMap() {
    document.getElementById("addressText").textContent = config.address[lang];
    document.getElementById("mapFrame").src = config.maps.embedUrl;
    document.getElementById("mapsLink").href = config.maps.directionsUrl;
  }

  function renderAll() {
    applyI18n();
    applySeo();
    bindContact();
    renderGallery();
    renderPrice();
    fillLevels();
    renderCalc();
    renderFaq();
    renderMap();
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

  document.querySelectorAll(".tabs [data-cat]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      galleryCat = btn.getAttribute("data-cat");
      document.querySelectorAll(".tabs [data-cat]").forEach(function (tab) {
        tab.setAttribute("aria-selected", tab === btn ? "true" : "false");
      });
      renderGallery();
    });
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
  document.addEventListener("keydown", function (event) {
    if (!document.getElementById("lightbox").classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  document.getElementById("sendLine").addEventListener("click", function () {
    var text = lineSummary();
    var status = document.getElementById("copyStatus");
    var openLine = function () {
      window.open(config.contact.lineUrl, "_blank", "noopener");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          status.hidden = false;
          status.textContent = t("copied");
          openLine();
        },
        function () {
          status.hidden = false;
          status.textContent = t("copyFail");
          openLine();
        }
      );
    } else {
      status.hidden = false;
      status.textContent = t("copyFail");
      openLine();
    }
  });

  renderAll();
})();
