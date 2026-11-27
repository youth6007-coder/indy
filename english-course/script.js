"use strict";

/* ===== 강의 데이터 ===== */
const COURSES = [
  {
    id: "basic-talk",
    category: "conversation",
    icon: "💬",
    title: "기초 회화 첫걸음",
    level: "입문",
    desc: "자기소개부터 일상 대화까지, 영어로 말하는 습관을 만듭니다.",
    weeks: 12,
    perWeek: "주 2회",
    colors: ["#ff8a5b", "#ffcf5b"],
    curriculum: ["자기소개와 취미 말하기", "카페·식당에서 주문하기", "길 묻고 안내하기", "과거 경험 이야기하기", "계획과 약속 잡기", "최종 프리토킹"],
  },
  {
    id: "free-talk",
    category: "conversation",
    icon: "🗣️",
    title: "프리토킹 클럽",
    level: "중급",
    desc: "매주 새 주제로 토론하며 생각을 영어로 정리하는 힘을 기릅니다.",
    weeks: 12,
    perWeek: "주 2회",
    colors: ["#4f7cff", "#7be0ff"],
    curriculum: ["의견 말하기 기본 틀", "동의·반대 표현", "시사 주제 토론", "스토리텔링 연습", "즉흥 스피치", "그룹 디베이트"],
  },
  {
    id: "travel",
    category: "conversation",
    icon: "✈️",
    title: "여행 영어 4주 완성",
    level: "입문",
    desc: "공항, 호텔, 쇼핑, 응급 상황까지 여행에 필요한 표현만 모았습니다.",
    weeks: 4,
    perWeek: "주 3회",
    colors: ["#21c08b", "#b6f36a"],
    curriculum: ["공항·입국 심사", "호텔 체크인과 요청", "쇼핑과 환불", "교통·길 찾기", "응급 상황 대처"],
  },
  {
    id: "biz-meeting",
    category: "business",
    icon: "💼",
    title: "비즈니스 회의 영어",
    level: "중급",
    desc: "회의 진행, 의견 제시, 협상까지 실전 상황 롤플레이로 익힙니다.",
    weeks: 12,
    perWeek: "주 2회",
    colors: ["#2b2f4a", "#5b6a9a"],
    curriculum: ["회의 시작과 안건 소개", "의견 제시와 반론", "숫자·데이터 설명", "협상 표현", "회의 마무리와 후속 조치", "모의 회의"],
  },
  {
    id: "biz-email",
    category: "business",
    icon: "📧",
    title: "영문 이메일 · 보고서",
    level: "중급",
    desc: "격식과 간결함을 모두 잡는 비즈니스 글쓰기 템플릿을 제공합니다.",
    weeks: 8,
    perWeek: "주 1회",
    colors: ["#6a5bff", "#b7a6ff"],
    curriculum: ["이메일 구조와 톤", "요청·거절 메일", "사과·클레임 대응", "주간 보고서 작성", "첨삭 실습"],
  },
  {
    id: "presentation",
    category: "business",
    icon: "📊",
    title: "영어 프레젠테이션",
    level: "고급",
    desc: "발표 구성, 전달력, 질의응답 대응까지 실제 발표로 훈련합니다.",
    weeks: 8,
    perWeek: "주 2회",
    colors: ["#ff5b8a", "#ffb35b"],
    curriculum: ["오프닝과 훅", "슬라이드 설명 표현", "강조와 전환 표현", "Q&A 대응", "최종 발표와 피드백"],
  },
  {
    id: "opic",
    category: "exam",
    icon: "🎯",
    title: "OPIc IH 집중반",
    level: "중급",
    desc: "빈출 주제별 답변 틀과 돌발 질문 대응으로 목표 등급을 노립니다.",
    weeks: 6,
    perWeek: "주 3회",
    colors: ["#ff7a59", "#ff4d6d"],
    curriculum: ["Background Survey 전략", "묘사·경험 답변 틀", "롤플레이 유형", "돌발 질문 대응", "실전 모의고사 3회"],
  },
  {
    id: "toeic",
    category: "exam",
    icon: "📝",
    title: "토익 800+ 완성",
    level: "중급",
    desc: "파트별 공략법과 시간 관리로 실전 점수를 끌어올립니다.",
    weeks: 8,
    perWeek: "주 3회",
    colors: ["#3b5bfd", "#8a5bff"],
    curriculum: ["LC Part 1~2 공략", "LC Part 3~4 패러프레이징", "RC 문법 빈출 포인트", "RC 독해 시간 관리", "실전 모의고사"],
  },
  {
    id: "ielts",
    category: "exam",
    icon: "🌍",
    title: "IELTS 스피킹 · 라이팅",
    level: "고급",
    desc: "유학·이민 준비생을 위한 채점 기준 맞춤 훈련입니다.",
    weeks: 10,
    perWeek: "주 2회",
    colors: ["#00a6a6", "#7be0c8"],
    curriculum: ["채점 기준 이해", "Speaking Part 1~3", "Writing Task 1 그래프 묘사", "Writing Task 2 에세이", "모의 인터뷰"],
  },
  {
    id: "kids",
    category: "kids",
    icon: "🧸",
    title: "주니어 스피킹",
    level: "초등",
    desc: "노래, 게임, 역할극으로 영어를 놀이처럼 익히는 초등 대상 수업입니다.",
    weeks: 12,
    perWeek: "주 2회",
    colors: ["#ffb020", "#ffe066"],
    curriculum: ["파닉스 복습", "주제별 단어 게임", "짧은 문장 말하기", "그림책 역할극", "Show & Tell 발표"],
  },
  {
    id: "teen",
    category: "kids",
    icon: "🎒",
    title: "중등 내신 + 회화",
    level: "중등",
    desc: "학교 문법과 말하기 수행평가를 함께 준비합니다.",
    weeks: 12,
    perWeek: "주 2회",
    colors: ["#21a0ff", "#21e0b0"],
    curriculum: ["핵심 문법 정리", "교과서 본문 말하기", "수행평가 스피치", "영어 일기 쓰기", "모의 인터뷰"],
  },
];

const CATEGORY_NAMES = {
  conversation: "회화",
  business: "비즈니스",
  exam: "시험 대비",
  kids: "주니어",
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ===== 헤더: 스크롤 그림자, 모바일 메뉴, 현재 섹션 표시 ===== */
const header = $("#header");
const nav = $("#nav");
const menuToggle = $("#menuToggle");
const toTop = $("#toTop");

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle("is-scrolled", y > 10);
  toTop.classList.toggle("is-visible", y > 600);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuToggle.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));

const navLinks = $$('a[href^="#"]:not(.btn)', nav);
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) =>
        link.classList.toggle("is-current", link.getAttribute("href") === `#${entry.target.id}`)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
$$("main section[id]").forEach((s) => sectionObserver.observe(s));

/* ===== 스크롤 등장 애니메이션 ===== */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

/* ===== 히어로: 타이핑 문구 ===== */
(function typing() {
  const el = $("#typed");
  const words = ["말해보세요", "자신 있게", "회의에서", "여행지에서"];
  let w = 0;
  let c = words[0].length;
  let deleting = true;

  function tick() {
    const word = words[w];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);

    let delay = deleting ? 70 : 140;
    if (!deleting && c === word.length) {
      deleting = true;
      delay = 2000;
    } else if (deleting && c === 0) {
      deleting = false;
      w = (w + 1) % words.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  }
  setTimeout(tick, 2500);
})();

/* ===== 히어로: 숫자 카운트업 ===== */
const countObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const duration = 1500;

      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString("ko-KR") + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
$$("[data-count]").forEach((el) => countObserver.observe(el));

/* ===== 강의 목록 + 필터 ===== */
const courseGrid = $("#courseGrid");

function renderCourses(filter = "all") {
  const list = filter === "all" ? COURSES : COURSES.filter((c) => c.category === filter);
  courseGrid.innerHTML = list
    .map(
      (c, i) => `
      <article class="course" style="--c1:${c.colors[0]};--c2:${c.colors[1]};animation-delay:${i * 60}ms">
        <div class="course__top">
          <span class="course__icon" aria-hidden="true">${c.icon}</span>
          <span class="course__level">${c.level}</span>
        </div>
        <div class="course__body">
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <div class="course__meta">
            <span>🗓 ${c.weeks}주</span>
            <span>⏱ ${c.perWeek}</span>
            <span>🏷 ${CATEGORY_NAMES[c.category]}</span>
          </div>
          <button class="course__more" data-id="${c.id}">커리큘럼 보기 →</button>
        </div>
      </article>`
    )
    .join("");
}

$$(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    $$(".filter").forEach((b) => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-selected", String(b === btn));
    });
    renderCourses(btn.dataset.filter);
  });
});

renderCourses();

/* ===== 강의 상세 모달 ===== */
const modal = $("#modal");
const modalContent = $("#modalContent");
let lastFocus = null;

function openModal(course) {
  lastFocus = document.activeElement;
  modalContent.innerHTML = `
    <div class="modal__tags">
      <span>${CATEGORY_NAMES[course.category]}</span>
      <span>${course.level}</span>
      <span>${course.weeks}주 · ${course.perWeek}</span>
    </div>
    <h3 id="modalTitle">${course.icon} ${course.title}</h3>
    <p>${course.desc}</p>
    <h4>커리큘럼</h4>
    <ol>${course.curriculum.map((item) => `<li>${item}</li>`).join("")}</ol>
    <a href="#apply" class="btn btn--block" data-apply="${course.id}">이 강의 상담 신청</a>
  `;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $(".modal__close", modal).focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

courseGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".course__more");
  if (!btn) return;
  openModal(COURSES.find((c) => c.id === btn.dataset.id));
});

modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
  const apply = e.target.closest("[data-apply]");
  if (apply) {
    $("#course").value = apply.dataset.apply;
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

/* ===== 레벨 테스트 ===== */
const QUIZ = [
  {
    q: "\"Nice to meet you.\"에 가장 자연스러운 대답은?",
    options: ["Nice to meet you, too.", "Yes, I meet you.", "I'm nice.", "Thank you meet."],
    answer: 0,
  },
  {
    q: "빈칸에 알맞은 것은? \"I ___ to the gym yesterday.\"",
    options: ["go", "went", "have gone", "going"],
    answer: 1,
  },
  {
    q: "\"Could you give me a hand?\"의 뜻은?",
    options: ["손을 보여주시겠어요?", "박수를 쳐 주시겠어요?", "좀 도와주시겠어요?", "악수해 주시겠어요?"],
    answer: 2,
  },
  {
    q: "빈칸에 알맞은 것은? \"If I ___ more time, I would travel more.\"",
    options: ["have", "will have", "had", "am having"],
    answer: 2,
  },
  {
    q: "회의에서 \"Let's table this for now.\"가 뜻하는 것은?",
    options: ["지금 바로 결정합시다.", "이 안건은 일단 미룹시다.", "표로 정리합시다.", "책상을 옮깁시다."],
    answer: 1,
  },
];

const RESULTS = [
  { min: 0, label: "입문", text: "기초부터 탄탄하게 시작해요.", course: "basic-talk" },
  { min: 2, label: "초중급", text: "기본기는 있어요. 이제 말하는 연습이 필요해요.", course: "travel" },
  { min: 4, label: "중급 이상", text: "실전 상황에서 자신 있게 쓰는 단계로 가요.", course: "free-talk" },
];

const quizBody = $("#quizBody");
const quizBar = $("#quizBar");
let qIndex = 0;
let score = 0;

function renderQuestion() {
  const item = QUIZ[qIndex];
  quizBar.style.width = `${(qIndex / QUIZ.length) * 100}%`;
  quizBody.innerHTML = `
    <p class="quiz__count">${qIndex + 1} / ${QUIZ.length}</p>
    <p class="quiz__q">${item.q}</p>
    <div class="quiz__options">
      ${item.options.map((o, i) => `<button class="quiz__option" data-i="${i}">${o}</button>`).join("")}
    </div>`;
}

function renderResult() {
  quizBar.style.width = "100%";
  const result = [...RESULTS].reverse().find((r) => score >= r.min);
  const course = COURSES.find((c) => c.id === result.course);
  quizBody.innerHTML = `
    <div class="quiz__result">
      <p class="quiz__score">${score} / ${QUIZ.length}</p>
      <h3>추천 레벨: ${result.label}</h3>
      <p>${result.text}<br />추천 강의는 <strong>${course.icon} ${course.title}</strong>입니다.</p>
      <button class="btn" data-detail="${course.id}">추천 강의 보기</button>
      <button class="btn btn--ghost" data-retry>다시 풀기</button>
    </div>`;
}

quizBody.addEventListener("click", (e) => {
  const option = e.target.closest(".quiz__option");
  if (option) {
    const picked = Number(option.dataset.i);
    const correct = QUIZ[qIndex].answer;
    const buttons = $$(".quiz__option", quizBody);
    buttons.forEach((b) => (b.disabled = true));
    buttons[correct].classList.add("is-correct");
    if (picked === correct) score++;
    else option.classList.add("is-wrong");

    setTimeout(() => {
      qIndex++;
      qIndex < QUIZ.length ? renderQuestion() : renderResult();
    }, 900);
    return;
  }

  if (e.target.closest("[data-retry]")) {
    qIndex = 0;
    score = 0;
    renderQuestion();
    return;
  }

  const detail = e.target.closest("[data-detail]");
  if (detail) openModal(COURSES.find((c) => c.id === detail.dataset.detail));
});

renderQuestion();

/* ===== 후기 슬라이더 ===== */
(function slider() {
  const track = $("#reviewTrack");
  const slides = $$(".review", track);
  const dotsWrap = $("#reviewDots");
  let index = 0;
  let timer;

  dotsWrap.innerHTML = slides.map((_, i) => `<button aria-label="${i + 1}번째 후기"></button>`).join("");
  const dots = $$("button", dotsWrap);

  function go(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, n) => d.classList.toggle("is-active", n === index));
  }

  function restart() {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 5000);
  }

  $("#prevReview").addEventListener("click", () => { go(index - 1); restart(); });
  $("#nextReview").addEventListener("click", () => { go(index + 1); restart(); });
  dots.forEach((d, i) => d.addEventListener("click", () => { go(i); restart(); }));

  // 터치 스와이프
  let startX = null;
  track.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  track.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
    startX = null;
  });

  go(0);
  restart();
})();

/* ===== 수강료: 월 결제 / 일시불 전환 ===== */
const billingSwitch = $("#billingSwitch");
billingSwitch.addEventListener("click", () => {
  const full = billingSwitch.getAttribute("aria-checked") !== "true";
  billingSwitch.setAttribute("aria-checked", String(full));
  $$(".price__amount").forEach((p) => {
    const strong = $("strong", p);
    const value = Number(full ? strong.dataset.full : strong.dataset.monthly);
    strong.textContent = value.toLocaleString("ko-KR");
    $(".price__unit", p).textContent = full ? "원 / 12주" : "원 / 월";
  });
});

// 요금제 버튼을 누르면 신청 폼의 요금제를 미리 선택
$$("[data-plan]").forEach((btn) =>
  btn.addEventListener("click", () => ($("#plan").value = btn.dataset.plan))
);

/* ===== 상담 신청 폼 ===== */
const form = $("#applyForm");
const courseSelect = $("#course");
courseSelect.insertAdjacentHTML(
  "beforeend",
  COURSES.map((c) => `<option value="${c.id}">${c.title}</option>`).join("")
);

const validators = {
  name: (v) => (v.trim().length >= 2 ? "" : "이름을 2자 이상 입력해주세요."),
  phone: (v) => (/^01[016789]-?\d{3,4}-?\d{4}$/.test(v.trim()) ? "" : "휴대폰 번호 형식을 확인해주세요."),
  course: (v) => (v ? "" : "관심 강의를 선택해주세요."),
};

function validateField(field) {
  const message = validators[field.name](field.value);
  field.classList.toggle("is-invalid", Boolean(message));
  field.parentElement.querySelector(".form__error").textContent = message;
  return !message;
}

Object.keys(validators).forEach((name) => {
  const field = form.elements[name];
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => field.classList.contains("is-invalid") && validateField(field));
});

// 전화번호 자동 하이픈
$("#phone").addEventListener("input", (e) => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 11);
  e.target.value = d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, d.length - 4)}-${d.slice(-4)}`;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const success = $("#formSuccess");
  success.textContent = "";

  const fieldsOk = Object.keys(validators).map((n) => validateField(form.elements[n])).every(Boolean);
  const agree = $("#agree");
  agree.parentElement.classList.toggle("is-invalid", !agree.checked);

  if (!fieldsOk || !agree.checked) {
    const firstInvalid = form.querySelector(".is-invalid input, input.is-invalid, select.is-invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const name = form.elements.name.value.trim();
  const course = COURSES.find((c) => c.id === courseSelect.value);
  // 실제 서비스에서는 여기서 서버로 전송합니다.
  success.textContent = `${name}님, '${course.title}' 상담 신청이 접수되었습니다. 곧 연락드릴게요! 🎉`;
  form.reset();
  $("#plan").value = "Standard";
});
