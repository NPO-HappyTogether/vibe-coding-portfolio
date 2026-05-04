(function () {
  "use strict";

  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav && header) {
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      header.classList.toggle("site-header--open", open);
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!open);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 767px)").matches) {
          setOpen(false);
        }
      });
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setOpen(false);
      }
    });
  }

  var slider = document.querySelector("[data-slider]");
  var prevBtn = document.querySelector("[data-prev]");
  var nextBtn = document.querySelector("[data-next]");
  if (!slider || !prevBtn || !nextBtn) return;

  var cards = slider.querySelectorAll(".testimonial-card");
  var index = 0;
  var total = cards.length;

  function slideWidth() {
    return slider.parentElement ? slider.parentElement.offsetWidth : 0;
  }

  function goTo(i) {
    index = (i + total) % total;
    var w = slideWidth();
    slider.style.transform = "translateX(" + -index * w + "px)";
  }

  function onResize() {
    goTo(index);
  }

  prevBtn.addEventListener("click", function () {
    goTo(index - 1);
  });

  nextBtn.addEventListener("click", function () {
    goTo(index + 1);
  });

  window.addEventListener("resize", function () {
    window.requestAnimationFrame(onResize);
  });

  goTo(0);
})();
