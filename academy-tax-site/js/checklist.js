/* 강사 근로자 여부 자가진단 + 사업장현황신고 준비물 체크리스트 */
(() => {
  "use strict";

  /* --- 자가진단 --- */
  const quiz = document.getElementById("quiz");
  if (quiz) {
    const total = quiz.querySelectorAll("li").length;
    const box = document.getElementById("quizResult");
    const meter = document.getElementById("quizMeter");

    const levels = [
      { max: 1, title: "사업소득(프리랜서)으로 볼 여지가 큰 편입니다", text: "다만 계약서와 실제 근무 방식이 일치하는지는 확인해 두세요." },
      { max: 3, title: "판단이 애매한 구간입니다", text: "근로자로 볼 만한 요소가 섞여 있습니다. 계약 형태와 근무 방식을 함께 검토하는 것이 안전합니다." },
      { max: Infinity, title: "근로자로 볼 가능성이 높습니다", text: "3.3% 원천징수로 처리 중이라면 원천세·4대보험·퇴직금 리스크가 있을 수 있습니다. 상담을 권합니다." },
    ];

    const update = () => {
      const answered = quiz.querySelectorAll("input:checked").length;
      const yes = quiz.querySelectorAll('input[value="y"]:checked').length;
      meter.style.width = `${(yes / total) * 100}%`;
      if (answered < total) {
        box.querySelector("strong").textContent = `${answered} / ${total}문항 답변`;
        box.querySelector("p").textContent = "모든 문항에 답하면 결과가 나옵니다.";
        return;
      }
      const lv = levels.find((l) => yes <= l.max);
      box.querySelector("strong").textContent = `‘예’ ${yes}개 — ${lv.title}`;
      box.querySelector("p").textContent = lv.text;
    };
    quiz.addEventListener("change", update);
    update();
  }

  /* --- 준비물 체크리스트 (브라우저에 저장) --- */
  const prep = document.getElementById("prepList");
  if (prep) {
    const KEY = "baeum-prep-v1";
    const boxes = [...prep.querySelectorAll('input[type="checkbox"]')];
    const text = document.getElementById("prepProgress");
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (_) { saved = []; }

    boxes.forEach((b) => { b.checked = saved.includes(b.value); });
    const update = () => {
      const done = boxes.filter((b) => b.checked);
      text.textContent = `${done.length} / ${boxes.length} 준비 완료`;
      try { localStorage.setItem(KEY, JSON.stringify(done.map((b) => b.value))); } catch (_) { /* 저장 불가 환경 */ }
    };
    prep.addEventListener("change", update);
    document.getElementById("prepReset")?.addEventListener("click", () => {
      boxes.forEach((b) => (b.checked = false));
      update();
    });
    update();
  }
})();
