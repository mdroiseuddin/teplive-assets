/* ==========================================================================
   TEPLIVE.COM - ULTRA-FAST ZERO-REFLOW SINGLE BUNDLE (V2)
   WebP Thumbs | Lazy Feeds (IntersectionObserver) | 0-Flash Popup | RAF Scroll
========================================================================== */
(function () {
    "use strict";

    // 0. INJECT NON-CRITICAL CSS
    if (!document.getElementById("teplive-extra-css")) {
        const extraStyle = document.createElement("style");
        extraStyle.id = "teplive-extra-css";
        extraStyle.textContent = `
::-webkit-scrollbar{width:8px;height:8px}
::-webkit-scrollbar-track{background:var(--brand-100)}
::-webkit-scrollbar-thumb{background:var(--brand-300);border-radius:4px}
::-webkit-scrollbar-thumb:hover{background:var(--brand-400)}
.no-scrollbar::-webkit-scrollbar{display:none}
.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}
@keyframes tprrShimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
.ad-loading-skeleton{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:tprrShimmer 1.5s infinite}
@keyframes fdwFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-3px) scale(1.06)}}

/* Mobile Menu Overlay */
.mobile-menu-overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:100;backdrop-filter:blur(4px);width:100%;height:100%}
.mobile-menu-overlay.show{display:block!important}
.mobile-menu-content{background:var(--bg-white);width:85%;max-width:320px;height:100%;box-shadow:var(--shadow-lg);overflow-y:auto;transform:translateX(-100%);transition:transform .3s ease-in-out;display:flex;flex-direction:column}
.mobile-menu-content.open{transform:translateX(0)}
.mobile-menu-header{padding:1.25rem;border-bottom:1px solid var(--border-color);display:flex;justify-content:space-between;align-items:center;background:var(--brand-50)}
.mobile-menu-header h2{font-size:1.875rem;font-weight:800;color:var(--brand-900);letter-spacing:-.025em}
.mobile-menu-header h2 span{color:var(--brand-accent);font-size:1.25rem;font-weight:400}
.mobile-close-btn{color:var(--text-muted);font-size:1.5rem;background:none;border:none;cursor:pointer;padding:.25rem;transition:color var(--transition-normal)}
.mobile-close-btn:hover{color:var(--brand-red)}
.mobile-lang-bar{padding:.75rem 1.5rem;border-bottom:1px solid var(--border-color);background:var(--bg-white);display:flex;align-items:center;justify-content:space-between;position:relative;height:auto!important;flex-shrink:0}
.mobile-nav-list{padding:0;margin:0;display:block;width:100%;font-size:16px;overflow-x:hidden}
.mobile-nav-list a{display:flex;align-items:center;padding:12px 20px;border-bottom:1px solid var(--border-color);font-weight:700;color:var(--text-dark);transition:color var(--transition-normal),background var(--transition-normal)}
.mobile-nav-list a:hover{color:var(--brand-accent);background:var(--brand-50)}
.mobile-nav-list .active-nav{color:var(--brand-accent);background:rgba(239,246,255,.5)}

/* Sidebar Widgets & Labels */
.sidebar-widget-box{width:100%;background:var(--bg-white);border:1px solid var(--border-color);border-radius:2px;box-shadow:var(--shadow-sm);padding:1rem}
@media(min-width:640px){.sidebar-widget-box{padding:1.25rem}}
.sidebar-widget-title{font-size:22px;font-weight:700;color:var(--brand-900);margin-bottom:1.25rem;border-left:4px solid var(--brand-accent);padding-left:12px;line-height:1}
.sidebar-widget-area{width:100%;display:flex;flex-direction:column;gap:1.5rem}
@media(min-width:1024px){.sidebar-widget-area{gap:2rem}}
.sidebar-sticky{position:sticky;top:70px;display:flex;flex-direction:column;gap:1.5rem;width:100%}
@media(min-width:1024px){.sidebar-sticky{gap:2rem}}
.label-widget-list li{margin-bottom:12px}
.label-widget-list a{display:flex;align-items:center;justify-content:space-between;font-size:17px;color:var(--text-muted);transition:color var(--transition-normal)}
.label-widget-list a:hover{color:var(--brand-accent)}
.label-widget-list .label-icon{color:#9ca3af;margin-right:8px;transition:color var(--transition-normal)}
.label-widget-list a:hover .label-icon{color:var(--brand-accent)}
.label-widget-list .label-count{background:var(--brand-100);color:var(--text-muted);padding:2px 10px;border-radius:4px;font-size:14px;font-weight:700;transition:all var(--transition-normal)}
.label-widget-list a:hover .label-count{background:var(--brand-accent);color:var(--bg-white)}

/* Grid Cards & Search */
.grid-card:hover{box-shadow:var(--shadow-md)}
.card-img-wrap{overflow:hidden;background:var(--brand-100);border-radius:2px;width:100%;margin-bottom:1rem;position:relative}
.card-title{font-weight:700;font-size:19px;color:var(--brand-900);line-height:1.4;margin-bottom:8px;transition:color var(--transition-normal);text-align:left}
@media(min-width:640px){.card-title{font-size:20px;line-height:1.35}}
.grid-card:hover .card-title{color:var(--brand-accent)}
.search-header-box{margin-bottom:2rem;border-bottom:3px solid var(--brand-900);padding-bottom:12px}
.search-title{font-size:28px;font-weight:700;color:var(--brand-900)}
@media(min-width:768px){.search-title{font-size:34px}}
.search-results-list{display:flex;flex-direction:column;gap:1.5rem;width:100%}
.search-result-card{background:var(--bg-white);min-width:0;width:100%;display:flex;flex-direction:column;border:1px solid var(--border-color);padding:12px;border-radius:2px;box-shadow:var(--shadow-sm);transition:box-shadow var(--transition-normal);gap:1.25rem}
@media(min-width:640px){.search-result-card{flex-direction:row}}
.search-result-card:hover{box-shadow:var(--shadow-md)}
.search-card-img-wrap{width:100%;flex-shrink:0;display:block}
@media(min-width:640px){.search-card-img-wrap{width:280px}}
.search-card-content{display:flex;flex-direction:column;flex-grow:1;min-width:0;padding:4px 0}
.search-card-title{font-weight:700;font-size:22px;line-height:1.3;margin-bottom:10px;color:var(--brand-900);transition:color var(--transition-normal);text-align:left}
.search-result-card:hover .search-card-title{color:var(--brand-accent)}
.search-card-snippet{color:var(--text-muted);font-size:17px;margin-bottom:8px;text-align:justify;line-height:1.6}

/* Pagination */
.pagination-area{margin-top:2.5rem;border-top:1px solid var(--border-color);padding-top:1.5rem}
.pagination-flex{display:flex;align-items:center;justify-content:space-between;gap:1rem;width:100%;margin:1.5rem 0}
.btn-paginate{background:var(--brand-900);color:var(--bg-white);padding:10px 24px;border-radius:2px;font-weight:700;font-size:17px;transition:background var(--transition-normal);display:inline-flex;align-items:center;box-shadow:var(--shadow-sm)}
.btn-paginate:hover{background:var(--brand-accent)}

/* Post Tags, Author Bio, Comments, Reviews & Related */
.post-tags-area{margin-top:2.5rem;padding-top:1.5rem;border-top:1px solid var(--border-color);display:flex;flex-wrap:wrap;align-items:center;gap:10px;width:100%}
.tags-label{text-align:left;font-size:17px;font-weight:700;color:var(--text-dark);margin-right:8px;display:flex;align-items:center;white-space:nowrap}
.tag-btn{background:var(--brand-100);color:var(--text-muted);padding:6px 14px;font-size:16px;font-weight:700;border-radius:2px;transition:background var(--transition-normal),color var(--transition-normal);white-space:nowrap}
.tag-btn:hover{background:var(--brand-accent);color:var(--bg-white)}
.author-bio-box{margin-top:3rem;background:var(--brand-50);border:1px solid var(--border-color);padding:2rem;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-radius:2px;box-shadow:var(--shadow-sm);width:100%}
.author-bio-img-wrap{width:96px;height:96px;border-radius:50%;background:var(--bg-white);border:2px solid var(--brand-accent);flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:var(--shadow-sm);margin-bottom:1rem}
.author-bio-img{object-fit:cover;width:100%;height:100%}
.author-bio-name{font-weight:700;font-size:24px;color:var(--brand-900);margin-bottom:8px;display:flex;align-items:center;justify-content:center}
.author-bio-desc{font-size:18px;color:var(--text-muted);margin-bottom:1rem;line-height:1.6;max-width:42rem;margin-left:auto;margin-right:auto}
.author-bio-link{background:var(--brand-900);color:var(--bg-white);padding:8px 24px;border-radius:2px;font-size:16px;font-weight:700;transition:background var(--transition-normal);display:inline-flex;align-items:center;box-shadow:var(--shadow-sm);border:none}
.author-bio-link:hover{background:var(--brand-accent)}
.comments-section-area{margin-top:3rem;padding-top:2rem;border-top:2px solid var(--brand-900);width:100%}
.comments-title{text-align:left;font-size:26px;font-weight:700;color:var(--brand-900);margin-bottom:1.5rem;display:flex;align-items:center}
.comments-container{background:var(--bg-white);padding:1.5rem;box-shadow:var(--shadow-sm);border:1px solid var(--border-color);border-radius:2px}
.tprr-container{margin:3rem 0;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;font-family:inherit}
.tprr-heading{font-size:22px;font-weight:700;color:#334155;margin-bottom:2px}
.tprr-pill{background-color:#f8fafc;border-radius:50px;padding:8px 24px;display:inline-flex;align-items:center;gap:12px;border:1px solid #e2e8f0}
.tprr-stars{display:flex;gap:4px;color:#fbbf24;font-size:22px;cursor:pointer}
.tprr-star-icon{transition:transform .2s ease}
.tprr-star-icon:hover{transform:scale(1.15)}
.tprr-avg-txt{font-size:14px;color:#475569;font-weight:600}
.tprr-count-txt{font-size:13px;color:#64748b;margin-top:2px}
.tprr-msg{color:#16a34a;font-size:14px;font-weight:700;margin-top:4px;display:none}
.tprr-msg-show{display:block}
.tprr-shimmer{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:tprrShimmer 1.5s infinite;color:transparent!important;border-radius:4px}
.related-posts-bottom{margin-top:4rem;padding-top:2rem;border-top:1px solid var(--border-color);width:100%;max-width:1240px;margin-left:auto;margin-right:auto}
.related-bottom-title{text-align:left;font-size:26px;font-weight:700;color:var(--brand-900);margin-bottom:1.5rem;border-left:4px solid var(--brand-accent);padding-left:12px;line-height:1}

/* 404 */
.error-page-container{width:100%;min-height:65vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--bg-white);padding:4rem 1rem;text-align:center}
.error-inner{max-width:42rem;margin:0 auto}
.error-404-text{font-size:120px;font-weight:800;color:var(--brand-100);line-height:1;user-select:none;margin-bottom:2rem;display:inline-block}
@media(min-width:768px){.error-404-text{font-size:160px}}
.error-heading{font-size:28px;font-weight:700;color:var(--brand-900);margin-bottom:1rem}
.error-desc{font-size:18px;color:var(--text-muted);margin-bottom:2rem;line-height:1.6}
.error-notice-box{background:var(--brand-50);border:1px solid var(--border-color);border-radius:6px;padding:1rem;margin-bottom:2rem;display:inline-block}
.error-notice-text{font-size:17px;font-weight:700;color:var(--text-dark);display:flex;align-items:center;justify-content:center;gap:10px}
.error-countdown{color:var(--brand-red);font-size:24px;margin:0 4px}
.error-btn{background:var(--brand-900);color:var(--bg-white);font-weight:700;padding:14px 32px;border-radius:2px;display:inline-flex;align-items:center;gap:8px;font-size:18px}

/* Footer */
.footer-inner{position:relative;z-index:10}
.footer-grid{display:grid;grid-template-columns:1fr;gap:2.5rem;margin-bottom:3rem;border-bottom:1px solid #1f2937;padding-bottom:3rem}
@media(min-width:768px){.footer-grid{grid-template-columns:repeat(2,1fr)}}
@media(min-width:1024px){.footer-grid{grid-template-columns:repeat(4,1fr)}}
.footer-col{display:flex;flex-direction:column;gap:1rem}
.footer-logo h2{font-size:38px;font-weight:800;color:var(--bg-white);line-height:1}
.footer-logo h2 span{color:#60a5fa;font-size:20px;font-weight:400}
.footer-about-text{font-size:16px;color:#9ca3af;line-height:1.6;text-align:justify}
.footer-col-title{color:var(--bg-white);font-size:20px;font-weight:700;border-left:3px solid var(--brand-accent);padding-left:12px;line-height:1}
.footer-links{display:flex;flex-direction:column;gap:8px;font-size:16px;font-weight:700;color:#9ca3af}
.footer-links a:hover{color:var(--brand-accent)}
.social-icons-row{display:flex;gap:12px;margin-bottom:8px}
.social-icon{width:40px;height:40px;border-radius:50%;background:#1f2937;display:flex;align-items:center;justify-content:center;font-size:16px;color:#d1d5db;transition:all var(--transition-normal)}
.social-icon:hover{color:var(--bg-white)}
.social-icon.fb:hover{background:#1877F2}.social-icon.tw:hover{background:#1DA1F2}.social-icon.yt:hover{background:#FF0000}.social-icon.in:hover{background:#0077B5}
.contact-info{font-size:15px;color:#9ca3af}
.contact-info p{display:flex;align-items:center;gap:8px}
.footer-bottom{display:flex;flex-direction:column;justify-content:space-between;align-items:center;font-size:15px;color:#9ca3af;font-weight:700;gap:1rem;width:100%}
@media(min-width:768px){.footer-bottom{flex-direction:row}}
.dev-credit{color:#60a5fa;font-weight:400}

/* Back to Top & Donate Widget */
.back-to-top{position:fixed;bottom:1.5rem;right:1.5rem;background:var(--brand-900);color:var(--bg-white);width:48px;height:48px;border-radius:50%;align-items:center;justify-content:center;box-shadow:var(--shadow-lg);transition:opacity .25s ease,transform .25s ease;z-index:50;cursor:pointer;border:1px solid #374151;opacity:0;transform:translateY(20px)}
.back-to-top:hover{background:var(--brand-accent)}
.back-to-top.show{display:flex!important;opacity:1;transform:translateY(0)}
#funny-donate-widget:hover{transform:scale(1.05);color:#fff}
.fdw-badge-3d{width:42px;height:42px;border-radius:50%;background:linear-gradient(145deg,#fde047,#f59e0b);border:2px solid #fff;display:flex;align-items:center;justify-content:center;margin-top:-18px;margin-left:-6px;box-shadow:0 5px 12px rgba(0,0,0,.35);animation:fdwFloat 2.4s ease-in-out infinite;flex-shrink:0}
.fdw-content{display:flex;flex-direction:column;align-items:flex-start;line-height:1.1}
.fdw-label{font-size:9px;font-weight:700;opacity:.95;text-transform:uppercase;letter-spacing:.5px}
#fdw-counter{font-size:14px;font-weight:800;font-family:monospace}
#fdw-tooltip{position:absolute;bottom:120%;left:0;background:#dc2626;color:#fff;padding:6px 10px;border-radius:6px;font-size:12px;font-weight:700;white-space:nowrap;box-shadow:0 4px 10px rgba(220,38,38,.3);opacity:0;visibility:hidden;transition:opacity .25s ease,transform .25s ease;transform:translateY(8px);pointer-events:none}
#fdw-tooltip::after{content:'';position:absolute;top:100%;left:20px;border-width:6px;border-style:solid;border-color:#dc2626 transparent transparent transparent}
#funny-donate-widget.is-sad{background:linear-gradient(135deg,#ef4444,#b91c1c)!important;box-shadow:0 4px 15px rgba(239,68,68,.4);animation:shake .5s ease-in-out}
#funny-donate-widget.is-sad #fdw-tooltip{opacity:1;visibility:visible;transform:translateY(0)}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px) rotate(-3deg)}75%{transform:translateX(3px) rotate(3deg)}}

/* Community Join & Zero-Flash Popup */
.community-join-wrapper{background:var(--bg-white);border:1px solid var(--brand-200);border-radius:8px;padding:24px 20px;margin:25px 0;text-align:center;box-shadow:0 2px 5px rgba(0,0,0,.02)}
.community-title{font-size:20px;font-weight:700;color:var(--brand-900);margin-bottom:8px}
.community-desc{font-size:15px;color:var(--text-muted);margin-bottom:20px;line-height:1.6}
.community-buttons{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
.btn-join{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 20px;border-radius:6px;color:#fff!important;font-size:15px;font-weight:700;transition:opacity .3s ease;text-decoration:none;flex:1 1 calc(33.333% - 12px);min-width:140px;white-space:nowrap}
.btn-join:hover{opacity:.85}
.btn-join.fb-join,.btn-join.tg-join{background:#2929FF}
.btn-join.wa-join{background:#186100}
.btn-join i{font-size:18px}
@media(max-width:640px){.btn-join{flex:1 1 100%;width:100%}}
.community-popup-overlay{position:fixed;inset:0;width:100%;height:100%;background:rgba(15,23,42,.75);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);z-index:999999!important;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}
.community-popup-overlay.show{display:flex!important;opacity:1!important;visibility:visible!important}
.community-popup-content{background:var(--bg-white);width:92%;max-width:420px;border-radius:12px;padding:32px 24px;position:relative;transform:scale(.95) translateY(16px);transition:transform .3s ease-out;text-align:center;border:1px solid var(--brand-100);box-shadow:0 10px 40px rgba(0,0,0,.15);max-height:90vh;overflow-y:auto}
.community-popup-overlay.show .community-popup-content{transform:scale(1) translateY(0)}
@media(max-width:480px){.community-popup-content{padding:24px 16px}.community-popup-content .community-title{font-size:20px!important}.community-popup-content .community-desc{font-size:15px!important;margin-bottom:16px}.popup-icon-top{width:48px;height:48px;font-size:22px;margin-bottom:12px}}
.popup-close-btn{position:absolute;top:12px;right:12px;background:var(--brand-50);color:var(--text-muted);width:32px;height:32px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:16px;cursor:pointer;transition:all .2s ease}
.popup-close-btn:hover{background:#fef2f2;color:var(--brand-red)}
.popup-icon-top{width:56px;height:56px;background:var(--brand-50);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:26px;color:var(--brand-accent);margin:0 auto 16px auto}

/* Print */
@media print{
  body{background:#fff!important;color:#000!important;overflow:visible!important}
  .no-print,aside,nav,footer,header,.mobile-menu-overlay,.back-to-top,.responsive-ad-wrapper,.site-topbar,.custom-lang-dropdown{display:none!important}
  .main-wrapper,.single-post-wrapper{margin:0!important;padding:0!important;width:100%!important;max-width:100%!important;background:transparent!important;box-shadow:none!important;border:none!important;position:static!important}
  #article-content{text-align:justify!important;color:#000;font-size:16pt!important;line-height:1.6}
  #article-title{text-align:left!important;font-size:26pt!important;margin-bottom:15px}
  h2,h3,h4{text-align:left!important;page-break-after:avoid}
  img{max-width:100%!important;page-break-inside:avoid}
}`;
        document.head.appendChild(extraStyle);
    }

    // 1. CONSTANTS & WEBP IMAGE OPTIMIZER (Saves ~10MB!)
    const DEFAULT_LOGO = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVXuH-IAqkrNpb0cQqMynYsXHEtCXNBEur46Klnrmzr55Cg_6ZGNI8koSxHm-QQxUZjBn8kDFpiF1Is56ENc4hvhWbqkC2o7TLy1AJ9oVCMSV5hpf9205uD49ph2jMEnTcScc96ZZQmIh4sz9w3mvNvZNMNMyVYwcSyGmnonriEzemShLDimuUy7LS/w400-rw/teplive-logo-p.png";
    const ADSTERRA_KEY = "0e70e225aca1cf59e6314e708ec52481";
    const REVIEWS_API = "https://script.google.com/macros/s/AKfycbzf3rkudPWV8DIfsnfKEDzZeY_kBJ22mCz7UzHNtszXCWpoDFrSXx6MZ-8k1tGQ2Sw6/exec";
    const EXTRA_AD_SCRIPT = "https://pl19363528.effectivecpmnetwork.com/f6/26/57/f626577a4e0a2111f1206a125dbaf7d2.js";

    function getOptimizedWebPThumb(entry, widthPx, fallback) {
        if (!entry.media$thumbnail) return fallback || DEFAULT_LOGO;
        const thumbUrl = entry.media$thumbnail.url;
        if (thumbUrl.includes("youtube.com")) return thumbUrl.replace("default.jpg", "mqdefault.jpg");
        const param = "w" + (widthPx || 400) + "-rw";
        return thumbUrl.replace(/\/(s|w|h)[0-9]+[^\/]*\//g, "/" + param + "/").replace(/\=(s|w|h)[0-9]+.*/g, "=" + param);
    }

    function getPostUrl(entry) {
        if (!entry.link) return "#";
        for (let i = 0; i < entry.link.length; i++) {
            if (entry.link[i].rel === "alternate") return entry.link[i].href;
        }
        return "#";
    }

    function loadScript(src) {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        document.body.appendChild(s);
        return s;
    }

    // Lazy Trigger Helper (Flattens Network Dependency Tree)
    function onVisible(el, callback, margin) {
        if (!el) return;
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver(function (entries, obs) {
                if (entries[0].isIntersecting) {
                    obs.disconnect();
                    callback();
                }
            }, { rootMargin: margin || "300px 0px" });
            io.observe(el);
        } else {
            callback();
        }
    }

    // 2. COMMENT LIKE / DISLIKE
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

    // 3. LAZY ON-DEMAND GOOGLE TRANSLATE
    let gtScriptLoaded = false, pendingLang = null;
    window.googleTranslateElementInit = function () {
        if (window.google && window.google.translate) {
            new window.google.translate.TranslateElement({ pageLanguage: "bn", includedLanguages: "en,bn,hi,ar,es,fr", autoDisplay: false }, "hidden_google_translate");
            if (pendingLang) setTimeout(function () { applyTranslation(pendingLang); }, 600);
        }
    };
    function ensureGoogleTranslateLoaded() {
        if (gtScriptLoaded) return;
        gtScriptLoaded = true;
        loadScript("https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit");
    }
    function applyTranslation(langCode) {
        const selectField = document.querySelector("select.goog-te-combo");
        if (selectField) { selectField.value = langCode; selectField.dispatchEvent(new Event("change")); pendingLang = null; }
        else setTimeout(function () {
            const retry = document.querySelector("select.goog-te-combo");
            if (retry) { retry.value = langCode; retry.dispatchEvent(new Event("change")); pendingLang = null; }
        }, 900);
    }
    window.translatePage = function (langCode) {
        document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
        pendingLang = langCode;
        if (!gtScriptLoaded) ensureGoogleTranslateLoaded(); else applyTranslation(langCode);
    };
    window.resetLanguage = function () {
        document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
        const sf = document.querySelector("select.goog-te-combo");
        if (sf) { sf.selectedIndex = 0; sf.dispatchEvent(new Event("change")); }
        const h = window.location.hostname, p = h.split("."), base = p.length > 2 ? p.slice(-2).join(".") : h;
        ["", h, "." + h, base, "." + base].forEach(function (d) {
            document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/" + (d ? "; domain=" + d : "");
        });
        window.localStorage.removeItem("googtrans"); window.sessionStorage.removeItem("googtrans");
        setTimeout(function () { window.location.replace(window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search); }, 150);
    };
    window.toggleLangMenu = function (btn) {
        const menu = btn.nextElementSibling;
        document.querySelectorAll(".lang-menu").forEach(function (m) { if (m !== menu) m.classList.remove("show"); });
        if (menu) menu.classList.toggle("show");
    };

    // 4. FEED RENDERERS (Fixed Width/Height + WebP = 0 CLS + 10x Lighter)
    window.processEduPosts = function (data) {
        const container = document.getElementById("cat-education-box");
        if (!container) return;
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let html = "";
            data.feed.entry.slice(0, 8).forEach(function (entry) {
                const title = entry.title.$t, url = getPostUrl(entry), img = getOptimizedWebPThumb(entry, 400);
                html += `<article class="grid-card group"><a class="block flex-grow" href="${url}"><div class="card-img-wrap aspect-16-9"><img class="w-full h-full img-fit-contain img-hover-zoom" width="400" height="225" decoding="async" loading="lazy" src="${img}" alt="${title.replace(/"/g, "&quot;")}"/></div><h3 class="card-title line-clamp-2">${title}</h3></a></article>`;
            });
            container.innerHTML = html;
        } else container.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);font-size:17px;text-align:center;padding:20px 0;">এই ক্যাটাগরিতে কোনো পোস্ট নেই।</p>';
    };

    window.processAdvancedRelated = function (data) {
        const container = document.getElementById("advanced-related-posts");
        if (!container) return;
        const currentUrl = container.getAttribute("data-current");
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let count = 0, html = "";
            data.feed.entry.forEach(function (entry) {
                if (count >= 4) return;
                const url = getPostUrl(entry);
                if (url === currentUrl) return;
                const title = entry.title.$t, img = getOptimizedWebPThumb(entry, 400);
                html += `<article class="grid-card group"><a class="block flex-grow" href="${url}"><div class="card-img-wrap aspect-16-9"><img class="w-full h-full img-fit-contain img-hover-zoom" width="400" height="225" decoding="async" loading="lazy" src="${img}" alt="${title.replace(/"/g, "&quot;")}"/></div><h4 class="card-title line-clamp-3">${title}</h4></a></article>`;
                count++;
            });
            container.innerHTML = count > 0 ? html : '<p style="grid-column:1/-1;color:var(--text-muted);font-size:17px;">এই ক্যাটাগরিতে আরও কোনো পোস্ট নেই।</p>';
        } else container.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);font-size:17px;">এই ক্যাটাগরিতে আরও কোনো পোস্ট নেই।</p>';
    };

    function renderSidebarPosts(data, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let html = "";
            data.feed.entry.forEach(function (entry) {
                const title = entry.title.$t, url = getPostUrl(entry), img = getOptimizedWebPThumb(entry, 240);
                html += `<li class="article-border"><a class="list-item-link group" href="${url}"><div class="list-item-img"><img class="w-full h-full img-hover-zoom" width="130" height="73" decoding="async" loading="lazy" src="${img}" alt="${title.replace(/"/g, "&quot;")}"/></div><div class="list-item-content"><h3 class="list-item-title line-clamp-3">${title}</h3></div></a></li>`;
            });
            container.innerHTML = html;
        } else container.innerHTML = '<p style="color:var(--text-muted);font-size:15px;padding:8px 0;">কোনো পোস্ট পাওয়া যায়নি।</p>';
    }
    window.processRecentPostsSearch = function (d) { renderSidebarPosts(d, "recent-posts-list-search"); };
    window.processRecentPostsPost = function (d) { renderSidebarPosts(d, "recent-posts-list-post"); };
    window.processRelatedPostsSidebar = function (d) { renderSidebarPosts(d, "related-posts-list"); };
    window.processEditorPosts = function (d) { renderSidebarPosts(d, "editor-posts-list"); };

    window.processHeaderPosts = function (data) {
        const container = document.getElementById("header-dynamic-posts");
        if (!container) return;
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let html = "";
            data.feed.entry.forEach(function (entry, idx) {
                const title = entry.title.$t, url = getPostUrl(entry), img = getOptimizedWebPThumb(entry, 160);
                html += `<a class="header-article-link ${idx === 0 ? "" : "bordered"}" href="${url}"><img alt="${title.replace(/"/g, "&quot;")}" class="header-article-img" width="75" height="55" decoding="async" loading="lazy" src="${img}"/><div style="display:flex;align-items:flex-start;gap:6px;min-width:0;"><span class="red-dot"></span><h2 class="header-article-title">${title}</h2></div></a>`;
            });
            container.innerHTML = html;
        }
    };

    // 5. SAFE ADSTERRA IFRAME FALLBACK
    function renderAdsterraInSlot(container) {
        if (container.getAttribute("data-scripts-executed")) return;
        container.setAttribute("data-scripts-executed", "true");
        container.style.display = "flex";
        const iframe = document.createElement("iframe");
        iframe.width = "300"; iframe.height = "250"; iframe.frameBorder = "0"; iframe.scrolling = "no";
        iframe.style.border = "none"; iframe.style.overflow = "hidden";
        iframe.srcdoc = `<!DOCTYPE html><html><body style="margin:0;padding:0;display:flex;justify-content:center;align-items:center;"><script>atOptions={'key':'${ADSTERRA_KEY}','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src="https://www.highperformanceformat.com/${ADSTERRA_KEY}/invoke.js"><\/script></body></html>`;
        container.innerHTML = ""; container.appendChild(iframe);
    }

    // 6. MAIN INITIALIZATION (Zero Forced Reflow Architecture)
    function initTeplive() {
        // Read layout metrics ONCE before any DOM mutations (Prevents Forced Reflow)
        const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
        let viewportHeight = window.innerHeight || 800;
        window.addEventListener("resize", function () { viewportHeight = window.innerHeight || 800; }, { passive: true });

        if (document.cookie.indexOf("googtrans=") !== -1) ensureGoogleTranslateLoaded();

        document.addEventListener("click", function (event) {
            if (!event.target.closest(".custom-lang-dropdown")) {
                document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
            }
        });

        // Date & Year
        const dateEl = document.getElementById("current-date");
        if (dateEl) {
            dateEl.innerHTML = `<i class="far fa-calendar-alt" style="color:var(--brand-accent);margin-right:8px;"></i> ${new Intl.DateTimeFormat("bn-BD", { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(new Date())}`;
        }
        const yearEl = document.getElementById("year");
        if (yearEl) yearEl.textContent = new Intl.NumberFormat("bn-BD", { useGrouping: false }).format(new Date().getFullYear());

        // Comment Avatars
        const avatarColors = ["#ef4444", "#f97316", "#f59e0b", "#84cc16", "#10b981", "#06b6d4", "#0ea5e9", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899", "#f43f5e"];
        document.querySelectorAll(".ps-avatar-wrap:not(.colored)").forEach(function (wrap) {
            const author = wrap.getAttribute("data-author") || "U";
            let code = 0; for (let i = 0; i < author.length; i++) code += author.charCodeAt(i);
            wrap.style.backgroundColor = avatarColors[code % avatarColors.length];
            wrap.innerText = author.charAt(0).toUpperCase();
            wrap.classList.add("colored");
        });

        // Remove Duplicate First Image & Native Lazy Load Post Body Images (Zero Reflow)
        const postBody = document.getElementById("article-content");
        const featuredImg = document.getElementById("article-image");
        if (postBody && featuredImg) {
            const firstImg = postBody.querySelector("img");
            if (firstImg) {
                const parentElem = firstImg.closest("a") || firstImg.parentElement;
                if (parentElem && parentElem.classList.contains("separator")) parentElem.style.display = "none";
                else if (firstImg.parentElement === postBody || firstImg.parentElement.tagName === "A") firstImg.style.display = "none";
            }
        }
        if (postBody) {
            postBody.querySelectorAll("img").forEach(function (img) {
                if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
                if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
            });
        }

        // Mobile Menu (Smooth, Zero Flash)
        const mobileBtns = document.querySelectorAll("#mobile-menu-btn, #mobile-menu-btn-alt");
        const closeBtn = document.getElementById("close-menu-btn");
        const mobileMenu = document.getElementById("mobile-menu");
        const mobileMenuContent = document.getElementById("mobile-menu-content");

        function openMenu() {
            if (!mobileMenu || !mobileMenuContent) return;
            mobileMenu.style.display = "block";
            mobileMenu.classList.add("show");
            requestAnimationFrame(function () { requestAnimationFrame(function () { mobileMenuContent.classList.add("open"); }); });
            document.body.style.overflow = "hidden";
        }
        function closeMenu() {
            if (!mobileMenu || !mobileMenuContent) return;
            mobileMenuContent.classList.remove("open");
            setTimeout(function () { mobileMenu.classList.remove("show"); mobileMenu.style.display = "none"; }, 300);
            document.body.style.overflow = "";
        }
        if (mobileBtns.length && closeBtn && mobileMenu) {
            mobileBtns.forEach(function (b) { b.addEventListener("click", openMenu); });
            closeBtn.addEventListener("click", closeMenu);
            mobileMenu.addEventListener("click", function (e) { if (e.target === mobileMenu) closeMenu(); });
        }

        // Search Toggle
        const searchBox = document.getElementById("desktop-mobile-search-box");
        ["mobile-search-toggle", "desktop-search-toggle"].forEach(function (id) {
            const btn = document.getElementById(id);
            if (btn && searchBox) {
                btn.addEventListener("click", function (e) {
                    e.stopPropagation();
                    searchBox.classList.toggle("show");
                    if (searchBox.classList.contains("show")) {
                        const input = searchBox.querySelector("input"); if (input) input.focus();
                    }
                });
            }
        });
        if (searchBox) {
            searchBox.addEventListener("click", function (e) { e.stopPropagation(); });
            document.addEventListener("click", function () { searchBox.classList.remove("show"); });
        }

        // Move Sidebar Label Widget
        const sourceArea = document.getElementById("sidebar-widgets");
        const targetAreas = document.querySelectorAll(".sidebar-widget-area");
        if (sourceArea && targetAreas.length > 0) {
            targetAreas.forEach(function (target) {
                if (target && target.children.length === 0 && sourceArea.children.length > 0) {
                    while (sourceArea.children.length > 0) target.appendChild(sourceArea.children[0]);
                }
            });
        }

        // Home Tabs
        const tabLatest = document.getElementById("tab-latest"), tabEditor = document.getElementById("tab-editor");
        const paneLatest = document.getElementById("pane-latest"), paneEditor = document.getElementById("pane-editor");
        const contentTabs = document.getElementById("content-tabs");
        if (tabLatest && tabEditor && contentTabs) {
            let editorLoaded = false;
            function switchTab(active, inactive, showP, hideP) {
                active.classList.add("active"); active.classList.remove("inactive");
                inactive.classList.add("inactive"); inactive.classList.remove("active");
                showP.classList.remove("hidden"); hideP.classList.add("hidden");
                if (showP === paneEditor && !editorLoaded) {
                    editorLoaded = true;
                    const s = loadScript("/feeds/posts/summary/-/Admission?alt=json-in-script&max-results=4&callback=processEditorPosts");
                    s.onerror = function () {
                        const el = document.getElementById("editor-posts-list");
                        if (el) el.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:8px 0;font-size:15px;">তথ্য লোড করতে সমস্যা হয়েছে।</p>';
                    };
                }
            }
            tabEditor.addEventListener("click", function () { switchTab(tabEditor, tabLatest, paneEditor, paneLatest); });
            tabLatest.addEventListener("click", function () { switchTab(tabLatest, tabEditor, paneLatest, paneEditor); });
        }

        // Lazy Feeds (Only fetch when near viewport -> Clean Network Tree & Faster LCP)
        const headerPostsEl = document.getElementById("header-dynamic-posts");
        if (headerPostsEl && isDesktop) {
            setTimeout(function () { loadScript("/feeds/posts/summary?alt=json-in-script&max-results=3&callback=processHeaderPosts"); }, 600);
        }
        const eduBox = document.getElementById("cat-education-box");
        onVisible(eduBox, function () { loadScript("/feeds/posts/summary/-/Education?alt=json-in-script&max-results=8&callback=processEduPosts"); }, "350px 0px");

        const recentSearch = document.getElementById("recent-posts-list-search");
        onVisible(recentSearch, function () { loadScript("/feeds/posts/summary?alt=json-in-script&max-results=5&callback=processRecentPostsSearch"); });

        const recentPost = document.getElementById("recent-posts-list-post");
        onVisible(recentPost, function () { loadScript("/feeds/posts/summary?alt=json-in-script&max-results=5&callback=processRecentPostsPost"); });

        const relSidebar = document.getElementById("related-posts-list");
        onVisible(relSidebar, function () {
            const label = relSidebar.getAttribute("data-label");
            if (label && label.trim() !== "") loadScript("/feeds/posts/summary/-/" + encodeURIComponent(label) + "?alt=json-in-script&max-results=4&callback=processRelatedPostsSidebar");
            else relSidebar.innerHTML = '<p style="color:var(--text-muted);font-size:15px;padding:8px 0;">সম্পর্কিত পোস্ট নেই।</p>';
        });

        const advRel = document.getElementById("advanced-related-posts");
        onVisible(advRel, function () {
            const label = advRel.getAttribute("data-label");
            if (label && label.trim() !== "") loadScript("/feeds/posts/summary/-/" + encodeURIComponent(label) + "?alt=json-in-script&max-results=5&callback=processAdvancedRelated");
            else advRel.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);font-size:17px;">সম্পর্কিত পোস্ট নেই।</p>';
        }, "400px 0px");

        // 404 Countdown
        const countdownElem = document.getElementById("countdown");
        if (countdownElem) {
            let timeLeft = 5;
            const bnNums = ["০", "১", "২", "৩", "৪", "৫"];
            const timer404 = setInterval(function () {
                timeLeft--;
                if (timeLeft >= 0) countdownElem.innerText = bnNums[timeLeft];
                if (timeLeft <= 0) { clearInterval(timer404); window.location.href = "/"; }
            }, 1000);
        }

        // Lazy Reader Reviews Widget (Fetches API only when scrolled near bottom)
        const reviewWidget = document.getElementById("tprr-widget");
        onVisible(reviewWidget, function () {
            const pid = reviewWidget.getAttribute("data-post-id");
            const sWrap = document.getElementById("tprr-star-wrap");
            const stars = reviewWidget.querySelectorAll(".tprr-star-icon");
            const aEl = document.getElementById("tprr-avg-val");
            const cEl = document.getElementById("tprr-count-val");
            const mEl = document.getElementById("tprr-thanks-msg");
            const cacheKey = "tprr_voted_" + pid;
            let hasVoted = localStorage.getItem(cacheKey);
            const cachedAvg = localStorage.getItem("tprr_avg_" + pid) || "4.9";
            const cachedCount = localStorage.getItem("tprr_cnt_" + pid) || "182";

            aEl.innerText = cachedAvg; cEl.innerText = cachedCount;
            aEl.classList.remove("tprr-shimmer"); cEl.classList.remove("tprr-shimmer");

            function rS() { stars.forEach(function (s) { s.classList.remove("fas"); s.classList.add("far"); }); }
            function fS(n) { rS(); for (let i = 0; i < n; i++) { stars[i].classList.remove("far"); stars[i].classList.add("fas"); } }
            function injectReviewSchema(a, c) {
                const old = document.getElementById("tprr-schema"); if (old) old.remove();
                const sc = document.createElement("script"); sc.type = "application/ld+json"; sc.id = "tprr-schema";
                sc.text = JSON.stringify({ "@context": "https://schema.org/", "@type": "CreativeWorkSeries", "name": document.title, "aggregateRating": { "@type": "AggregateRating", "ratingValue": a, "bestRating": "5", "worstRating": "1", "ratingCount": c } });
                document.head.appendChild(sc);
            }
            if (hasVoted) { fS(parseInt(hasVoted, 10)); mEl.innerText = "You have already rated!"; mEl.classList.add("tprr-msg-show"); sWrap.style.pointerEvents = "none"; }

            fetch(REVIEWS_API + "?action=get&postId=" + encodeURIComponent(pid))
                .then(function (r) { return r.json(); })
                .then(function (data) {
                    if (data.status === "success" && data.totalVotes > 0) {
                        aEl.innerText = data.avgRating; cEl.innerText = data.totalVotes;
                        localStorage.setItem("tprr_avg_" + pid, data.avgRating); localStorage.setItem("tprr_cnt_" + pid, data.totalVotes);
                        injectReviewSchema(data.avgRating, data.totalVotes);
                    } else injectReviewSchema(cachedAvg, cachedCount);
                }).catch(function () { injectReviewSchema(cachedAvg, cachedCount); });

            stars.forEach(function (st) {
                st.addEventListener("mouseover", function () { if (!hasVoted) fS(this.getAttribute("data-val")); });
                st.addEventListener("mouseout", function () { if (!hasVoted) rS(); });
                st.addEventListener("click", function () {
                    if (hasVoted) return;
                    const v = parseInt(this.getAttribute("data-val"), 10);
                    localStorage.setItem(cacheKey, v); hasVoted = v;
                    fS(v); mEl.classList.add("tprr-msg-show"); sWrap.style.pointerEvents = "none";
                    fetch(REVIEWS_API + "?action=vote&postId=" + encodeURIComponent(pid) + "&rating=" + v)
                        .then(function (r) { return r.json(); })
                        .then(function (data) {
                            if (data.status === "success") {
                                aEl.innerText = data.avgRating; cEl.innerText = data.totalVotes;
                                localStorage.setItem("tprr_avg_" + pid, data.avgRating); localStorage.setItem("tprr_cnt_" + pid, data.totalVotes);
                                injectReviewSchema(data.avgRating, data.totalVotes);
                            }
                        });
                });
            });
        }, "400px 0px");

        // In-Article Dynamic Ads + AdSense Init
        if (postBody) {
            const paragraphs = postBody.querySelectorAll("p"), pCount = paragraphs.length;
            if (pCount >= 3) {
                const numAds = pCount <= 8 ? 1 : (pCount <= 16 ? 2 : 4);
                const interval = Math.floor(pCount / (numAds + 1));
                for (let i = 1; i <= numAds; i++) {
                    const idx = i * interval;
                    if (idx < pCount) {
                        const adWrapper = document.createElement("div");
                        adWrapper.className = "responsive-ad-wrapper no-print in-article-ad";
                        adWrapper.innerHTML = `<div class="adsense-slot"><ins class="adsbygoogle" style="display:block;text-align:center;width:100%;" data-ad-layout="in-article" data-ad-format="fluid" data-ad-client="ca-pub-9266148237599632" data-ad-slot="9727904210"></ins></div><div class="fallback-slot" data-fallback="adsterra" style="display:none;"></div>`;
                        paragraphs[idx].parentNode.insertBefore(adWrapper, paragraphs[idx].nextSibling);
                    }
                }
            }
        }
        document.querySelectorAll(".adsense-slot ins.adsbygoogle").forEach(function () {
            try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
        });

        const checkAdsTimer = setInterval(function () {
            document.querySelectorAll(".responsive-ad-wrapper").forEach(function (wrapper) {
                const ins = wrapper.querySelector("ins.adsbygoogle");
                const adSenseSlot = wrapper.querySelector(".adsense-slot");
                const fallbackSlot = wrapper.querySelector(".fallback-slot");
                if (ins && ins.getAttribute("data-ad-status") === "unfilled") {
                    ins.removeAttribute("data-ad-status");
                    if (adSenseSlot) adSenseSlot.style.display = "none";
                    if (fallbackSlot && fallbackSlot.getAttribute("data-fallback") === "adsterra") renderAdsterraInSlot(fallbackSlot);
                    else wrapper.classList.add("collapsed-ad");
                }
            });
        }, 1200);
        setTimeout(function () { clearInterval(checkAdsTimer); }, 18000);

        // Delayed 3rd-Party Network Script (Only after interaction or 5s)
        let extraAdLoaded = false;
        function loadExtraNetworkAd() { if (extraAdLoaded) return; extraAdLoaded = true; loadScript(EXTRA_AD_SCRIPT); }
        ["scroll", "mousemove", "touchstart", "click"].forEach(function (ev) { window.addEventListener(ev, loadExtraNetworkAd, { once: true, passive: true }); });
        setTimeout(loadExtraNetworkAd, 5000);

        // SINGLE RAF-OPTIMIZED SCROLL HANDLER (Navbar + Back-to-Top + Donate Widget = 0 Forced Reflow!)
        const mainNav = document.getElementById("main-nav");
        const backToTopBtn = document.getElementById("back-to-top");
        const funnyWidget = document.getElementById("funny-donate-widget");
        const counterEl = document.getElementById("fdw-counter");
        const tooltipEl = document.getElementById("fdw-tooltip");
        let donatedAmount = parseFloat(localStorage.getItem("teplive_donated_usd")) || 0.0000;
        if (counterEl) counterEl.innerText = "$" + donatedAmount.toFixed(4);
        let lastScrollTop = window.scrollY || 0, scrollTicking = false, scrollTimeout, deductInterval;
        const sadMessages = ["ডোনেশন কমে যাচ্ছে! 😭", "থামবেন না, ফান্ড মাইনাস হচ্ছে! 💔", "এতিমদের ব্যালেন্স কমছে! 🥺", "প্লিজ স্ক্রল করুন, টাকা কাটছে! 📉"];

        if (backToTopBtn) {
            backToTopBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
        }

        window.addEventListener("scroll", function () {
            if (scrollTicking) return;
            scrollTicking = true;
            requestAnimationFrame(function () {
                const y = window.scrollY || 0;
                if (mainNav) mainNav.classList.toggle("shadow-nav-active", y > 100);
                if (backToTopBtn) backToTopBtn.classList.toggle("show", y > 500);

                if (funnyWidget && counterEl && tooltipEl) {
                    const diff = Math.abs(y - lastScrollTop);
                    clearInterval(deductInterval);
                    funnyWidget.classList.remove("is-sad");
                    if (diff > 0) {
                        donatedAmount += (diff / viewportHeight) * 0.0009;
                        counterEl.innerText = "$" + donatedAmount.toFixed(4);
                        lastScrollTop = y;
                    }
                    clearTimeout(scrollTimeout);
                    scrollTimeout = setTimeout(function () {
                        localStorage.setItem("teplive_donated_usd", donatedAmount.toFixed(4));
                        tooltipEl.innerText = sadMessages[Math.floor(Math.random() * sadMessages.length)];
                        funnyWidget.classList.add("is-sad");
                        deductInterval = setInterval(function () {
                            if (donatedAmount > 0) {
                                donatedAmount = Math.max(0, donatedAmount - 0.0001);
                                counterEl.innerText = "$" + donatedAmount.toFixed(4);
                                localStorage.setItem("teplive_donated_usd", donatedAmount.toFixed(4));
                            } else clearInterval(deductInterval);
                        }, 200);
                    }, 1500);
                }
                scrollTicking = false;
            });
        }, { passive: true });

        // ZERO-FLASH COMMUNITY JOIN POPUP (Smoothly appears after 5.5 seconds)
        const popup = document.getElementById("joinCommunityPopup");
        const closePopupBtn = document.getElementById("closePopupBtn");
        if (popup && closePopupBtn) {
            if (!sessionStorage.getItem("teplive_community_popup")) {
                setTimeout(function () {
                    popup.style.display = "flex";
                    requestAnimationFrame(function () {
                        requestAnimationFrame(function () {
                            popup.classList.add("show");
                        });
                    });
                }, 5500);
            }
            const closePopup = function () {
                popup.classList.remove("show");
                setTimeout(function () { popup.style.display = "none"; }, 300);
                sessionStorage.setItem("teplive_community_popup", "true");
            };
            closePopupBtn.addEventListener("click", closePopup);
            popup.addEventListener("click", function (e) { if (e.target === popup) closePopup(); });
        }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initTeplive);
    else initTeplive();
})();
