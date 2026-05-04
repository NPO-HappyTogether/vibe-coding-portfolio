(function () {
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  const servicesBtn = document.getElementById("servicesBtn");
  const servicesDropdown = document.getElementById("servicesDropdown");
  const servicesItem = servicesBtn?.closest(".nav-item");

  function setNavOpen(open) {
    document.body.classList.toggle("nav-open", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }
  }

  navToggle?.addEventListener("click", function () {
    setNavOpen(!document.body.classList.contains("nav-open"));
  });

  document.querySelectorAll('.site-nav a[href^="#"], .site-nav .btn').forEach(function (el) {
    el.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 768px)").matches) {
        setNavOpen(false);
        servicesItem?.classList.remove("is-open");
        servicesBtn?.setAttribute("aria-expanded", "false");
      }
    });
  });

  window.addEventListener("resize", function () {
    if (!window.matchMedia("(max-width: 768px)").matches) {
      setNavOpen(false);
      servicesItem?.classList.remove("is-open");
      servicesBtn?.setAttribute("aria-expanded", "false");
    }
  });

  servicesBtn?.addEventListener("click", function (e) {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    e.preventDefault();
    const open = !servicesItem.classList.contains("is-open");
    servicesItem.classList.toggle("is-open", open);
    servicesBtn.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", function (e) {
    if (!window.matchMedia("(max-width: 768px)").matches) return;
    if (!servicesItem || !servicesBtn) return;
    if (!servicesItem.contains(e.target)) {
      servicesItem.classList.remove("is-open");
      servicesBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setNavOpen(false);
      servicesItem?.classList.remove("is-open");
      servicesBtn?.setAttribute("aria-expanded", "false");
    }
  });
})();
