/* BKH Jerky · Concept A: Bold & Bright */
(function () {
  "use strict";

  /* ---------- Product data (prices from the current store) ---------- */
  var PRICES = {
    beef: [["1/4 lb", 11.95], ["1/2 lb", 19.95], ["1 lb", 37.95]],
    pork: [["1/4 lb", 11.95], ["1/2 lb", 18.95], ["1 lb", 36.95]]
  };
  var FLAVOURS = [
    { key: "original", name: "Original", tag: "The classic", heat: 0, note: "Sweet, savoury and smoky from the grill. The one that started it all." },
    { key: "spicy", name: "Spicy", tag: "Brings the heat", heat: 3, note: "The same sticky-sweet glaze with a proper chili kick." },
    { key: "curry", name: "Curry", tag: "Fan favourite", heat: 1, note: "Warm curry spice layered over the classic sweet glaze." }
  ];

  var grid = document.querySelector("[data-flavours]");
  var toggle = document.querySelector(".toggle");
  var cartCount = document.querySelector("[data-cart-count]");
  var toastEl = document.querySelector("[data-toast]");
  var meat = "beef";
  var cart = 0;

  function money(n) { return "$" + n.toFixed(2); }

  function card(f) {
    var sizes = PRICES[meat];
    var heat = "";
    for (var i = 0; i < 3; i++) heat += '<i class="' + (i < f.heat ? "on" : "") + '"></i>';
    var meatName = meat === "beef" ? "Beef" : "Pork";
    return (
      '<article class="fcard fcard--' + f.key + '" data-reveal>' +
        '<span class="fcard__tag">' + f.tag + "</span>" +
        '<span class="fcard__heat" title="Heat level ' + f.heat + ' of 3">' + heat + "</span>" +
        '<div class="fcard__media"><img src="../assets/img/pack-' + meat + "-" + f.key + '.webp" alt="BKH ' + meatName + " jerky, " + f.name + '" width="900" height="1250" loading="lazy"></div>' +
        "<h3>" + meatName + "<br>" + f.name + "</h3>" +
        "<p>" + f.note + "</p>" +
        '<div class="sizes" role="group" aria-label="Size">' +
          sizes.map(function (s, i) { return '<button type="button" class="' + (i === 0 ? "is-on" : "") + '" data-price="' + s[1] + '">' + s[0] + "</button>"; }).join("") +
        "</div>" +
        '<div class="fcard__buy"><span class="fcard__price" data-price-out>' + money(sizes[0][1]) + '</span><button class="btn btn--sm" type="button" data-add>Add to cart</button></div>' +
      "</article>"
    );
  }

  function render() {
    grid.innerHTML = FLAVOURS.map(card).join("");
    if (window.gsap) {
      gsap.fromTo(grid.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .08, ease: "back.out(1.4)" });
    }
  }

  grid.addEventListener("click", function (e) {
    var size = e.target.closest(".sizes button");
    if (size) {
      var c = size.closest(".fcard");
      c.querySelectorAll(".sizes button").forEach(function (b) { b.classList.toggle("is-on", b === size); });
      c.querySelector("[data-price-out]").textContent = money(parseFloat(size.dataset.price));
      return;
    }
    var add = e.target.closest("[data-add]");
    if (add) {
      cart++;
      cartCount.textContent = cart;
      cartCount.classList.remove("bump"); void cartCount.offsetWidth; cartCount.classList.add("bump");
      var c2 = add.closest(".fcard");
      toast("Added " + c2.querySelector("h3").textContent.replace(/\s+/, " ") + ". (Mockup: no real cart)");
    }
  });

  toggle.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-meat]");
    if (!b || b.dataset.meat === meat) return;
    meat = b.dataset.meat;
    toggle.classList.toggle("is-pork", meat === "pork");
    toggle.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
    render();
  });

  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2600);
  }

  render();

  /* ---------- Header + mobile menu ---------- */
  var header = document.querySelector(".header");
  var nav = document.querySelector(".nav");
  var burger = document.querySelector("[data-burger]");
  burger.addEventListener("click", function () {
    var open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) { nav.classList.remove("is-open"); header.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); }
  });
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Motion ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    var lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -90 }); }
      });
    });
  }

  // Hero entrance
  gsap.from("[data-hero]", { y: 50, opacity: 0, duration: .9, stagger: .1, ease: "power3.out", delay: .1 });
  gsap.from(".hero__pack--front", { y: 120, rotate: -20, opacity: 0, duration: 1.1, ease: "back.out(1.3)", delay: .25 });
  gsap.from(".hero__pack--back", { y: 120, rotate: 30, opacity: 0, duration: 1.1, ease: "back.out(1.3)", delay: .4 });
  gsap.from(".hero__bite, .sticker", { scale: 0, opacity: 0, duration: .8, ease: "back.out(2)", delay: .7, stagger: .12 });

  // Parallax floats
  document.querySelectorAll("[data-float]").forEach(function (el) {
    gsap.to(el, { yPercent: parseFloat(el.dataset.float) / 4, ease: "none", scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "bottom top", scrub: true } });
  });

  // Reveal on scroll
  gsap.utils.toArray("[data-reveal]").forEach(function (el) {
    if (el.closest("[data-flavours]")) return;
    gsap.from(el, { y: 50, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  gsap.from(".feature__pack", { rotate: 30, x: 80, opacity: 0, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: ".feature", start: "top 60%" } });
})();

/* ---------- Reviews carousel ---------- */
(function () {
  var rv = document.querySelector("[data-rv]");
  if (!rv) return;
  var bar = document.querySelector("[data-rv-bar]");
  function step() { var c = rv.querySelector(".rcard"); return c ? c.getBoundingClientRect().width + 22 : 300; }
  function update() {
    var max = rv.scrollWidth - rv.clientWidth;
    var vis = rv.clientWidth / rv.scrollWidth;
    if (bar) bar.style.width = Math.min(100, (vis + (max ? rv.scrollLeft / max : 0) * (1 - vis)) * 100) + "%";
  }
  document.querySelector("[data-rv-prev]").addEventListener("click", function () { rv.scrollBy({ left: -step(), behavior: "smooth" }); });
  document.querySelector("[data-rv-next]").addEventListener("click", function () {
    if (rv.scrollLeft >= rv.scrollWidth - rv.clientWidth - 4) rv.scrollTo({ left: 0, behavior: "smooth" });
    else rv.scrollBy({ left: step(), behavior: "smooth" });
  });
  rv.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
  // Drag to scroll with a mouse
  var down = false, x0 = 0, s0 = 0;
  rv.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; x0 = e.clientX; s0 = rv.scrollLeft; rv.classList.add("is-drag"); });
  window.addEventListener("pointermove", function (e) { if (down) rv.scrollLeft = s0 - (e.clientX - x0); });
  window.addEventListener("pointerup", function () { if (!down) return; down = false; rv.classList.remove("is-drag"); rv.scrollBy({ left: 1, behavior: "smooth" }); });
})();

/* ---------- Find us map ---------- */
(function () {
  var el = document.querySelector("[data-findmap]");
  if (!el || !window.L) return;
  var spots = [
    { ll: [49.2562714, -123.0901291], n: "1", name: "BKH Jerky", tone: "red", info: "3201 Fraser St<br>Mon–Sat 10am–5pm", q: "BKH+Jerky+3201+Fraser+St+Vancouver" },
    { ll: [49.2802044, -123.1012888], n: "2", name: "Golden Smell Mee", tone: "yellow", info: "142 E Pender St, Chinatown<br>Mon–Wed 11–8 · Thu–Sun 11–9", q: "Golden+Smell+Mee+142+E+Pender+St+Vancouver" }
  ];
  var map = L.map(el, { scrollWheelZoom: false, zoomControl: true });
  map.zoomControl.setPosition("topright");
  var esri = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
  var tiles = L.tileLayer(esri + "World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, attribution: "Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors" }).addTo(map);
  L.tileLayer(esri + "World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, pane: "overlayPane" }).addTo(map);
  tiles.once("tileload", function () { el.classList.add("is-ready"); });
  var markers = spots.map(function (s) {
    var m = L.marker(s.ll, { icon: L.divIcon({ className: "fmarker fmarker--" + s.tone, html: "<b><span>" + s.n + "</span></b><i>" + s.name + "</i>", iconSize: [200, 84], iconAnchor: [100, 52] }) }).addTo(map);
    m.bindPopup("<strong>" + s.name + "</strong>" + s.info + '<br><a href="https://www.google.com/maps/dir/?api=1&destination=' + s.q + '" target="_blank" rel="noopener">Directions →</a>', { offset: [0, -40] });
    return m;
  });
  function fit() { var leg = document.querySelector(".findmap__legend"); map.fitBounds(L.latLngBounds(spots.map(function (s) { return s.ll; })), { paddingTopLeft: [60, 80], paddingBottomRight: [60, (leg ? leg.offsetHeight : 80) + 50] }); }
  fit();
  document.querySelectorAll("[data-fly]").forEach(function (b) {
    b.addEventListener("click", function () { var i = +b.dataset.fly; map.flyTo(spots[i].ll, 16, { duration: .8 }); markers[i].openPopup(); });
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { setTimeout(function () { map.invalidateSize(); fit(); }, 400); o.disconnect(); } }).observe(el);
})();
