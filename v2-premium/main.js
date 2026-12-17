/* BKH Jerky · Concept B: Golden Premium */
(function () {
  "use strict";

  /* ---------- Products (prices from the current store) ---------- */
  var PRODUCTS = [
    { meat: "beef", key: "original", name: "Original", from: 11.95, badge: "Signature", note: "Sweet, savoury, smoky. The recipe that started it all." },
    { meat: "pork", key: "original", name: "Original", from: 11.95, badge: "Signature", note: "Tender pork cutlet in the classic sweet glaze." },
    { meat: "beef", key: "spicy", name: "Spicy", from: 11.95, badge: "Heat", note: "The same lacquered glaze, with a slow chili burn." },
    { meat: "pork", key: "spicy", name: "Spicy", from: 11.95, badge: "Heat", note: "Sweet first, then the kick." },
    { meat: "beef", key: "curry", name: "Curry", from: 11.95, badge: "Aromatic", note: "Warm curry spice over the sweet Singapore glaze." },
    { meat: "pork", key: "curry", name: "Curry", from: 11.95, badge: "Aromatic", note: "Fragrant, gently spiced pork jerky." }
  ];

  var wrapper = document.querySelector("[data-products]");
  wrapper.innerHTML = PRODUCTS.map(function (p) {
    var meatName = p.meat === "beef" ? "Beef" : "Pork";
    return (
      '<div class="swiper-slide" data-meat="' + p.meat + '">' +
        '<article class="pcard">' +
          '<div class="pcard__media"><span class="pcard__badge">' + p.badge + "</span>" +
            '<img src="../assets/img/pack-' + p.meat + "-" + p.key + '.webp" alt="BKH ' + meatName + " jerky, " + p.name + '" width="900" height="1250" loading="lazy"></div>' +
          '<div class="pcard__body">' +
            '<span class="pcard__type">Singapore-style ' + meatName.toLowerCase() + " jerky</span>" +
            "<h3>" + meatName + " " + p.name + "</h3>" +
            '<span class="pcard__price">from $' + p.from.toFixed(2) + "</span>" +
            '<p class="pcard__note">' + p.note + "</p>" +
            '<button class="pcard__add" type="button" data-add="' + meatName + " " + p.name + '">Add to cart</button>' +
          "</div>" +
        "</article>" +
      "</div>"
    );
  }).join("");

  var progress = document.querySelector("[data-progress]");
  var swiper = new Swiper(".collection__swiper", {
    slidesPerView: "auto",
    spaceBetween: 28,
    speed: 700,
    grabCursor: true,
    navigation: { prevEl: "[data-prev]", nextEl: "[data-next]" },
    breakpoints: { 0: { spaceBetween: 18 }, 700: { spaceBetween: 28 } },
    on: {
      progress: function (s, p) { progress.style.width = Math.max(12, p * 100) + "%"; }
    }
  });

  document.querySelector(".filters").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-filter]");
    if (!b) return;
    var f = b.dataset.filter;
    this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
    document.querySelectorAll(".collection .swiper-slide").forEach(function (s) {
      s.classList.toggle("is-hidden", f !== "all" && s.dataset.meat !== f);
    });
    swiper.update();
    swiper.slideTo(0, 0);
    if (window.gsap) gsap.fromTo(".collection .swiper-slide:not(.is-hidden)", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: "power2.out" });
  });

  /* ---------- Cart (mock) ---------- */
  var count = 0;
  var countEl = document.querySelector("[data-cart-count]");
  var toastEl = document.querySelector("[data-toast]");
  var t;
  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (!add) return;
    count++;
    countEl.textContent = count;
    countEl.parentNode.setAttribute("aria-label", "Cart, " + count + (count === 1 ? " item" : " items"));
    if (window.gsap) gsap.fromTo(countEl, { scale: 1.6 }, { scale: 1, duration: .5, ease: "back.out(3)" });
    toastEl.textContent = add.dataset.add + " added to your cart. (Mockup: no real cart)";
    toastEl.classList.add("is-on");
    clearTimeout(t);
    t = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2600);
  });

  /* ---------- Header + mobile menu ---------- */
  var header = document.querySelector(".header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  var menu = document.querySelector("[data-mobile-menu]");
  var burger = document.querySelector("[data-burger]");
  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("is-open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });

  /* ---------- Motion ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    var lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -80 }); }
      });
    });
  }

  // Hero entrance
  var tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero__title .line > *", { yPercent: 110, duration: 1.3, stagger: .12 })
    .from("[data-hero]", { y: 24, opacity: 0, duration: 1, stagger: .12 }, "-=.9")
    .from("[data-hero-arch]", { clipPath: "inset(100% 0 0 0)", duration: 1.5, ease: "power3.inOut" }, 0.1)
    .from("[data-hero-arch] img", { y: 120, opacity: 0, duration: 1.4 }, .8)
    .from("[data-hero-pack]", { y: 140, opacity: 0, rotate: -18, duration: 1.4 }, .7)
    .from(".seal", { scale: 0, opacity: 0, duration: 1, ease: "back.out(1.6)" }, 1.1)
    .from(".hero__glyphs span", { opacity: 0, y: 20, duration: .8, stagger: .15 }, .9);

  // Parallax images
  document.querySelectorAll("[data-parallax]").forEach(function (img) {
    gsap.to(img, { yPercent: -10, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Reveal arches with a clip
  gsap.utils.toArray(".craft .arch, .floss .arch").forEach(function (el) {
    gsap.from(el, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
  });

  // Generic reveals
  gsap.utils.toArray("[data-reveal]").forEach(function (el) {
    gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });
})();

/* ---------- Reviews ---------- */
(function () {
  if (!window.Swiper || !document.querySelector(".reviews__swiper")) return;
  new Swiper(".reviews__swiper", {
    slidesPerView: 1,
    spaceBetween: 24,
    speed: 800,
    loop: true,
    grabCursor: true,
    autoplay: { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
    navigation: { prevEl: "[data-rprev]", nextEl: "[data-rnext]" },
    pagination: { el: ".reviews__pag", clickable: true },
    breakpoints: { 760: { slidesPerView: 2 } }
  });
})();

/* ---------- Location maps ---------- */
(function () {
  if (!window.L) return;
  var pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  document.querySelectorAll("[data-map]").forEach(function (el) {
    var ll = [parseFloat(el.dataset.lat), parseFloat(el.dataset.lng)];
    var box = document.createElement("div");
    el.insertBefore(box, el.firstChild);
    var map = L.map(box, { center: [ll[0] + 0.0006, ll[1]], zoom: 16, scrollWheelZoom: false, attributionControl: true, zoomControl: true });
    map.zoomControl.setPosition("bottomright");
    var esri = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/";
    var tiles = L.tileLayer(esri + "World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 16, attribution: "Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
    }).addTo(map);
    L.tileLayer(esri + "World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, pane: "overlayPane" }).addTo(map);
    // Keep the styled fallback visible until real tiles arrive
    box.style.opacity = 0; box.style.transition = "opacity .6s";
    tiles.once("tileload", function () { box.style.opacity = 1; });
    L.marker(ll, {
      icon: L.divIcon({ className: "map-marker", html: '<span class="map-pin">' + pin + '</span><span class="map-pin__label">' + el.dataset.name + '</span>', iconSize: [220, 80], iconAnchor: [110, 46] }),
      keyboard: false, interactive: false
    }).addTo(map);
    // Leaflet needs a size refresh once the reveal animation has run
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { setTimeout(function () { map.invalidateSize(); }, 400); o.disconnect(); } }).observe(el);
  });
})();
