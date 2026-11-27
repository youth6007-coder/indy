// 페이지 생성기: _src/pages/*.html (본문) + 공통 머리글·바닥글 → 완성 HTML
// 실행: node _src/build.js   (프로젝트 폴더에서)
"use strict";
const fs = require("fs");
const path = require("path");
const site = require("./site.config.js");

const ROOT = path.resolve(__dirname, "..");
const PAGES = path.join(__dirname, "pages");

const NAV = [
  ["about", "about.html", "사무실 소개"],
  ["services", "services/index.html", "업무 분야"],
  ["calendar", "calendar.html", "세무 일정"],
  ["tools", "tools.html", "계산기 · 자가진단"],
  ["fee", "fee.html", "수수료"],
  ["insights", "insights/index.html", "칼럼"],
  ["faq", "faq.html", "자주 묻는 질문"],
];

const SERVICES = [
  ["opening.html", "개원 · 사업자등록"],
  ["bookkeeping.html", "기장 대행"],
  ["business-report.html", "사업장현황신고"],
  ["income-tax.html", "종합소득세 · 절세"],
  ["payroll.html", "강사 원천세 · 4대보험"],
  ["incorporation.html", "법인전환 · 분원 확장"],
];

// 본문 맨 위 <!-- key: value --> 머리말 읽기
function parse(file) {
  const raw = fs.readFileSync(file, "utf8");
  const m = raw.match(/^<!--([\s\S]*?)-->\s*/);
  const meta = {};
  if (m) {
    m[1].split(/\r?\n/).forEach((line) => {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    });
  }
  return { meta, body: m ? raw.slice(m[0].length) : raw };
}

const fill = (s, r) =>
  s.replace(/\{\{root\}\}/g, r)
   .replace(/\{\{site\.(\w+)\}\}/g, (_, k) => site[k] ?? "")
   .replace(/\{\{tel\}\}/g, site.phone.replace(/[^\d]/g, ""));

function head(meta, r) {
  const title = meta.title ? `${meta.title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  return `<!doctype html>
<html lang="ko" class="no-js">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${meta.desc || ""}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${site.name}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${meta.desc || ""}" />
  <link rel="preconnect" href="https://cdn.jsdelivr.net" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
  <link rel="stylesheet" href="${r}css/base.css" />
  <link rel="stylesheet" href="${r}css/components.css" />
  <link rel="stylesheet" href="${r}css/pages.css" />
</head>`;
}

function header(r) {
  const links = NAV.map(([key, href, label]) => `        <a href="${r}${href}" data-nav="${key}">${label}</a>`).join("\n");
  return `  <a class="skip" href="#main">본문 바로가기</a>
  <header class="header">
    <div class="container header__inner">
      <a href="${r}index.html" class="logo" aria-label="${site.name} 홈">
        <span class="logo__mark" aria-hidden="true">${site.name[0]}</span>
        <span class="logo__text">${site.name}<small>${site.tagline}</small></span>
      </a>
      <nav class="nav" id="nav" aria-label="주요 메뉴">
${links}
        <a href="${r}contact.html" class="btn btn--sm" data-nav="contact">상담 신청</a>
      </nav>
      <button class="nav-toggle" id="navToggle" aria-label="메뉴 열기" aria-expanded="false" aria-controls="nav">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;
}

function pageHero(meta, r) {
  if (!meta.heroTitle) return "";
  const crumbs = (meta.crumbs || "").split(";").map((c) => c.trim()).filter(Boolean).map((c) => {
    const [label, href] = c.split("|").map((x) => x.trim());
    return href ? `<li><a href="${r}${href}">${label}</a></li>` : `<li aria-current="page">${label}</li>`;
  });
  return `    <section class="page-hero">
      <div class="container">
        <ol class="crumbs" aria-label="현재 위치"><li><a href="${r}index.html">홈</a></li>${crumbs.join("")}</ol>
        ${meta.eyebrow ? `<p class="eyebrow">${meta.eyebrow}</p>` : ""}
        <h1>${meta.heroTitle}</h1>
        ${meta.heroLead ? `<p>${meta.heroLead}</p>` : ""}
        ${meta.heroExtra || ""}
      </div>
    </section>
`;
}

function cta(r) {
  return `
    <section class="cta-band">
      <div class="container cta-band__inner">
        <div>
          <h2>우리 학원 상황, 한 번 점검받아 보세요</h2>
          <p>첫 상담은 무료입니다. 세무사가 직접 연락드립니다.</p>
        </div>
        <div class="cta-band__btns">
          <a href="${r}contact.html" class="btn">상담 신청</a>
          <a href="tel:{{tel}}" class="btn btn--ghost">${site.phone}</a>
        </div>
      </div>
    </section>`;
}

function footer(r) {
  return `  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div>
          <div class="logo logo--light"><span class="logo__mark" aria-hidden="true">${site.name[0]}</span><span class="logo__text">${site.name}<small>${site.tagline}</small></span></div>
          <p class="footer__info">대표세무사 ${site.ceo} · 사업자등록번호 ${site.bizNo}<br />${site.address}<br />전화 ${site.phone} · ${site.email}</p>
        </div>
        <div>
          <h4>업무 분야</h4>
          <ul>${SERVICES.map(([f, l]) => `<li><a href="${r}services/${f}">${l}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4>학원 세무 정보</h4>
          <ul>
            <li><a href="${r}calendar.html">세무 일정</a></li>
            <li><a href="${r}tools.html">계산기 · 자가진단</a></li>
            <li><a href="${r}insights/index.html">칼럼</a></li>
            <li><a href="${r}faq.html">자주 묻는 질문</a></li>
          </ul>
        </div>
        <div>
          <h4>사무실</h4>
          <ul>
            <li><a href="${r}about.html">사무실 소개</a></li>
            <li><a href="${r}fee.html">수수료 안내</a></li>
            <li><a href="${r}contact.html">상담 신청 · 오시는 길</a></li>
          </ul>
        </div>
      </div>
      <div class="footer__bottom">
        <p>이 사이트의 내용은 일반적인 안내이며, 개별 사안은 상담을 통해 확인하시기 바랍니다.</p>
        <p><a href="${r}privacy.html">개인정보처리방침</a> · © <span id="year"></span> ${site.name}</p>
      </div>
    </div>
  </footer>`;
}

function build() {
  const files = fs.readdirSync(PAGES).filter((f) => f.endsWith(".html"));
  const built = [];
  for (const f of files) {
    const { meta, body } = parse(path.join(PAGES, f));
    if (!meta.path) throw new Error(`${f}: path 머리말이 없습니다`);
    const depth = meta.path.split("/").length - 1;
    const r = "../".repeat(depth);
    const scripts = ["common", ...(meta.scripts ? meta.scripts.split(",").map((s) => s.trim()) : [])];

    // 업무 상세 페이지의 옆 메뉴: {{services-aside}}
    const current = path.basename(meta.path);
    const svcAside = `<div class="card card--flat">
              <h4>업무 분야</h4>
              <ul>${SERVICES.map(([f, l]) => `<li><a href="${f}"${f === current ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}</ul>
            </div>
            <div class="card cta-card">
              <h4>이 업무, 상담받아 보세요</h4>
              <p>첫 상담은 무료입니다.</p>
              <a class="btn btn--sm btn--block" href="${r}contact.html?topic=${encodeURIComponent(meta.topic || "")}">상담 신청</a>
            </div>`;

    const html = [
      head(meta, r),
      `<body data-page="${meta.nav || ""}">`,
      header(r),
      `  <main id="main">`,
      pageHero(meta, r) + body.trimEnd().replace("{{services-aside}}", svcAside),
      meta.cta === "no" ? "" : cta(r),
      `  </main>`,
      footer(r),
      meta.fab === "no" ? "" : `  <a href="${r}contact.html" class="fab" aria-label="상담 신청">상담</a>`,
      scripts.map((s) => `  <script src="${r}js/${s}.js"></script>`).join("\n"),
      `</body>\n</html>\n`,
    ].filter(Boolean).join("\n");

    const out = path.join(ROOT, meta.path);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, fill(html, r), "utf8");
    built.push(meta.path);
  }

  // sitemap.xml
  const urls = built.sort().map((p) => `  <url><loc>${site.siteUrl}/${p.replace(/index\.html$/, "")}</loc></url>`).join("\n");
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, "utf8");
  fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`, "utf8");

  console.log(`${built.length}개 페이지 생성:\n  ` + built.sort().join("\n  "));
}

build();
