/* 세무 일정 — 세무 일정 페이지(#months)와 홈 미리보기(#thisMonth) */
(() => {
  "use strict";
  const data = window.TAX_SCHEDULE;
  if (!data) return;

  const nowMonth = new Date().getMonth() + 1;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const itemHTML = (it, detailed) => `
    <li>
      <span class="date">${esc(it.date)}</span>
      <span class="task">
        <strong>${esc(it.title)}${it.key ? '<em class="badge">중요</em>' : ""}</strong>
        <span>${esc(it.desc)}</span>
        ${detailed && it.prep ? `<details><summary>준비할 자료</summary><ul>${it.prep.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details>` : ""}
        ${detailed && it.link ? `<a class="more" href="${esc(it.link)}">관련 업무 보기 →</a>` : ""}
      </span>
    </li>`;

  /* 홈 미리보기: 이번 달 주요 일정만 */
  const preview = document.getElementById("thisMonth");
  if (preview) {
    const items = [...data.byMonth[nowMonth], data.everyMonth[0]];
    preview.innerHTML = `<h3>${nowMonth}월에 챙길 일</h3><ul class="sched">${items.map((i) => itemHTML(i, false)).join("")}</ul>`;
  }

  /* 세무 일정 페이지 */
  const monthsEl = document.getElementById("months");
  const panel = document.getElementById("monthPanel");
  if (!monthsEl || !panel) return;

  const render = (m) => {
    const items = [...data.byMonth[m], ...data.everyMonth];
    panel.innerHTML = `<h3>${m}월 학원 세무 일정</h3><ul class="sched">${items.map((i) => itemHTML(i, true)).join("")}</ul>`;
    monthsEl.querySelectorAll(".month-btn").forEach((b) => {
      const active = Number(b.dataset.m) === m;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
    });
    history.replaceState(null, "", `#${m}월`);
  };

  for (let m = 1; m <= 12; m++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "month-btn";
    b.dataset.m = m;
    b.textContent = `${m}월`;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", "monthPanel");
    if (data.byMonth[m].some((i) => i.key)) b.classList.add("has-key");
    if (m === nowMonth) { b.classList.add("now"); b.title = "이번 달"; }
    b.addEventListener("click", () => render(m));
    monthsEl.appendChild(b);
  }

  monthsEl.addEventListener("keydown", (e) => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const cur = Number(document.activeElement.dataset.m) || nowMonth;
    const next = e.key === "ArrowRight" ? (cur % 12) + 1 : ((cur + 10) % 12) + 1;
    render(next);
    monthsEl.querySelector(`[data-m="${next}"]`).focus();
  });

  const fromHash = parseInt(decodeURIComponent(location.hash.slice(1)), 10);
  render(fromHash >= 1 && fromHash <= 12 ? fromHash : nowMonth);
})();
