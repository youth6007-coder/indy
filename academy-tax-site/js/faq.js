/* FAQ 분류 필터 + 검색 */
(() => {
  "use strict";
  const wrap = document.getElementById("faqList");
  if (!wrap) return;

  const tabs = [...document.querySelectorAll("[data-filter]")];
  const search = document.getElementById("faqSearch");
  const empty = document.getElementById("faqEmpty");
  const groups = [...wrap.querySelectorAll(".faq-group")];
  let current = "all";

  const apply = () => {
    const q = (search.value || "").trim().toLowerCase();
    let shown = 0;
    groups.forEach((g) => {
      const inCat = current === "all" || g.dataset.cat === current;
      let visibleInGroup = 0;
      g.querySelectorAll("details").forEach((d) => {
        const match = !q || d.textContent.toLowerCase().includes(q);
        const show = inCat && match;
        d.hidden = !show;
        if (show) visibleInGroup++;
        if (q && show) d.open = true;
      });
      g.hidden = visibleInGroup === 0;
      shown += visibleInGroup;
    });
    empty.hidden = shown > 0;
  };

  tabs.forEach((t) => t.addEventListener("click", () => {
    current = t.dataset.filter;
    tabs.forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
    apply();
  }));
  search.addEventListener("input", apply);

  // 주소에 #개원 같은 분류가 있으면 해당 분류로 시작
  const hash = decodeURIComponent(location.hash.slice(1));
  const fromHash = tabs.find((t) => t.dataset.filter === hash);
  if (fromHash) fromHash.click(); else apply();
})();
