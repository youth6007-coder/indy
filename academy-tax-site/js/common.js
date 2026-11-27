/* 모든 페이지 공통: 메뉴, 스크롤 효과, 등장 애니메이션 */
(() => {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const header = document.querySelector(".header");
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");
  const fab = document.querySelector(".fab");
  const contact = document.getElementById("contact");

  // 현재 페이지 메뉴 강조
  const page = document.body.dataset.page;
  if (page && nav) {
    nav.querySelectorAll(`[data-nav="${page}"]`).forEach((a) => a.setAttribute("aria-current", "page"));
  }

  // 모바일 메뉴
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  // 스크롤 시 머리글 그림자, 플로팅 상담 버튼
  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("scrolled", y > 10);
    if (fab) {
      const hideNearForm = contact && contact.getBoundingClientRect().top < window.innerHeight;
      fab.classList.toggle("show", y > 500 && !hideNearForm);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 등장 애니메이션
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
