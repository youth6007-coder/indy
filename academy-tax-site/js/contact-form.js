/* 상담 신청 양식 */
(() => {
  "use strict";
  const form = document.getElementById("contactForm");
  if (!form) return;

  const done = document.getElementById("formDone");
  const agreeErr = document.getElementById("agreeErr");

  // 다른 페이지에서 ?topic=법인전환 처럼 넘어오면 해당 관심 업무를 미리 체크
  const topic = new URLSearchParams(location.search).get("topic");
  if (topic) {
    const box = form.querySelector(`input[name="topic"][value="${CSS.escape(topic)}"]`);
    if (box) box.checked = true;
  }

  const setErr = (input, msg) => {
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!msg);
    field.querySelector(".err").textContent = msg || "";
  };

  form.phone.addEventListener("input", () => {
    const d = form.phone.value.replace(/\D/g, "").slice(0, 11);
    form.phone.value = d.length < 4 ? d
      : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}`
      : d.startsWith("02") ? `${d.slice(0, 2)}-${d.slice(2, d.length - 4)}-${d.slice(-4)}`
      : `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;

    if (!form.name.value.trim()) { setErr(form.name, "성함을 입력해 주세요."); ok = false; }
    else setErr(form.name, "");

    if (form.phone.value.replace(/\D/g, "").length < 9) { setErr(form.phone, "연락 가능한 번호를 입력해 주세요."); ok = false; }
    else setErr(form.phone, "");

    if (!form.agree.checked) { agreeErr.textContent = "개인정보 수집·이용에 동의해 주세요."; ok = false; }
    else agreeErr.textContent = "";

    if (!ok) { form.querySelector(".invalid input, .agree input:not(:checked)")?.focus(); return; }

    const data = {
      name: form.name.value.trim(),
      phone: form.phone.value,
      type: form.type.value,
      staff: form.staff.value,
      method: form.method.value,
      topics: [...form.querySelectorAll('input[name="topic"]:checked')].map((c) => c.value),
      message: form.message.value.trim(),
    };
    // TODO: 실제 운영 시 이메일 발송 서비스(Formspree 등)나 서버 API로 data를 전송하세요.
    console.log("상담 신청", data);

    form.reset();
    done.hidden = false;
    done.focus();
  });
})();
