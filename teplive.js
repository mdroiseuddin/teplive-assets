/* ==========================================================================
    TEPLIVE.COM - CLEAN MASTER ENGINE V5 (2027)
    Zero Conflicts | Permanent HERO2 + Full Shimmer | Smart Sticky Sidebar
    Unified Font (Zero Jump) | Top 12 Categories (5+ Posts) | Full Responsive
    SEO & AdSense Policy-Safe | Native Blogger WebP (-rw) | Nothing Stripped
    Dev By Faridpur IT Team - 01642890942 (Whatsapp for any Work)
  ========================================================================== */

  /* >>> HERO AD SLOT: এখন Blogger Theme XML থেকে কন্ট্রোল হয় <<< */
  window.TEP_HERO_AD = window.TEP_HERO_AD || {
      image: "",
      link: "#",
      alt: "বিজ্ঞাপন"
  };

  (function () {
      "use strict";

      // =========================================================================
      // 0. CORE CONFIG & ENVIRONMENT FLAGS
      // =========================================================================
      const IS_HOME = (
          location.pathname === "/" ||
          location.pathname === "" ||
          location.pathname === "/index.html"
      );
      const MIN_CAT_POSTS = 6;   // ৫টির বেশি (৬+)। ৫টি সহ চাইলে 5 লিখুন
      const MAX_CAT_ITEMS = 12;  // সর্বোচ্চ ১২টি ক্যাটাগরি। ১০টি চাইলে 10 লিখুন
      const HERO_CACHE_KEY = "tep_hero_v5_cache";
      const HERO_CACHE_TTL = 120000; // ২ মিনিট (রি-ভিজিটে ইনস্ট্যান্ট লোড)

      const RAW_LOGO = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVXuH-IAqkrNpb0cQqMynYsXHEtCXNBEur46Klnrmzr55Cg_6ZGNI8koSxHm-QQxUZjBn8kDFpiF1Is56ENc4hvhWbqkC2o7TLy1AJ9oVCMSV5hpf9205uD49ph2jMEnTcScc96ZZQmIh4sz9w3mvNvZNMNMyVYwcSyGmnonriEzemShLDimuUy7LS/s1600-rw/teplive-logo-p.png";
      const ADSENSE_CLIENT = "ca-pub-9266148237599632";
      const ADSENSE_INARTICLE_SLOT = "9727904210";
      const ADSENSE_HERO_SLOT = "8827322215";
      const GA4_ID = "G-EWGN73KQS1";
      const ADSTERRA_BANNER_KEY = "0e70e225aca1cf59e6314e708ec52481";
      const ADSTERRA_NATIVE_KEY = "dd6a675c1019324f6e641f160ca5fa9e";
      const ADSTERRA_NATIVE_SRC = "https://bauval.org/21/" + ADSTERRA_NATIVE_KEY;
      const ADSTERRA_SOCIAL_SRC = "https://bauval.org/14/f626577a4e0a2111f1206a125dbaf7d2";
      const REVIEWS_API = "https://script.google.com/macros/s/AKfycbzf3rkudPWV8DIfsnfKEDzZeY_kBJ22mCz7UzHNtszXCWpoDFrSXx6MZ-8k1tGQ2Sw6/exec";

      if (IS_HOME) {
          document.documentElement.classList.add("tep-is-home");
      }

      // Fallback if any legacy wsrv.nl image URL ever fails
      document.addEventListener("error", function (e) {
          const el = e.target;
          if (el && el.tagName === "IMG" && el.src && el.src.indexOf("wsrv.nl/?url=") !== -1) {
              if (el.getAttribute("data-fb-done")) return;
              el.setAttribute("data-fb-done", "1");
              const raw = el.src.split("wsrv.nl/?url=")[1].split("&")[0];
              if (raw) el.src = decodeURIComponent(raw);
          }
      }, true);

      // Preconnect hints for faster fonts & Blogger WebP CDN
      function addPreconnect(href, crossOrigin) {
          if (!document.head || document.head.querySelector('link[rel="preconnect"][href="' + href + '"]')) return;
          const link = document.createElement("link");
          link.rel = "preconnect";
          link.href = href;
          if (crossOrigin) link.crossOrigin = "anonymous";
          document.head.appendChild(link);
      }
      addPreconnect("https://fonts.maateen.me", true);
      addPreconnect("https://blogger.googleusercontent.com", true);

      // =========================================================================
      // 1. MASTER UNIFIED CSS (RESPONSIVE + HERO2 + SHIMMER + STICKY SIDEBAR)
      // =========================================================================
      if (!document.getElementById("teplive-extra-css")) {
          const extraStyle = document.createElement("style");
          extraStyle.id = "teplive-extra-css";
          extraStyle.textContent = `

  /* Unified Typography Variables (Post Body + Categories Same Size) */
  :root {
      --tp-content-ff: "SolaimanLipi", "Noto Sans Bengali", "Hind Siliguri", Arial, sans-serif;
      --tp-content-fs: 17px;
      --tp-content-lh: 1.72;
      --tp-header-offset: 80px;
  }
  @media (min-width: 768px) { :root { --tp-content-fs: 18px; } }
  @media (min-width: 1024px) { :root { --tp-content-fs: 19px; } }

  /* Kill Legacy 1920px Scale Lock & Header Top Gap (Sticky Safe) */
  html,
  body,
  html.tep-locked,
  html.tep-locked body {
      margin: 0 !important;
      padding-top: 0 !important;
      top: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
      height: auto !important;
      min-height: 100vh !important;
      transform: none !important;
      transform-origin: 0 0 !important;
      overflow-x: clip !important;
      overflow-y: visible !important;
      box-sizing: border-box !important;
  }
  *, *::before, *::after { box-sizing: border-box; }
  html body.tep-modal-open { overflow: hidden !important; }
  html body .main-wrapper { margin-top: 0 !important; overflow: visible !important; }
  html body #navbar-iframe,
  html body .navbar,
  html body .skiptranslate,
  html body .goog-te-banner-frame,
  html body .tep-float-cat,
  html body .tep-post-skel,
  html body .tep-skel-wrap {
      display: none !important;
  }

  /* Disable Old Hero Permanently on Homepage Unless Network Completely Fails */
  html.tep-is-home:not(.tep-hero-fallback) .home-hero-layout,
  html body .home-hero-layout.tep-hero2-old {
      display: none !important;
      visibility: hidden !important;
  }
  html.tep-hero-fallback .home-hero-layout {
      display: grid !important;
      visibility: visible !important;
  }

  /* Disable Legacy Font Loading Skeleton Flash */
  html.tp-font-loading body .post-title-main,
  html.tp-font-loading body .post-meta-bar,
  html.tp-font-loading body .post-body-content > p:first-of-type {
      color: inherit !important;
      background: none !important;
      animation: none !important;
  }
  html.tp-font-loading body .post-title-main *,
  html.tp-font-loading body .post-meta-bar * {
      visibility: visible !important;
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: var(--brand-100, #f1f5f9); }
  ::-webkit-scrollbar-thumb { background: var(--brand-300, #cbd5e1); border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--brand-400, #94a3b8); }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

  /* Keyframe Animations */
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
  .animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
  @keyframes skShimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
  @keyframes skFadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fdwFloat { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-3px) scale(1.06); } }
  @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3px) rotate(-3deg); } 75% { transform: translateX(3px) rotate(3deg); } }
  @keyframes tprrFadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }

  /* Universal Skeleton & Smooth Image Reveal System */
  .sk-anim, .ad-loading-skeleton, .tep-sk {
      background: linear-gradient(90deg, #eef2f7 25%, #e2e8f0 50%, #eef2f7 75%) !important;
      background-size: 200% 100% !important;
      animation: skShimmer 1.35s ease-in-out infinite !important;
      border-radius: 4px;
  }
  .sk-reveal { animation: skFadeIn 0.32s ease-out both; }
  .sk-card-shell {
      background: var(--bg-white, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      padding: 12px;
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      height: 100%;
  }
  .sk-card-thumb { width: 100%; aspect-ratio: 16 / 9; border-radius: 3px; }
  .sk-line { height: 15px; border-radius: 3px; width: 100%; }
  .sk-line.w-85 { width: 85%; }
  .sk-line.w-65 { width: 65%; }
  .sk-line.sm { height: 12px; }
  .sk-list-row {
      display: flex;
      gap: 1rem;
      align-items: center;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
  }
  .sk-list-row:last-child { border-bottom: none; padding-bottom: 0; }
  .sk-list-thumb { width: 120px; aspect-ratio: 16 / 9; border-radius: 3px; flex-shrink: 0; }
  .sk-list-lines { flex-grow: 1; display: flex; flex-direction: column; gap: 8px; min-width: 0; }

  .tep-img-wrap {
      display: block;
      position: relative;
      overflow: hidden;
      width: 100%;
      background: linear-gradient(90deg, #eef2f7 25%, #e2e8f0 50%, #eef2f7 75%);
      background-size: 200% 100%;
      animation: skShimmer 1.35s ease-in-out infinite;
  }
  .tep-img-wrap.is-loaded,
  .sk-done {
      background: #f1f5f9 !important;
      animation: none !important;
  }
  .sk-img-wait,
  .tep-img-wrap img.tep-fade-img {
      opacity: 0;
      transition: opacity 0.28s ease;
  }
  .sk-img-ready,
  .tep-img-wrap img.tep-fade-img.is-loaded,
  .tep-img-wrap img.tep-lcp-img {
      opacity: 1 !important;
  }

  /* =========================================================================
    HERO2 - PERMANENT MINIMAL NEWS LAYOUT + PIXEL-MATCHED SHIMMER SKELETON
    ========================================================================= */
  .tep-hero2 {
      width: 100%;
      max-width: 100%;
      margin: 0 auto 28px;
      padding: 16px 12px 0;
      font-family: var(--tp-content-ff);
  }
  .tep-hero2-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
      align-items: start;
  }
  .tep-hero2-main { min-width: 0; }
  .tep-hero2-top {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 20px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
  }
  .tep-lead a { display: block; text-decoration: none; color: inherit; }
  .tep-lead .tep-img-wrap { aspect-ratio: 16 / 10; border-radius: 4px; margin-bottom: 12px; }
  .tep-lead img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .tep-lead h2 {
      font-size: 24px;
      line-height: 1.35;
      font-weight: 700;
      color: var(--brand-900, #0f172a);
      margin: 0 0 8px;
      transition: color 0.2s ease;
  }
  .tep-lead a:hover h2 { color: var(--brand-accent, #1d4ed8); }
  .tep-lead p {
      font-size: 16px;
      line-height: 1.62;
      color: var(--text-muted, #475569);
      margin: 0;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 4;
      overflow: hidden;
  }

  .tep-mid { display: flex; flex-direction: column; min-width: 0; }
  .tep-mid-item {
      display: grid;
      grid-template-columns: minmax(0, 1fr) clamp(112px, 31.5%, 130px);
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      align-items: start;
  }
  .tep-mid-item:first-child { padding-top: 0; }
  .tep-mid-item:last-child { border-bottom: none; padding-bottom: 0; }
  .tep-mid-text a { text-decoration: none; color: inherit; }
  .tep-mid-text h3 {
      font-size: 17px;
      line-height: 1.4;
      font-weight: 700;
      color: var(--brand-900, #0f172a);
      margin: 0 0 4px;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
      transition: color 0.2s ease;
  }
  .tep-mid-text a:hover h3 { color: var(--brand-accent, #1d4ed8); }
  .tep-mid-text p {
      font-size: 14.5px;
      line-height: 1.5;
      color: var(--text-muted, #64748b);
      margin: 0;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
  }
  .tep-mid-thumb .tep-img-wrap { aspect-ratio: 16 / 9; border-radius: 3px; }
  .tep-mid-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

  .tep-below {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      padding-top: 16px;
  }
  .tep-below-item {
      display: grid;
      grid-template-columns: minmax(0, 1fr) clamp(96px, 35%, 112px);
      gap: 10px;
      padding: 12px 0;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      align-items: start;
  }
  .tep-below-text { text-decoration: none; color: inherit; }
  .tep-below-text h3 {
      font-size: 16px;
      line-height: 1.45;
      font-weight: 700;
      color: var(--text-dark, #1e293b);
      margin: 0;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
      overflow: hidden;
      transition: color 0.2s ease;
  }
  .tep-below-text:hover h3 { color: var(--brand-accent, #1d4ed8); }
  .tep-below-thumb .tep-img-wrap { aspect-ratio: 16 / 9; border-radius: 3px; }
  .tep-below-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* HERO2 Sidebar */
  .tep-side {
      min-width: 0;
      background: transparent !important;
      border: none !important;
      padding: 0 !important;
  }
  .tep-side-inner {
      display: flex;
      flex-direction: column;
      gap: 20px;
      width: 100%;
      min-width: 0;
  }
  .tep-adslot {
      display: block;
      width: 100%;
      aspect-ratio: 6 / 5;
      border-radius: 4px;
      overflow: hidden;
      background: #f1f5f9;
      text-decoration: none;
  }
  .tep-adslot img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .tep-ad-ph {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      color: #64748b;
      gap: 4px;
      font-size: 14px;
      border: 1px dashed #cbd5e1;
      border-radius: 4px;
  }
  .tep-car { position: relative; overflow: hidden; border-radius: 4px; background: #0f172a; }
  .tep-car-track { display: flex; transition: transform 0.38s ease; }
  .tep-car-slide { min-width: 100%; position: relative; }
  .tep-car-slide a { display: block; position: relative; text-decoration: none; }
  .tep-car-slide .tep-img-wrap { aspect-ratio: 16 / 10; }
  .tep-car-slide img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .tep-car-slide h3 {
      position: absolute;
      left: 0; right: 0; bottom: 0;
      margin: 0;
      padding: 32px 12px 26px;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.86));
      color: #fff;
      font-size: 16px;
      line-height: 1.4;
      font-weight: 700;
  }
  .tep-car-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 32px;
      height: 32px;
      border: 0;
      border-radius: 50%;
      background: rgba(15, 23, 42, 0.6);
      color: #fff;
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2;
      transition: background 0.2s ease;
  }
  .tep-car-btn:hover { background: rgba(15, 23, 42, 0.88); }
  .tep-car-prev { left: 8px; }
  .tep-car-next { right: 8px; }
  .tep-car-dots {
    position: absolute;
    bottom: 0;
    left: 0; right: 0;
    display: flex;
    justify-content: center;
    gap: 2px;
    z-index: 2;
}
.tep-car-dot {
    width: 24px;
    height: 24px;
    border: 0;
    padding: 0;
    background: transparent;
    cursor: pointer;
    position: relative;
}
.tep-car-dot::after {
    content: "";
    position: absolute;
    left: 50%; top: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    transition: width 0.2s ease, background 0.2s ease;
}
.tep-car-dot.on::after { background: #fff; width: 18px; border-radius: 4px; }

  .tep-tabs {
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 4px;
      background: var(--bg-white, #fff);
      overflow: hidden;
  }
  .tep-tab-head {
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
  }
  .tep-tab-btn {
      background: #f8fafc;
      border: 0;
      padding: 11px 8px;
      font-family: var(--tp-content-ff);
      font-size: 16px;
      font-weight: 700;
      color: #475569;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      transition: color 0.2s ease, background 0.2s ease;
  }
  .tep-tab-btn.on {
      background: var(--bg-white, #fff);
      color: var(--brand-900, #0f172a);
      border-bottom-color: var(--brand-accent, #1d4ed8);
  }
  .tep-tab-pane { display: none; padding: 4px 14px; }
  .tep-tab-pane.on { display: block; }
  .tep-tab-list { list-style: none; margin: 0; padding: 0; }
  .tep-tab-list li { border-bottom: 1px solid #f1f5f9; }
  .tep-tab-list li:last-child { border-bottom: none; }
  .tep-tab-list a {
      display: block;
      padding: 10px 0;
      text-decoration: none;
      color: var(--text-dark, #1e293b);
      font-size: 16px;
      line-height: 1.48;
      font-weight: 600;
      transition: color 0.2s ease;
  }
  .tep-tab-list a:hover { color: var(--brand-accent, #1d4ed8); }

  /* HERO2 Skeleton Elements */
  .tep-sk-col { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
  .tep-sk-leadimg { width: 100%; aspect-ratio: 16 / 10; margin-bottom: 12px; }
  .tep-sk-leadtitle { width: 100%; height: 24px; margin-bottom: 8px; }
  .tep-sk-leadtitle.w75 { width: 75%; margin-bottom: 12px; }
  .tep-sk-line { width: 100%; height: 15px; }
  .tep-sk-line.sm { height: 12px; }
  .tep-sk-line.w95 { width: 95%; }
  .tep-sk-line.w90 { width: 90%; }
  .tep-sk-line.w80 { width: 80%; }
  .tep-sk-line.w70 { width: 70%; }
  .tep-sk-line.w65 { width: 65%; }
  .tep-sk-line.w60 { width: 60%; }
  .tep-sk-mid-item {
      display: grid;
      grid-template-columns: minmax(0, 1fr) clamp(112px, 31.5%, 130px);
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid #e5e7eb;
  }
  .tep-sk-mid-item:first-child { padding-top: 0; }
  .tep-sk-mid-item:last-child { border-bottom: none; padding-bottom: 0; }
  .tep-sk-thumb16x9 { width: 100%; aspect-ratio: 16 / 9; }
  .tep-sk-below-item {
      display: grid;
      grid-template-columns: minmax(0, 1fr) clamp(96px, 35%, 112px);
      gap: 10px;
      padding: 12px 0;
      border-bottom: 1px solid #e5e7eb;
  }
  .tep-sk-thumb-sm { width: 100%; aspect-ratio: 16 / 9; }
  .tep-sk-ad { width: 100%; aspect-ratio: 6 / 5; }
  .tep-sk-car { width: 100%; aspect-ratio: 16 / 10; }
  .tep-sk-tabs-box {
      border: 1px solid #e5e7eb;
      border-radius: 4px;
      padding: 0 14px 8px;
      background: #fff;
  }
  .tep-sk-tab-head {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      padding: 10px 0;
      border-bottom: 1px solid #e5e7eb;
  }
  .tep-sk-tab-btn { height: 22px; }
  .tep-sk-tab-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 11px 0;
      border-bottom: 1px solid #f1f5f9;
  }
  .tep-sk-tab-row:last-child { border-bottom: none; }

  @media (min-width: 768px) {
      .tep-hero2 { padding: 20px 0 0; }
      .tep-hero2-top { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 24px; }
      .tep-lead h2 { font-size: 28px; }
      .tep-below { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 20px; }
  }
  @media (min-width: 768px) and (max-width: 1023px) {
      .tep-side-inner {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          align-items: start;
      }
      .tep-side-inner .tep-tabs { grid-column: 1 / -1; }
  }
  @media (min-width: 1024px) {
      .tep-hero2-grid {
          grid-template-columns: minmax(0, 2.53fr) minmax(300px, 1fr);
          gap: 28px;
          align-items: stretch;
      }
      .tep-lead h2 { font-size: 32px; }
      .tep-below { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 18px; }
      .tep-side-inner {
          position: sticky;
          top: var(--tp-header-offset, 80px);
      }
  }
  @media (min-width: 1200px) {
      .tep-hero2-grid {
          grid-template-columns: minmax(0, 2.53fr) minmax(300px, 1fr);
          gap: 32px;
      }
  }

  /* Hero Left Column Horizontal Responsive Ad */
  .tep-hero-bottom-ad {
      display: block;
      width: 100%;
      max-width: 100%;
      min-height: 90px;
      margin: 18px 0 0;
      padding: 0;
      text-align: center;
      overflow: hidden;
      background: transparent;
      border: 0;
      box-sizing: border-box;
  }
  .tep-hero-bottom-ad ins.adsbygoogle {
      display: block;
      width: 100%;
      max-width: 100%;
  }
  .tep-hero-bottom-ad.collapsed-ad {
      display: none !important;
      min-height: 0 !important;
      margin: 0 !important;
  }
  @media (max-width: 767px) {
      .tep-hero-bottom-ad {
          min-height: 100px;
          margin: 14px 0 4px;
      }
  }

  /* =========================================================================
    SINGLE POST & SEARCH RESPONSIVE LAYOUT + SMART STICKY SIDEBAR (ZERO GAP)
    ========================================================================= */
  html body article.single-post-wrapper,
  html body #single-post-view {
      display: block !important;
      width: 100% !important;
      max-width: 1240px !important;
      margin-left: auto !important;
      margin-right: auto !important;
      padding-left: 16px !important;
      padding-right: 16px !important;
      overflow: visible !important;
  }
  html body .single-post-flex {
      display: grid !important;
      grid-template-columns: minmax(0, 1fr) !important;
      gap: 24px !important;
      width: 100% !important;
      align-items: start !important;
      overflow: visible !important;
  }
  html body .single-post-flex > .single-main-col,
  html body .single-post-flex > aside.home-sidebar-col,
  html body .single-post-flex > aside {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      overflow: visible !important;
  }
  html body .single-post-flex > aside.home-sidebar-col,
  html body .single-post-flex > aside {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      height: auto !important;
      max-height: none !important;
  }
  html body .tep-sticky-inner {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      width: 100%;
      min-width: 0;
  }
  html body .tep-sticky-inner .sidebar-sticky,
  html body .sidebar-widget-area,
  html body .sidebar-widget-box {
      position: static !important;
      top: auto !important;
      height: auto !important;
      max-height: none !important;
      overflow: visible !important;
      transform: none !important;
      opacity: 1 !important;
      visibility: visible !important;
      z-index: auto !important;
  }

  @media (min-width: 1024px) {
      html body article.single-post-wrapper,
      html body #single-post-view {
          padding-left: 24px !important;
          padding-right: 24px !important;
      }
      html body .single-post-flex {
          grid-template-columns: minmax(0, 1fr) 340px !important;
          gap: 32px !important;
          align-items: stretch !important;
      }
      html body .single-post-flex > aside.home-sidebar-col,
      html body .single-post-flex > aside {
          align-self: stretch !important;
      }
      html body .tep-sticky-inner {
          position: sticky !important;
          top: var(--tp-header-offset, 80px);
          gap: 1.75rem;
      }
  }
  @media (min-width: 1200px) {
    html body .single-post-flex {
        grid-template-columns: minmax(0, 1fr) 360px !important;
        gap: 40px !important;
    }
}
html body .is-static-page .single-post-flex {
    grid-template-columns: minmax(0, 1fr) !important;
}
html body .is-static-page .single-post-flex > aside {
    display: none !important;
}

  /* Unified Post Body Typography */
  html body #article-content,
  html body #article-content p,
  html body #article-content li,
  html body .post-body-content,
  html body .post-body-content p,
  html body .post-body-content li,
  html body .post-body,
  html body .post-body p,
  html body .post-body li {
      font-family: var(--tp-content-ff) !important;
      font-size: var(--tp-content-fs) !important;
      line-height: var(--tp-content-lh) !important;
  }

  /* Reading Progress Bar */
  #teplive-read-progress {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, var(--brand-accent, #1d4ed8), var(--brand-red, #dc2626));
      transform-origin: 0 50%;
      transform: scaleX(0);
      z-index: 9999;
      pointer-events: none;
      will-change: transform;
  }

  /* Lightweight Image Zoom Lightbox */
  #teplive-lightbox {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.92);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      z-index: 1000000;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      cursor: zoom-out;
      opacity: 0;
      transition: opacity 0.25s ease;
  }
  #teplive-lightbox.open { display: flex; opacity: 1; }
  #teplive-lightbox img {
      max-width: 94vw;
      max-height: 90vh;
      border-radius: 6px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
      object-fit: contain;
      transform: scale(0.95);
      transition: transform 0.25s ease;
  }
  #teplive-lightbox.open img { transform: scale(1); }
  #teplive-lightbox-close {
      position: absolute;
      top: 18px;
      right: 20px;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.15);
      color: #fff;
      border: none;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
  }
  #teplive-lightbox-close:hover { background: var(--brand-red, #dc2626); }

  /* Header Dynamic Article Title (Span for Clean SEO Hierarchy) */
  .header-article-title { display: block; line-height: 1.35; }

  /* Mobile Menu Overlay */
  .mobile-menu-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.7);
      z-index: 100;
      backdrop-filter: blur(4px);
      width: 100%;
      height: 100%;
  }
  .mobile-menu-overlay.show { display: block !important; }
  .mobile-menu-content {
      background: var(--bg-white, #fff);
      width: 85%;
      max-width: 320px;
      height: 100%;
      box-shadow: var(--shadow-lg, 0 10px 25px rgba(0,0,0,0.15));
      overflow-y: auto;
      transform: translateX(-100%);
      transition: transform 0.3s ease-in-out;
      display: flex;
      flex-direction: column;
  }
  .mobile-menu-content.open { transform: translateX(0); }
  .mobile-menu-header {
      padding: 1.25rem;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: var(--brand-50, #f8fafc);
  }
  .mobile-menu-header .drawer-logo-text { font-size: 1.875rem; font-weight: 800; color: var(--brand-900, #0f172a); letter-spacing: -0.025em; margin: 0; }
.mobile-menu-header .drawer-logo-text span { color: var(--brand-accent, #1d4ed8); font-size: 1.25rem; font-weight: 400; }
  .mobile-close-btn { color: var(--text-muted, #64748b); font-size: 1.5rem; background: none; border: none; cursor: pointer; padding: 0.25rem; transition: color 0.2s ease; }
  .mobile-close-btn:hover { color: var(--brand-red, #dc2626); }
  .mobile-lang-bar {
      padding: 0.75rem 1.5rem;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      background: var(--bg-white, #fff);
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      height: auto !important;
      flex-shrink: 0;
  }
  .mobile-nav-list { padding: 0; margin: 0; display: block; width: 100%; font-size: 16px; overflow-x: hidden; }
  .mobile-nav-list a {
      display: flex;
      align-items: center;
      padding: 12px 20px;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      font-weight: 700;
      color: var(--text-dark, #1e293b);
      transition: color 0.2s ease, background 0.2s ease;
  }
  .mobile-nav-list a:hover { color: var(--brand-accent, #1d4ed8); background: var(--brand-50, #f8fafc); }
  .mobile-nav-list .active-nav { color: var(--brand-accent, #1d4ed8); background: rgba(239, 246, 255, 0.5); }

  /* Sidebar Widgets & Category List (5+ Posts, Max 12, Same Font as Post Body) */
  .sidebar-widget-box {
      width: 100%;
      background: var(--bg-white, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 4px;
      box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,0.04));
      padding: 1rem;
  }
  @media (min-width: 640px) { .sidebar-widget-box { padding: 1.25rem; } }
  .sidebar-widget-title {
      font-size: 21px;
      font-weight: 700;
      color: var(--brand-900, #0f172a);
      margin: 0 0 1rem;
      border-left: 4px solid var(--brand-accent, #1d4ed8);
      padding-left: 12px;
      line-height: 1.2;
  }
  .sidebar-widget-area { width: 100%; display: flex; flex-direction: column; gap: 1.5rem; }
  @media (min-width: 1024px) { .sidebar-widget-area { gap: 1.75rem; } }
  .sidebar-sticky { display: flex; flex-direction: column; gap: 1.5rem; width: 100%; }

  html body .label-widget-list,
  html body .widget.Label ul,
  html body .widget-label ul {
      list-style: none !important;
      margin: 0 !important;
      padding: 0 !important;
  }
  html body .label-widget-list li.tep-cat-hide,
  html body .widget.Label li.tep-cat-hide,
  html body .widget-label li.tep-cat-hide {
      display: none !important;
  }
  html body .label-widget-list li,
  html body .widget.Label li,
  html body .widget-label li {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 10px !important;
      margin: 0 !important;
      padding: 0 !important;
      border-bottom: none !important;
  }
  html body .label-widget-list li:last-child,
  html body .widget.Label li:last-child,
  html body .widget-label li:last-child {
      border-bottom: none !important;
  }
  html body .label-widget-list li > a,
  html body .widget.Label li > a,
  html body .widget-label li > a {
      flex: 1 1 auto !important;
      min-width: 0 !important;
      display: flex !important;
      align-items: center !important;
      gap: 8px !important;
      font-family: var(--tp-content-ff) !important;
      font-size: 16px !important;
      line-height: 1.5 !important;
      padding: 8px 10px !important;
      margin: 0 !important;
      min-height: 0 !important;
      color: var(--text-dark, #1e293b) !important;
      font-weight: 500 !important;
      text-decoration: none !important;
      word-break: break-word !important;
      transition: color 0.2s ease;
  }
  html body .label-widget-list li > a span:not(.label-count),
  html body .widget.Label li > a span:not(.label-count),
  html body .widget-label li > a span:not(.label-count) {
      font-family: var(--tp-content-ff) !important;
      font-size: 16px !important;
      line-height: 1.5 !important;
      padding: 0 !important;
  }
  html body .label-widget-list li > a:hover,
  html body .widget.Label li > a:hover,
  html body .widget-label li > a:hover {
      color: var(--brand-accent, #1d4ed8) !important;
  }
  .label-widget-list .label-icon { color: #94a3b8; flex-shrink: 0; transition: color 0.2s ease; }
  .label-widget-list a:hover .label-icon { color: var(--brand-accent, #1d4ed8); }
  html body .label-widget-list .label-count,
  html body .widget.Label .label-count,
  html body .widget-label .label-count,
  html body .widget.Label li > span[dir="ltr"] {
      margin-left: auto !important;
      flex-shrink: 0 !important;
      white-space: nowrap !important;
      background: var(--brand-100, #f1f5f9);
      color: var(--text-muted, #475569);
      padding: 2px 10px !important;
      border-radius: 4px;
      font-size: 0.82em !important;
      font-weight: 700;
      line-height: 1.3 !important;
      transition: background 0.2s ease, color 0.2s ease;
  }
  .label-widget-list a:hover .label-count {
      background: var(--brand-accent, #1d4ed8);
      color: #fff;
  }

  /* Post Grid Cards & Responsive Related Grid */
  .grid-card {
      background: var(--bg-white, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 4px;
      padding: 10px;
      transition: box-shadow 0.22s ease, transform 0.22s ease;
  }
  .grid-card:hover { box-shadow: var(--shadow-md, 0 6px 16px rgba(15,23,42,0.08)); }
  .card-img-wrap {
      overflow: hidden;
      background: var(--brand-100, #f1f5f9);
      border-radius: 3px;
      width: 100%;
      aspect-ratio: 16 / 9;
      margin-bottom: 10px;
      position: relative;
  }
  .card-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.3s ease, opacity 0.28s ease; }
  .grid-card:hover .card-img-wrap img { transform: scale(1.03); }
  .card-title {
      font-family: var(--tp-content-ff);
      font-weight: 700;
      font-size: 18px;
      color: var(--brand-900, #0f172a);
      line-height: 1.42;
      margin: 0 0 6px;
      transition: color 0.2s ease;
      text-align: left;
  }
  @media (min-width: 640px) { .card-title { font-size: 19px; line-height: 1.38; } }
  .grid-card:hover .card-title { color: var(--brand-accent, #1d4ed8); }

  #advanced-related-posts {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
  }
  @media (min-width: 480px) { #advanced-related-posts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (min-width: 768px) { #advanced-related-posts { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; } }
  @media (min-width: 1024px) { #advanced-related-posts { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; } }

  /* In-Read "আরও পড়ুন" Minimal Box */
  .tep-inread {
      margin: 22px 0;
      padding: 14px 16px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-left: 4px solid var(--brand-accent, #1d4ed8);
      border-radius: 4px;
      font-family: var(--tp-content-ff);
  }
  .tep-inread-title {
      font-size: 17px;
      font-weight: 700;
      color: var(--brand-900, #0f172a);
      margin: 0 0 8px;
  }
  .tep-inread a {
      display: block;
      padding: 7px 0;
      border-top: 1px solid #e2e8f0;
      font-size: 16.5px;
      line-height: 1.48;
      font-weight: 600;
      color: var(--text-dark, #1e293b);
      text-decoration: none;
  }
  .tep-inread a:hover { color: var(--brand-accent, #1d4ed8); }

  /* Search & Label Page */
  .search-header-box { margin-bottom: 2rem; border-bottom: 3px solid var(--brand-900, #0f172a); padding-bottom: 12px; }
  .search-title { font-size: 26px; font-weight: 700; color: var(--brand-900, #0f172a); }
  @media (min-width: 768px) { .search-title { font-size: 32px; } }
  .search-results-list { display: flex; flex-direction: column; gap: 1.5rem; width: 100%; }
  .search-result-card {
      background: var(--bg-white, #fff);
      min-width: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      border: 1px solid var(--border-color, #e5e7eb);
      padding: 12px;
      border-radius: 4px;
      box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,0.04));
      transition: box-shadow 0.2s ease;
      gap: 1.25rem;
  }
  @media (min-width: 640px) { .search-result-card { flex-direction: row; } }
  .search-result-card:hover { box-shadow: var(--shadow-md, 0 6px 16px rgba(15,23,42,0.08)); }
  .search-card-img-wrap { width: 100%; flex-shrink: 0; display: block; }
  @media (min-width: 640px) { .search-card-img-wrap { width: 260px; } }
  .search-card-content { display: flex; flex-direction: column; flex-grow: 1; min-width: 0; padding: 4px 0; }
  .search-card-title {
      font-weight: 700;
      font-size: 21px;
      line-height: 1.35;
      margin-bottom: 8px;
      color: var(--brand-900, #0f172a);
      text-align: left;
  }
  @media (min-width: 768px) { .search-card-title { font-size: 23px; } }
  .search-result-card:hover .search-card-title { color: var(--brand-accent, #1d4ed8); }
  .search-card-snippet { color: var(--text-muted, #475569); font-size: 16.5px; margin-bottom: 8px; text-align: justify; line-height: 1.6; }

  /* Pagination */
  .pagination-area { margin-top: 2.5rem; border-top: 1px solid var(--border-color, #e5e7eb); padding-top: 1.5rem; }
  .pagination-flex { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; width: 100%; margin: 1.25rem 0; }
  .btn-paginate {
      background: var(--brand-900, #0f172a);
      color: #fff;
      padding: 10px 22px;
      border-radius: 4px;
      font-weight: 700;
      font-size: 16.5px;
      display: inline-flex;
      align-items: center;
      transition: background 0.2s ease;
  }
  .btn-paginate:hover { background: var(--brand-accent, #1d4ed8); }
  .btn-paginate i { margin: 0 8px; }

  /* Post Body Media & Responsive Tables */
  .post-body-content img,
  #article-content img {
      max-width: 100% !important;
      height: auto !important;
      cursor: zoom-in;
      transition: transform 0.2s ease, opacity 0.3s ease;
  }
  .post-body-content img:hover { transform: scale(1.008); }
  .post-body-content iframe,
  #article-content iframe {
      max-width: 100% !important;
  }
  .tp-table-wrap,
  html body .post-body-content div:has(> table),
  html body #article-content div:has(> table) {
      display: block !important;
      width: 100% !important;
      max-width: 100% !important;
      overflow-x: auto !important;
      overflow-y: hidden !important;
      -webkit-overflow-scrolling: touch !important;
      scrollbar-width: thin !important;
      margin: 16px 0;
  }
  html body .post-body-content table,
  html body #article-content table {
      display: table !important;
      width: max-content !important;
      min-width: 100% !important;
      max-width: none !important;
      table-layout: auto !important;
      border-collapse: collapse !important;
  }
  html body .post-body-content table th,
  html body .post-body-content table td,
  html body #article-content table th,
  html body #article-content table td {
      white-space: normal !important;
      overflow-wrap: break-word !important;
      padding: 8px 12px !important;
  }

  /* Tags, Author Bio, Comments, Reviews & Related Bottom */
  .post-tags-area {
      margin-top: 2.25rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border-color, #e5e7eb);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      width: 100%;
  }
  .tags-label { font-size: 16.5px; font-weight: 700; color: var(--text-dark, #1e293b); margin-right: 6px; display: flex; align-items: center; white-space: nowrap; }
  .tag-btn {
      background: var(--brand-100, #f1f5f9);
      color: var(--text-muted, #475569);
      padding: 6px 14px;
      font-size: 15.5px;
      font-weight: 700;
      border-radius: 4px;
      white-space: nowrap;
      transition: background 0.2s ease, color 0.2s ease;
  }
  .tag-btn:hover { background: var(--brand-accent, #1d4ed8); color: #fff; }

  .author-bio-box {
      margin-top: 2.5rem;
      background: var(--brand-50, #f8fafc);
      border: 1px solid var(--border-color, #e5e7eb);
      padding: 1.75rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      border-radius: 6px;
      width: 100%;
  }
  .author-bio-img-wrap {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      background: var(--brand-100, #f1f5f9);
      border: 2px solid var(--brand-accent, #1d4ed8);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      margin-bottom: 1rem;
  }
  .author-bio-img { object-fit: cover; width: 100%; height: 100%; }
  .author-bio-name { font-weight: 700; font-size: 22px; color: var(--brand-900, #0f172a); margin-bottom: 8px; }
  .author-bio-desc { font-size: 16.5px; color: var(--text-muted, #475569); margin-bottom: 1rem; line-height: 1.6; max-width: 42rem; }
  .author-bio-link {
      background: var(--brand-900, #0f172a);
      color: #fff;
      padding: 8px 22px;
      border-radius: 4px;
      font-size: 15.5px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      border: none;
      transition: background 0.2s ease;
  }
  .author-bio-link:hover { background: var(--brand-accent, #1d4ed8); }

  /* Comments Section */
  .comments-section-area { margin-top: 2.5rem; padding-top: 1.75rem; border-top: 2px solid var(--brand-900, #0f172a); width: 100%; }
  .comments-title { text-align: left; font-size: 24px; font-weight: 700; color: var(--brand-900, #0f172a); margin-bottom: 1.25rem; display: flex; align-items: center; }
  .comments-container { background: var(--bg-white, #fff); padding: 1.25rem; border: 1px solid var(--border-color, #e5e7eb); border-radius: 6px; }
  .comments-container iframe, #comments iframe, iframe#comment-editor { width: 100% !important; max-width: 100% !important; min-width: 0 !important; border: 0; }
  .comment-block { border-bottom: 1px solid var(--border-color, #e5e7eb); padding: 18px 0; }
  .comment-block:last-child { border-bottom: none; }
  .comment-author { font-weight: 700; font-size: 18px; color: var(--brand-900, #0f172a); margin-bottom: 4px; display: flex; align-items: center; }
  .comment-body { font-size: 17px; color: var(--text-muted, #475569); line-height: 1.65; margin-top: 5px; }
  .comment-footer { font-size: 14px; color: var(--text-muted, #64748b); margin-top: 10px; display: flex; justify-content: space-between; align-items: center; }
  .avatar-image-container img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }

  /* Reader Reviews Widget */
  .tprr-container { margin: 2.5rem 0; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; font-family: inherit; }
  .tprr-heading { font-size: 21px; font-weight: 700; color: #334155; }
  .tprr-pill { background-color: #f8fafc; border-radius: 50px; padding: 8px 24px; display: inline-flex; align-items: center; gap: 12px; border: 1px solid #e2e8f0; }
  .tprr-stars { display: flex; gap: 4px; color: #fbbf24; font-size: 22px; cursor: pointer; }
  .tprr-star-icon { transition: transform 0.2s ease; }
  .tprr-star-icon:hover { transform: scale(1.15); }
  .tprr-avg-txt { font-size: 14px; color: #475569; font-weight: 600; }
  .tprr-count-txt { font-size: 13px; color: #64748b; }
  .tprr-msg { color: #16a34a; font-size: 14px; font-weight: 700; margin-top: 4px; display: none; }
  .tprr-msg-show { display: block; animation: tprrFadeIn 0.3s ease; }
  .tprr-shimmer { background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%); background-size: 200% 100%; animation: skShimmer 1.5s infinite; color: transparent !important; border-radius: 4px; }

  /* Related Posts Bottom */
  .related-posts-bottom {
      margin-top: 3rem;
      padding: 2rem 16px 0;
      border-top: 1px solid var(--border-color, #e5e7eb);
      width: 100%;
      max-width: 1240px;
      margin-left: auto;
      margin-right: auto;
  }
  .related-bottom-title {
      text-align: left;
      font-size: 24px;
      font-weight: 700;
      color: var(--brand-900, #0f172a);
      margin: 0 0 1.25rem;
      border-left: 4px solid var(--brand-accent, #1d4ed8);
      padding-left: 12px;
      line-height: 1.2;
  }

  .error-btn { background: var(--brand-900, #0f172a); color: #fff; font-weight: 700; padding: 12px 28px; border-radius: 4px; display: inline-flex; align-items: center; gap: 8px; font-size: 17px; transition: background 0.2s ease; }
  .error-btn:hover { background: var(--brand-accent, #1d4ed8); }

  /* Safe Minimal Ads Wrapper */
  .responsive-ad-wrapper,
  .tep-adsterra-native-wrap {
      width: 100%;
      max-width: 100%;
      margin: 20px auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
  }
  .responsive-ad-wrapper.collapsed-ad,
  .tep-adsterra-native-wrap.collapsed-ad {
      display: none !important;
      margin: 0 !important;
      padding: 0 !important;
  }
  .responsive-ad-wrapper .adsense-slot { width: 100%; text-align: center; }
  .responsive-ad-wrapper .fallback-slot { width: 100%; max-width: 100%; justify-content: center; align-items: center; }
  .responsive-ad-wrapper .fallback-slot iframe { max-width: 100% !important; }
  .sk-ad-pending {
      min-height: 120px;
      border-radius: 6px;
      background: linear-gradient(90deg, #f8fafc 25%, #e2e8f0 50%, #f8fafc 75%);
      background-size: 200% 100%;
      animation: skShimmer 1.4s ease-in-out infinite;
  }
  .tep-ad-micro-label {
    font-size: 11px;
    letter-spacing: 0.04em;
    color: #64748b;
      text-transform: uppercase;
      margin-bottom: 4px;
  }

  /* Back to Top & Funny Donate (Compact) */
  .back-to-top {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      background: var(--brand-900, #0f172a);
      color: #fff;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
      transition: opacity 0.25s ease, transform 0.25s ease, background 0.25s ease;
      z-index: 50;
      cursor: pointer;
      border: 1px solid #374151;
      opacity: 0;
      transform: translateY(20px);
  }
  .back-to-top:hover { background: var(--brand-accent, #1d4ed8); }
  .back-to-top.show { display: flex !important; opacity: 1; transform: translateY(0); }
  #funny-donate-widget:hover { transform: scale(1.05); color: #fff; }
  .fdw-icon { width: 44px !important; height: 44px !important; max-width: 44px !important; object-fit: contain; border-radius: 50%; margin-top: -22px; margin-left: -6px; filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.4)); }
  .fdw-badge-3d { width: 32px !important; height: 32px !important; border-radius: 50%; background: linear-gradient(145deg, #fde047, #f59e0b); border: 2px solid #fff; display: flex; align-items: center; justify-content: center; margin-top: -12px; margin-left: -4px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3); animation: fdwFloat 2.4s ease-in-out infinite; flex-shrink: 0; }
  .fdw-badge-3d svg { width: 17px !important; height: 17px !important; }
  .fdw-content { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.1; }
  .fdw-label { font-size: 9px; font-weight: 700; opacity: 0.95; text-transform: uppercase; letter-spacing: 0.5px; }
  #fdw-counter { font-size: 14px; font-weight: 800; font-family: monospace; }
  #fdw-tooltip {
      position: absolute; bottom: 120%; left: 0; background: #dc2626; color: #fff; padding: 6px 10px;
      border-radius: 6px; font-size: 12px; font-weight: 700; white-space: nowrap;
      box-shadow: 0 4px 10px rgba(220, 38, 38, 0.3); opacity: 0; visibility: hidden;
      transition: opacity 0.25s ease, transform 0.25s ease; transform: translateY(8px); pointer-events: none;
  }
  #fdw-tooltip::after { content: ""; position: absolute; top: 100%; left: 20px; border-width: 6px; border-style: solid; border-color: #dc2626 transparent transparent transparent; }
  #funny-donate-widget.is-sad { background: linear-gradient(135deg, #ef4444, #b91c1c) !important; box-shadow: 0 4px 15px rgba(239, 68, 68, 0.4); animation: shake 0.5s ease-in-out; }
  #funny-donate-widget.is-sad #fdw-tooltip { opacity: 1; visibility: visible; transform: translateY(0); }

  /* Strictly Scoped Community Join Box (Never Touches Normal Post Links) */
  html body .community-join-wrapper {
      background: var(--bg-white, #fff) !important;
      border: 1px solid var(--border-color, #e2e8f0) !important;
      border-radius: 8px;
      padding: 22px 18px;
      margin: 24px 0;
      text-align: center;
      box-shadow: 0 2px 6px rgba(15, 23, 42, 0.03);
      color: #0f172a !important;
  }
  html body .community-join-wrapper .community-title {
      font-size: 20px;
      font-weight: 700;
      color: var(--brand-900, #0f172a) !important;
      margin: 0 0 8px;
  }
  html body .community-join-wrapper .community-desc {
      font-size: 15px;
      color: var(--text-muted, #475569) !important;
      margin: 0 0 18px;
      line-height: 1.6;
  }
  .community-buttons { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; }
  html body .community-join-wrapper .btn-join {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 11px 18px;
      border-radius: 6px;
      color: #ffffff !important;
      font-size: 15px;
      font-weight: 700;
      transition: opacity 0.2s ease, transform 0.2s ease;
      text-decoration: none;
      flex: 1 1 calc(33.333% - 10px);
      min-width: 140px;
      white-space: nowrap;
  }
  html body .community-join-wrapper .btn-join:hover { opacity: 0.9; transform: translateY(-1px); }
  html body .community-join-wrapper .btn-join.fb-join { background: #1877f2 !important; }
  html body .community-join-wrapper .btn-join.tg-join { background: #229ed9 !important; }
  html body .community-join-wrapper .btn-join.wa-join { background: #186100 !important; }
  html body .community-join-wrapper .btn-join i { font-size: 17px; }
  @media (max-width: 640px) {
      html body .community-join-wrapper .btn-join { flex: 1 1 100%; width: 100%; }
  }

  /* Mobile Floating Button Safe Offset (Above AdSense Anchor Ads) */
  @media (max-width: 767px) {
      #funny-donate-widget {
          bottom: 76px !important;
          left: 10px !important;
          transform: scale(0.88);
          transform-origin: left bottom;
      }
      .back-to-top {
          bottom: 76px !important;
          right: 12px !important;
          width: 40px;
          height: 40px;
      }
  }
  `;
          document.head.appendChild(extraStyle);
      }

      // =========================================================================
      // 2. HELPERS: ESCAPING, NATIVE BLOGGER WEBP (-rw), SCRIPT LOADER, SKELETONS
      // =========================================================================
      function esc(s) {
          return String(s || "").replace(/[&<>"']/g, function (c) {
              return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
          });
      }

      function safeUrl(u) {
          const str = String(u || "").trim();
          if (!str) return "#";
          if (str.indexOf("/") === 0 || str.indexOf("#") === 0 || /^https?:\/\//i.test(str)) return str;
          return "#";
      }

      function stripHtml(h) {
          if (!h) return "";
          if (typeof DOMParser !== "undefined") {
              const doc = new DOMParser().parseFromString(String(h), "text/html");
              return (doc.body ? doc.body.textContent : "").replace(/\s+/g, " ").trim();
          }
          return String(h).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
      }

      function toAsciiDigits(str) {
          return String(str || "").replace(/[০-৯]/g, function (d) {
              return String("০১২৩৪৫৬৭৮৯".indexOf(d));
          });
      }

      function toFastWebP(url, w, hCrop) {
          if (!url) url = RAW_LOGO;
          const size = w || 360;
          if (url.indexOf("blogger.googleusercontent.com") !== -1 || url.indexOf("googleusercontent.com") !== -1 || url.indexOf("bp.blogspot.com") !== -1) {
              const token = hCrop ? ("w" + size + "-h" + hCrop + "-c-rw") : ("w" + size + "-rw");
              return url
                  .replace(/\/(s|w|h)[0-9]+[^\/]*\//g, "/" + token + "/")
                  .replace(/\=(s|w|h)[0-9]+[^&?]*/g, "=" + token);
          }
          return url;
      }

      function getOptimizedThumb(entry, widthPx, heightPx) {
          const thumbUrl = (entry.media$thumbnail && entry.media$thumbnail.url) || "";
          if (!thumbUrl) {
              const html = (entry.content && entry.content.$t) || "";
              const m = html.match(/<img[^>]+src=["']([^"']+)/i);
              return m ? toFastWebP(m[1], widthPx, heightPx) : toFastWebP(RAW_LOGO, widthPx, heightPx);
          }
          if (thumbUrl.indexOf("youtube.com") !== -1) {
              return thumbUrl.replace(/(?:maxres|sd|hq|mq)?default\.jpg/i, widthPx && widthPx >= 480 ? "hqdefault.jpg" : "mqdefault.jpg");
          }
          return toFastWebP(thumbUrl, widthPx, heightPx);
      }

      function getPostUrl(entry) {
          if (!entry || !entry.link) return "#";
          for (let i = 0; i < entry.link.length; i++) {
              if (entry.link[i].rel === "alternate") return entry.link[i].href;
          }
          return "#";
      }

      function loadScript(src, attrs) {
          const s = document.createElement("script");
          s.src = src;
          s.async = true;
          if (attrs) Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); });
          (document.body || document.head || document.documentElement).appendChild(s);
          return s;
      }

      function onVisible(el, callback, margin) {
          if (!el) return;
          if ("IntersectionObserver" in window) {
              const io = new IntersectionObserver(function (entries, obs) {
                  if (entries[0].isIntersecting) { obs.disconnect(); callback(); }
              }, { rootMargin: margin || "280px 0px" });
              io.observe(el);
          } else {
              callback();
          }
      }

      function buildListSkeleton(count) {
          let html = "";
          for (let i = 0; i < count; i++) {
              html += `<li class="sk-list-row"><div class="sk-list-thumb sk-anim"></div><div class="sk-list-lines"><div class="sk-line sk-anim"></div><div class="sk-line w-85 sk-anim"></div><div class="sk-line w-65 sm sk-anim"></div></div></li>`;
          }
          return html;
      }

      function buildCardSkeleton(count) {
          let html = "";
          for (let i = 0; i < count; i++) {
              html += `<article class="sk-card-shell"><div class="sk-card-thumb sk-anim"></div><div class="sk-line sk-anim"></div><div class="sk-line w-65 sk-anim"></div></article>`;
          }
          return html;
      }

      function bindImageSkeletons(root) {
          const scope = root || document;
          scope.querySelectorAll("img").forEach(function (img) {
              if (img.getAttribute("data-sk-bound")) return;
              img.setAttribute("data-sk-bound", "1");
              const wrap = img.closest(".tep-img-wrap, .hero-featured-img-wrap, .list-item-img, .card-img-wrap, .post-featured-figure, .author-bio-img-wrap");
              const isPriority = img.getAttribute("fetchpriority") === "high";

              function markDone() {
                  img.classList.add("sk-img-ready", "is-loaded");
                  if (wrap) wrap.classList.add("sk-done", "is-loaded");
              }
              if (img.complete && img.naturalWidth !== 0) {
                  markDone();
              } else {
                  if (!isPriority) img.classList.add("sk-img-wait");
                  img.addEventListener("load", markDone, { once: true });
                  img.addEventListener("error", markDone, { once: true });
              }
          });
      }

      // =========================================================================
      // 3. SMART DYNAMIC STICKY SIDEBAR (ZERO SCROLLBAR, ZERO EMPTY GAP)
      // =========================================================================
      const stickyElements = [];
      let stickyResizeRaf = 0;

      function updateOneSticky(el) {
          if (!el) return;
          if (window.innerWidth < 1024) {
              el.style.removeProperty("position");
              el.style.removeProperty("top");
              return;
          }
          const vh = window.innerHeight || 800;
          const sh = el.offsetHeight || 0;
          const topGap = 80;
          const bottomGap = 24;
          el.style.setProperty("position", "sticky", "important");
          if (sh <= vh - topGap - bottomGap) {
              el.style.setProperty("top", topGap + "px", "important");
          } else {
              el.style.setProperty("top", Math.round(vh - sh - bottomGap) + "px", "important");
          }
      }

      function updateAllStickySidebars() {
          stickyElements.forEach(updateOneSticky);
      }

      function scheduleStickyUpdate() {
          if (stickyResizeRaf) return;
          stickyResizeRaf = requestAnimationFrame(function () {
              stickyResizeRaf = 0;
              updateAllStickySidebars();
          });
      }

      function clearBlockingOverflow(el) {
          let anc = el.parentElement;
          while (anc && anc !== document.documentElement) {
              const cs = window.getComputedStyle(anc);
              if (anc === document.body) {
                  if (cs.overflowY === "hidden" || cs.overflowY === "auto" || cs.overflowY === "scroll") {
                      anc.style.setProperty("overflow-y", "visible", "important");
                  }
                  if (cs.overflowX === "hidden" || cs.overflowX === "auto" || cs.overflowX === "scroll") {
                      anc.style.setProperty("overflow-x", "clip", "important");
                  }
              } else {
                  if (cs.overflow === "hidden" || cs.overflow === "auto" || cs.overflow === "scroll") {
                      anc.style.setProperty("overflow", "visible", "important");
                  } else {
                      if (cs.overflowY === "hidden" || cs.overflowY === "auto" || cs.overflowY === "scroll") {
                          anc.style.setProperty("overflow-y", "visible", "important");
                      }
                      if (cs.overflowX === "hidden" || cs.overflowX === "auto" || cs.overflowX === "scroll") {
                          anc.style.setProperty("overflow-x", "clip", "important");
                      }
                  }
              }
              anc = anc.parentElement;
          }
      }

      function registerStickyEl(el) {
          if (!el || stickyElements.indexOf(el) !== -1) return;
          stickyElements.push(el);
          clearBlockingOverflow(el);
          updateOneSticky(el);
          if (window.ResizeObserver && !el.getAttribute("data-ro-sticky")) {
              el.setAttribute("data-ro-sticky", "1");
              try {
                  new ResizeObserver(scheduleStickyUpdate).observe(el);
              } catch (e) {}
          }
      }

      function setupStickySidebars() {
          // Post / Search / Label sidebar (ignore hidden legacy hero aside)
          document.querySelectorAll(".single-post-flex > aside.home-sidebar-col, .single-post-flex > aside").forEach(function (aside) {
              if (aside.closest(".home-hero-layout, .tep-hero2")) return;
              let inner = aside.querySelector(":scope > .tep-sticky-inner");
              if (!inner) {
                  const kids = Array.prototype.slice.call(aside.children);
                  if (!kids.length) return;
                  inner = document.createElement("div");
                  inner.className = "tep-sticky-inner";
                  kids.forEach(function (k) { inner.appendChild(k); });
                  aside.appendChild(inner);
              }
              registerStickyEl(inner);
          });

          // Homepage HERO2 sticky sidebar
          const heroSideInner = document.querySelector(".tep-hero2-live .tep-side-inner");
          if (heroSideInner) registerStickyEl(heroSideInner);

          scheduleStickyUpdate();
      }

      // =========================================================================
      // 4. ZERO-FLASH PERMANENT HERO2 + PIXEL-MATCHED SHIMMER SKELETON
      // =========================================================================
      function buildHeroSkeletonHtml() {
          let mid = "";
          for (let i = 0; i < 5; i++) {
              mid += '<div class="tep-sk-mid-item"><div class="tep-sk-col"><div class="tep-sk tep-sk-line"></div><div class="tep-sk tep-sk-line w80"></div><div class="tep-sk tep-sk-line sm w95"></div><div class="tep-sk tep-sk-line sm w65"></div></div><div class="tep-sk tep-sk-thumb16x9"></div></div>';
          }
          let below = "";
          for (let j = 0; j < 9; j++) {
              below += '<div class="tep-sk-below-item"><div class="tep-sk-col"><div class="tep-sk tep-sk-line"></div><div class="tep-sk tep-sk-line w70"></div></div><div class="tep-sk tep-sk-thumb-sm"></div></div>';
          }
          let tabs = "";
          for (let k = 0; k < 7; k++) {
              tabs += '<div class="tep-sk-tab-row"><div class="tep-sk tep-sk-line"></div><div class="tep-sk tep-sk-line sm w60"></div></div>';
          }
          return '' +
              '<section class="tep-hero2 tep-hero2-skeleton" aria-hidden="true">' +
                '<div class="tep-hero2-grid">' +
                  '<div class="tep-hero2-main">' +
                    '<div class="tep-hero2-top">' +
                      '<div class="tep-lead">' +
                        '<div class="tep-sk tep-sk-leadimg"></div>' +
                        '<div class="tep-sk tep-sk-leadtitle"></div>' +
                        '<div class="tep-sk tep-sk-leadtitle w75"></div>' +
                        '<div class="tep-sk tep-sk-line sm w95"></div>' +
                        '<div class="tep-sk tep-sk-line sm w90"></div>' +
                        '<div class="tep-sk tep-sk-line sm w65"></div>' +
                      '</div>' +
                      '<div class="tep-mid">' + mid + '</div>' +
                    '</div>' +
                    '<div class="tep-below">' + below + '</div>' +
                  '</div>' +
                  '<aside class="tep-side"><div class="tep-side-inner">' +
                    '<div class="tep-sk tep-sk-ad"></div>' +
                    '<div class="tep-sk tep-sk-car"></div>' +
                    '<div class="tep-sk-tabs-box">' +
                      '<div class="tep-sk-tab-head"><div class="tep-sk tep-sk-tab-btn"></div><div class="tep-sk tep-sk-tab-btn"></div></div>' +
                      tabs +
                    '</div>' +
                  '</div></aside>' +
                '</div>' +
              '</section>';
      }

      function insertHeroSkeleton() {
          if (!IS_HOME || document.documentElement.classList.contains("tep-hero-fallback") || document.querySelector(".tep-hero2-live") || document.querySelector(".tep-hero2-skeleton")) return;
          const old = document.querySelector(".home-hero-layout");
          if (!old || !old.parentNode) return;
          const wrap = document.createElement("div");
          wrap.innerHTML = buildHeroSkeletonHtml();
          old.parentNode.insertBefore(wrap.firstChild, old);
      }

      function parseHeroPost(e) {
          return {
              t: (e.title && e.title.$t) || "",
              u: safeUrl(getPostUrl(e)),
              x: stripHtml((e.summary && e.summary.$t) || (e.content && e.content.$t) || "").slice(0, 420),
              i900: getOptimizedThumb(e, 900, 563),
              i640: getOptimizedThumb(e, 640, 400),
              i320: getOptimizedThumb(e, 320, 180),
              i256: getOptimizedThumb(e, 256, 144)
          };
      }

      function fetchHeroFeed(url) {
          return fetch(url, { credentials: "same-origin" }).then(function (r) {
              if (!r.ok) throw new Error("Feed fetch error");
              return r.json();
          }).then(function (j) {
              return ((j.feed && j.feed.entry) || []).map(parseHeroPost);
          });
      }

      function heroPicTag(src, alt, w, h, isLcp) {
          if (!src) return "";
          return '<span class="tep-img-wrap">' +
              '<img src="' + esc(src) + '" alt="' + esc(alt) + '" width="' + w + '" height="' + h + '" ' +
              (isLcp ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"') +
              ' decoding="async" class="' + (isLcp ? "tep-lcp-img" : "tep-fade-img") + '"/>' +
              '</span>';
      }

      function clampLeadDesc() {
          const h = document.querySelector(".tep-hero2-live .tep-lead h2");
          const p = document.querySelector(".tep-hero2-live .tep-lead p");
          if (!h || !p) return;
          const lh = parseFloat(getComputedStyle(h).lineHeight) || 38;
          const lines = Math.max(1, Math.round(h.offsetHeight / lh));
          p.style.webkitLineClamp = lines >= 2 ? "4" : "5";
      }

      function renderHero(posts, editors) {
          if (!IS_HOME || !posts || posts.length < 6) return false;
          if (document.querySelector(".tep-hero2-live")) return true;
          const old = document.querySelector(".home-hero-layout");
          if (!old || !old.parentNode) return false;

          const adCfg = window.TEP_HERO_AD || { image: "", link: "#", alt: "বিজ্ঞাপন" };
          const lead = posts[0];
          const mid = posts.slice(1, 6);
          const below = posts.slice(6, 15);
          const car = posts.slice(0, 5);
          const latest = posts.slice(0, 7);
          const edList = (editors && editors.length >= 3)
              ? editors.slice(0, 7)
              : posts.slice(Math.min(5, Math.max(0, posts.length - 5)), 12);

          const heroAdSrc = adCfg.image && !/\.gif(\?|#|$)/i.test(adCfg.image)
              ? toFastWebP(adCfg.image, 800)
              : adCfg.image;
          const adHtml = heroAdSrc
              ? '<a class="tep-adslot tep-img-wrap" href="' + esc(safeUrl(adCfg.link)) + '" target="_blank" rel="sponsored noopener"><img src="' + esc(heroAdSrc) + '" alt="' + esc(adCfg.alt) + '" width="600" height="500" loading="lazy" decoding="async" class="tep-fade-img"/></a>'
              : '<a class="tep-adslot" href="' + esc(safeUrl(adCfg.link)) + '" aria-label="' + esc(adCfg.alt) + '"><span class="tep-ad-ph"><b>বিজ্ঞাপন</b><span>300 × 250 — এখানে আপনার বিজ্ঞাপন দিন</span></span></a>';

          function listHtml(arr) {
              return '<ul class="tep-tab-list">' + arr.map(function (p) {
                  return '<li><a href="' + esc(safeUrl(p.u)) + '">' + esc(p.t) + '</a></li>';
              }).join("") + '</ul>';
          }

          const belowHtml = below.length
              ? '<div class="tep-below">' + below.map(function (p) {
                  return '<article class="tep-below-item">' +
                      '<a class="tep-below-text" href="' + esc(safeUrl(p.u)) + '"><h3>' + esc(p.t) + '</h3></a>' +
                      '<a class="tep-below-thumb" href="' + esc(safeUrl(p.u)) + '" tabindex="-1" aria-hidden="true">' + heroPicTag(p.i256, p.t, 256, 144, false) + '</a>' +
                  '</article>';
              }).join("") + '</div>'
              : '';

          const html = '' +
              '<section class="tep-hero2 tep-hero2-live sk-reveal" aria-label="প্রধান খবর">' +
                '<div class="tep-hero2-grid">' +
                  '<div class="tep-hero2-main">' +
                    '<div class="tep-hero2-top">' +
                      '<article class="tep-lead">' +
                        '<a href="' + esc(safeUrl(lead.u)) + '"><span class="tep-img-wrap"><img src="' + esc(lead.i640) + '" srcset="' + esc(lead.i640) + ' 640w, ' + esc(lead.i900) + ' 900w" sizes="(max-width: 767px) 100vw, 640px" alt="' + esc(lead.t) + '" width="900" height="563" loading="eager" fetchpriority="high" decoding="async" class="tep-lcp-img"/></span><h2>' + esc(lead.t) + '</h2></a>' +
                        '<p>' + esc(lead.x) + '</p>' +
                      '</article>' +
                      '<div class="tep-mid">' +
                        mid.map(function (p) {
                            return '<article class="tep-mid-item">' +
                                '<div class="tep-mid-text"><a href="' + esc(safeUrl(p.u)) + '"><h3>' + esc(p.t) + '</h3></a><p>' + esc(p.x) + '</p></div>' +
                                '<a class="tep-mid-thumb" href="' + esc(safeUrl(p.u)) + '" tabindex="-1" aria-hidden="true">' + heroPicTag(p.i320, p.t, 320, 180, false) + '</a>' +
                            '</article>';
                        }).join("") +
                      '</div>' +
                    '</div>' +
                    belowHtml +
                    '<div class="tep-hero-bottom-ad">' +
                      '<ins class="adsbygoogle" style="display:block" data-ad-client="' + ADSENSE_CLIENT + '" data-ad-slot="' + ADSENSE_HERO_SLOT + '" data-ad-format="horizontal" data-full-width-responsive="true"></ins>' +
                    '</div>' +
                  '</div>' +
                  '<aside class="tep-side"><div class="tep-side-inner">' +
                    adHtml +
                    '<div class="tep-car" aria-label="সাম্প্রতিক খবর">' +
                      '<div class="tep-car-track">' +
                        car.map(function (p) {
                            return '<div class="tep-car-slide"><a href="' + esc(safeUrl(p.u)) + '">' + heroPicTag(p.i640, p.t, 640, 400, false) + '<h3>' + esc(p.t) + '</h3></a></div>';
                        }).join("") +
                      '</div>' +
                      '<button type="button" class="tep-car-btn tep-car-prev" aria-label="আগের খবর">‹</button>' +
                      '<button type="button" class="tep-car-btn tep-car-next" aria-label="পরের খবর">›</button>' +
                      '<div class="tep-car-dots">' +
                        car.map(function (_, i) {
                            return '<button type="button" class="tep-car-dot' + (i ? "" : " on") + '" data-i="' + i + '" aria-label="স্লাইড ' + (i + 1) + '"></button>';
                        }).join("") +
                      '</div>' +
                    '</div>' +
                    '<div class="tep-tabs">' +
                      '<div class="tep-tab-head">' +
                        '<button type="button" class="tep-tab-btn on" data-p="0">সর্বশেষ</button>' +
                        '<button type="button" class="tep-tab-btn" data-p="1">এডিটর্স চয়েস</button>' +
                      '</div>' +
                      '<div class="tep-tab-pane on">' + listHtml(latest) + '</div>' +
                      '<div class="tep-tab-pane">' + listHtml(edList) + '</div>' +
                    '</div>' +
                  '</div></aside>' +
                '</div>' +
              '</section>';

          const wrap = document.createElement("div");
          wrap.innerHTML = html;
          const sec = wrap.firstChild;

          const skel = document.querySelector(".tep-hero2-skeleton");
          if (skel && skel.parentNode) skel.parentNode.replaceChild(sec, skel);
          else old.parentNode.insertBefore(sec, old);

          old.classList.add("tep-hero2-old");
          document.documentElement.classList.add("tep-hero-ready");

          bindImageSkeletons(sec);
          clampLeadDesc();
          if (document.fonts && document.fonts.ready) {
              document.fonts.ready.then(function () {
                  clampLeadDesc();
                  scheduleStickyUpdate();
              }).catch(function () {});
          }
          window.addEventListener("resize", clampLeadDesc, { passive: true });

          // Hero Carousel Controls
          const track = sec.querySelector(".tep-car-track");
          const dots = sec.querySelectorAll(".tep-car-dot");
          let idx = 0, timer = null;
          function go(i) {
              idx = (i + car.length) % car.length;
              track.style.transform = "translateX(-" + (idx * 100) + "%)";
              dots.forEach(function (d, j) { d.classList.toggle("on", j === idx); });
          }
          function auto() {
              clearInterval(timer);
              timer = setInterval(function () { go(idx + 1); }, 4500);
          }
          sec.querySelector(".tep-car-next").addEventListener("click", function () { go(idx + 1); auto(); });
          sec.querySelector(".tep-car-prev").addEventListener("click", function () { go(idx - 1); auto(); });
          dots.forEach(function (d) {
              d.addEventListener("click", function () { go(parseInt(d.getAttribute("data-i"), 10)); auto(); });
          });
          const carEl = sec.querySelector(".tep-car");
          carEl.addEventListener("mouseenter", function () { clearInterval(timer); });
          carEl.addEventListener("mouseleave", auto);
          auto();

          // Hero Tab Switcher
          sec.querySelectorAll(".tep-tab-btn").forEach(function (btn) {
              btn.addEventListener("click", function () {
                  sec.querySelectorAll(".tep-tab-btn").forEach(function (b) { b.classList.toggle("on", b === btn); });
                  const pIdx = parseInt(btn.getAttribute("data-p"), 10);
                  sec.querySelectorAll(".tep-tab-pane").forEach(function (pn, j) { pn.classList.toggle("on", j === pIdx); });
                  scheduleStickyUpdate();
              });
          });

          registerStickyEl(sec.querySelector(".tep-side-inner"));

          // Hero Bottom Responsive Ad (Safe Single Push + Collapse on Unfilled)
          (function initHeroBottomAd(tries) {
              tries = tries || 0;
              const wrap = sec.querySelector(".tep-hero-bottom-ad");
              if (!wrap) return;
              const ins = wrap.querySelector("ins.adsbygoogle");
              if (!ins) return;

              if (!wrap.getAttribute("data-ad-obs")) {
                  wrap.setAttribute("data-ad-obs", "1");
                  const syncStatus = function () {
                      const st = ins.getAttribute("data-ad-status");
                      if (st === "unfilled") {
                          wrap.classList.add("collapsed-ad");
                          scheduleStickyUpdate();
                      } else if (st === "filled") {
                          scheduleStickyUpdate();
                      }
                  };
                  if (window.MutationObserver) {
                      new MutationObserver(syncStatus).observe(ins, {
                          attributes: true,
                          attributeFilter: ["data-ad-status"]
                      });
                  }
                  syncStatus();
              }

              if (ins.getAttribute("data-adsbygoogle-status") || ins.getAttribute("data-tep-queued")) return;
              if (!monetizationLoaded) return;

              if (wrap.offsetWidth === 0 && tries < 20) {
                  setTimeout(function () { initHeroBottomAd(tries + 1); }, 250);
                  return;
              }
              if (wrap.offsetWidth === 0) return;
              ins.setAttribute("data-tep-queued", "1");
              try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
          })(0);

          return true;
      }

      function initHero2() {
          if (!IS_HOME) return;
          insertHeroSkeleton();

          let cached = null;
          try {
              const raw = sessionStorage.getItem(HERO_CACHE_KEY);
              if (raw) {
                  const parsed = JSON.parse(raw);
                  if (parsed && parsed.ts && (Date.now() - parsed.ts < HERO_CACHE_TTL) && parsed.posts && parsed.posts.length >= 6) {
                      cached = parsed;
                  }
              }
          } catch (e) {}

          let heroFallbackDone = false;
          let heroFallbackTimer = null;

          function applyHero(posts, editors) {
              if (heroFallbackDone) return;
              clearTimeout(heroFallbackTimer);
              if (!renderHero(posts, editors)) {
                  document.addEventListener("DOMContentLoaded", function () {
                      if (!heroFallbackDone) renderHero(posts, editors);
                  }, { once: true });
              }
          }

          function fallbackOldHero() {
              if (document.querySelector(".tep-hero2-live") || heroFallbackDone) return;
              heroFallbackDone = true;
              clearTimeout(heroFallbackTimer);
              const sk = document.querySelector(".tep-hero2-skeleton");
              if (sk) sk.remove();
              document.documentElement.classList.add("tep-hero-fallback");
          }

          if (cached) applyHero(cached.posts, cached.editors);

          function usePreFeed(pre, url) {
              if (pre && typeof pre.then === "function") {
                  return pre.then(function (j) {
                      if (j && j.feed && j.feed.entry) return j.feed.entry.map(parseHeroPost);
                      return fetchHeroFeed(url);
                  }).catch(function () { return fetchHeroFeed(url); });
              }
              return fetchHeroFeed(url);
          }

          Promise.all([
    usePreFeed(window.__tepPreHero, "/feeds/posts/summary?alt=json&max-results=15"),
    usePreFeed(window.__tepPreEditors, "/feeds/posts/summary/-/" + encodeURIComponent("এডিটর্স চয়েস") + "?alt=json&max-results=7").catch(function () { return []; })
]).then(function (res) {
              const posts = res[0] || [];
              const editors = res[1] || [];
              if (posts.length >= 6) {
                  try {
                      sessionStorage.setItem(HERO_CACHE_KEY, JSON.stringify({ ts: Date.now(), posts: posts, editors: editors }));
                  } catch (e) {}
                  if (!cached && !heroFallbackDone) applyHero(posts, editors);
              } else if (!cached) {
                  fallbackOldHero();
              }
          }).catch(function () {
              if (!cached) fallbackOldHero();
          });

          heroFallbackTimer = setTimeout(function () {
              if (!document.querySelector(".tep-hero2-live")) fallbackOldHero();
          }, 3500);
      }

      // =========================================================================
      // 5. TOP CATEGORY FILTER (STRICTLY >5 POSTS, MAX 12, HIGHEST COUNT FIRST)
      // =========================================================================
      function getCategoryCount(li) {
          const countEl = li.querySelector(".label-count");
          let raw = countEl ? countEl.textContent : "";
          if (!raw) {
              const spans = li.querySelectorAll("span");
              for (let i = spans.length - 1; i >= 0; i--) {
                  const st = toAsciiDigits(spans[i].textContent).trim();
                  if (/^[\(\[]?\s*\d+\s*[\)\]]?$/.test(st)) {
                      raw = st;
                      spans[i].classList.add("label-count");
                      break;
                  }
              }
          }
          if (!raw) return null;
          const nums = toAsciiDigits(raw).match(/\d+/g);
          return nums ? parseInt(nums[nums.length - 1], 10) : null;
      }

      function filterTopCategories() {
          document.querySelectorAll(".label-widget-list, .widget.Label ul, .widget-label ul").forEach(function (ul) {
              if (ul.closest("header, nav, footer, .mobile-menu-overlay, .post-tags-area, .post-tags")) return;
              const items = Array.prototype.slice.call(ul.querySelectorAll(":scope > li"));
              if (!items.length) return;

              const parsed = [];
              let hasCount = false;
              items.forEach(function (li) {
                  const cnt = getCategoryCount(li);
                  if (cnt !== null) hasCount = true;
                  parsed.push({ li: li, count: cnt === null ? 0 : cnt });
              });
              if (!hasCount) return;

              const eligible = parsed.filter(function (x) { return x.count >= MIN_CAT_POSTS; });
              const pool = eligible.length ? eligible : parsed;
              pool.sort(function (a, b) { return b.count - a.count; });

              const topItems = pool.slice(0, MAX_CAT_ITEMS);
              const keepSet = new Set();
              topItems.forEach(function (x) { keepSet.add(x.li); });

              const needsOrder = topItems.some(function (x, idx) { return items[idx] !== x.li; });
              if (needsOrder) {
                  const frag = document.createDocumentFragment();
                  topItems.forEach(function (x) { frag.appendChild(x.li); });
                  parsed.forEach(function (x) { if (!keepSet.has(x.li)) frag.appendChild(x.li); });
                  ul.appendChild(frag);
              }

              parsed.forEach(function (x) {
                  x.li.style.removeProperty("display");
                  x.li.classList.toggle("tep-cat-hide", !keepSet.has(x.li));
              });
          });
          scheduleStickyUpdate();
      }

      // =========================================================================
      // 6. INTERACTIVE GLOBALS (Comments Like/Dislike & Lazy Google Translate)
      // =========================================================================
      window.toggleLikeAction = function (btn) {
          const span = btn.querySelector("span"), icon = btn.querySelector("i"), dislikeBtn = btn.nextElementSibling;
          if (btn.classList.contains("liked")) {
              btn.classList.remove("liked"); btn.style.color = "var(--text-muted)"; btn.style.borderColor = "transparent";
              icon.className = "far fa-thumbs-up"; span.innerText = "";
          } else {
              btn.classList.add("liked"); btn.style.color = "var(--brand-accent)"; btn.style.borderColor = "var(--brand-accent)";
              icon.className = "fas fa-thumbs-up"; span.innerText = "1";
              if (dislikeBtn && dislikeBtn.classList.contains("disliked")) window.toggleDislikeAction(dislikeBtn);
          }
      };
      window.toggleDislikeAction = function (btn) {
          const icon = btn.querySelector("i"), likeBtn = btn.previousElementSibling;
          if (btn.classList.contains("disliked")) {
              btn.classList.remove("disliked"); btn.style.color = "var(--text-muted)"; btn.style.borderColor = "transparent";
              icon.className = "far fa-thumbs-down";
          } else {
              btn.classList.add("disliked"); btn.style.color = "var(--brand-red)"; btn.style.borderColor = "var(--brand-red)";
              icon.className = "fas fa-thumbs-down";
              if (likeBtn && likeBtn.classList.contains("liked")) window.toggleLikeAction(likeBtn);
          }
      };

      let gtLoaded = false, pendingLang = null;
      window.googleTranslateElementInit = function () {
          if (window.google && window.google.translate) {
              new window.google.translate.TranslateElement({
                  pageLanguage: "bn",
                  includedLanguages: "en,bn,hi,ar,es,fr",
                  autoDisplay: false
              }, "hidden_google_translate");
              if (pendingLang) setTimeout(function () { applyTranslation(pendingLang); }, 600);
          }
      };
      function ensureGT() {
          if (gtLoaded) return;
          gtLoaded = true;
          loadScript("https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit");
      }
      function applyTranslation(langCode) {
          const sf = document.querySelector("select.goog-te-combo");
          if (sf) {
              sf.value = langCode;
              sf.dispatchEvent(new Event("change"));
              pendingLang = null;
          } else {
              setTimeout(function () {
                  const r = document.querySelector("select.goog-te-combo");
                  if (r) { r.value = langCode; r.dispatchEvent(new Event("change")); pendingLang = null; }
              }, 900);
          }
      }
      window.translatePage = function (langCode) {
          document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
          pendingLang = langCode;
          if (!gtLoaded) ensureGT(); else applyTranslation(langCode);
      };
      window.resetLanguage = function () {
          document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
          const sf = document.querySelector("select.goog-te-combo");
          if (sf) { sf.selectedIndex = 0; sf.dispatchEvent(new Event("change")); }
          const h = window.location.hostname, p = h.split("."), base = p.length > 2 ? p.slice(-2).join(".") : h;
          ["", h, "." + h, base, "." + base].forEach(function (d) {
              document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/" + (d ? "; domain=" + d : "");
          });
          window.localStorage.removeItem("googtrans");
          window.sessionStorage.removeItem("googtrans");
          setTimeout(function () {
              window.location.replace(window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search);
          }, 150);
      };
      window.toggleLangMenu = function (btn) {
          const menu = btn.nextElementSibling;
          document.querySelectorAll(".lang-menu").forEach(function (m) { if (m !== menu) m.classList.remove("show"); });
          if (menu) menu.classList.toggle("show");
      };

      // =========================================================================
      // 7. UNIFIED FEED RENDERERS (Education, Related 8, Sidebar, Header, Jobs)
      // =========================================================================
      window.processEduPosts = function (data) {
          const c = document.getElementById("cat-education-box");
          if (!c) return;
          const entries = (data && data.feed && data.feed.entry) || [];
          if (entries.length > 0) {
              let html = "";
              entries.slice(0, 8).forEach(function (e) {
                  const t = (e.title && e.title.$t) || "";
                  const u = safeUrl(getPostUrl(e));
                  const img = getOptimizedThumb(e, 360, 202);
                  html += `<article class="grid-card group sk-reveal"><a class="block flex-grow" href="${esc(u)}"><div class="card-img-wrap"><img class="w-full h-full img-hover-zoom" width="360" height="202" decoding="async" loading="lazy" src="${esc(img)}" alt="${esc(t)}"/></div><h3 class="card-title line-clamp-2">${esc(t)}</h3></a></article>`;
              });
              c.innerHTML = html;
              bindImageSkeletons(c);
          } else {
              c.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);text-align:center;padding:20px 0;">এই ক্যাটাগরিতে কোনো পোস্ট নেই।</p>';
          }
      };

      function extractUniqueEntries(data, excludeUrl) {
    const out = [], seen = {};
    const norm = function (x) { return String(x || "").split("?")[0].split("#")[0].replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").toLowerCase(); };
    const cleanCur = norm(excludeUrl || location.href);
    ((data && data.feed && data.feed.entry) || []).forEach(function (e) {
        const u = getPostUrl(e);
        const cleanU = norm(u);
              if (!u || u === "#" || seen[cleanU] || cleanU === cleanCur) return;
              seen[cleanU] = 1;
              out.push({
                  t: (e.title && e.title.$t) || "",
                  u: safeUrl(u),
                  img: getOptimizedThumb(e, 360, 202)
              });
          });
          return out;
      }

      function renderRelatedCards(list) {
          const c = document.getElementById("advanced-related-posts");
          if (!c) return;
          if (!list.length) {
              c.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);">এই ক্যাটাগরিতে আরও কোনো পোস্ট নেই।</p>';
              return;
          }
          c.innerHTML = list.slice(0, 8).map(function (p) {
              return `<article class="grid-card group sk-reveal"><a class="block flex-grow" href="${esc(p.u)}"><div class="card-img-wrap"><img class="w-full h-full img-hover-zoom" width="360" height="202" decoding="async" loading="lazy" src="${esc(p.img)}" alt="${esc(p.t)}"/></div><h4 class="card-title line-clamp-3">${esc(p.t)}</h4></a></article>`;
          }).join("");
          bindImageSkeletons(c);
      }

      window.tepCopyLink = function (btn) {
    const u = btn.getAttribute("data-url") || location.href;
    const done = function () {
        const icon = btn.querySelector("i");
        if (icon) { icon.className = "fas fa-check"; setTimeout(function () { icon.className = "fas fa-link"; }, 2000); }
        let toast = document.getElementById("tep-toast");
        if (!toast) {
            toast = document.createElement("div");
            toast.id = "tep-toast";
            toast.style.cssText = "position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);background:#0f172a;color:#fff;padding:10px 20px;border-radius:999px;font-size:15px;font-weight:600;z-index:99999;opacity:0;transition:all .3s ease;pointer-events:none;box-shadow:0 8px 24px rgba(0,0,0,.25);";
            document.body.appendChild(toast);
        }
        toast.textContent = "লিঙ্ক কপি হয়েছে ✓";
        requestAnimationFrame(function () { toast.style.opacity = "1"; toast.style.transform = "translateX(-50%) translateY(0)"; });
        clearTimeout(toast._t);
        toast._t = setTimeout(function () { toast.style.opacity = "0"; toast.style.transform = "translateX(-50%) translateY(20px)"; }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(u).then(done).catch(function () { window.prompt("লিঙ্ক কপি করুন:", u); });
    } else {
        window.prompt("লিঙ্ক কপি করুন:", u);
    }
};

let relBaseList = [], relFillDone = false;
      window.tepRelFillRecent = function (data) {
          if (relFillDone) return;
          relFillDone = true;
          const c = document.getElementById("advanced-related-posts");
          const cur = (c && c.getAttribute("data-current")) || location.href;
          const extra = extractUniqueEntries(data, cur).filter(function (p) {
              return !relBaseList.some(function (x) { return x.u === p.u; });
          });
          renderRelatedCards(relBaseList.concat(extra));
      };

      window.processAdvancedRelated = function (data) {
          const c = document.getElementById("advanced-related-posts");
          if (!c) return;
          const cur = c.getAttribute("data-current") || location.href;
          relBaseList = extractUniqueEntries(data, cur);
          if (relBaseList.length >= 8) {
              relFillDone = true;
              renderRelatedCards(relBaseList);
          } else {
              relFillDone = false;
              loadScript("/feeds/posts/summary?alt=json-in-script&max-results=12&callback=tepRelFillRecent");
              setTimeout(function () {
                  if (!relFillDone) { relFillDone = true; renderRelatedCards(relBaseList); }
              }, 6000);
          }
      };

      function renderSidebarPosts(data, cid) {
          const c = document.getElementById(cid);
          if (!c) return;
          const entries = (data && data.feed && data.feed.entry) || [];
          if (entries.length > 0) {
              let html = "";
              entries.forEach(function (e) {
                  const t = (e.title && e.title.$t) || "";
                  const u = safeUrl(getPostUrl(e));
                  const img = getOptimizedThumb(e, 240, 135);
                  html += `<li class="article-border sk-reveal"><a class="list-item-link group" href="${esc(u)}"><div class="list-item-img"><img class="w-full h-full img-hover-zoom" width="130" height="73" decoding="async" loading="lazy" src="${esc(img)}" alt="${esc(t)}"/></div><div class="list-item-content"><h3 class="list-item-title line-clamp-3">${esc(t)}</h3></div></a></li>`;
              });
              c.innerHTML = html;
              bindImageSkeletons(c);
          } else {
              c.innerHTML = '<p style="color:var(--text-muted);font-size:15px;padding:8px 0;">কোনো পোস্ট পাওয়া যায়নি।</p>';
          }
          scheduleStickyUpdate();
      }
      window.processRecentPostsSearch = function (d) { renderSidebarPosts(d, "recent-posts-list-search"); };
      window.processRecentPostsPost = function (d) { renderSidebarPosts(d, "recent-posts-list-post"); };
      window.processRelatedPostsSidebar = function (d) { renderSidebarPosts(d, "related-posts-list"); };
      window.processEditorPosts = function (d) { renderSidebarPosts(d, "editor-posts-list"); };

      window.processHeaderPosts = function (data) {
          const c = document.getElementById("header-dynamic-posts");
          if (!c) return;
          const entries = (data && data.feed && data.feed.entry) || [];
          if (entries.length > 0) {
              let html = "";
              entries.forEach(function (e, idx) {
                  const t = (e.title && e.title.$t) || "";
                  const u = safeUrl(getPostUrl(e));
                  const img = getOptimizedThumb(e, 150, 110);
                  html += `<a class="header-article-link sk-reveal ${idx === 0 ? "" : "bordered"}" href="${esc(u)}"><img alt="${esc(t)}" class="header-article-img" width="75" height="55" decoding="async" loading="lazy" src="${esc(img)}"/><div style="display:flex;align-items:flex-start;gap:6px;min-width:0;"><span class="red-dot"></span><span class="header-article-title">${esc(t)}</span></div></a>`;
              });
              c.innerHTML = html;
              bindImageSkeletons(c);
          }
      };

      function loadCategorySections() {
    [
        ["জাতীয়", "এইচএসসি", ["HSC"], "HSC", 4],
        ["খেলাধুলা", "স্পোর্টস", ["Sports"], "Sports", 4],
        ["মতামত", "ইনফো", ["Info"], "Info", 4],
        ["প্রযুক্তি", "টেক", ["Technology", "প্রযুক্তি"], "প্রযুক্তি", 4],
        ["শিক্ষা", "চাকরির খবর", ["চাকরির খবর"], "চাকরির খবর", 4],
        ["Job", "সরকারি চাকরি", ["সরকারি চাকরি"], "সরকারি চাকরি", 8]
    ].forEach(function (cfg) {
        const link = document.querySelector('.post-grid-container a[href="/search/label/' + cfg[0] + '"]');
        const section = link ? link.closest(".post-grid-container") : null;
        const grid = section ? section.querySelector(".grid-layout") : null;
        if (!grid) return;
        const title = section.querySelector(".section-title");
        if (title) title.textContent = cfg[1];
        link.setAttribute("href", "/search/label/" + cfg[3]);
        grid.innerHTML = buildCardSkeleton(cfg[4]);
        onVisible(grid, function () {
            Promise.all(cfg[2].map(function (label) {
                return fetch("/feeds/posts/summary/-/" + encodeURIComponent(label) + "?alt=json&max-results=" + cfg[4], { credentials: "same-origin" })
                    .then(function (r) { return r.ok ? r.json() : null; })
                    .catch(function () { return null; });
            })).then(function (results) {
                const seen = {}, entries = [];
                results.forEach(function (data) {
                    ((data && data.feed && data.feed.entry) || []).forEach(function (e) {
                        const u = getPostUrl(e);
                        if (!u || seen[u]) return;
                        seen[u] = 1;
                        entries.push(e);
                    });
                });
                entries.sort(function (a, b) {
                    return String((b.published && b.published.$t) || "").localeCompare(String((a.published && a.published.$t) || ""));
                });
                if (!entries.length) { section.style.display = "none"; return; }
                grid.innerHTML = entries.slice(0, cfg[4]).map(function (entry) {
                    const t = (entry.title && entry.title.$t) || "";
                    const u = safeUrl(getPostUrl(entry));
                    const img = getOptimizedThumb(entry, 600, 338);
                    return `<article class="grid-card group sk-reveal"><a class="block flex-grow" href="${esc(u)}"><div class="card-img-wrap"><img class="w-full h-full img-hover-zoom" width="600" height="338" decoding="async" loading="lazy" src="${esc(img)}" alt="${esc(t)}"/></div><h3 class="card-title line-clamp-2">${esc(t)}</h3></a></article>`;
                }).join("");
                bindImageSkeletons(grid);
            });
        }, "900px 0px");
    });
}

function loadJobsSection() {
          const link = document.querySelector('.post-grid-container a[href*="/search/label/Job"]');
          if (!link) return;
          const section = link.closest(".post-grid-container");
          const grid = section ? section.querySelector(".grid-layout") : null;
          if (!grid || grid.querySelector(".grid-card")) return;

          if (!grid.querySelector(".sk-card-shell")) grid.innerHTML = buildCardSkeleton(6);
          const jobsReq = (window.__tepPreJobs && typeof window.__tepPreJobs.then === "function")
              ? window.__tepPreJobs.then(function (j) {
                  if (j && j.feed) return j;
                  return fetch("/feeds/posts/summary/-/Job?alt=json&max-results=6", { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw 0; return r.json(); });
              })
              : fetch("/feeds/posts/summary/-/Job?alt=json&max-results=6", { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw 0; return r.json(); });
          jobsReq
              .then(function (data) {
                  const entries = (data.feed && data.feed.entry) || [];
                  if (!entries.length) {
                      grid.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);text-align:center;padding:20px 0;">এই বিভাগে এখন কোনো পোস্ট নেই।</p>';
                      return;
                  }
                  grid.innerHTML = entries.slice(0, 6).map(function (entry) {
                      const t = (entry.title && entry.title.$t) || "";
                      const u = safeUrl(getPostUrl(entry));
                      const img = getOptimizedThumb(entry, 600, 338);
                      return `<article class="grid-card group sk-reveal"><a class="block flex-grow" href="${esc(u)}"><div class="card-img-wrap"><img class="w-full h-full img-hover-zoom" width="600" height="338" decoding="async" loading="lazy" src="${esc(img)}" alt="${esc(t)}"/></div><h3 class="card-title line-clamp-2">${esc(t)}</h3></a></article>`;
                  }).join("");
                  bindImageSkeletons(grid);
              })
              .catch(function () {
                  grid.innerHTML = "";
              });
      }

      // =========================================================================
      // 8. POLICY-SAFE SINGLE MONETIZATION & ANALYTICS ENGINE (ZERO DUPLICATES)
      // =========================================================================
      function renderAdsterraBannerFallback(container) {
          if (!container || container.getAttribute("data-scripts-executed")) return;
          container.setAttribute("data-scripts-executed", "true");
          container.style.display = "flex";
          const iframe = document.createElement("iframe");
          iframe.title = "Advertisement";
          iframe.width = "300";
          iframe.height = "250";
          iframe.frameBorder = "0";
          iframe.scrolling = "no";
          iframe.style.cssText = "border:0;overflow:hidden;max-width:100%;width:300px;height:250px;";
          iframe.srcdoc = `<!DOCTYPE html><html><body style="margin:0;padding:0;display:flex;justify-content:center;align-items:center;"><script>atOptions={'key':'${ADSTERRA_BANNER_KEY}','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src="https://www.highperformanceformat.com/${ADSTERRA_BANNER_KEY}/invoke.js"><\/script></body></html>`;
          container.innerHTML = "";
          container.appendChild(iframe);
      }

      function initSingleNativeAd() {
          if (document.getElementById("container-" + ADSTERRA_NATIVE_KEY)) return;
          const rel = document.querySelector(".related-posts-bottom");
          if (!rel || !rel.parentNode) return;
          const box = document.createElement("div");
          box.className = "tep-adsterra-native-wrap no-print";
          box.setAttribute("aria-label", "Advertisement");
          box.innerHTML = `<span class="tep-ad-micro-label">Advertisement</span><div id="container-${ADSTERRA_NATIVE_KEY}" style="width:100%;"></div>`;
          rel.parentNode.insertBefore(box, rel);

          onVisible(box, function () {
              const s = document.createElement("script");
              s.async = true;
              s.setAttribute("data-cfasync", "false");
              s.src = ADSTERRA_NATIVE_SRC;
              box.appendChild(s);
              setTimeout(function () {
                  const c = document.getElementById("container-" + ADSTERRA_NATIVE_KEY);
                  if (!c || (!c.children.length && c.offsetHeight < 10)) {
                      box.classList.add("collapsed-ad");
                  }
              }, 9000);
          }, "400px 0px");
      }

      let ga4Booted = false;
      function bootGA4() {
          if (ga4Booted) return;
          ga4Booted = true;
          if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
              loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA4_ID);
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
              window.gtag("js", new Date());
              window.gtag("config", GA4_ID);
          }
      }

      let monetizationLoaded = false;
      function bootMonetizationAndAnalytics() {
          if (monetizationLoaded) return;
          monetizationLoaded = true;
          bootGA4();

          // Single In-Article AdSense Injection (Clean Spacing, Safe Density, Skip Quotes/Tables/Lists & Existing XML Slot)
          const postBody = document.getElementById("article-content");
          if (postBody && !postBody.getAttribute("data-ads-injected") && !document.getElementById("tep-inarticle-ad")) {
              postBody.setAttribute("data-ads-injected", "1");
              const directParas = Array.prototype.slice.call(postBody.querySelectorAll(":scope > p"));
              const safeParas = directParas.length >= 3
                  ? directParas
                  : Array.prototype.slice.call(postBody.querySelectorAll("p")).filter(function (p) {
                      return !p.closest("blockquote, table, li, figure, details");
                  });
              const pCount = safeParas.length;
              if (pCount >= 4) {
                  const numAds = pCount <= 8 ? 1 : (pCount <= 16 ? 2 : 3);
                  const interval = Math.floor(pCount / (numAds + 1));
                  for (let i = 1; i <= numAds; i++) {
                      const idx = i * interval;
                      if (idx < pCount && safeParas[idx].parentNode) {
                          const w = document.createElement("div");
                          w.className = "responsive-ad-wrapper no-print in-article-ad sk-ad-pending";
                          w.setAttribute("aria-label", "Advertisement");
                          w.innerHTML = `<div class="adsense-slot"><ins class="adsbygoogle" style="display:block;text-align:center;width:100%;" data-ad-layout="in-article" data-ad-format="fluid" data-ad-client="${ADSENSE_CLIENT}" data-ad-slot="${ADSENSE_INARTICLE_SLOT}"></ins></div><div class="fallback-slot" data-fallback="adsterra" style="display:none;"></div>`;
                          safeParas[idx].parentNode.insertBefore(w, safeParas[idx].nextSibling);
                      }
                  }
              }
          }

          // Load AdSense Library Once
          if (!document.querySelector('script[src*="adsbygoogle.js"]')) {
              loadScript("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADSENSE_CLIENT, { crossorigin: "anonymous" });
          }
          document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status]):not([data-tep-queued])").forEach(function (ins) {
              ins.setAttribute("data-tep-queued", "1");
              try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
          });

          // Bounded Ad Fill / Fallback / Shimmer Controller (Stops after 16s)
          const checkTimer = setInterval(function () {
              document.querySelectorAll(".responsive-ad-wrapper").forEach(function (wrapper) {
                  const ins = wrapper.querySelector("ins.adsbygoogle");
                  const adSlot = wrapper.querySelector(".adsense-slot");
                  const fbSlot = wrapper.querySelector(".fallback-slot");
                  if (!ins) return;
                  const status = ins.getAttribute("data-ad-status");
                  if (status === "filled") {
                      wrapper.classList.remove("sk-ad-pending");
                      wrapper.classList.add("sk-ad-done");
                      scheduleStickyUpdate();
                  } else if (status === "unfilled") {
                      ins.removeAttribute("data-ad-status");
                      wrapper.classList.remove("sk-ad-pending");
                      wrapper.classList.add("sk-ad-done");
                      if (adSlot) adSlot.style.display = "none";
                      if (fbSlot && fbSlot.getAttribute("data-fallback") === "adsterra") {
                          renderAdsterraBannerFallback(fbSlot);
                      } else {
                          wrapper.classList.add("collapsed-ad");
                      }
                      scheduleStickyUpdate();
                  }
              });
          }, 1200);
          setTimeout(function () {
              clearInterval(checkTimer);
              document.querySelectorAll(".sk-ad-pending").forEach(function (w) {
                  w.classList.remove("sk-ad-pending");
              });
              scheduleStickyUpdate();
          }, 16000);

          // Single Adsterra Social Bar (Deduplicated; delete next 5 lines if you prefer no floating overlay)
          if (!document.getElementById("tep-adsterra-social") && !document.querySelector('script[src*="f626577a4e0a2111f1206a125dbaf7d2"]')) {
              setTimeout(function () {
                  if (document.getElementById("tep-adsterra-social")) return;
                  loadScript(ADSTERRA_SOCIAL_SRC, { id: "tep-adsterra-social", "data-cfasync": "false" });
              }, 2600);
          }

          }

      // =========================================================================
      // 9. IN-READ "আরও পড়ুন" BOX (Single Clean Post-Internal Widget)
      // =========================================================================
      function initInReadLinks() {
          const c = document.getElementById("article-content") || document.querySelector(".post-body-content, .post-body, .entry-content");
          if (!c || document.querySelector(".tep-inread")) return;
          const ps = Array.prototype.slice.call(c.querySelectorAll(":scope > p"));
          const list = ps.length >= 3
              ? ps
              : Array.prototype.slice.call(c.querySelectorAll("p")).filter(function (p) {
                  return !p.closest("blockquote, table, li, figure, details");
              });
          if (list.length < 3 || !list[2].parentNode) return;

          let label = "";
          const tags = document.querySelectorAll(".post-tags-area a, .post-tags a, .tags a");
          const pick = tags[1] || tags[0];
          if (pick) {
              const href = pick.getAttribute("href") || "";
              if (href.indexOf("/search/label/") !== -1) {
                  try {
                      label = decodeURIComponent(href.split("/search/label/")[1].split("?")[0].split("#")[0].replace(/\/+$/, ""));
                  } catch (e) {}
              }
          }

          const box = document.createElement("div");
          box.className = "tep-inread no-print";
          box.style.display = "none";
          list[2].parentNode.insertBefore(box, list[2].nextSibling);

          let loaded = false;
          onVisible(box, function () {
              if (loaded) return;
              loaded = true;
              window.tepInreadCallback = function (d) {
                  const es = (d && d.feed && d.feed.entry) || [];
                  const here = location.pathname;
                  const links = [];
                  for (let i = 0; i < es.length && links.length < 5; i++) {
                      const u = getPostUrl(es[i]);
                      if (!u || u === "#" || u.indexOf(here) !== -1) continue;
                      links.push(`<a href="${esc(safeUrl(u))}">${esc((es[i].title && es[i].title.$t) || "")}</a>`);
                  }
                  if (links.length >= 3) {
                      box.innerHTML = `<div class="tep-inread-title">আরও পড়ুন</div>` + links.join("");
                      box.style.display = "block";
                      scheduleStickyUpdate();
                  } else {
                      box.remove();
                  }
              };
              loadScript("/feeds/posts/summary" + (label ? ("/-/" + encodeURIComponent(label)) : "") + "?alt=json-in-script&max-results=8&callback=tepInreadCallback");
          }, "400px 0px");
      }

      // =========================================================================
      // 10. LEGACY CONFLICT CLEANUP & RESPONSIVE TABLES / COMMENTS
      // =========================================================================
      function cleanupLegacyState() {
          document.documentElement.classList.remove("tep-locked", "tp-font-loading");
          ["height", "overflow", "margin-top", "padding-top"].forEach(function (p) {
              document.documentElement.style.removeProperty(p);
          });
          if (document.body) {
              document.body.classList.remove("tep-locked");
              ["transform", "transform-origin", "margin-left", "margin-top", "padding-top", "width", "max-width", "top", "overflow"].forEach(function (p) {
                  document.body.style.removeProperty(p);
              });
          }
          document.querySelectorAll(".tep-float-cat, .tep-post-skel, .tep-skel-wrap").forEach(function (el) { el.remove(); });
      }

      function wrapResponsiveTables() {
          document.querySelectorAll("#article-content table, .post-body-content table, .post-body table, .entry-content table").forEach(function (t) {
              if (t.parentElement && t.parentElement.classList.contains("tp-table-wrap")) return;
              const w = document.createElement("div");
              w.className = "tp-table-wrap";
              w.setAttribute("role", "region");
              w.setAttribute("aria-label", "Scrollable table");
              w.tabIndex = 0;
              t.parentNode.insertBefore(w, t);
              w.appendChild(t);
          });
      }

      function normalizeCommentsIframe() {
          document.querySelectorAll(".comments-container iframe, #comments iframe, iframe#comment-editor").forEach(function (f) {
              f.removeAttribute("width");
              f.style.width = "100%";
              f.style.maxWidth = "100%";
              f.style.minWidth = "0";
              f.setAttribute("scrolling", "no");
          });
      }

      // =========================================================================
      // 11. MAIN INITIALIZATION (ZERO FORCED REFLOW)
      // =========================================================================
      // Launch Hero2 skeleton + fetch immediately (no wait for DOMContentLoaded)
      initHero2();

      function initTeplive() {
          cleanupLegacyState();
          insertHeroSkeleton();
          bindImageSkeletons(document);
          wrapResponsiveTables();
          normalizeCommentsIframe();

          // Rich multi-part skeleton placeholders
          const eduBox = document.getElementById("cat-education-box");
          if (eduBox && (eduBox.querySelector(".ad-loading-skeleton") || !eduBox.children.length)) {
              eduBox.innerHTML = buildCardSkeleton(8);
          }
          const advRel = document.getElementById("advanced-related-posts");
          if (advRel && (advRel.querySelector(".ad-loading-skeleton") || !advRel.children.length)) {
              advRel.innerHTML = buildCardSkeleton(4);
          }
          ["recent-posts-list-search", "recent-posts-list-post", "related-posts-list", "editor-posts-list"].forEach(function (id) {
              const el = document.getElementById(id);
              if (el && el.querySelector(".header-post-skeleton")) el.innerHTML = buildListSkeleton(4);
          });

          // Desktop Header Posts — সাথে সাথে, monetization boot-এর অপেক্ষা নয়
if (document.getElementById("header-dynamic-posts") && window.screen && window.screen.width >= 1024) {
    loadScript("/feeds/posts/summary?alt=json-in-script&max-results=3&callback=processHeaderPosts");
}

// Analytics & Monetization triggers
          window.addEventListener("load", function () {
              setTimeout(bootGA4, 4000);
              setTimeout(bootMonetizationAndAnalytics, 3500);
              cleanupLegacyState();
              filterTopCategories();
              setupStickySidebars();
          }, { once: true });
          ["scroll", "touchstart", "mousemove", "pointerdown", "keydown", "click"].forEach(function (ev) {
              window.addEventListener(ev, bootMonetizationAndAnalytics, { once: true, passive: true });
          });

          // Hover/Touch Prefetch for Internal Article Links
          const prefetched = new Set();
          document.addEventListener("pointerenter", function (e) {
              const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
              if (!a || a.origin !== window.location.origin || a.pathname === window.location.pathname || a.hash) return;
              if (prefetched.has(a.href) || prefetched.size > 12) return;
              prefetched.add(a.href);
              const link = document.createElement("link");
              link.rel = "prefetch"; link.href = a.href; link.as = "document";
              document.head.appendChild(link);
          }, true);

          if (document.cookie.indexOf("googtrans=") !== -1) ensureGT();

          document.addEventListener("click", function (event) {
              if (!event.target.closest(".custom-lang-dropdown")) {
                  document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
              }
          });

          // Accessibility: ensure icon-only buttons have aria-label
          document.querySelectorAll("button:not([aria-label])").forEach(function (b) {
              if (!b.textContent.trim()) b.setAttribute("aria-label", "Button");
          });

          // Bengali Date & Copyright Year
          const dateEl = document.getElementById("current-date");
          if (dateEl) {
              dateEl.innerHTML = `<i class="far fa-calendar-alt" style="color:var(--brand-accent);margin-right:8px;"></i> ${new Intl.DateTimeFormat("bn-BD", { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(new Date())}`;
          }
          const yearEl = document.getElementById("year");
          if (yearEl) {
              yearEl.textContent = new Intl.NumberFormat("bn-BD", { useGrouping: false }).format(new Date().getFullYear());
          }

          // Comment Avatar Initial Colors
          const colors = ["#ef4444", "#f97316", "#f59e0b", "#84cc16", "#10b981", "#06b6d4", "#0ea5e9", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899", "#f43f5e"];
          document.querySelectorAll(".ps-avatar-wrap:not(.colored)").forEach(function (wrap) {
              const a = wrap.getAttribute("data-author") || "U";
              let code = 0;
              for (let i = 0; i < a.length; i++) code += a.charCodeAt(i);
              wrap.style.backgroundColor = colors[code % colors.length];
              wrap.innerText = a.charAt(0).toUpperCase();
              wrap.classList.add("colored");
          });

          // Single Post Enhancements: Matching First Image Dedup, Bengali Read Time, Progress Bar, Lightbox
          const postBody = document.getElementById("article-content");
const featuredImg = document.getElementById("article-image");
let progressBar = null;

if (postBody) {
    // Body-র ভেতরের H1 -> H2 (theme title-ই একমাত্র H1)
    postBody.querySelectorAll("h1").forEach(function (h) {
        const h2 = document.createElement("h2");
        h2.innerHTML = h.innerHTML;
        if (h.className) h2.className = h.className;
        h.replaceWith(h2);
    });
              if (featuredImg) {
                  const firstImg = postBody.querySelector("img");
                  if (firstImg) {
                      const fileKey = function (u) { return String(u || "").split("?")[0].split("#")[0].split("/").pop().split("=")[0].toLowerCase(); };
                      const fKey = fileKey(featuredImg.getAttribute("src") || featuredImg.currentSrc);
                      const iKey = fileKey(firstImg.getAttribute("src") || firstImg.currentSrc);
                      if (fKey && iKey && fKey.length > 4 && fKey === iKey) {
                          const wrap = firstImg.closest(".tr-caption-container, .separator");
                          if (wrap) wrap.style.display = "none";
                          else firstImg.style.display = "none";
                      }
                  }
              }

              const readTimeEl = document.querySelector(".read-time");
              if (readTimeEl) {
                  const words = (postBody.textContent || "").trim().split(/\s+/).filter(Boolean).length;
                  const mins = Math.max(1, Math.ceil(words / 200));
                  const bnMins = new Intl.NumberFormat("bn-BD").format(mins);
                  readTimeEl.innerHTML = `<i class="fas fa-book-reader" style="margin-right:4px;"></i> ${bnMins} মিনিট পাঠ`;
              }

              progressBar = document.createElement("div");
              progressBar.id = "teplive-read-progress";
              progressBar.className = "no-print";
              document.body.appendChild(progressBar);

              const lb = document.createElement("div");
              lb.id = "teplive-lightbox";
              lb.className = "no-print";
              lb.innerHTML = `<button type="button" aria-label="Close" id="teplive-lightbox-close"><i class="fas fa-times"></i></button><img alt="Zoom Preview" src=""/>`;
              document.body.appendChild(lb);
              const lbImg = lb.querySelector("img");
              const closeLb = function () { lb.classList.remove("open"); document.body.classList.remove("tep-modal-open"); };
              lb.addEventListener("click", closeLb);
              document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && lb.classList.contains("open")) closeLb(); });

              postBody.querySelectorAll("img").forEach(function (img) {
                  if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
                  if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
                  img.addEventListener("click", function (ev) {
                      const parentLink = img.closest("a");
                      if (parentLink && parentLink.href && !/\.(jpe?g|png|webp|gif|bmp|avif)(\?|#|$)/i.test(parentLink.href) && parentLink.href.indexOf("blogger.googleusercontent.com") === -1) return;
                      ev.preventDefault();
                      ev.stopPropagation();
                      lbImg.src = img.currentSrc || img.src;
                      lb.classList.add("open");
                      document.body.classList.add("tep-modal-open");
                  });
              });

              initInReadLinks();
              initSingleNativeAd();
          }

          // Mobile Menu
const mobileBtns = document.querySelectorAll("#mobile-menu-btn, #mobile-menu-btn-alt");
const closeBtn = document.getElementById("close-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuContent = document.getElementById("mobile-menu-content");
function setMenuAria(open) { mobileBtns.forEach(function (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); }); }
function openMenu() {
    if (!mobileMenu || !mobileMenuContent) return;
    mobileMenu.style.display = "block";
    mobileMenu.classList.add("show");
    requestAnimationFrame(function () {
        requestAnimationFrame(function () { mobileMenuContent.classList.add("open"); });
    });
    document.body.classList.add("tep-modal-open");
    setMenuAria(true);
}
function closeMenu() {
    if (!mobileMenu || !mobileMenuContent) return;
    mobileMenuContent.classList.remove("open");
    setTimeout(function () { mobileMenu.classList.remove("show"); mobileMenu.style.display = "none"; }, 300);
    document.body.classList.remove("tep-modal-open");
    setMenuAria(false);
}
if (mobileBtns.length && closeBtn && mobileMenu) {
    mobileBtns.forEach(function (b) { b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "mobile-menu"); b.addEventListener("click", openMenu); });
    closeBtn.addEventListener("click", closeMenu);
    mobileMenu.addEventListener("click", function (e) { if (e.target === mobileMenu) closeMenu(); });
}

// Search Toggle
const searchBox = document.getElementById("desktop-mobile-search-box");
const searchBtns = ["mobile-search-toggle", "desktop-search-toggle"].map(function (id) { return document.getElementById(id); }).filter(Boolean);
function setSearchAria(open) { searchBtns.forEach(function (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); }); }
searchBtns.forEach(function (btn) {
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "desktop-mobile-search-box");
    if (searchBox) {
        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            searchBox.classList.toggle("show");
            setSearchAria(searchBox.classList.contains("show"));
            if (searchBox.classList.contains("show")) {
                const inp = searchBox.querySelector("input");
                if (inp) inp.focus();
            }
        });
    }
});
if (searchBox) {
    searchBox.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", function () { searchBox.classList.remove("show"); setSearchAria(false); });
}
document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (mobileMenu && mobileMenu.classList.contains("show")) closeMenu();
    if (searchBox && searchBox.classList.contains("show")) { searchBox.classList.remove("show"); setSearchAria(false); }
});

          // Move Sidebar Label Widget FIRST, then filter categories & activate Sticky Sidebar
          const srcArea = document.getElementById("sidebar-widgets");
          const tgtAreas = document.querySelectorAll(".sidebar-widget-area");
          if (srcArea && tgtAreas.length > 0) {
              tgtAreas.forEach(function (t) {
                  if (t && t.children.length === 0 && srcArea.children.length > 0) {
                      while (srcArea.children.length > 0) t.appendChild(srcArea.children[0]);
                  }
              });
          }
          filterTopCategories();
          setupStickySidebars();

          // Secondary re-sync for async widgets
          [300, 1000, 2200].forEach(function (t) {
              setTimeout(function () {
                  cleanupLegacyState();
                  filterTopCategories();
                  setupStickySidebars();
              }, t);
          });
          window.addEventListener("resize", scheduleStickyUpdate, { passive: true });

          // Legacy Tab Switcher (kept safe for subpages using tabbed-widget)
          const tabLatest = document.getElementById("tab-latest"), tabEditor = document.getElementById("tab-editor");
          const paneLatest = document.getElementById("pane-latest"), paneEditor = document.getElementById("pane-editor");
          if (tabLatest && tabEditor && paneLatest && paneEditor) {
              let editorLoaded = false;
              function switchTab(a, b, showP, hideP) {
    a.classList.add("active"); a.classList.remove("inactive");
    b.classList.add("inactive"); b.classList.remove("active");
    a.setAttribute("aria-selected", "true");
    b.setAttribute("aria-selected", "false");
                  showP.classList.remove("hidden"); hideP.classList.add("hidden");
                  if (showP === paneEditor && !editorLoaded) {
                      editorLoaded = true;
                      const s = loadScript("/feeds/posts/summary/-/Admission?alt=json-in-script&max-results=4&callback=processEditorPosts");
                      s.onerror = function () {
                          const el = document.getElementById("editor-posts-list");
                          if (el) el.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:8px 0;">তথ্য লোড করতে সমস্যা হয়েছে।</p>';
                      };
                  }
              }
              tabEditor.addEventListener("click", function () { switchTab(tabEditor, tabLatest, paneEditor, paneLatest); });
              tabLatest.addEventListener("click", function () { switchTab(tabLatest, tabEditor, paneLatest, paneEditor); });
          }

          // Lazy Feeds (Viewport Triggered)
loadCategorySections();
          if (eduBox) {
              if (window.__tepPreEdu && typeof window.__tepPreEdu.then === "function") {
                  window.__tepPreEdu.then(function (data) {
                      if (data && data.feed && data.feed.entry) window.processEduPosts(data);
                      else loadScript("/feeds/posts/summary/-/Education?alt=json-in-script&max-results=8&callback=processEduPosts");
                  }).catch(function () {
                      loadScript("/feeds/posts/summary/-/Education?alt=json-in-script&max-results=8&callback=processEduPosts");
                  });
              } else {
                  onVisible(eduBox, function () {
                      loadScript("/feeds/posts/summary/-/Education?alt=json-in-script&max-results=8&callback=processEduPosts");
                  }, "900px 0px");
              }
          }
          onVisible(document.getElementById("recent-posts-list-search"), function () {
              loadScript("/feeds/posts/summary?alt=json-in-script&max-results=5&callback=processRecentPostsSearch");
          });
          onVisible(document.getElementById("recent-posts-list-post"), function () {
              loadScript("/feeds/posts/summary?alt=json-in-script&max-results=5&callback=processRecentPostsPost");
          });
          const relSidebar = document.getElementById("related-posts-list");
          onVisible(relSidebar, function () {
              const lbl = relSidebar.getAttribute("data-label");
              if (lbl && lbl.trim() !== "") {
                  loadScript("/feeds/posts/summary/-/" + encodeURIComponent(lbl) + "?alt=json-in-script&max-results=4&callback=processRelatedPostsSidebar");
              } else {
                  relSidebar.innerHTML = '<p style="color:var(--text-muted);font-size:15px;">সম্পর্কিত পোস্ট নেই।</p>';
              }
          });
          onVisible(advRel, function () {
              const lbl = advRel.getAttribute("data-label");
              if (lbl && lbl.trim() !== "") {
                  loadScript("/feeds/posts/summary/-/" + encodeURIComponent(lbl) + "?alt=json-in-script&max-results=12&callback=processAdvancedRelated");
              } else {
                  loadScript("/feeds/posts/summary?alt=json-in-script&max-results=12&callback=processAdvancedRelated");
              }
          }, "350px 0px");

          // 404 Countdown
          const cdEl = document.getElementById("countdown");
          if (cdEl) {
              let t = 5;
              const bn = ["০", "১", "২", "৩", "৪", "৫"];
              const tm = setInterval(function () {
                  t--;
                  if (t >= 0) cdEl.innerText = bn[t];
                  if (t <= 0) { clearInterval(tm); window.location.href = "/"; }
              }, 1000);
          }

          // Lazy Reader Reviews (SEO-Safe: Only Real Votes Get AggregateRating Schema)
          const revW = document.getElementById("tprr-widget");
          onVisible(revW, function () {
              const pid = revW.getAttribute("data-post-id");
              const sWrap = document.getElementById("tprr-star-wrap");
              const stars = revW.querySelectorAll(".tprr-star-btn");
              const aEl = document.getElementById("tprr-avg-val");
              const cEl = document.getElementById("tprr-count-val");
              const mEl = document.getElementById("tprr-thanks-msg");
              const cacheKey = "tprr_voted_" + pid;
              let hasVoted = localStorage.getItem(cacheKey);
              const cAvg = localStorage.getItem("tprr_avg_" + pid) || "";
              const cCnt = localStorage.getItem("tprr_cnt_" + pid) || "";

              if (cAvg && cCnt) {
                  aEl.innerText = cAvg;
                  cEl.innerText = cCnt;
                  aEl.classList.remove("tprr-shimmer");
                  cEl.classList.remove("tprr-shimmer");
              }
              function rS() { stars.forEach(function (s) { const ic = s.querySelector("i"); if (ic) { ic.classList.remove("fas"); ic.classList.add("far"); } }); }
function fS(n) { rS(); for (let i = 0; i < n; i++) { const ic = stars[i].querySelector("i"); if (ic) { ic.classList.remove("far"); ic.classList.add("fas"); } } }
              function injectSchema(a, c) { return;
                  if (!a || !c || Number(c) <= 0) return;
                  const old = document.getElementById("tprr-schema");
                  if (old) old.remove();
                  const sc = document.createElement("script");
                  sc.type = "application/ld+json";
                  sc.id = "tprr-schema";
                  sc.text = JSON.stringify({
                      "@context": "https://schema.org/",
                      "@type": "CreativeWorkSeries",
                      "name": document.title,
                      "aggregateRating": {
                          "@type": "AggregateRating",
                          "ratingValue": String(a),
                          "bestRating": "5",
                          "worstRating": "1",
                          "ratingCount": String(c)
                      }
                  });
                  document.head.appendChild(sc);
              }
              if (hasVoted) {
                  fS(parseInt(hasVoted, 10));
                  mEl.innerText = "You have already rated!";
                  mEl.classList.add("tprr-msg-show");
                  sWrap.style.pointerEvents = "none";
              }
              fetch(REVIEWS_API + "?action=get&postId=" + encodeURIComponent(pid))
                  .then(function (r) { return r.json(); })
                  .then(function (d) {
                      aEl.classList.remove("tprr-shimmer");
                      cEl.classList.remove("tprr-shimmer");
                      if (d.status === "success" && d.totalVotes > 0) {
                          aEl.innerText = d.avgRating;
                          cEl.innerText = d.totalVotes;
                          localStorage.setItem("tprr_avg_" + pid, d.avgRating);
                          localStorage.setItem("tprr_cnt_" + pid, d.totalVotes);
                          injectSchema(d.avgRating, d.totalVotes);
                      } else if (!cAvg) {
                          aEl.innerText = "—";
                          cEl.innerText = "0";
                      }
                  })
                  .catch(function () {
                      aEl.classList.remove("tprr-shimmer");
                      cEl.classList.remove("tprr-shimmer");
                      if (!cAvg) { aEl.innerText = "—"; cEl.innerText = "0"; }
                  });

              stars.forEach(function (st) {
                  st.addEventListener("mouseover", function () { if (!hasVoted) fS(this.getAttribute("data-val")); });
st.addEventListener("mouseout", function () { if (!hasVoted) rS(); });
st.addEventListener("focus", function () { if (!hasVoted) fS(this.getAttribute("data-val")); });
st.addEventListener("blur", function () { if (!hasVoted) rS(); });
                  st.addEventListener("click", function () {
                      if (hasVoted) return;
                      const v = parseInt(this.getAttribute("data-val"), 10);
                      localStorage.setItem(cacheKey, v);
                      hasVoted = v;
                      fS(v);
                      mEl.classList.add("tprr-msg-show");
                      sWrap.style.pointerEvents = "none";
                      fetch(REVIEWS_API + "?action=vote&postId=" + encodeURIComponent(pid) + "&rating=" + v)
                          .then(function (r) { return r.json(); })
                          .then(function (d) {
                              if (d.status === "success" && d.totalVotes > 0) {
                                  aEl.innerText = d.avgRating;
                                  cEl.innerText = d.totalVotes;
                                  localStorage.setItem("tprr_avg_" + pid, d.avgRating);
                                  localStorage.setItem("tprr_cnt_" + pid, d.totalVotes);
                                  injectSchema(d.avgRating, d.totalVotes);
                              }
                          }).catch(function () {});
                  });
              });
          }, "350px 0px");

          // Zero-Reflow Single RAF Scroll Handler
          const mainNav = document.getElementById("main-nav");
          const backToTopBtn = document.getElementById("back-to-top");
          const funnyWidget = document.getElementById("funny-donate-widget");
          const counterEl = document.getElementById("fdw-counter");
          const tooltipEl = document.getElementById("fdw-tooltip");
          let donatedAmount = parseFloat(localStorage.getItem("teplive_donated_usd")) || 0.0000;
          if (counterEl) counterEl.innerText = "$" + donatedAmount.toFixed(4);
          let lastScrollTop = 0, scrollTicking = false, scrollTimeout, deductInterval;
          const sadMessages = ["ডোনেশন কমে যাচ্ছে! 😭", "থামবেন না, ফান্ড মাইনাস হচ্ছে! 💔", "এতিমদের ব্যালেন্স কমছে! 🥺", "প্লিজ স্ক্রল করুন, টাকা কাটছে! 📉"];

          if (backToTopBtn) {
              backToTopBtn.addEventListener("click", function () {
                  window.scrollTo({ top: 0, behavior: "smooth" });
              });
          }

          window.addEventListener("scroll", function () {
              if (scrollTicking) return;
              scrollTicking = true;
              requestAnimationFrame(function () {
                  // READ PHASE
                  const y = window.scrollY || 0;
                  const vh = window.innerHeight || 800;
                  const maxScroll = progressBar ? Math.max(1, document.documentElement.scrollHeight - vh) : 1;
                  const diff = Math.abs(y - lastScrollTop);
                  lastScrollTop = y;

                  // WRITE PHASE
                  if (progressBar) {
                      progressBar.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / maxScroll)).toFixed(4) + ")";
                  }
                  if (mainNav) mainNav.classList.toggle("shadow-nav-active", y > 100);
                  if (backToTopBtn) backToTopBtn.classList.toggle("show", y > 500);
                  if (funnyWidget && counterEl && tooltipEl) {
                      clearInterval(deductInterval);
                      funnyWidget.classList.remove("is-sad");
                      if (diff > 0) {
                          donatedAmount += (diff / vh) * 0.0009;
                          counterEl.innerText = "$" + donatedAmount.toFixed(4);
                      }
                      clearTimeout(scrollTimeout);
                      scrollTimeout = setTimeout(function () {
                          localStorage.setItem("teplive_donated_usd", donatedAmount.toFixed(4));
                          tooltipEl.innerText = sadMessages[Math.floor(Math.random() * sadMessages.length)];
                          funnyWidget.classList.add("is-sad");
                          let deductTicks = 0;
deductInterval = setInterval(function () {
    if (document.hidden) return;
    deductTicks++;
    if (donatedAmount > 0 && deductTicks <= 15) {
        donatedAmount = Math.max(0, donatedAmount - 0.0005);
        counterEl.innerText = "$" + donatedAmount.toFixed(4);
    } else {
        clearInterval(deductInterval);
        localStorage.setItem("teplive_donated_usd", donatedAmount.toFixed(4));
    }
}, 1000);
                      }, 1500);
                  }
                  scrollTicking = false;
              });
          }, { passive: true });
      }

      if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", initTeplive);
      } else {
          initTeplive();
      }
  })();
