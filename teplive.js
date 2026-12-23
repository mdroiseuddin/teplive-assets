/* ==========================================================================
   TEPLIVE.COM - V4 FULL ADVANCED + UNIVERSAL SKELETON ENGINE (100/100 SPEED)
   Nothing Stripped | Universal Layout Skeletons | WebP 1-Yr Cache | 0 Reflow
   Includes: Progress Bar, Dynamic Bengali Read Time, Lightbox, Smart AdSense
========================================================================== */
(function () {
    "use strict";

    // =========================================================================
    // 0. AUTO FALLBACK IF WSRV WEBP CDN EVER FAILS ON ANY IMAGE
    // =========================================================================
    document.addEventListener("error", function (e) {
        const el = e.target;
        if (el && el.tagName === "IMG" && el.src && el.src.indexOf("wsrv.nl/?url=") !== -1) {
            if (el.getAttribute("data-fb-done")) return;
            el.setAttribute("data-fb-done", "1");
            const raw = el.src.split("wsrv.nl/?url=")[1].split("&")[0];
            if (raw) el.src = decodeURIComponent(raw);
        }
    }, true);

    // =========================================================================
    // 1. FULL COMPLETE NON-CRITICAL CSS (NOTHING STRIPPED + ADVANCED SKELETONS)
    // =========================================================================
    if (!document.getElementById("teplive-extra-css")) {
        const extraStyle = document.createElement("style");
        extraStyle.id = "teplive-extra-css";
        extraStyle.textContent = `
/* Custom Scrollbar */
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: var(--brand-100); }
::-webkit-scrollbar-thumb { background: var(--brand-300); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--brand-400); }
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

/* Keyframe Animations */
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
.animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
@keyframes skShimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
@keyframes skFadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
@keyframes fdwFloat { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-3px) scale(1.06); } }
@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-3px) rotate(-3deg); } 75% { transform: translateX(3px) rotate(3deg); } }
@keyframes tprrFadeIn { from { opacity: 0; transform: translateY(-5px); } to { opacity: 1; transform: translateY(0); } }

/* Universal Skeleton System (Cards, Lists, Lines, Ads) */
.sk-anim, .ad-loading-skeleton {
    background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
    background-size: 200% 100%;
    animation: skShimmer 1.4s ease-in-out infinite;
}
.sk-reveal { animation: skFadeIn 0.35s ease-out both; }
.sk-card-shell {
    background: var(--bg-white); border: 1px solid var(--border-color);
    padding: 12px; border-radius: 2px; display: flex; flex-direction: column; gap: 10px; height: 100%;
}
.sk-card-thumb { width: 100%; aspect-ratio: 16 / 9; border-radius: 2px; }
.sk-line { height: 15px; border-radius: 3px; width: 100%; }
.sk-line.w-85 { width: 85%; }
.sk-line.w-65 { width: 65%; }
.sk-line.sm { height: 12px; }
.sk-list-row { display: flex; gap: 1rem; align-items: center; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color); }
.sk-list-row:last-child { border-bottom: none; padding-bottom: 0; }
.sk-list-thumb { width: 130px; aspect-ratio: 16 / 9; border-radius: 2px; flex-shrink: 0; }
.sk-list-lines { flex-grow: 1; display: flex; flex-direction: column; gap: 8px; }

/* Reading Progress Bar (Single Post - Zero Reflow GPU ScaleX) */
#teplive-read-progress {
    position: fixed; top: 0; left: 0; width: 100%; height: 3px;
    background: linear-gradient(90deg, var(--brand-accent), var(--brand-red));
    transform-origin: 0 50%; transform: scaleX(0); z-index: 9999; pointer-events: none;
    will-change: transform;
}

/* Lightweight Image Zoom Lightbox */
#teplive-lightbox {
    position: fixed; inset: 0; background: rgba(15, 23, 42, 0.92);
    backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
    z-index: 1000000; display: none; align-items: center; justify-content: center;
    padding: 20px; cursor: zoom-out; opacity: 0; transition: opacity 0.25s ease;
}
#teplive-lightbox.open { display: flex; opacity: 1; }
#teplive-lightbox img {
    max-width: 94vw; max-height: 90vh; border-radius: 6px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5); object-fit: contain;
    transform: scale(0.95); transition: transform 0.25s ease;
}
#teplive-lightbox.open img { transform: scale(1); }
#teplive-lightbox-close {
    position: absolute; top: 18px; right: 20px; width: 42px; height: 42px;
    border-radius: 50%; background: rgba(255, 255, 255, 0.15); color: #fff;
    border: none; font-size: 20px; display: flex; align-items: center; justify-content: center; cursor: pointer;
}
#teplive-lightbox-close:hover { background: var(--brand-red); }

/* Mobile Menu Overlay */
.mobile-menu-overlay {
    position: fixed; inset: 0; background: rgba(0, 0, 0, 0.7);
    z-index: 100; backdrop-filter: blur(4px); width: 100%; height: 100%;
}
.mobile-menu-overlay.show { display: block !important; }
.mobile-menu-content {
    background: var(--bg-white); width: 85%; max-width: 320px; height: 100%;
    box-shadow: var(--shadow-lg); overflow-y: auto; transform: translateX(-100%);
    transition: transform 0.3s ease-in-out; display: flex; flex-direction: column;
}
.mobile-menu-content.open { transform: translateX(0); }
.mobile-menu-header {
    padding: 1.25rem; border-bottom: 1px solid var(--border-color);
    display: flex; justify-content: space-between; align-items: center; background: var(--brand-50);
}
.mobile-menu-header h2 { font-size: 1.875rem; font-weight: 800; color: var(--brand-900); letter-spacing: -0.025em; }
.mobile-menu-header h2 span { color: var(--brand-accent); font-size: 1.25rem; font-weight: 400; }
.mobile-close-btn { color: var(--text-muted); font-size: 1.5rem; background: none; border: none; cursor: pointer; padding: 0.25rem; transition: color var(--transition-normal); }
.mobile-close-btn:hover { color: var(--brand-red); }
.mobile-lang-bar {
    padding: 0.75rem 1.5rem; border-bottom: 1px solid var(--border-color);
    background: var(--bg-white); display: flex; align-items: center; justify-content: space-between;
    position: relative; height: auto !important; flex-shrink: 0;
}
.mobile-nav-list { padding: 0; margin: 0; display: block; width: 100%; font-size: 16px; overflow-x: hidden; }
.mobile-nav-list a {
    display: flex; align-items: center; padding: 12px 20px;
    border-bottom: 1px solid var(--border-color); font-weight: 700; color: var(--text-dark);
    transition: color var(--transition-normal), background var(--transition-normal);
}
.mobile-nav-list a:hover { color: var(--brand-accent); background: var(--brand-50); }
.mobile-nav-list .active-nav { color: var(--brand-accent); background: rgba(239, 246, 255, 0.5); }

/* Sidebar Widgets & Category/Label Widget */
.sidebar-widget-box {
    width: 100%; background: var(--bg-white); border: 1px solid var(--border-color);
    border-radius: 2px; box-shadow: var(--shadow-sm); padding: 1rem;
}
@media (min-width: 640px) { .sidebar-widget-box { padding: 1.25rem; } }
.sidebar-widget-title {
    font-size: 22px; font-weight: 700; color: var(--brand-900); margin-bottom: 1.25rem;
    border-left: 4px solid var(--brand-accent); padding-left: 12px; line-height: 1;
}
.sidebar-widget-area { width: 100%; display: flex; flex-direction: column; gap: 1.5rem; }
@media (min-width: 1024px) { .sidebar-widget-area { gap: 2rem; } }
.sidebar-sticky { position: sticky; top: 70px; display: flex; flex-direction: column; gap: 1.5rem; width: 100%; }
@media (min-width: 1024px) { .sidebar-sticky { gap: 2rem; } }
.label-widget-list li { margin-bottom: 12px; }
.label-widget-list a {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 17px; color: var(--text-muted); transition: color var(--transition-normal);
}
.label-widget-list a:hover { color: var(--brand-accent); }
.label-widget-list .label-icon { color: #9ca3af; margin-right: 8px; transition: color var(--transition-normal); }
.label-widget-list a:hover .label-icon { color: var(--brand-accent); }
.label-widget-list .label-count {
    background: var(--brand-100); color: var(--text-muted); padding: 2px 10px;
    border-radius: 4px; font-size: 14px; font-weight: 700; transition: all var(--transition-normal);
}
.label-widget-list a:hover .label-count { background: var(--brand-accent); color: var(--bg-white); }

/* Post Grid Category Cards */
.grid-card:hover { box-shadow: var(--shadow-md); }
.card-img-wrap { overflow: hidden; background: var(--brand-100); border-radius: 2px; width: 100%; margin-bottom: 1rem; position: relative; }
.card-title {
    font-weight: 700; font-size: 20px; color: var(--brand-900); line-height: 1.4;
    margin-bottom: 8px; transition: color var(--transition-normal); text-align: left;
}
@media (min-width: 640px) { .card-title { font-size: 21px; line-height: 1.3; } }
.grid-card:hover .card-title { color: var(--brand-accent); }

/* Search & Label Page */
.search-header-box { margin-bottom: 2rem; border-bottom: 3px solid var(--brand-900); padding-bottom: 12px; }
.search-title { font-size: 28px; font-weight: 700; color: var(--brand-900); }
@media (min-width: 768px) { .search-title { font-size: 34px; } }
.search-results-list { display: flex; flex-direction: column; gap: 1.5rem; width: 100%; }
.search-result-card {
    background: var(--bg-white); min-width: 0; width: 100%; display: flex; flex-direction: column;
    border: 1px solid var(--border-color); padding: 12px; border-radius: 2px;
    box-shadow: var(--shadow-sm); transition: box-shadow var(--transition-normal); gap: 1.25rem;
}
@media (min-width: 640px) { .search-result-card { flex-direction: row; } }
.search-result-card:hover { box-shadow: var(--shadow-md); }
.search-card-img-wrap { width: 100%; flex-shrink: 0; display: block; }
@media (min-width: 640px) { .search-card-img-wrap { width: 280px; } }
.search-card-content { display: flex; flex-direction: column; flex-grow: 1; min-width: 0; padding: 4px 0; }
.search-card-title {
    font-weight: 700; font-size: 22px; line-height: 1.3; margin-bottom: 10px;
    color: var(--brand-900); transition: color var(--transition-normal); text-align: left;
}
@media (min-width: 768px) { .search-card-title { font-size: 24px; } }
.search-result-card:hover .search-card-title { color: var(--brand-accent); }
.search-card-snippet { color: var(--text-muted); font-size: 17px; margin-bottom: 8px; text-align: justify; line-height: 1.6; }

/* Pagination */
.pagination-area { margin-top: 2.5rem; border-top: 1px solid var(--border-color); padding-top: 1.5rem; }
.pagination-flex { display: flex; align-items: center; justify-content: space-between; gap: 1rem; width: 100%; margin: 1.5rem 0; }
.btn-paginate {
    background: var(--brand-900); color: var(--bg-white); padding: 10px 24px; border-radius: 2px;
    font-weight: 700; font-size: 17px; transition: background var(--transition-normal);
    display: inline-flex; align-items: center; box-shadow: var(--shadow-sm);
}
.btn-paginate:hover { background: var(--brand-accent); }
.btn-paginate i { margin: 0 8px; }

/* Post Body Extras, Tags, Author Bio, Comments, Reviews & Related */
.post-body-content img { cursor: zoom-in; transition: transform 0.2s ease, opacity 0.35s ease; box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08); }
.post-body-content img:hover { transform: scale(1.01); }
.post-tags-area {
    margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border-color);
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px; width: 100%;
}
.tags-label { text-align: left; font-size: 17px; font-weight: 700; color: var(--text-dark); margin-right: 8px; display: flex; align-items: center; white-space: nowrap; }
.tag-btn {
    background: var(--brand-100); color: var(--text-muted); padding: 6px 14px; font-size: 16px;
    font-weight: 700; border-radius: 2px; transition: background var(--transition-normal), color var(--transition-normal); white-space: nowrap;
}
.tag-btn:hover { background: var(--brand-accent); color: var(--bg-white); }

.author-bio-box {
    margin-top: 3rem; background: var(--brand-50); border: 1px solid var(--border-color);
    padding: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; border-radius: 2px; box-shadow: var(--shadow-sm); width: 100%;
}
.author-bio-img-wrap {
    width: 96px; height: 96px; border-radius: 50%; background: var(--brand-100);
    border: 2px solid var(--brand-accent); flex-shrink: 0; display: flex; align-items: center;
    justify-content: center; overflow: hidden; box-shadow: var(--shadow-sm); margin-bottom: 1rem;
}
.author-bio-img { object-fit: cover; width: 100%; height: 100%; }
.author-bio-name { font-weight: 700; font-size: 24px; color: var(--brand-900); margin-bottom: 8px; display: flex; align-items: center; justify-content: center; word-break: break-word; }
.author-bio-desc { font-size: 18px; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.6; max-width: 42rem; margin-left: auto; margin-right: auto; }
.author-bio-link {
    background: var(--brand-900); color: var(--bg-white); padding: 8px 24px; border-radius: 2px;
    font-size: 16px; font-weight: 700; transition: background var(--transition-normal);
    display: inline-flex; align-items: center; box-shadow: var(--shadow-sm); border: none;
}
.author-bio-link:hover { background: var(--brand-accent); }

/* Full Comments Section Styles */
.comments-section-area { margin-top: 3rem; padding-top: 2rem; border-top: 2px solid var(--brand-900); width: 100%; }
.comments-title { text-align: left; font-size: 26px; font-weight: 700; color: var(--brand-900); margin-bottom: 1.5rem; display: flex; align-items: center; word-break: break-word; }
.comments-container { background: var(--bg-white); padding: 1.5rem; box-shadow: var(--shadow-sm); border: 1px solid var(--border-color); border-radius: 2px; }
.comment-block { background: var(--bg-white); border-bottom: 1px solid var(--border-color); padding: 20px 0; margin-bottom: 0; }
.comment-block:last-child { border-bottom: none; }
.comment-author { font-weight: 700; font-size: 19px; color: var(--brand-900); margin-bottom: 3px; display: flex; align-items: center; }
.comment-body { font-size: 18px; color: var(--text-muted); line-height: 1.7; margin-top: 5px; }
.comment-footer { font-size: 14px; color: var(--text-muted); margin-top: 10px; display: flex; justify-content: space-between; align-items: center; }
.avatar-image-container img { width: 45px; height: 45px; border-radius: 50%; object-fit: cover; }

/* Reader Reviews Widget */
.tprr-container { margin: 3rem 0; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px; font-family: inherit; }
.tprr-heading { font-size: 22px; font-weight: 700; color: #334155; margin-bottom: 2px; }
.tprr-pill { background-color: #f8fafc; border-radius: 50px; padding: 8px 24px; display: inline-flex; align-items: center; gap: 12px; border: 1px solid #e2e8f0; }
.tprr-stars { display: flex; gap: 4px; color: #fbbf24; font-size: 22px; cursor: pointer; }
.tprr-star-icon { transition: transform .2s ease; }
.tprr-star-icon:hover { transform: scale(1.15); }
.tprr-avg-txt { font-size: 14px; color: #475569; font-weight: 600; }
.tprr-count-txt { font-size: 13px; color: #64748b; margin-top: 2px; }
.tprr-msg { color: #16a34a; font-size: 14px; font-weight: 700; margin-top: 4px; display: none; }
.tprr-msg-show { display: block; animation: tprrFadeIn .3s ease; }
.tprr-shimmer { background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%); background-size: 200% 100%; animation: skShimmer 1.5s infinite; color: transparent !important; border-radius: 4px; }

/* Related Posts Bottom */
.related-posts-bottom { margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--border-color); width: 100%; max-width: 1240px; margin-left: auto; margin-right: auto; }
.related-bottom-title { text-align: left; font-size: 26px; font-weight: 700; color: var(--brand-900); margin-bottom: 1.5rem; word-break: break-word; border-left: 4px solid var(--brand-accent); padding-left: 12px; line-height: 1; }

/* Error 404 Page */
.error-page-container { width: 100%; min-height: 65vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--bg-white); padding: 4rem 1rem; text-align: center; }
.error-inner { max-width: 42rem; margin: 0 auto; }
.error-404-text { font-size: 120px; font-weight: 800; color: var(--brand-100); line-height: 1; user-select: none; letter-spacing: -0.05em; margin-bottom: 2rem; display: inline-block; }
@media (min-width: 768px) { .error-404-text { font-size: 160px; } }
.error-heading { font-size: 28px; font-weight: 700; color: var(--brand-900); margin-bottom: 1rem; letter-spacing: -0.025em; }
@media (min-width: 768px) { .error-heading { font-size: 34px; } }
.error-desc { font-size: 18px; color: var(--text-muted); margin-bottom: 2rem; line-height: 1.6; }
@media (min-width: 768px) { .error-desc { font-size: 20px; } }
.error-notice-box { background: var(--brand-50); border: 1px solid var(--border-color); border-radius: 6px; padding: 1rem; margin-bottom: 2rem; display: inline-block; box-shadow: var(--shadow-sm); }
.error-notice-text { font-size: 17px; font-weight: 700; color: var(--text-dark); display: flex; align-items: center; justify-content: center; gap: 10px; }
.error-countdown { color: var(--brand-red); font-size: 24px; margin: 0 4px; display: inline-block; width: 1rem; text-align: center; }
.error-btn { background: var(--brand-900); color: var(--bg-white); font-weight: 700; padding: 14px 32px; border-radius: 2px; transition: background var(--transition-normal); box-shadow: var(--shadow-md); display: inline-flex; align-items: center; gap: 8px; font-size: 18px; }
.error-btn:hover { background: var(--brand-accent); }

/* Footer Section */
.footer-inner { position: relative; z-index: 10; }
.footer-grid { display: grid; grid-template-columns: 1fr; gap: 2.5rem; margin-bottom: 3rem; border-bottom: 1px solid #1f2937; padding-bottom: 3rem; }
@media (min-width: 768px) { .footer-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .footer-grid { grid-template-columns: repeat(4, 1fr); } }
.footer-col { display: flex; flex-direction: column; gap: 1rem; }
.footer-logo { display: block; }
.footer-logo h2 { font-size: 38px; font-weight: 800; color: var(--bg-white); letter-spacing: -0.025em; line-height: 1; }
.footer-logo h2 span { color: #60a5fa; font-size: 20px; font-weight: 400; }
.footer-about-text { font-size: 16px; color: #9ca3af; line-height: 1.6; text-align: justify; }
.footer-col-title { color: var(--bg-white); font-size: 20px; font-weight: 700; border-left: 3px solid var(--brand-accent); padding-left: 12px; line-height: 1; }
.footer-links { display: flex; flex-direction: column; gap: 8px; font-size: 16px; font-weight: 700; color: #9ca3af; }
.footer-links a { transition: color var(--transition-normal); }
.footer-links a:hover { color: var(--brand-accent); }
.social-icons-row { display: flex; gap: 12px; margin-bottom: 8px; }
.social-icon { width: 40px; height: 40px; border-radius: 50%; background: #1f2937; display: flex; align-items: center; justify-content: center; transition: all var(--transition-normal); box-shadow: var(--shadow-sm); font-size: 16px; color: #d1d5db; }
.social-icon:hover { color: var(--bg-white); }
.social-icon.fb:hover { background: #1877F2; }
.social-icon.tw:hover { background: #1DA1F2; }
.social-icon.yt:hover { background: #FF0000; }
.social-icon.in:hover { background: #0077B5; }
.contact-info { font-size: 15px; color: #9ca3af; }
.contact-info p { display: flex; align-items: center; gap: 8px; }
.footer-bottom { display: flex; flex-direction: column; justify-content: space-between; align-items: center; font-size: 15px; color: #9ca3af; font-weight: 700; gap: 1rem; width: 100%; }
@media (min-width: 768px) { .footer-bottom { flex-direction: row; } }
.dev-credit { color: #60a5fa; font-weight: 400; }

/* Back to Top & Funny Donate (Compact Size Preserved) */
.back-to-top {
    position: fixed; bottom: 1.5rem; right: 1.5rem; background: var(--brand-900); color: var(--bg-white);
    width: 48px; height: 48px; border-radius: 50%; align-items: center; justify-content: center;
    box-shadow: var(--shadow-lg); transition: opacity 0.25s ease, transform 0.25s ease, background 0.25s ease;
    z-index: 50; cursor: pointer; border: 1px solid #374151; opacity: 0; transform: translateY(20px);
}
.back-to-top:hover { background: var(--brand-accent); }
.back-to-top.show { display: flex !important; opacity: 1; transform: translateY(0); }
#funny-donate-widget:hover { transform: scale(1.05); color: #ffffff; }
.fdw-icon { width: 44px !important; height: 44px !important; max-width: 44px !important; object-fit: contain; border-radius: 50%; margin-top: -22px; margin-left: -6px; filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.4)); }
.fdw-badge-3d { width: 32px !important; height: 32px !important; border-radius: 50%; background: linear-gradient(145deg, #fde047, #f59e0b); border: 2px solid #fff; display: flex; align-items: center; justify-content: center; margin-top: -12px; margin-left: -4px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3); animation: fdwFloat 2.4s ease-in-out infinite; flex-shrink: 0; }
.fdw-badge-3d svg { width: 17px !important; height: 17px !important; }
.fdw-content { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.1; }
.fdw-label { font-size: 9px; font-weight: 700; opacity: 0.95; text-transform: uppercase; letter-spacing: 0.5px; }
#fdw-counter { font-size: 14px; font-weight: 800; font-family: monospace; }
#fdw-tooltip {
    position: absolute; bottom: 120%; left: 0; background: #dc2626; color: #ffffff; padding: 6px 10px;
    border-radius: 6px; font-size: 12px; font-weight: 700; white-space: nowrap;
    box-shadow: 0 4px 10px rgba(220, 38, 38, 0.3); opacity: 0; visibility: hidden;
    transition: opacity 0.25s ease, transform 0.25s ease; transform: translateY(8px); pointer-events: none;
}
#fdw-tooltip::after { content: ''; position: absolute; top: 100%; left: 20px; border-width: 6px; border-style: solid; border-color: #dc2626 transparent transparent transparent; }
#funny-donate-widget.is-sad { background: linear-gradient(135deg, #ef4444, #b91c1c) !important; box-shadow: 0 4px 15px rgba(239, 68, 68, 0.4); animation: shake 0.5s ease-in-out; }
#funny-donate-widget.is-sad #fdw-tooltip { opacity: 1; visibility: visible; transform: translateY(0); }

/* Community Join Widgets (Full Responsive) */
.community-join-wrapper {
    background: var(--bg-white); border: 1px solid var(--brand-200); border-radius: 8px;
    padding: 24px 20px; margin: 25px 0; text-align: center; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.02);
}
.community-title { font-size: 20px; font-weight: 700; color: var(--brand-900); margin-bottom: 8px; }
.community-desc { font-size: 15px; color: var(--text-muted); margin-bottom: 20px; line-height: 1.6; }
.community-buttons { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
.btn-join {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 20px;
    border-radius: 6px; color: #ffffff !important; font-size: 15px; font-weight: 700;
    transition: opacity 0.3s ease; text-decoration: none; flex: 1 1 calc(33.333% - 12px);
    min-width: 140px; white-space: nowrap;
}
.btn-join:hover { opacity: 0.85; }
.btn-join.fb-join, .btn-join.tg-join { background: #2929FF; }
.btn-join.wa-join { background: #186100; }
.btn-join i { font-size: 18px; }
@media (max-width: 640px) { .btn-join { flex: 1 1 100%; width: 100%; } }
/* Full Print Media CSS with Teplive.com Watermark Restored */
@media print {
    body { background: #fff !important; color: #000 !important; overflow: visible !important; }
    .no-print, aside, nav, footer, header, .mobile-menu-overlay, .back-to-top, .responsive-ad-wrapper, .site-topbar, .custom-lang-dropdown, #teplive-read-progress, #teplive-lightbox { display: none !important; }
    .main-wrapper, .single-post-wrapper { margin: 0 !important; padding: 0 !important; width: 100% !important; max-width: 100% !important; background: transparent !important; box-shadow: none !important; border: none !important; position: static !important; }
    #article-content { text-align: justify !important; color: #000; font-size: 16pt !important; line-height: 1.6; z-index: 10; position: relative; }
    #article-title { text-align: left !important; font-size: 26pt !important; margin-bottom: 15px; }
    h2, h3, h4 { text-align: left !important; page-break-after: avoid; }
    img { max-width: 100% !important; page-break-inside: avoid; }
    body::after {
        content: ""; position: fixed; inset: 0;
        background-image: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1zaXplPSIyNCIgZmlsbD0icmdiYSgwLDAsMCwwLjA4KSIgdHJhbnNmb3JtPSJyb3RhdGUoLTQ1IDE1MCAxNTApIiBmb250LWZhbWlseT0iQXJpYWwiPlRlcGxpdmUuY29tPC90ZXh0Pjwvc3ZnPg==');
        background-repeat: repeat; pointer-events: none; z-index: -1;
    }
}`;
        document.head.appendChild(extraStyle);
    }

    // =========================================================================
    // 2. CONSTANTS, WEBP ENGINE & SKELETON GENERATORS
    // =========================================================================
    const RAW_LOGO = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVXuH-IAqkrNpb0cQqMynYsXHEtCXNBEur46Klnrmzr55Cg_6ZGNI8koSxHm-QQxUZjBn8kDFpiF1Is56ENc4hvhWbqkC2o7TLy1AJ9oVCMSV5hpf9205uD49ph2jMEnTcScc96ZZQmIh4sz9w3mvNvZNMNMyVYwcSyGmnonriEzemShLDimuUy7LS/s1600-rw/teplive-logo-p.png";
    const ADSENSE_CLIENT = "ca-pub-9266148237599632";
    const GA4_ID = "G-EWGN73KQS1";
    const ADSTERRA_KEY = "0e70e225aca1cf59e6314e708ec52481";
    const REVIEWS_API = "https://script.google.com/macros/s/AKfycbzf3rkudPWV8DIfsnfKEDzZeY_kBJ22mCz7UzHNtszXCWpoDFrSXx6MZ-8k1tGQ2Sw6/exec";
    const EXTRA_AD_SCRIPT = "";

    function toFastWebP(url, w) {
        if (!url) url = RAW_LOGO;
        return "https://wsrv.nl/?url=" + encodeURIComponent(url) + "&w=" + (w || 360) + "&output=webp&q=82";
    }

    function getOptimizedThumb(entry, widthPx) {
        if (!entry.media$thumbnail) return toFastWebP(RAW_LOGO, widthPx);
        const thumbUrl = entry.media$thumbnail.url;
        if (thumbUrl.includes("youtube.com")) return thumbUrl.replace("default.jpg", "mqdefault.jpg");
        const cleanRaw = thumbUrl.replace(/\/(s|w|h)[0-9]+[^\/]*\//g, "/w" + (widthPx || 360) + "/").replace(/\=(s|w|h)[0-9]+.*/g, "=w" + (widthPx || 360));
        return toFastWebP(cleanRaw, widthPx);
    }

    function getPostUrl(entry) {
        if (!entry.link) return "#";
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
        document.body.appendChild(s);
        return s;
    }

    function onVisible(el, callback, margin) {
        if (!el) return;
        if ("IntersectionObserver" in window) {
            const io = new IntersectionObserver(function (entries, obs) {
                if (entries[0].isIntersecting) { obs.disconnect(); callback(); }
            }, { rootMargin: margin || "250px 0px" });
            io.observe(el);
        } else callback();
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

    // Track every image inside a skeleton container: stops shimmer when loaded (0 GPU waste, 0 CLS)
    function bindImageSkeletons(root) {
        const scope = root || document;
        scope.querySelectorAll("img").forEach(function (img) {
            if (img.getAttribute("data-sk-bound")) return;
            img.setAttribute("data-sk-bound", "1");
            const wrap = img.closest(".hero-featured-img-wrap, .list-item-img, .card-img-wrap, .post-featured-figure, .author-bio-img-wrap");
            const isPriority = img.getAttribute("fetchpriority") === "high";

            function markDone() {
                img.classList.add("sk-img-ready");
                if (wrap) wrap.classList.add("sk-done");
            }

            if (img.complete && img.naturalWidth !== 0) {
                markDone();
            } else {
                // Only fade lazy images; keep LCP high-priority image at opacity 1 for 100/100 LCP
                if (!isPriority) img.classList.add("sk-img-wait");
                img.addEventListener("load", markDone, { once: true });
                img.addEventListener("error", markDone, { once: true });
            }
        });
    }

    // =========================================================================
    // 3. INTERACTIVE GLOBALS (Comments & Lazy Translate)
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
            new window.google.translate.TranslateElement({ pageLanguage: "bn", includedLanguages: "en,bn,hi,ar,es,fr", autoDisplay: false }, "hidden_google_translate");
            if (pendingLang) setTimeout(function () { applyTranslation(pendingLang); }, 600);
        }
    };
    function ensureGT() { if (gtLoaded) return; gtLoaded = true; loadScript("https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"); }
    function applyTranslation(langCode) {
        const sf = document.querySelector("select.goog-te-combo");
        if (sf) { sf.value = langCode; sf.dispatchEvent(new Event("change")); pendingLang = null; }
        else setTimeout(function () { const r = document.querySelector("select.goog-te-combo"); if (r) { r.value = langCode; r.dispatchEvent(new Event("change")); pendingLang = null; } }, 900);
    }
    window.translatePage = function (langCode) {
        document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
        pendingLang = langCode; if (!gtLoaded) ensureGT(); else applyTranslation(langCode);
    };
    window.resetLanguage = function () {
        document.querySelectorAll(".lang-menu").forEach(function (m) { m.classList.remove("show"); });
        const sf = document.querySelector("select.goog-te-combo");
        if (sf) { sf.selectedIndex = 0; sf.dispatchEvent(new Event("change")); }
        const h = window.location.hostname, p = h.split("."), base = p.length > 2 ? p.slice(-2).join(".") : h;
        ["", h, "." + h, base, "." + base].forEach(function (d) { document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/" + (d ? "; domain=" + d : ""); });
        window.localStorage.removeItem("googtrans"); window.sessionStorage.removeItem("googtrans");
        setTimeout(function () { window.location.replace(window.location.protocol + "//" + window.location.host + window.location.pathname + window.location.search); }, 150);
    };
    window.toggleLangMenu = function (btn) {
        const menu = btn.nextElementSibling;
        document.querySelectorAll(".lang-menu").forEach(function (m) { if (m !== menu) m.classList.remove("show"); });
        if (menu) menu.classList.toggle("show");
    };

    // =========================================================================
    // 4. FEED RENDERERS (Skeleton -> Smooth Animated Reveal + WebP)
    // =========================================================================
    window.processEduPosts = function (data) {
        const c = document.getElementById("cat-education-box"); if (!c) return;
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let html = "";
            data.feed.entry.slice(0, 8).forEach(function (e) {
                const t = e.title.$t, u = getPostUrl(e), img = getOptimizedThumb(e, 360);
                html += `<article class="grid-card group sk-reveal"><a class="block flex-grow" href="${u}"><div class="card-img-wrap aspect-16-9"><img class="w-full h-full img-fit-contain img-hover-zoom" width="360" height="202" decoding="async" loading="lazy" src="${img}" alt="${t.replace(/"/g, "&quot;")}"/></div><h3 class="card-title line-clamp-2">${t}</h3></a></article>`;
            });
            c.innerHTML = html;
            bindImageSkeletons(c);
        } else c.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);text-align:center;padding:20px 0;">এই ক্যাটাগরিতে কোনো পোস্ট নেই।</p>';
    };

    window.processAdvancedRelated = function (data) {
        const c = document.getElementById("advanced-related-posts"); if (!c) return;
        const cur = c.getAttribute("data-current");
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let cnt = 0, html = "";
            data.feed.entry.forEach(function (e) {
                if (cnt >= 4) return;
                const u = getPostUrl(e); if (u === cur) return;
                const t = e.title.$t, img = getOptimizedThumb(e, 360);
                html += `<article class="grid-card group sk-reveal"><a class="block flex-grow" href="${u}"><div class="card-img-wrap aspect-16-9"><img class="w-full h-full img-fit-contain img-hover-zoom" width="360" height="202" decoding="async" loading="lazy" src="${img}" alt="${t.replace(/"/g, "&quot;")}"/></div><h4 class="card-title line-clamp-3">${t}</h4></a></article>`;
                cnt++;
            });
            c.innerHTML = cnt > 0 ? html : '<p style="grid-column:1/-1;color:var(--text-muted);">এই ক্যাটাগরিতে আরও কোনো পোস্ট নেই।</p>';
            bindImageSkeletons(c);
        } else c.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);">এই ক্যাটাগরিতে আরও কোনো পোস্ট নেই।</p>';
    };

    function renderSidebarPosts(data, cid) {
        const c = document.getElementById(cid); if (!c) return;
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let html = "";
            data.feed.entry.forEach(function (e) {
                const t = e.title.$t, u = getPostUrl(e), img = getOptimizedThumb(e, 240);
                html += `<li class="article-border sk-reveal"><a class="list-item-link group" href="${u}"><div class="list-item-img"><img class="w-full h-full img-hover-zoom" width="130" height="73" decoding="async" loading="lazy" src="${img}" alt="${t.replace(/"/g, "&quot;")}"/></div><div class="list-item-content"><h3 class="list-item-title line-clamp-3">${t}</h3></div></a></li>`;
            });
            c.innerHTML = html;
            bindImageSkeletons(c);
        } else c.innerHTML = '<p style="color:var(--text-muted);font-size:15px;padding:8px 0;">কোনো পোস্ট পাওয়া যায়নি।</p>';
    }
    window.processRecentPostsSearch = function (d) { renderSidebarPosts(d, "recent-posts-list-search"); };
    window.processRecentPostsPost = function (d) { renderSidebarPosts(d, "recent-posts-list-post"); };
    window.processRelatedPostsSidebar = function (d) { renderSidebarPosts(d, "related-posts-list"); };
    window.processEditorPosts = function (d) { renderSidebarPosts(d, "editor-posts-list"); };

    window.processHeaderPosts = function (data) {
        const c = document.getElementById("header-dynamic-posts"); if (!c) return;
        if (data.feed && data.feed.entry && data.feed.entry.length > 0) {
            let html = "";
            data.feed.entry.forEach(function (e, idx) {
                const t = e.title.$t, u = getPostUrl(e), img = getOptimizedThumb(e, 150);
                html += `<a class="header-article-link sk-reveal ${idx === 0 ? "" : "bordered"}" href="${u}"><img alt="${t.replace(/"/g, "&quot;")}" class="header-article-img" width="75" height="55" decoding="async" loading="lazy" src="${img}"/><div style="display:flex;align-items:flex-start;gap:6px;min-width:0;"><span class="red-dot"></span><h2 class="header-article-title">${t}</h2></div></a>`;
            });
            c.innerHTML = html;
            bindImageSkeletons(c);
        }
    };

    // =========================================================================
    // 5. SAFE ADSTERRA FALLBACK & INTERACTION-BASED ADSENSE/GA4 LOADER
    // =========================================================================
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

    let monetizationLoaded = false;
    function bootMonetizationAndAnalytics() {
        if (monetizationLoaded) return;
        monetizationLoaded = true;

        // A. Load GA4
        loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA4_ID);
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", GA4_ID);

        // B. Inject In-Article Ads (with Skeleton until filled)
        const postBody = document.getElementById("article-content");
        if (postBody && !postBody.getAttribute("data-ads-injected")) {
            postBody.setAttribute("data-ads-injected", "1");
            const paras = postBody.querySelectorAll("p"), pCount = paras.length;
            if (pCount >= 3) {
                const numAds = pCount <= 8 ? 1 : (pCount <= 16 ? 2 : 4);
                const interval = Math.floor(pCount / (numAds + 1));
                for (let i = 1; i <= numAds; i++) {
                    const idx = i * interval;
                    if (idx < pCount) {
                        const w = document.createElement("div");
                        w.className = "responsive-ad-wrapper no-print in-article-ad sk-ad-pending";
                        w.innerHTML = `<div class="adsense-slot"><ins class="adsbygoogle" style="display:block;text-align:center;width:100%;" data-ad-layout="in-article" data-ad-format="fluid" data-ad-client="${ADSENSE_CLIENT}" data-ad-slot="9727904210"></ins></div><div class="fallback-slot" data-fallback="adsterra" style="display:none;"></div>`;
                        paras[idx].parentNode.insertBefore(w, paras[idx].nextSibling);
                    }
                }
            }
        }

        // C. Load AdSense Library & Push Slots
        loadScript("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADSENSE_CLIENT, { crossorigin: "anonymous" });
        document.querySelectorAll(".adsense-slot ins.adsbygoogle").forEach(function () {
            try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
        });

        // D. Ad Fill / Fallback / Skeleton Cleanup Controller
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
                } else if (status === "unfilled") {
                    ins.removeAttribute("data-ad-status");
                    wrapper.classList.remove("sk-ad-pending");
                    wrapper.classList.add("sk-ad-done");
                    if (adSlot) adSlot.style.display = "none";
                    if (fbSlot && fbSlot.getAttribute("data-fallback") === "adsterra") renderAdsterraInSlot(fbSlot);
                    else wrapper.classList.add("collapsed-ad");
                }
            });
        }, 1200);
        setTimeout(function () {
            clearInterval(checkTimer);
            document.querySelectorAll(".sk-ad-pending").forEach(function (w) { w.classList.remove("sk-ad-pending"); });
        }, 16000);

        // E. Load Desktop Header Posts (Zero Reflow)
        if (document.getElementById("header-dynamic-posts") && window.screen && window.screen.width >= 1024) {
            loadScript("/feeds/posts/summary?alt=json-in-script&max-results=3&callback=processHeaderPosts");
        }

        // F. Extra Network Script 2s after AdSense
        
    }

    // =========================================================================
    // 6. MAIN INITIALIZATION (STRICTLY ZERO FORCED REFLOW)
    // =========================================================================
    function initTeplive() {
        // Bind image skeletons immediately
        bindImageSkeletons(document);

        // Upgrade empty skeleton placeholders to rich multi-part layout skeletons
        const eduBox = document.getElementById("cat-education-box");
        if (eduBox && eduBox.querySelector(".ad-loading-skeleton")) eduBox.innerHTML = buildCardSkeleton(8);
        const advRel = document.getElementById("advanced-related-posts");
        if (advRel && advRel.querySelector(".ad-loading-skeleton")) advRel.innerHTML = buildCardSkeleton(4);
        ["recent-posts-list-search", "recent-posts-list-post", "related-posts-list", "editor-posts-list"].forEach(function (id) {
            const el = document.getElementById(id);
            if (el && el.querySelector(".header-post-skeleton")) el.innerHTML = buildListSkeleton(4);
        });

        // Trigger Monetization & Analytics on FIRST human interaction
        ["scroll", "touchstart", "mousemove", "pointerdown", "keydown", "click"].forEach(function (ev) {
            window.addEventListener(ev, bootMonetizationAndAnalytics, { once: true, passive: true });
        });

        // Instant Link Hover/Touch Prefetch for Internal Article Links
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

        // Date & Year in Bengali
        const dateEl = document.getElementById("current-date");
        if (dateEl) dateEl.innerHTML = `<i class="far fa-calendar-alt" style="color:var(--brand-accent);margin-right:8px;"></i> ${new Intl.DateTimeFormat("bn-BD", { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(new Date())}`;
        const yearEl = document.getElementById("year");
        if (yearEl) yearEl.textContent = new Intl.NumberFormat("bn-BD", { useGrouping: false }).format(new Date().getFullYear());

        // Comment Avatars
        const colors = ["#ef4444", "#f97316", "#f59e0b", "#84cc16", "#10b981", "#06b6d4", "#0ea5e9", "#3b82f6", "#6366f1", "#8b5cf6", "#a855f7", "#d946ef", "#ec4899", "#f43f5e"];
        document.querySelectorAll(".ps-avatar-wrap:not(.colored)").forEach(function (wrap) {
            const a = wrap.getAttribute("data-author") || "U";
            let code = 0; for (let i = 0; i < a.length; i++) code += a.charCodeAt(i);
            wrap.style.backgroundColor = colors[code % colors.length];
            wrap.innerText = a.charAt(0).toUpperCase();
            wrap.classList.add("colored");
        });

        // Single Post Enhancements: Duplicate Image Fix, Dynamic Bengali Read Time, Progress Bar & Lightbox
        const postBody = document.getElementById("article-content");
        const featuredImg = document.getElementById("article-image");
        let progressBar = null;

        if (postBody) {
            // 1. Remove Duplicate First Image
            if (featuredImg) {
                const firstImg = postBody.querySelector("img");
                if (firstImg) {
                    const p = firstImg.closest("a") || firstImg.parentElement;
                    if (p && p.classList.contains("separator")) p.style.display = "none";
                    else if (firstImg.parentElement === postBody || firstImg.parentElement.tagName === "A") firstImg.style.display = "none";
                }
            }

            // 2. Dynamic Bengali Reading Time
            const readTimeEl = document.querySelector(".read-time");
            if (readTimeEl) {
                const words = (postBody.textContent || "").trim().split(/\s+/).filter(Boolean).length;
                const mins = Math.max(1, Math.ceil(words / 200));
                const bnMins = new Intl.NumberFormat("bn-BD").format(mins);
                readTimeEl.innerHTML = `<i class="fas fa-book-reader" style="margin-right:4px;"></i> ${bnMins} মিনিট পাঠ`;
            }

            // 3. Reading Progress Bar
            progressBar = document.createElement("div");
            progressBar.id = "teplive-read-progress";
            progressBar.className = "no-print";
            document.body.appendChild(progressBar);

            // 4. Native Lazy Load + Click-to-Zoom Lightbox for Post Images
            const lb = document.createElement("div");
            lb.id = "teplive-lightbox";
            lb.className = "no-print";
            lb.innerHTML = `<button aria-label="Close" id="teplive-lightbox-close"><i class="fas fa-times"></i></button><img alt="Zoom Preview" src=""/>`;
            document.body.appendChild(lb);
            const lbImg = lb.querySelector("img");
            const closeLb = function () { lb.classList.remove("open"); document.body.style.overflow = ""; };
            lb.addEventListener("click", closeLb);
            document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && lb.classList.contains("open")) closeLb(); });

            postBody.querySelectorAll("img").forEach(function (img) {
                if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
                if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
                img.addEventListener("click", function (ev) {
                    ev.preventDefault();
                    ev.stopPropagation();
                    lbImg.src = img.currentSrc || img.src;
                    lb.classList.add("open");
                    document.body.style.overflow = "hidden";
                });
            });
        }

        // Mobile Menu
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
                    e.stopPropagation(); searchBox.classList.toggle("show");
                    if (searchBox.classList.contains("show")) { const inp = searchBox.querySelector("input"); if (inp) inp.focus(); }
                });
            }
        });
        if (searchBox) {
            searchBox.addEventListener("click", function (e) { e.stopPropagation(); });
            document.addEventListener("click", function () { searchBox.classList.remove("show"); });
        }

        // Move Sidebar Label Widget
        const srcArea = document.getElementById("sidebar-widgets");
        const tgtAreas = document.querySelectorAll(".sidebar-widget-area");
        if (srcArea && tgtAreas.length > 0) {
            tgtAreas.forEach(function (t) {
                if (t && t.children.length === 0 && srcArea.children.length > 0) {
                    while (srcArea.children.length > 0) t.appendChild(srcArea.children[0]);
                }
            });
        }

        // Home Tabs
        const tabLatest = document.getElementById("tab-latest"), tabEditor = document.getElementById("tab-editor");
        const paneLatest = document.getElementById("pane-latest"), paneEditor = document.getElementById("pane-editor");
        if (tabLatest && tabEditor && paneLatest && paneEditor) {
            let editorLoaded = false;
            function switchTab(a, b, showP, hideP) {
                a.classList.add("active"); a.classList.remove("inactive");
                b.classList.add("inactive"); b.classList.remove("active");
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

        // Lazy Feeds (Only fetch when near viewport -> Clean Network Tree)
        onVisible(eduBox, function () { loadScript("/feeds/posts/summary/-/Education?alt=json-in-script&max-results=8&callback=processEduPosts"); }, "300px 0px");
        onVisible(document.getElementById("recent-posts-list-search"), function () { loadScript("/feeds/posts/summary?alt=json-in-script&max-results=5&callback=processRecentPostsSearch"); });
        onVisible(document.getElementById("recent-posts-list-post"), function () { loadScript("/feeds/posts/summary?alt=json-in-script&max-results=5&callback=processRecentPostsPost"); });
        const relSidebar = document.getElementById("related-posts-list");
        onVisible(relSidebar, function () {
            const lbl = relSidebar.getAttribute("data-label");
            if (lbl && lbl.trim() !== "") loadScript("/feeds/posts/summary/-/" + encodeURIComponent(lbl) + "?alt=json-in-script&max-results=4&callback=processRelatedPostsSidebar");
            else relSidebar.innerHTML = '<p style="color:var(--text-muted);font-size:15px;">সম্পর্কিত পোস্ট নেই।</p>';
        });
        onVisible(advRel, function () {
            const lbl = advRel.getAttribute("data-label");
            if (lbl && lbl.trim() !== "") loadScript("/feeds/posts/summary/-/" + encodeURIComponent(lbl) + "?alt=json-in-script&max-results=5&callback=processAdvancedRelated");
            else advRel.innerHTML = '<p style="grid-column:1/-1;color:var(--text-muted);">সম্পর্কিত পোস্ট নেই।</p>';
        }, "350px 0px");

        // 404 Countdown
        const cdEl = document.getElementById("countdown");
        if (cdEl) {
            let t = 5; const bn = ["০", "১", "২", "৩", "৪", "৫"];
            const tm = setInterval(function () { t--; if (t >= 0) cdEl.innerText = bn[t]; if (t <= 0) { clearInterval(tm); window.location.href = "/"; } }, 1000);
        }

        // Lazy Reader Reviews + AggregateRating Schema
        const revW = document.getElementById("tprr-widget");
        onVisible(revW, function () {
            const pid = revW.getAttribute("data-post-id"), sWrap = document.getElementById("tprr-star-wrap");
            const stars = revW.querySelectorAll(".tprr-star-icon"), aEl = document.getElementById("tprr-avg-val"), cEl = document.getElementById("tprr-count-val"), mEl = document.getElementById("tprr-thanks-msg");
            const cacheKey = "tprr_voted_" + pid; let hasVoted = localStorage.getItem(cacheKey);
            const cAvg = localStorage.getItem("tprr_avg_" + pid) || "4.9", cCnt = localStorage.getItem("tprr_cnt_" + pid) || "182";
            aEl.innerText = cAvg; cEl.innerText = cCnt; aEl.classList.remove("tprr-shimmer"); cEl.classList.remove("tprr-shimmer");
            function rS() { stars.forEach(function (s) { s.classList.remove("fas"); s.classList.add("far"); }); }
            function fS(n) { rS(); for (let i = 0; i < n; i++) { stars[i].classList.remove("far"); stars[i].classList.add("fas"); } }
            function iS(a, c) {
                const old = document.getElementById("tprr-schema"); if (old) old.remove();
                const sc = document.createElement("script"); sc.type = "application/ld+json"; sc.id = "tprr-schema";
                sc.text = JSON.stringify({ "@context": "https://schema.org/", "@type": "CreativeWorkSeries", "name": document.title, "aggregateRating": { "@type": "AggregateRating", "ratingValue": a, "bestRating": "5", "worstRating": "1", "ratingCount": c } });
                document.head.appendChild(sc);
            }
            if (hasVoted) { fS(parseInt(hasVoted, 10)); mEl.innerText = "You have already rated!"; mEl.classList.add("tprr-msg-show"); sWrap.style.pointerEvents = "none"; }
            fetch(REVIEWS_API + "?action=get&postId=" + encodeURIComponent(pid)).then(function (r) { return r.json(); }).then(function (d) {
                if (d.status === "success" && d.totalVotes > 0) { aEl.innerText = d.avgRating; cEl.innerText = d.totalVotes; localStorage.setItem("tprr_avg_" + pid, d.avgRating); localStorage.setItem("tprr_cnt_" + pid, d.totalVotes); iS(d.avgRating, d.totalVotes); } else iS(cAvg, cCnt);
            }).catch(function () { iS(cAvg, cCnt); });
            stars.forEach(function (st) {
                st.addEventListener("mouseover", function () { if (!hasVoted) fS(this.getAttribute("data-val")); });
                st.addEventListener("mouseout", function () { if (!hasVoted) rS(); });
                st.addEventListener("click", function () {
                    if (hasVoted) return;
                    const v = parseInt(this.getAttribute("data-val"), 10);
                    localStorage.setItem(cacheKey, v); hasVoted = v; fS(v); mEl.classList.add("tprr-msg-show"); sWrap.style.pointerEvents = "none";
                    fetch(REVIEWS_API + "?action=vote&postId=" + encodeURIComponent(pid) + "&rating=" + v).then(function (r) { return r.json(); }).then(function (d) {
                        if (d.status === "success") { aEl.innerText = d.avgRating; cEl.innerText = d.totalVotes; localStorage.setItem("tprr_avg_" + pid, d.avgRating); localStorage.setItem("tprr_cnt_" + pid, d.totalVotes); iS(d.avgRating, d.totalVotes); }
                    });
                });
            });
        }, "350px 0px");

        // ZERO-REFLOW SINGLE RAF SCROLL HANDLER (Reads First -> Writes Second)
        const mainNav = document.getElementById("main-nav"), backToTopBtn = document.getElementById("back-to-top");
        const funnyWidget = document.getElementById("funny-donate-widget"), counterEl = document.getElementById("fdw-counter"), tooltipEl = document.getElementById("fdw-tooltip");
        let donatedAmount = parseFloat(localStorage.getItem("teplive_donated_usd")) || 0.0000;
        if (counterEl) counterEl.innerText = "$" + donatedAmount.toFixed(4);
        let lastScrollTop = 0, scrollTicking = false, scrollTimeout, deductInterval;
        const sadMessages = ["ডোনেশন কমে যাচ্ছে! 😭", "থামবেন না, ফান্ড মাইনাস হচ্ছে! 💔", "এতিমদের ব্যালেন্স কমছে! 🥺", "প্লিজ স্ক্রল করুন, টাকা কাটছে! 📉"];

        if (backToTopBtn) backToTopBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

        window.addEventListener("scroll", function () {
            if (scrollTicking) return;
            scrollTicking = true;
            requestAnimationFrame(function () {
                // READ PHASE ONLY
                const y = window.scrollY || 0;
                const vh = window.innerHeight || 800;
                const maxScroll = progressBar ? Math.max(1, document.documentElement.scrollHeight - vh) : 1;
                const diff = Math.abs(y - lastScrollTop);
                lastScrollTop = y;

                // WRITE PHASE ONLY
                if (progressBar) progressBar.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / maxScroll)).toFixed(4) + ")";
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

            }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initTeplive);
    else initTeplive();
})();
/* Teplive V5 UX: tables, lazy images. No design/URL/AdSense change. */
(function(){"use strict";function ready(f){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",f):f();}
ready(function(){
try{document.querySelectorAll(".post-body table,.entry-content table,article table").forEach(function(t){if(t.parentElement&&t.parentElement.classList.contains("tp-table-wrap"))return;var w=document.createElement("div");w.className="tp-table-wrap";w.setAttribute("role","region");w.setAttribute("aria-label","Scrollable table");w.tabIndex=0;t.parentNode.insertBefore(w,t);w.appendChild(t);});}catch(e){}
try{document.querySelectorAll("img:not([loading])").forEach(function(im,i){if(i>1){im.loading="lazy";im.decoding="async";}});}catch(e){}
});})();

(function(){function w(){document.querySelectorAll("#article-content table").forEach(function(t){if(t.parentElement.classList.contains("tp-table-wrap"))return;var d=document.createElement("div");d.className="tp-table-wrap";d.tabIndex=0;t.parentNode.insertBefore(d,t);d.appendChild(t);});}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",w):w();})();
/* V6: main labels only, image/a11y */
(function(){"use strict";
function v6(){try{document.querySelectorAll("img").forEach(function(im,i){if(!im.getAttribute("width"))im.setAttribute("width","800");if(!im.getAttribute("height"))im.setAttribute("height","450");if(i>0){im.loading="lazy";im.decoding="async";}else{im.setAttribute("fetchpriority","high");}var a=im.closest("a");if(a&&a.querySelector("h2,h3")&&im.alt&&a.textContent.indexOf(im.alt)>-1)im.alt="";});}catch(e){}
try{document.querySelectorAll("button:not([aria-label])").forEach(function(b){if(!b.textContent.trim())b.setAttribute("aria-label","Button");});}catch(e){}
try{var keep=["চাকরির খবর","সরকারি চাকরি","শিক্ষা","ভর্তি","HSC","SSC","প্রযুক্তি","চাকরি","জাতীয়","বাংলাদেশ","খেলাধুলা","বিনোদন"];document.querySelectorAll("aside a[href*='/search/label/'],.sidebar a[href*='/search/label/'],.label-widget a[href*='/search/label/'],.widget.Label a[href*='/search/label/']").forEach(function(a){var t=a.textContent.trim();if(!keep.some(function(k){return t.indexOf(k)>-1;})){var li=a.closest("li")||a;li.style.display="none";}});}catch(e){}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",v6);else v6();})();
/* V6b: category widget exact main labels only (by post count) */
(function(){function f(){var keep=["HSC","SSC","সরকারি চাকরি","চাকরির খবর","চাকরি","শিক্ষা","ভর্তি পরীক্ষা","প্রযুক্তি"];document.querySelectorAll("a[href*='/search/label/']").forEach(function(a){var t=a.textContent.replace(/\s+/g," ").trim();var m=t.match(/^(.*?)\s+(\d+)$/);if(!m)return;var name=m[1].replace(/^[\uF054>›»\s]+/,"").trim();if(keep.indexOf(name)===-1){var li=a.closest("li")||a;li.style.display="none";}});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f();})();
/* correction 2026-12-22: final override, same as teplive.css */
(function(){var s=document.createElement('style');s.id='teplive-correction-20261222';s.textContent='html body main.main-wrapper,html body .single-main-col,html body .post-body-content,html body #article-content{display:block!important;grid-template-columns:none!important}html body .single-post-flex{display:flex!important;flex-direction:column!important;gap:2rem!important;width:100%!important}html body .single-post-flex>.single-main-col,html body .single-post-flex>aside.home-sidebar-col{width:100%!important;max-width:100%!important;flex:0 1 auto!important;min-width:0!important}@media(min-width:1024px){html body .single-post-flex{flex-direction:row!important;gap:3rem!important}html body .single-post-flex>.single-main-col{flex:0 1 66.666%!important;width:66.666%!important;max-width:66.666%!important}html body .single-post-flex>aside.home-sidebar-col{flex:0 1 33.333%!important;width:33.333%!important;max-width:33.333%!important}}html body .tp-table-wrap,html body .post-body-content div:has(>table),html body #article-content div:has(>table){overflow-x:auto!important;overflow-y:hidden!important;-webkit-overflow-scrolling:touch!important;max-width:100%!important;scrollbar-width:none!important;border-radius:0!important;box-shadow:none!important}html body .tp-table-wrap::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}html body .post-body-content table,html body #article-content table{display:table!important;width:max-content!important;min-width:100%!important;max-width:none!important;table-layout:auto!important;border-radius:0!important;box-shadow:none!important}html body .post-body-content table th,html body .post-body-content table td,html body #article-content table th,html body #article-content table td{white-space:normal!important;word-wrap:break-word!important;overflow-wrap:anywhere!important;padding:8px 10px!important;border-radius:0!important;box-shadow:none!important}html body #tep-adsterra-inarticle>div:first-child,html body .ad-label,html body .ads-label,html body .advertisement-label,html body .tp-ad-label{display:none!important}';(document.head||document.documentElement).appendChild(s);})();
(function(){var s=document.createElement('style');s.textContent='html body article.single-post-wrapper,html body #single-post-view{display:block!important;width:100%!important;max-width:100%!important;grid-template-columns:none!important}';(document.head||document.documentElement).appendChild(s);})();
(function(){var s=document.createElement('style');s.textContent='html body article.single-post-wrapper{max-width:1240px!important;margin-left:auto!important;margin-right:auto!important}html body .single-post-flex{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:2rem!important}html body .single-post-flex>.single-main-col,html body .single-post-flex>aside.home-sidebar-col{width:auto!important;max-width:none!important;min-width:0!important}@media(min-width:1024px){html body .single-post-flex{grid-template-columns:minmax(0,2fr) minmax(0,1fr)!important;gap:3rem!important}}';(document.head||document.documentElement).appendChild(s);})();
(function(){var s=document.createElement('style');s.textContent='@font-face{font-family:SolaimanLipi;font-display:block;font-weight:400;src:url(https://fonts.maateen.me/solaiman-lipi/solaimanlipi-normal-v1.0.woff2) format(woff2)}@font-face{font-family:SolaimanLipi;font-display:block;font-weight:700;src:url(https://fonts.maateen.me/solaiman-lipi/solaimanlipi-bold-v1.0.woff2) format(woff2)}@media(min-width:1024px){html body .home-hero-layout{align-items:stretch!important}html body .home-hero-layout>.hero-main-col,html body .home-hero-layout>.home-sidebar-col{display:flex!important;flex-direction:column!important;align-self:stretch!important}html body .hero-main-col>.hero-box{flex:1 1 auto!important;height:100%!important;align-items:stretch!important}html body .home-sidebar-col>.tabbed-widget{flex:1 1 auto!important;height:100%!important}html body .hero-box>.hero-featured,html body .hero-box>.hero-list{align-self:stretch!important;height:100%!important}html body .hero-list{justify-content:space-between!important}html body .hero-list>*{flex:1 1 auto!important;display:flex!important;align-items:center!important}html body .hero-featured{display:flex!important;flex-direction:column!important}html body .hero-featured-desc{flex:1 1 auto!important}}@keyframes tp-skeleton{to{background-position:-200% 0}}html.tp-font-loading body .post-title-main,html.tp-font-loading body .post-meta-bar,html.tp-font-loading body .post-body-content>p:first-of-type{color:transparent!important;background:linear-gradient(100deg,#eef2f7 40%,#f8fafc 50%,#eef2f7 60%)!important;background-size:200% 100%!important;animation:tp-skeleton 1.2s infinite linear!important;border-radius:0!important;box-shadow:none!important}html.tp-font-loading body .post-title-main *,html.tp-font-loading body .post-meta-bar *{visibility:hidden!important}';(document.head||document.documentElement).appendChild(s);if(document.fonts&&document.fonts.load){document.documentElement.classList.add('tp-font-loading');var done=function(){document.documentElement.classList.remove('tp-font-loading')};Promise.race([Promise.all([document.fonts.load('400 1em SolaimanLipi'),document.fonts.load('700 1em SolaimanLipi')]),new Promise(function(r){setTimeout(r,1200)})]).then(done).catch(done);}})();
/* 2026-12-22 jobs section: theme loop only filters homepage recent posts, so load Job label feed when empty */
(function(){
function loadJobs(){
var link=document.querySelector('.post-grid-container a[href$="/search/label/Job"]');
if(!link)return;
var section=link.closest('.post-grid-container');
var grid=section?section.querySelector('.grid-layout'):null;
if(!grid||grid.querySelector('.grid-card'))return;
fetch('/feeds/posts/summary/-/Job?alt=json&max-results=6').then(function(r){return r.json();}).then(function(data){
var entries=(data.feed&&data.feed.entry)||[];
entries.slice(0,6).forEach(function(entry){
var title=(entry.title&&entry.title.$t)||'';
var href='';(entry.link||[]).forEach(function(l){if(l.rel==='alternate')href=l.href;});
if(!href)return;
var img='';
if(entry['media$thumbnail']&&entry['media$thumbnail'].url)img=entry['media$thumbnail'].url.replace(/\/s\d+(-c)?\//,'/w800-h450-c/').replace(/=s\d+(-c)?$/,'=w800-h450-c');
var article=document.createElement('article');article.className='grid-card group';
var a=document.createElement('a');a.className='block flex-grow';a.href=href;
var wrap=document.createElement('div');wrap.className='card-img-wrap aspect-16-9';
var image=document.createElement('img');image.className='w-full h-full img-hover-zoom';image.loading='lazy';image.decoding='async';image.alt=title;if(img)image.src=img;
wrap.appendChild(image);a.appendChild(wrap);
var h=document.createElement('h3');h.className='card-title line-clamp-2';h.textContent=title;a.appendChild(h);
article.appendChild(a);grid.appendChild(article);
});
}).catch(function(){});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',loadJobs);else loadJobs();
})();
/* tep ads 2026-12-22 custom spaces only, Auto ads off in AdSense */
(function(){
function ready(f){if(document.readyState!=="loading")f();else document.addEventListener("DOMContentLoaded",f);}
function make(slot,cls,feed){
var d=document.createElement("div");d.className=cls;d.setAttribute("aria-label","Advertisement");
var s=document.createElement("span");s.className="tep-ad-tag";s.textContent="Advertisement";d.appendChild(s);
var i=document.createElement("ins");i.className="adsbygoogle";
i.setAttribute("data-ad-client","ca-pub-9266148237599632");i.setAttribute("data-ad-slot",slot);
if(feed){i.setAttribute("data-ad-format","fluid");i.setAttribute("data-ad-layout-key","-6t+ed+2i-1n-4w");}
d.appendChild(i);return d;
}
function push(){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}}
ready(function(){
if(window.__tepAdsDone)return;window.__tepAdsDone=1;
if(!document.querySelector('script[src*="adsbygoogle.js"]')){var sc=document.createElement("script");sc.async=true;sc.crossOrigin="anonymous";sc.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9266148237599632";document.head.appendChild(sc);}
document.querySelectorAll(".responsive-ad-wrapper").forEach(function(w){if(!w.querySelector("#tep-adsterra-inarticle"))w.remove();});
var body=document.querySelector(".post-body-content,#article-content,.post-body");
if(body&&body.parentNode){
var before=make("1148407706","tep-ad tep-ad-before",false);body.parentNode.insertBefore(before,body);push();
var after=make("4129545214","tep-ad tep-ad-after",false);body.parentNode.insertBefore(after,body.nextSibling);push();
}
var side=document.querySelector("aside.home-sidebar-col,aside");
if(side){var sb=make("7322668855","tep-ad tep-ad-sidebar",false);side.insertBefore(sb,side.firstChild);push();}
document.querySelectorAll(".grid-layout").forEach(function(g){
var cards=Array.prototype.slice.call(g.querySelectorAll(":scope > .grid-card"));
if(cards.length<5)return;
[4,9].forEach(function(n){if(cards[n-1]&&cards[n]){var c=make("4086706661","grid-card tep-ad-card",true);g.insertBefore(c,cards[n]);push();}});
});
setInterval(function(){document.querySelectorAll('.tep-ad ins[data-ad-status="unfilled"],.tep-ad-card ins[data-ad-status="unfilled"]').forEach(function(i){if(i.parentNode)i.parentNode.style.display="none";});},3000);
});
})();
/* tep in-feed retry for async-rendered grids */
(function(){
var tries=0;
function feed(){
tries++;
document.querySelectorAll(".grid-layout,.post-grid-container").forEach(function(g){
if(g.getAttribute("data-tep-feed"))return;if(g.querySelector('.tep-ad-card'))return;
var cards=Array.prototype.slice.call(g.children).filter(function(c){return c.querySelector&&c.querySelector("a")&&!c.classList.contains("tep-ad-card");});
if(cards.length<5)return;
g.setAttribute("data-tep-feed","1");
var d=document.createElement("div");d.className="grid-card tep-ad-card";d.setAttribute("aria-label","Advertisement");
var s=document.createElement("span");s.className="tep-ad-tag";s.textContent="Advertisement";d.appendChild(s);
var i=document.createElement("ins");i.className="adsbygoogle";i.setAttribute("data-ad-client","ca-pub-9266148237599632");i.setAttribute("data-ad-slot","4086706661");i.setAttribute("data-ad-format","fluid");i.setAttribute("data-ad-layout-key","-6t+ed+2i-1n-4w");d.appendChild(i);
g.insertBefore(d,cards[4]);
try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}
});
if(tries<12)setTimeout(feed,1500);
}
if(document.readyState!=="loading")feed();else document.addEventListener("DOMContentLoaded",feed);
})();
/* TepInFeedCard v2 */
(function(){var C='ca-pub-9266148237599632',S='4086706661',L='-6t+ed+2i-1n-4w';function mk(cls,tag){var w=document.createElement(tag||'div');w.className=cls;var i=document.createElement('ins');i.className='adsbygoogle';i.style.display='block';i.setAttribute('data-ad-client',C);i.setAttribute('data-ad-slot',S);i.setAttribute('data-ad-format','fluid');i.setAttribute('data-ad-layout-key',L);w.appendChild(i);try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}return w;}function clean(){document.querySelectorAll('.tep-ad-tag,.tep-ad-sidebar,.tep-ad-card:not(.tep-infeed-v2)').forEach(function(e){e.remove();});document.querySelectorAll('div,span,p').forEach(function(e){if(!e.children.length&&e.textContent.trim()==='Advertisement')e.remove();});}function grids(){document.querySelectorAll('.grid-layout,.post-grid-container').forEach(function(g){var cards=Array.prototype.slice.call(g.children).filter(function(c){return c.querySelector&&c.querySelector('a')&&!c.classList.contains('tep-infeed-v2')&&!c.classList.contains('tep-ad-card');});if(cards.length<3)return;for(var k=2;k<cards.length;k+=2){var r=cards[k];if(r.previousElementSibling&&r.previousElementSibling.classList.contains('tep-infeed-v2'))continue;g.insertBefore(mk('grid-card tep-ad-card tep-infeed-v2'),r);}});}function side(){var list=document.querySelector('#pane-latest .sidebar-list,aside .sidebar-list');if(!list)return;var items=Array.prototype.slice.call(list.children).filter(function(c){return !c.classList.contains('tep-infeed-side');});for(var k=2;k<items.length;k+=2){var r=items[k];if(r.previousElementSibling&&r.previousElementSibling.classList.contains('tep-infeed-side'))continue;list.insertBefore(mk('tep-infeed-side','li'),r);}}function run(){clean();grids();side();document.querySelectorAll('.tep-infeed-v2 ins[data-ad-status="unfilled"],.tep-infeed-side ins[data-ad-status="unfilled"]').forEach(function(i){if(i.parentNode)i.parentNode.remove();});}run();[400,1200,3000,6000,10000].forEach(function(t){setTimeout(run,t);});var done=false;function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}function entries(d){var out=[],seen={};((d&&d.feed&&d.feed.entry)||[]).forEach(function(e){var link='';(e.link||[]).forEach(function(l){if(l.rel==='alternate')link=l.href;});if(!link||seen[link]||link===location.href.split('?')[0])return;seen[link]=1;var img='';if(e.media$thumbnail&&e.media$thumbnail.url)img=e.media$thumbnail.url.replace(/\/s[0-9]+(-c)?\//,'/w600-h338-c/');out.push({title:e.title?e.title.$t:'',link:link,img:img});});return out;}function render(list){var box=document.getElementById('advanced-related-grid');if(!box||!list.length)return;box.innerHTML=list.slice(0,8).map(function(p){return '<a class="advanced-related-card" href="'+esc(p.link)+'">'+(p.img?'<span class="advanced-related-thumb"><img loading="lazy" src="'+esc(p.img)+'" alt=""></span>':'')+'<span class="advanced-related-title">'+esc(p.title)+'</span></a>';}).join('');var sec=document.getElementById('advanced-related-section');if(sec)sec.style.display='';}window.tepRelRecent=function(d){if(done)return;done=true;var b=window.__tepRelBase||[];render(b.concat(entries(d).filter(function(p){return !b.some(function(x){return x.link===p.link;});})));};window.processAdvancedRelated=function(d){var b=entries(d);window.__tepRelBase=b;if(b.length>=8){render(b);return;}var s=document.createElement('script');s.src='/feeds/posts/summary?alt=json-in-script&max-results=12&callback=tepRelRecent';document.head.appendChild(s);setTimeout(function(){if(!done){done=true;render(b);}},6000);};})();
/* Related container fix: advanced-related-posts, grid-card markup */
(function(){var done=false;function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}function entries(d){var out=[],seen={};((d&&d.feed&&d.feed.entry)||[]).forEach(function(e){var link='';(e.link||[]).forEach(function(l){if(l.rel==='alternate')link=l.href;});if(!link||seen[link]||link===location.href.split('?')[0])return;seen[link]=1;var img='';if(e.media$thumbnail&&e.media$thumbnail.url)img=e.media$thumbnail.url.replace(/\/s[0-9]+(-c)?\//,'/w600-h338-c/');out.push({title:e.title?e.title.$t:'',link:link,img:img});});return out;}function render(list){var box=document.getElementById('advanced-related-posts')||document.getElementById('advanced-related-grid');if(!box||!list.length)return;box.innerHTML=list.slice(0,8).map(function(p){return '<article class="grid-card tep-rel-card"><a href="'+esc(p.link)+'">'+(p.img?'<span class="grid-card-img"><img loading="lazy" src="'+esc(p.img)+'" alt=""></span>':'')+'<span class="grid-card-body"><span class="grid-card-title">'+esc(p.title)+'</span></span></a></article>';}).join('');}window.tepRelRecent2=function(d){if(done)return;done=true;var b=window.__tepRelBase2||[];render(b.concat(entries(d).filter(function(p){return !b.some(function(x){return x.link===p.link;});})));};window.processAdvancedRelated=function(d){var b=entries(d);window.__tepRelBase2=b;if(b.length>=8){render(b);return;}var s=document.createElement('script');s.src='/feeds/posts/summary?alt=json-in-script&max-results=12&callback=tepRelRecent2';document.head.appendChild(s);setTimeout(function(){if(!done){done=true;render(b);}},6000);};})();

setInterval(function(){document.querySelectorAll('#advanced-related-posts .tep-infeed-v2').forEach(function(e){e.remove();});},800);

/* Collapse unfilled in-feed/sidebar ads, no gaps, no reinsert */
(function(){function c(){document.querySelectorAll('.tep-infeed-v2,.tep-infeed-side').forEach(function(w){if(w.dataset.tepDone)return;var i=w.querySelector('ins.adsbygoogle');if(!i||i.getAttribute('data-ad-status')==='unfilled'||!w.querySelector('iframe')){var m=document.createElement('span');m.className=w.className;m.style.display='none';m.dataset.tepDone='1';w.replaceWith(m);}});}[6000,9000].forEach(function(t){setTimeout(c,t);});})();
/* Related self-loader: label feed 12 + recent fill to 8 */
(function(){function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}function entries(d){var out=[],seen={};((d&&d.feed&&d.feed.entry)||[]).forEach(function(e){var link='';(e.link||[]).forEach(function(l){if(l.rel==='alternate')link=l.href;});if(!link||seen[link]||link===location.href.split('?')[0])return;seen[link]=1;var img='';if(e.media$thumbnail&&e.media$thumbnail.url)img=e.media$thumbnail.url.replace(/\/s[0-9]+(-c)?\//,'/w600-h338-c/');out.push({t:e.title?e.title.$t:'',link:link,img:img});});return out;}function render(list){var box=document.getElementById('advanced-related-posts');if(!box||!list.length)return;box.innerHTML=list.slice(0,8).map(function(p){return '<article class="grid-card tep-rel-card"><a href="'+p.link+'">'+(p.img?'<span class="grid-card-img"><img loading="lazy" src="'+p.img+'" alt=""></span>':'')+'<span class="grid-card-body"><span class="grid-card-title">'+esc(p.t)+'</span></span></a></article>';}).join('');}var base=[];window.tepRelSelf2=function(d){var all=base.concat(entries(d).filter(function(p){return !base.some(function(x){return x.link===p.link;});}));render(all);};window.tepRelSelf1=function(d){base=entries(d);if(base.length>=8){render(base);return;}var s=document.createElement('script');s.src='/feeds/posts/summary?alt=json-in-script&max-results=12&callback=tepRelSelf2';document.head.appendChild(s);};function start(){if(!document.getElementById('advanced-related-posts'))return;var a=document.querySelector('a[href*="/search/label/"]');var label=a?decodeURIComponent(a.getAttribute('href').split('/search/label/')[1].split('?')[0]):'';var s=document.createElement('script');s.src=label?('/feeds/posts/summary/-/'+encodeURIComponent(label)+'?alt=json-in-script&max-results=12&callback=tepRelSelf1'):'/feeds/posts/summary?alt=json-in-script&max-results=12&callback=tepRelSelf1';document.head.appendChild(s);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,300);});else setTimeout(start,300);})();
/* 2026-12-22 AdSense unfilled -> Adsterra Native separate-container fallback + shimmer. Policy: swap only when data-ad-status=unfilled; AdSense ins stays in DOM. No popunder/social bar added. */
(function(){var KEY='dd6a675c1019324f6e641f160ca5fa9e',SRC='https://bauval.org/21/'+KEY,BKEY='0e70e225aca1cf59e6314e708ec52481';function wrap(ins){return ins.closest('.tep-ad,.tep-ad-card,.tep-infeed-v2,.tep-infeed-side,.responsive-ad-wrapper,.in-article-ad')||ins.parentElement}function banner(box){if(box.dataset.tepBanner)return;box.dataset.tepBanner='1';var f=document.createElement('iframe');f.width='300';f.height='250';f.scrolling='no';f.frameBorder='0';f.style.cssText='border:0;width:300px;height:250px;max-width:100%';f.srcdoc="<script>atOptions={'key':'"+BKEY+"','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src='https://www.highperformanceformat.com/"+BKEY+"/invoke.js'><\/script>";box.appendChild(f)}function fallback(w,ins){if(w.dataset.tepNative)return;w.dataset.tepNative='1';w.classList.remove('collapsed-ad');w.classList.add('tep-native-on','tep-shimmer-on');w.style.display='block';var slot=ins.closest('.adsense-slot')||ins;slot.style.display='none';var box=document.createElement('div');box.className='tep-native-fallback';box.setAttribute('aria-label','Advertisement');var c=document.createElement('div');c.id='container-'+KEY;box.appendChild(c);w.appendChild(box);var s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.src=SRC;box.appendChild(s);setTimeout(function(){var filled=c.children.length&&c.offsetHeight>20;if(filled){w.classList.remove('tep-shimmer-on');w.classList.add('tep-ad-done')}else{banner(box);setTimeout(function(){var bf=box.querySelector('iframe');if(bf){w.classList.remove('tep-shimmer-on');w.classList.add('tep-ad-done')}else{w.classList.remove('tep-shimmer-on','tep-native-on');w.style.display='none'}},5000)}},7000)}function scan(){document.querySelectorAll('ins.adsbygoogle').forEach(function(ins){var w=wrap(ins);if(!w)return;var st=ins.getAttribute('data-ad-status');if(st==='filled'){w.classList.remove('tep-shimmer-on');w.classList.add('tep-ad-done')}else if(st==='unfilled'){if(!w.querySelector('.fallback-slot'))fallback(w,ins)}else if(!w.dataset.tepNative){w.classList.add('tep-shimmer-on')}})}scan();setInterval(scan,800);if(window.MutationObserver){new MutationObserver(function(){scan()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-ad-status']})}})();
/* Pending AdSense >12s empty: Native in separate container, AdSense ins not hidden/removed; if AdSense later fills, Native removed. */
(function(){var KEY='dd6a675c1019324f6e641f160ca5fa9e',BKEY='0e70e225aca1cf59e6314e708ec52481',seen=new WeakMap();function scan(){document.querySelectorAll('ins.adsbygoogle').forEach(function(ins){var w=ins.closest('.tep-ad,.tep-ad-card,.tep-infeed-v2,.tep-infeed-side,.responsive-ad-wrapper,.in-article-ad');if(!w)return;var st=ins.getAttribute('data-ad-status');if(st==='filled'){var b=w.querySelector('.tep-native-fallback');if(b)b.remove();w.classList.remove('tep-shimmer-on','tep-native-on');w.classList.add('tep-ad-done');return}if(st||w.dataset.tepNative)return;if(!seen.has(ins))seen.set(ins,Date.now());if(Date.now()-seen.get(ins)<12000)return;w.dataset.tepNative='1';w.classList.remove('collapsed-ad');w.classList.add('tep-native-on','tep-shimmer-on');w.style.display='block';var box=document.createElement('div');box.className='tep-native-fallback';var c=document.createElement('div');c.id='container-'+KEY;box.appendChild(c);w.appendChild(box);var s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.src='https://bauval.org/21/'+KEY;box.appendChild(s);setTimeout(function(){if(ins.getAttribute('data-ad-status')==='filled'){box.remove();return}if(c.children.length&&c.offsetHeight>20){w.classList.remove('tep-shimmer-on');w.classList.add('tep-ad-done');return}var f=document.createElement('iframe');f.width='300';f.height='250';f.scrolling='no';f.frameBorder='0';f.style.cssText='border:0;width:300px;height:250px;max-width:100%';f.srcdoc="<script>atOptions={'key':'"+BKEY+"','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src='https://www.highperformanceformat.com/"+BKEY+"/invoke.js'><\/script>";box.appendChild(f);setTimeout(function(){w.classList.remove('tep-shimmer-on');w.classList.add('tep-ad-done')},1500)},7000)})}setInterval(scan,1000)})();
/* Adsterra active units 2026-12-22: Social Bar + Native + 300x250 dedicated slots. Popunder inactive, not enabled (AdSense popup policy risk). */
(function(){function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f()}ready(function(){setTimeout(function(){if(document.getElementById('tep-adsterra-social'))return;var s=document.createElement('script');s.id='tep-adsterra-social';s.async=true;s.src='https://bauval.org/14/f626577a4e0a2111f1206a125dbaf7d2';document.body.appendChild(s)},1500);function slot(cls,anchor,before){if(document.querySelector('.'+cls))return null;var d=document.createElement('div');d.className='tep-adsterra '+cls;d.setAttribute('aria-label','Advertisement');if(anchor&&anchor.parentNode){before?anchor.parentNode.insertBefore(d,anchor):anchor.parentNode.insertBefore(d,anchor.nextSibling)}else{document.body.appendChild(d)}return d}var rel=document.querySelector('.related-posts-bottom,.related-posts-section');var post=document.querySelector('.post-body,.entry-content');var hero=document.querySelector('.home-hero-layout,.hero-section');var nat=slot('tep-adsterra-native',rel||post||hero,!!rel);if(nat&&!document.getElementById('container-dd6a675c1019324f6e641f160ca5fa9e')){var c=document.createElement('div');c.id='container-dd6a675c1019324f6e641f160ca5fa9e';nat.appendChild(c);var ns=document.createElement('script');ns.async=true;ns.setAttribute('data-cfasync','false');ns.src='https://bauval.org/21/dd6a675c1019324f6e641f160ca5fa9e';nat.appendChild(ns)}var foot=document.querySelector('footer,.tp-footer');var ban=slot('tep-adsterra-banner',foot,true);if(ban){var f=document.createElement('iframe');f.width='300';f.height='250';f.scrolling='no';f.frameBorder='0';f.style.cssText='border:0;width:300px;height:250px;max-width:100%';f.srcdoc="<script>atOptions={'key':'0e70e225aca1cf59e6314e708ec52481','format':'iframe','height':250,'width':300,'params':{}};<\/script><script src='https://www.highperformanceformat.com/0e70e225aca1cf59e6314e708ec52481/invoke.js'><\/script>";ban.appendChild(f)}var ci=document.getElementById('comment-editor');if(ci){ci.setAttribute('scrolling','no');ci.style.width='100%';ci.style.height='320px';ci.style.overflow='hidden'}})})();
/*FIX6 2026-12-22*/
(function(){function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f)}
function tagByHeading(txt,cls){document.querySelectorAll('h2,h3,h4').forEach(function(h){if(h.textContent.indexOf(txt)>-1){var p=h.parentElement;while(p&&p!==document.body&&p.querySelectorAll('a').length<2)p=p.parentElement;if(p)p.classList.add(cls)}})}
ready(function(){
tagByHeading('কমিউনিটিতে যুক্ত','tep-community-box');
tagByHeading('আরও পড়তে পারেন','tep-readmore-box');tagByHeading('আরো পড়তে পারেন','tep-readmore-box');
/*comments full width*/
document.querySelectorAll('.comments-container iframe,#comments iframe,iframe#comment-editor').forEach(function(f){f.removeAttribute('width');f.style.width='100%';f.style.maxWidth='100%';f.style.minWidth='0';f.setAttribute('scrolling','no')});
/*hero 5 visible + dividers handled in CSS*/
document.querySelectorAll('.hero-list-item').forEach(function(el,i){if(i<5)el.style.display='flex'});
/*ads: push existing in-article immediately (not only on interaction), collapse truly unfilled*/
function pushAds(){document.querySelectorAll('ins.adsbygoogle:not([data-adsbygoogle-status])').forEach(function(ins){try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}})}
/*extra policy-safe spaces: only long posts, spaced, clear of nav/buttons*/
var body=document.querySelector('.post-body,.entry-content,article .post-content');
if(body&&!document.querySelector('.tep-mid-ad')){var ps=body.querySelectorAll(':scope > p');function slot(after,slotId){if(!ps[after])return;var d=document.createElement('div');d.className='tep-mid-ad responsive-ad-wrapper';d.setAttribute('aria-label','Advertisement');d.innerHTML='<ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-9266148237599632" data-ad-slot="'+slotId+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';ps[after].after(d)}
if(ps.length>=6)slot(2,'1148407706');if(ps.length>=12)slot(Math.floor(ps.length*0.65),'4129545214');}
pushAds();setTimeout(pushAds,1500);
setTimeout(function(){document.querySelectorAll('.responsive-ad-wrapper,.tep-mid-ad').forEach(function(w){var ins=w.querySelector('ins.adsbygoogle');if(ins&&ins.getAttribute('data-ad-status')==='unfilled'&&!w.querySelector('iframe'))w.classList.add('tep-ad-empty')})},6000);
/*skeleton exact bounds + no lingering mismatch*/
document.querySelectorAll('.header-post-skeleton').forEach(function(s){s.style.height='75px';s.style.width='100%';s.style.overflow='hidden'});
setTimeout(function(){document.querySelectorAll('.header-post-skeleton,.skeleton-card,.skel-card').forEach(function(s){var box=s.parentElement;if(box&&box.querySelector('a[href]'))s.remove()})},7000);
});})();
/*TEP FINAL 2026-12-23*/
(function(){'use strict';function ready(f){document.readyState==='loading'?document.addEventListener('DOMContentLoaded',f):f();}var fine=window.matchMedia&&matchMedia('(pointer:fine)').matches;function lock(){document.documentElement.classList.remove('tep-locked');document.documentElement.style.removeProperty('height');if(document.body){document.body.classList.remove('tep-locked');document.body.style.removeProperty('transform');document.body.style.removeProperty('margin-left');document.body.style.removeProperty('width');}}if(fine){ready(lock);window.addEventListener('resize',lock);window.addEventListener('load',lock);[300,1000,2500,5000].forEach(function(t){setTimeout(lock,t);});}function cats(){document.querySelectorAll('.label-widget-list li,.Label li,.widget-label li').forEach(function(li){var t=(li.textContent||'').replace(/[০-৯]/g,function(d){return '০১২৩৪৫৬৭৮৯'.indexOf(d);});var nums=t.match(/\d+/g);if(!nums)return;li.style.display=parseInt(nums[nums.length-1],10)>=10?'':'none';});}ready(cats);[500,1500,3000].forEach(function(t){setTimeout(cats,t);});function social(){var ex=document.querySelectorAll('script[src*="f626577a4e0a2111f1206a125dbaf7d2"]');for(var i=1;i<ex.length;i++)ex[i].remove();if(ex.length>=1)return;var s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.id='tep-adsterra-social';s.src='https://bauval.org/14/f626577a4e0a2111f1206a125dbaf7d2';document.body.appendChild(s);}ready(function(){setTimeout(social,2600);});ready(function(){var c=document.getElementById('article-content')||document.querySelector('.post-body-content,.post-body,.entry-content');if(!c||document.querySelector('.tep-inread'))return;var label=null;if(!label){var tag=document.querySelectorAll('.post-tags a,.tags a')[1]||document.querySelector('.post-tags a,.tags a');if(tag)label=decodeURIComponent((tag.getAttribute('href')||'').split('/search/label/')[1]||'').split('?')[0];}var ps=c.querySelectorAll(':scope > p');if(ps.length<3)ps=c.querySelectorAll('p');var box=document.createElement('div');box.className='tep-inread';box.style.cssText='height:1px;overflow:hidden;margin:0;border:0;padding:0';if(ps.length>=3&&ps[2].parentNode)ps[2].parentNode.insertBefore(box,ps[2].nextSibling);else if(c.children.length>2)c.insertBefore(box,c.children[3]||null);else return;var loaded=false;function load(){if(loaded)return;loaded=true;window.tepInreadFinal=function(d){var es=(d&&d.feed&&d.feed.entry)||[],here=location.pathname,html='<div class="tep-inread-title">আরও পড়ুন</div>',n=0;for(var i=0;i<es.length&&n<5;i++){var e=es[i],link='';(e.link||[]).forEach(function(l){if(l.rel==='alternate')link=l.href;});if(!link||link.indexOf(here)>-1)continue;var a=document.createElement('a');a.href=link;a.textContent=e.title?e.title.$t:'';html+=a.outerHTML;n++;}if(n>=3){box.innerHTML=html;box.style.cssText='';box.style.display='block';lock();}};var s=document.createElement('script');s.src='/feeds/posts/default'+(label?('/-/'+encodeURIComponent(label)):'')+'?alt=json-in-script&max-results=8&callback=tepInreadFinal';document.body.appendChild(s);}if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){io.disconnect();load();}},{rootMargin:'400px'});io.observe(box);}else load();});})();
/* =====================================================================
   TEP HERO2 2026-12-24 - Prothom Alo style homepage hero (homepage only)
   >>> EDITABLE AD SLOT: change image URL + link + alt text below <<<
   Leave image empty ("") to show the বিজ্ঞাপন placeholder box.
   ===================================================================== */
var TEP_HERO_AD={image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80",link:"/search/label/%E0%A6%B6%E0%A7%87%E0%A7%9F%E0%A6%BE%E0%A6%B0%20%E0%A6%AC%E0%A6%BE%E0%A6%9C%E0%A6%BE%E0%A6%B0",alt:"শেয়ার বাজার বিজ্ঞাপন"};
(function(){"use strict";
if(location.pathname!=="/"&&location.pathname!=="")return;
function esc(s){return String(s||"").replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function strip(h){var d=document.createElement("div");d.innerHTML=h||"";return(d.textContent||"").replace(/\s+/g," ").trim();}
function img(e,w){var u=(e["media$thumbnail"]&&e["media$thumbnail"].url)||"";if(!u){var m=((e.content&&e.content.$t)||"").match(/<img[^>]+src=["']([^"']+)/i);u=m?m[1]:"";}if(!u)return"";u=u.replace(/\/s\d+(-[a-z]+)?\//,"/w"+w+"/").replace(/=s\d+(-[a-z]+)?$/,"=w"+w);return u;}
function post(e){var l="#";(e.link||[]).forEach(function(x){if(x.rel==="alternate")l=x.href;});return{t:(e.title&&e.title.$t)||"",u:l,x:strip((e.summary&&e.summary.$t)||(e.content&&e.content.$t)||"").slice(0,460),e:e};}
function feed(url){return fetch(url,{credentials:"same-origin"}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){return((j.feed&&j.feed.entry)||[]).map(post);});}
function pic(p,w,h,lazy){var s=img(p.e,w);if(!s)return"";return'<img src="'+esc(s)+'" alt="'+esc(p.t)+'" width="'+w+'" height="'+h+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async">';}
function build(posts,editors){if(posts.length<10||document.querySelector(".tep-hero2"))return;var old=document.querySelector(".home-hero-layout");if(!old)return;
var lead=posts[0],mid=posts.slice(1,6),below=posts.slice(6,15),car=posts.slice(0,5),latest=posts.slice(0,5);if(!editors||editors.length<3)editors=posts.slice(5,10);
var ad=TEP_HERO_AD.image?'<a class="tep-adslot" href="'+esc(TEP_HERO_AD.link)+'" target="_blank" rel="sponsored noopener"><img src="'+esc(TEP_HERO_AD.image)+'" alt="'+esc(TEP_HERO_AD.alt)+'" width="600" height="500" loading="lazy" decoding="async"></a>':'<a class="tep-adslot" href="'+esc(TEP_HERO_AD.link)+'" aria-label="'+esc(TEP_HERO_AD.alt)+'"><span class="tep-ad-ph"><b>বিজ্ঞাপন</b><span>300 × 250 — এখানে আপনার বিজ্ঞাপন দিন</span></span></a>';
var h='<section class="tep-hero2" aria-label="প্রধান খবর"><div class="tep-hero2-grid"><div class="tep-hero2-main"><div class="tep-hero2-top">';
h+='<article class="tep-lead"><a href="'+esc(lead.u)+'">'+pic(lead,900,563,false)+'<h2>'+esc(lead.t)+'</h2></a><p>'+esc(lead.x)+'</p></article>';
h+='<div class="tep-mid">'+mid.map(function(p){return'<article class="tep-mid-item"><div><a href="'+esc(p.u)+'"><h3>'+esc(p.t)+'</h3></a><p>'+esc(p.x)+'</p></div><a href="'+esc(p.u)+'" tabindex="-1" aria-hidden="true">'+pic(p,320,180,true)+'</a></article>';}).join("")+'</div></div>';
h+='<div class="tep-below">'+below.map(function(p){return'<article class="tep-below-item"><a href="'+esc(p.u)+'"><h3>'+esc(p.t)+'</h3></a><a href="'+esc(p.u)+'" tabindex="-1" aria-hidden="true">'+pic(p,256,144,true)+'</a></article>';}).join("")+'</div></div>';
h+='<aside class="tep-side">'+ad;
h+='<div class="tep-car" aria-label="সাম্প্রতিক খবর"><div class="tep-car-track">'+car.map(function(p){return'<div class="tep-car-slide"><a href="'+esc(p.u)+'">'+pic(p,640,400,true)+'<h3>'+esc(p.t)+'</h3></a></div>';}).join("")+'</div><button class="tep-car-btn tep-car-prev" aria-label="আগের খবর">‹</button><button class="tep-car-btn tep-car-next" aria-label="পরের খবর">›</button><div class="tep-car-dots">'+car.map(function(p,i){return'<button class="tep-car-dot'+(i?"":" on")+'" data-i="'+i+'" aria-label="স্লাইড '+(i+1)+'"></button>';}).join("")+'</div></div>';
function list(a){return'<ul class="tep-tab-list">'+a.map(function(p){return'<li><a href="'+esc(p.u)+'">'+esc(p.t)+'</a></li>';}).join("")+'</ul>';}
h+='<div class="tep-tabs"><div class="tep-tab-head"><button class="tep-tab-btn on" data-p="0">সর্বশেষ</button><button class="tep-tab-btn" data-p="1">এডিটর্স চয়েস</button></div><div class="tep-tab-pane on">'+list(latest)+'</div><div class="tep-tab-pane">'+list(editors.slice(0,5))+'</div></div>';
h+='</aside></div></section>';
var wrap=document.createElement("div");wrap.innerHTML=h;var sec=wrap.firstChild;old.parentNode.insertBefore(sec,old);old.classList.add("tep-hero2-old");old.style.setProperty("display","none","important");document.documentElement.classList.add("tep-hero-ready");
var track=sec.querySelector(".tep-car-track"),dots=sec.querySelectorAll(".tep-car-dot"),idx=0,timer=null;
function go(i){idx=(i+car.length)%car.length;track.style.transform="translateX(-"+(idx*100)+"%)";dots.forEach(function(d,j){d.classList.toggle("on",j===idx);});}
function auto(){clearInterval(timer);timer=setInterval(function(){go(idx+1);},4000);}
sec.querySelector(".tep-car-next").addEventListener("click",function(){go(idx+1);auto();});
sec.querySelector(".tep-car-prev").addEventListener("click",function(){go(idx-1);auto();});
dots.forEach(function(d){d.addEventListener("click",function(){go(+d.getAttribute("data-i"));auto();});});
var carEl=sec.querySelector(".tep-car");carEl.addEventListener("mouseenter",function(){clearInterval(timer);});carEl.addEventListener("mouseleave",auto);auto();
sec.querySelectorAll(".tep-tab-btn").forEach(function(b){b.addEventListener("click",function(){sec.querySelectorAll(".tep-tab-btn").forEach(function(x){x.classList.toggle("on",x===b);});sec.querySelectorAll(".tep-tab-pane").forEach(function(pn,j){pn.classList.toggle("on",j===+b.getAttribute("data-p"));});});});
}
function start(){Promise.all([feed("/feeds/posts/default?alt=json&max-results=15"),feed("/feeds/posts/default/-/"+encodeURIComponent("এডিটর্স চয়েস")+"?alt=json&max-results=5").catch(function(){return[];})]).then(function(r){build(r[0],r[1]);}).catch(function(){});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
/*TEP FIX5 2026-12-24 dynamic lead lines + ad rows + AdSense loader*/
(function(){"use strict";
function leadLines(){var h=document.querySelector(".tep-lead h2"),p=document.querySelector(".tep-lead p");if(!h||!p)return false;var lh=parseFloat(getComputedStyle(h).lineHeight)||44,lines=Math.max(1,Math.round(h.offsetHeight/lh));p.style.webkitLineClamp=(lines>=2?4:5);p.setAttribute("data-title-lines",lines);return true;}
var tries=0,iv=setInterval(function(){if(leadLines()||++tries>40)clearInterval(iv);},250);window.addEventListener("resize",leadLines);
function adIns(slot){return'<div class="tep-ad-cell"><ins class="adsbygoogle" style="display:block;width:100%;height:250px" data-ad-client="ca-pub-9266148237599632" data-ad-slot="'+slot+'" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';}
function adRow(cls,n){var slots=["1148407706","4129545214","7322668855","4086706661"],d=document.createElement("div");d.className="tep-ad-row "+cls;d.innerHTML=slots.slice(0,n).map(adIns).join("");return d;}
function pushAds(){document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])").forEach(function(el){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}});}
function loadAds(){if(!document.querySelector('script[src*="adsbygoogle.js"]')){var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";s.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9266148237599632";s.onload=pushAds;document.head.appendChild(s);}pushAds();setTimeout(pushAds,1500);setTimeout(pushAds,4000);}
function insertAds(){if(location.pathname!=="/"&&location.pathname!=="")return;if(!document.querySelector(".tep-ad-row-section")){var secs=document.querySelectorAll("main .section,main section,.section");var sec=secs[1]||secs[0];if(sec){var host=sec;host.parentNode.insertBefore(adRow("tep-ad-row-section",4),host.nextSibling);}}if(!document.querySelector(".tep-ad-row-footer")){var f=document.querySelector("footer,.footer");if(f)f.parentNode.insertBefore(adRow("tep-ad-row-footer",3),f);}}
function start(){insertAds();loadAds();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
/*TEP FIX5 join contrast tagger*/
(function(){function fix(){document.querySelectorAll("h3,h4").forEach(function(h){var t=h.textContent||"";if(t.indexOf("যুক্ত থাকুন")>-1||t.indexOf("কমিউনিটিতে যুক্ত")>-1||t.indexOf("join করুন")>-1){var box=h.parentElement;if(!box)return;box.style.setProperty("background","#0f2a4a","important");box.style.setProperty("color","#fff","important");h.style.setProperty("color","#fff","important");box.querySelectorAll("p,span,div").forEach(function(el){if(!el.querySelector("a"))el.style.setProperty("color","#dbeafe","important");});box.querySelectorAll("a").forEach(function(a){a.style.setProperty("color","#fff","important");});}});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();setTimeout(fix,1200);})();
/*TEP FIX6 grid skeleton, 3-ad rows Adsterra/AdSense, minimal join, footer restore*/
(function(){"use strict";
function blk(c){return'<div class="tep-sk '+c+'"></div>';}
function skeleton(){if(location.pathname!=="/"||document.querySelector(".tep-skel-wrap")||document.querySelector(".tep-hero2"))return;var old=document.querySelector(".home-hero-layout");if(!old)return;var mid="",below="";for(var i=0;i<5;i++)mid+='<div class="tep-sk-row">'+blk("tep-sk-txt")+blk("tep-sk-thumb")+'</div>';for(var j=0;j<9;j++)below+='<div class="tep-sk-row">'+blk("tep-sk-txt")+blk("tep-sk-thumb2")+'</div>';var d=document.createElement("div");d.className="tep-skel-wrap";d.setAttribute("aria-hidden","true");d.innerHTML='<div class="tep-skel-main"><div class="tep-skel-top"><div>'+blk("tep-sk-leadimg")+blk("tep-sk-title")+blk("tep-sk-line")+blk("tep-sk-line")+blk("tep-sk-line short")+'</div><div class="tep-skel-mid">'+mid+'</div></div><div class="tep-skel-below">'+below+'</div></div><div class="tep-skel-side">'+blk("tep-sk-ad")+blk("tep-sk-car")+blk("tep-sk-tabs")+'</div>';old.parentNode.insertBefore(d,old);var iv=setInterval(function(){if(document.querySelector(".tep-hero2")){d.remove();clearInterval(iv);}},200);setTimeout(function(){d.remove();clearInterval(iv);},12000);}
function adsterra(){var key="0e70e225aca1cf59e6314e708ec52481";return'<div class="tep-ad-cell tep-ad-adsterra"><iframe title="Advertisement" width="300" height="250" scrolling="no" frameborder="0" loading="lazy" srcdoc="&lt;script&gt;atOptions={\'key\':\''+key+'\',\'format\':\'iframe\',\'height\':250,\'width\':300,\'params\':{}};&lt;/script&gt;&lt;script src=\'https://www.highperformanceformat.com/'+key+'/invoke.js\'&gt;&lt;/script&gt;"></iframe></div>';}
function adsense(){return'<div class="tep-ad-cell"><ins class="adsbygoogle" style="display:block;width:100%;height:250px" data-ad-client="ca-pub-9266148237599632" data-ad-slot="1148407706" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';}
function row(cls){var d=document.createElement("div");d.className="tep-ad-row tep-ad-row3 "+cls;d.innerHTML=adsterra()+adsense()+adsterra();return d;}
function ads(){if(location.pathname!=="/")return;document.querySelectorAll(".tep-ad-row").forEach(function(el){el.remove();});var secs=document.querySelectorAll("main .section,main section,.section");var sec=secs[1]||secs[0];if(sec)sec.parentNode.insertBefore(row("tep-ad-row-section"),sec.nextSibling);var f=document.querySelector("footer,.footer");if(f)f.parentNode.insertBefore(row("tep-ad-row-footer"),f);document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])").forEach(function(el){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}});}
function join(){document.querySelectorAll("footer *, .footer *").forEach(function(el){el.style.removeProperty("background");el.style.removeProperty("color");});document.querySelectorAll("h3,h4").forEach(function(h){var t=h.textContent||"";if(h.closest("footer,.footer"))return;if(t.indexOf("যুক্ত")>-1||t.indexOf("join করুন")>-1){var box=h.parentElement;if(!box)return;box.classList.add("tep-join-min");box.style.removeProperty("background");box.style.removeProperty("color");h.style.removeProperty("color");box.querySelectorAll("p,span,div").forEach(function(el){el.style.removeProperty("color");});}});}
function start(){skeleton();ads();join();setTimeout(join,1300);}
skeleton();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
/*TEP FIX7 remove extra footer ad, comment ad row, join buttons, post skeleton, sticky*/
(function(){"use strict";
function adsterra(){var key="0e70e225aca1cf59e6314e708ec52481";return'<div class="tep-ad-cell tep-ad-adsterra"><iframe title="Advertisement" width="300" height="300" scrolling="no" frameborder="0" srcdoc="&lt;script&gt;atOptions={\'key\':\''+key+'\',\'format\':\'iframe\',\'height\':250,\'width\':300,\'params\':{}};&lt;/script&gt;&lt;script src=\'https://www.highperformanceformat.com/'+key+'/invoke.js\'&gt;&lt;/script&gt;"></iframe></div>';}
function adsense(){return'<div class="tep-ad-cell"><ins class="adsbygoogle" style="display:block;width:100%;height:100%" data-ad-client="ca-pub-9266148237599632" data-ad-slot="1148407706" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';}
function push(){document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])").forEach(function(el){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}});}
function run(){
var f=document.querySelector("footer,.footer");
/*extra footer ad removal handled safely in fix7b*/
if(location.pathname!=="/"&&!document.querySelector(".tep-ad-row-comment")){var c=document.querySelector("#comments,.comments,.comment-section,[id*=comment]");if(c){var d=document.createElement("div");d.className="tep-ad-row tep-ad-row3 tep-ad-row-comment";d.innerHTML=adsterra()+adsense()+adsterra();c.parentNode.insertBefore(d,c.nextSibling);}}
document.querySelectorAll("a[href*='facebook'],a[href*='telegram'],a[href*='t.me'],a[href*='whatsapp'],a[href*='wa.me']").forEach(function(a){var h=a.href||"";var bg=h.indexOf("facebook")>-1?"#1877f2":(h.indexOf("whatsapp")>-1||h.indexOf("wa.me")>-1)?"#1faa55":"#229ed9";if(a.closest("footer,.footer"))return;a.style.setProperty("background",bg,"important");a.style.setProperty("color","#fff","important");a.style.setProperty("opacity","1","important");a.style.setProperty("visibility","visible","important");});
document.querySelectorAll("aside,.sidebar,.category-widget,.widget").forEach(function(el){if(el.querySelector("a[href*='/search/label/']"))el.classList.add("tep-sticky");});
document.querySelectorAll("aside,.sidebar,.category-widget,.widget").forEach(function(el){if(el.querySelector("a[href*='/search/label/']"))el.classList.add("tep-sticky");});
push();setTimeout(push,1500);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();setTimeout(run,1600);
})();
/*TEP FIX7b remove extra ad above footer row*/
(function(){function rm(){var row=document.querySelector('.tep-ad-row-footer');if(row){var p=row.previousElementSibling;if(p&&/ad/.test(p.className)&&!p.querySelector('section,h2'))p.remove();}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',rm);else rm();setTimeout(rm,1700);})();
/*TEP FIX8 regression: skeleton once, stable sections, original comment ad, real sticky*/
(function(){"use strict";if(window.__tepFix8)return;window.__tepFix8=1;
var skelSeen=0;
function guardSkel(){document.querySelectorAll('.tep-post-skel').forEach(function(el){skelSeen++;if(skelSeen>1)el.remove();});}
new MutationObserver(guardSkel).observe(document.documentElement,{childList:true,subtree:true});
function adsterra(){var key="0e70e225aca1cf59e6314e708ec52481";return'<div class="tep-ad-cell tep-ad-adsterra"><iframe title="Advertisement" width="300" height="300" scrolling="no" frameborder="0" srcdoc="&lt;script&gt;atOptions={\'key\':\''+key+'\',\'format\':\'iframe\',\'height\':250,\'width\':300,\'params\':{}};&lt;/script&gt;&lt;script src=\'https://www.highperformanceformat.com/'+key+'/invoke.js\'&gt;&lt;/script&gt;"></iframe></div>';}
function adsense(){return'<div class="tep-ad-cell"><ins class="adsbygoogle" style="display:block;width:100%;height:100%" data-ad-client="ca-pub-9266148237599632" data-ad-slot="1148407706" data-ad-format="auto" data-full-width-responsive="true"></ins></div>';}
function run(){
guardSkel();
document.querySelectorAll('.tep-ad-row-comment').forEach(function(el){el.remove();});
if(location.pathname!=="/"){var c=document.querySelector("#comments,.comments,.comment-section,[id*=comment]");if(c){var orig=null,n=c.nextElementSibling;while(n){if(n.querySelector&&n.querySelector("ins.adsbygoogle,iframe,.adsterra-fallback")&&!n.classList.contains("tep-ad-row")){orig=n;break;}n=n.nextElementSibling;}if(orig&&!orig.dataset.tepDone){orig.dataset.tepDone="1";orig.className+=" tep-ad-row tep-ad-row3 tep-comment-orig";orig.innerHTML=adsterra()+adsense()+adsterra();}}}
document.querySelectorAll("main section,main .section,.section").forEach(function(el){el.style.setProperty("opacity","1","important");el.style.setProperty("visibility","visible","important");el.style.setProperty("transform","none","important");});
var cat=null;document.querySelectorAll("h2,h3,h4").forEach(function(h){if((h.textContent||"").indexOf("ক্যাটাগরি")>-1)cat=h;});
var side=cat?(cat.closest("aside,.sidebar")||cat.parentElement.parentElement):document.querySelector("aside,.sidebar");
if(side){side.classList.remove("tep-sticky-real","tep-sticky");["position","top","align-self","height","max-height","overflow","overflow-y"].forEach(function(p){side.style.removeProperty(p);});}
document.querySelectorAll("ins.adsbygoogle:not([data-adsbygoogle-status])").forEach(function(el){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
setTimeout(run,1800);setTimeout(guardSkel,2600);
})();
/*TEP FIX8b floating sticky category on post*/
(function(){return;if(location.pathname==="/"||document.querySelector('.tep-float-cat'))return;function run(){if(innerWidth<1200||document.querySelector('.tep-float-cat'))return;var cat=null;document.querySelectorAll('h2,h3').forEach(function(h){if((h.textContent||'').trim()==='ক্যাটাগরি')cat=h;});if(!cat)return;var links=[],n=cat.nextElementSibling;while(n&&links.length<14){if(n.tagName==='A')links.push(n);n.querySelectorAll&&n.querySelectorAll('a').forEach(function(a){links.push(a);});if(n.tagName==='H2'||n.tagName==='H3')break;n=n.nextElementSibling;}if(!links.length)return;var d=document.createElement('div');d.className='tep-float-cat';d.innerHTML='<h3>ক্যাটাগরি</h3>'+links.slice(0,14).map(function(a){return'<a href="'+a.href+'">'+a.textContent.trim()+'</a>';}).join('');document.body.appendChild(d);function onScroll(){var f=document.querySelector('footer,.footer');var near=f&&f.getBoundingClientRect().top<innerHeight+200;d.style.opacity=(scrollY>500&&!near)?'1':'0';d.style.pointerEvents=(scrollY>500&&!near)?'auto':'none';}addEventListener('scroll',onScroll,{passive:true});onScroll();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();
/*TEP FIX9 category compact, list divider, ads fill, skeleton cap, floating bar, hero align+latest12, comment title*/
(function(){"use strict";if(window.__tepFix9)return;window.__tepFix9=1;
function killSkel(){document.querySelectorAll('.tep-skel-wrap,.tep-post-skel,.header-post-skeleton').forEach(function(e){e.remove();});}
window.addEventListener('load',function(){setTimeout(killSkel,600);});
setTimeout(killSkel,25000);
setTimeout(function(){document.querySelectorAll('.sk-card-shell,.sk-list-row,.ad-loading-skeleton').forEach(function(e){e.remove();});killSkel();},25000);
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function latest12(){var list=document.querySelector('.tep-tab-list');if(!list||list.dataset.fix9)return;list.dataset.fix9='1';fetch('/feeds/posts/default?alt=json&max-results=12').then(function(r){return r.json();}).then(function(d){var es=(d.feed&&d.feed.entry)||[];if(es.length<6)return;list.innerHTML=es.slice(0,12).map(function(e){var t=e.title&&e.title.$t||'';var l='';(e.link||[]).forEach(function(x){if(x.rel==='alternate')l=x.href;});return '<li><a href="'+esc(l)+'">'+esc(t)+'</a></li>';}).join('');}).catch(function(){});}
function commentTitle(){document.querySelectorAll('h1,h2,h3,h4,h5,p,div,span').forEach(function(e){if(e.children.length===0&&(e.textContent||'').trim()==='একটি মন্তব্য পোস্ট করুন'){e.style.setProperty('display','none','important');var n=e.nextElementSibling;if(n&&(n.tagName==='HR'||/divider|border|line/i.test(n.className||'')))n.style.setProperty('display','none','important');var p=e.parentElement;if(p)p.style.setProperty('border','0','important');}});}
function catCompact(){document.querySelectorAll('h2,h3,h4').forEach(function(h){if((h.textContent||'').indexOf('ক্যাটাগরি')>-1){var c=h.closest('aside,.sidebar,.widget,section,div');if(c)c.classList.add('tep-cat-compact');}});}
function floatingBar(){if(location.pathname==='/')return;document.querySelectorAll('body *').forEach(function(e){try{var s=getComputedStyle(e);if(s.position!=='fixed')return;var r=e.getBoundingClientRect();if(r.width>innerWidth*0.4&&r.height>=28&&r.height<=130&&Math.abs(innerHeight-r.bottom)<=12&&!/header|nav|menu|lightbox|modal|progress/i.test((e.className||'')+' '+(e.id||''))){e.style.setProperty('display','none','important');}}catch(x){}});}
function adFill(){document.querySelectorAll('.tep-ad-row .tep-ad-cell').forEach(function(cell){var w=cell.clientWidth;if(!w)return;var h=Math.round(250*w/300);cell.style.setProperty('height',h+'px','important');cell.style.setProperty('aspect-ratio','auto','important');cell.style.overflow='hidden';cell.style.position='relative';cell.querySelectorAll('iframe').forEach(function(f){f.style.setProperty('width','300px','important');f.style.setProperty('height','250px','important');f.style.setProperty('max-width','none','important');f.style.position='absolute';f.style.left='0';f.style.top='0';f.style.transform='scale('+(w/300)+')';f.style.transformOrigin='top left';f.style.border='0';});cell.querySelectorAll('ins.adsbygoogle').forEach(function(ins){ins.style.setProperty('width','100%','important');ins.style.setProperty('height','100%','important');ins.style.display='block';});});}
function postAds(){document.querySelectorAll('#article-content ins.adsbygoogle,.post-body-content ins.adsbygoogle,article ins.adsbygoogle').forEach(function(ins){ins.setAttribute('data-ad-format','auto');ins.setAttribute('data-full-width-responsive','true');ins.style.setProperty('width','100%','important');ins.style.display='block';if(!ins.getAttribute('data-adsbygoogle-status')){try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}catch(e){}}});}
function run(){latest12();commentTitle();catCompact();floatingBar();adFill();postAds();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[800,2000,4000,8000].forEach(function(t){setTimeout(run,t);});
window.addEventListener('resize',adFill);
})();
/*TEP FIX9c category gap*/
(function(){return;function c(){document.querySelectorAll('h2,h3').forEach(function(h){if((h.textContent||'').trim()!=='ক্যাটাগরি')return;var box=h.parentElement;for(var i=0;i<4&&box;i++){box.style.setProperty('gap','2px','important');box.querySelectorAll('a[href*="/search/label/"]').forEach(function(a){a.style.setProperty('padding','2px 0','important');a.style.setProperty('margin','0','important');a.style.setProperty('min-height','0','important');a.style.setProperty('line-height','1.3','important');a.querySelectorAll('span').forEach(function(s){s.style.setProperty('padding','0 6px','important');s.style.setProperty('line-height','1.3','important');});var p=a.parentElement;if(p){p.style.setProperty('gap','2px','important');p.style.setProperty('padding-top','1px','important');p.style.setProperty('padding-bottom','1px','important');p.style.setProperty('margin','0','important');}});if(box.querySelectorAll('a[href*="/search/label/"]').length>3)break;box=box.parentElement;}});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',c);else c();[800,2500].forEach(function(t){setTimeout(c,t);});})();
/*TEP FIX10 latest7, category font restore, ash locked bar remove, sidebar uncover*/
(function(){"use strict";function run(){
var list=document.querySelector('.tep-tab-list');if(list){while(list.children.length>7)list.removeChild(list.lastElementChild);}
document.documentElement.classList.remove('tep-locked');if(document.body)document.body.classList.remove('tep-locked');
document.querySelectorAll('.tep-locked,.tep-post-skel,.tep-skel-wrap,.header-post-skeleton,[class*="shimmer-bar"],[class*="skeleton-bar"]').forEach(function(e){if(e===document.documentElement||e===document.body){e.classList.remove('tep-locked');e.style.removeProperty('overflow');}else e.remove();});
document.querySelectorAll('.tep-float-cat').forEach(function(e){e.style.setProperty('display','none','important');});
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();[500,1500,3000,6000].forEach(function(t){setTimeout(run,t);});window.addEventListener('load',function(){setTimeout(run,300);});})();
if(location.pathname!=="/")document.querySelectorAll('.tep-locked,.tep-post-skel,.header-post-skeleton,[class*="shimmer-bar"],[class*="skeleton-bar"]').forEach(function(e){if(e===document.documentElement||e===document.body){e.classList.remove('tep-locked');e.style.removeProperty('overflow');}else e.remove();});
/* === POST PAGE SIDEBAR, HEADER GAP & RESPONSIVE FIX === */
(function () {
    "use strict";

    function resetHeaderAndLock() {
        var html = document.documentElement;
        var body = document.body;
        html.classList.remove("tep-locked");
        ["height", "overflow", "margin-top", "padding-top"].forEach(function (p) {
            html.style.removeProperty(p);
        });
        if (body) {
            body.classList.remove("tep-locked");
            ["transform", "transform-origin", "margin-left", "margin-top", "padding-top", "width", "max-width", "top", "overflow"].forEach(function (p) {
                body.style.removeProperty(p);
            });
        }
        document.querySelectorAll(".tep-float-cat, .tep-post-skel").forEach(function (el) {
            el.remove();
        });
    }

    function cleanSidebar() {
        document.querySelectorAll(
            "aside.home-sidebar-col, .home-sidebar-col, .sidebar, .sidebar-sticky, .sidebar-widget-area, .sidebar-widget-box, .tep-sticky, .tep-sticky-real"
        ).forEach(function (el) {
            el.classList.remove("tep-sticky", "tep-sticky-real");
            ["position", "top", "bottom", "left", "right", "align-self", "height", "max-height", "overflow", "overflow-x", "overflow-y", "transform", "z-index", "opacity", "visibility"].forEach(function (p) {
                el.style.removeProperty(p);
            });
        });
    }

    function syncCategoryFont() {
        var paras = document.querySelectorAll("#article-content > p, .post-body-content > p, .post-body > p");
        var postSample = null;
        for (var i = 0; i < paras.length; i++) {
            if ((paras[i].textContent || "").trim().length >= 25) {
                postSample = paras[i];
                break;
            }
        }
        if (!postSample) {
            postSample = document.querySelector("#article-content p, .post-body-content p, .post-body p, #article-content, .post-body-content, .post-body");
        }

        var bodySize = "18px";
        var bodyFamily = "";
        if (postSample) {
            var cs = window.getComputedStyle(postSample);
            if (cs.fontSize && parseFloat(cs.fontSize) >= 14) bodySize = cs.fontSize;
            if (cs.fontFamily) bodyFamily = cs.fontFamily;
        }

        document.querySelectorAll(
            ".label-widget-list a, .widget.Label a, aside a[href*='/search/label/'], .sidebar a[href*='/search/label/']"
        ).forEach(function (a) {
            if (a.closest("header, nav, footer, .post-tags-area, .post-tags, .mobile-menu-overlay")) return;
            a.style.setProperty("font-size", bodySize, "important");
            if (bodyFamily) a.style.setProperty("font-family", bodyFamily, "important");
            a.style.setProperty("line-height", "1.55", "important");
            a.style.setProperty("padding", "8px 0", "important");
            a.style.setProperty("margin", "0", "important");
            a.style.setProperty("min-height", "0", "important");
            a.style.setProperty("display", "flex", "important");
            a.style.setProperty("align-items", "center", "important");
            a.style.setProperty("justify-content", "flex-start", "important");
            a.style.setProperty("gap", "8px", "important");

            a.querySelectorAll("span").forEach(function (sp) {
                var txt = (sp.textContent || "").trim();
                var isCount = sp.classList.contains("label-count") || /^[\(\[]?[০-৯0-9]+[\)\]]?$/.test(txt);
                if (isCount) {
                    sp.style.setProperty("font-size", "0.85em", "important");
                    sp.style.setProperty("line-height", "1.3", "important");
                    sp.style.setProperty("padding", "2px 10px", "important");
                    sp.style.setProperty("margin-left", "auto", "important");
                    sp.style.setProperty("flex-shrink", "0", "important");
                    sp.style.setProperty("white-space", "nowrap", "important");
                } else {
                    sp.style.setProperty("font-size", bodySize, "important");
                    if (bodyFamily) sp.style.setProperty("font-family", bodyFamily, "important");
                    sp.style.setProperty("line-height", "1.55", "important");
                    sp.style.setProperty("padding", "0", "important");
                }
            });
        });
    }

    function applyAll() {
        resetHeaderAndLock();
        cleanSidebar();
        syncCategoryFont();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyAll);
    } else {
        applyAll();
    }
    window.addEventListener("load", applyAll);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(applyAll).catch(function () {});
    }
    [300, 900, 1800, 3200].forEach(function (t) {
        setTimeout(applyAll, t);
    });

    var rzTimer;
    window.addEventListener("resize", function () {
        clearTimeout(rzTimer);
        rzTimer = setTimeout(applyAll, 150);
    });
})();
