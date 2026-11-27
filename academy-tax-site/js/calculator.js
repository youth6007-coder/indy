/* 강사료 원천징수 계산기 */
(() => {
  "use strict";
  const amount = document.getElementById("amount");
  if (!amount) return;

  const label = document.getElementById("amountLabel");
  const out = {
    gross: document.getElementById("rGross"),
    tax: document.getElementById("rTax"),
    local: document.getElementById("rLocal"),
    net: document.getElementById("rNet"),
  };
  const won = (n) => `${Math.max(0, Math.floor(n)).toLocaleString("ko-KR")}원`;

  // 소득세 3%, 지방소득세는 소득세의 10%. 각각 10원 미만 절사
  const fromGross = (g) => {
    const tax = Math.floor((g * 0.03) / 10) * 10;
    const local = Math.floor((tax * 0.1) / 10) * 10;
    return { gross: g, tax, local, net: g - tax - local };
  };

  // 실수령액에서 세전 금액 역산
  const fromNet = (n) => {
    let g = Math.round(n / 0.967);
    let r = fromGross(g);
    while (r.net < n) { g += 1; r = fromGross(g); }
    while (g > 0 && fromGross(g - 1).net >= n) { g -= 1; r = fromGross(g); }
    return r;
  };

  const calc = () => {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    const v = Number(amount.value.replace(/[^\d]/g, "")) || 0;
    const r = mode === "gross" ? fromGross(v) : fromNet(v);
    out.gross.textContent = won(r.gross);
    out.tax.textContent = won(r.tax);
    out.local.textContent = won(r.local);
    out.net.textContent = won(r.net);
  };

  amount.addEventListener("input", () => {
    const digits = amount.value.replace(/[^\d]/g, "").slice(0, 12);
    amount.value = digits ? Number(digits).toLocaleString("ko-KR") : "";
    calc();
  });
  document.querySelectorAll('input[name="mode"]').forEach((r) =>
    r.addEventListener("change", () => {
      label.textContent = r.value === "gross" ? "세전 강사료 (원)" : "강사 실수령액 (원)";
      calc();
    })
  );
})();
