// ==UserScript==
// @name         AO3 Academic · 学术档案馆
// @namespace    ao3-academic.userstyles
// @version      2.0.6
// @description  AO3-inspired theme for Google Scholar and CNKI
// @description:zh-CN 谷歌学术与中国知网的 AO3 风格主题
// @author       GitHub: AC-HUB-AC
// @match        https://scholar.google.com/*
// @match        https://scholar.google.com.hk/*
// @match        https://scholar.google.com.tw/*
// @match        https://scholar.google.co.uk/*
// @match        https://scholar.google.co.jp/*
// @match        https://scholar.google.com.au/*
// @match        https://scholar.google.ca/*
// @match        https://scholar.google.de/*
// @match        https://scholar.google.fr/*
// @match        https://scholar.google.es/*
// @match        https://scholar.google.it/*
// @match        https://scholar.google.nl/*
// @match        https://scholar.google.co.in/*
// @match        https://www.cnki.net/
// @match        https://www.cnki.net/?*
// @match        https://cnki.net/
// @match        https://cnki.net/?*
// @match        https://kns.cnki.net/kns8/*
// @match        https://kns.cnki.net/kns8s/*
// @match        https://kns.cnki.net/kcms/*
// @match        https://kns.cnki.net/kcms2/*
// @match        https://kns.cnki.net/starter/*
// @run-at       document-start
// @noframes
// @grant        GM_addStyle
// ==/UserScript==

const archiveMark = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 56'%3E%3Cg fill='none' stroke='%23900' stroke-width='3' stroke-linejoin='round'%3E%3Cpath d='M36 49Q25 37 4 41L6 13Q24 11 36 23Q48 11 66 13L68 41Q47 37 36 49V23M12 13V6Q26 7 36 20Q46 7 60 6V13M11 47Q24 44 36 51Q48 44 61 47'/%3E%3C/g%3E%3C/svg%3E";
const isScholar = location.hostname.startsWith('scholar.');
const kns = location.hostname === 'kns.cnki.net';
const advanced = kns && /^\/(?:kns8s?\/advsearch|starter\/advanced)(?:\/|$)/i.test(location.pathname);
const detail = kns && /^\/kcms2?\/(?:article\/(?:abstract|detail)|detail)/i.test(location.pathname);
const cnkiResults = kns && !advanced && /^\/kns8s?\//i.test(location.pathname);
const menuWidth = 280;

if (cnkiResults) document.documentElement.classList.add('ao3-cn-results');

GM_addStyle(`
  :root {
    --archive-mark: url("${archiveMark}");
    --archive-title: Georgia, serif;
    --archive-body: "Lucida Grande", "Lucida Sans Unicode", Verdana, Helvetica, sans-serif, "GNU Unifont";
    --archive-menu-width: ${menuWidth}px;
    --archive-menu-font: 14px/18px var(--archive-body);
    --archive-bar: repeating-linear-gradient(115deg, #ffffff05 0 1px, transparent 1px 4px), #900;
    --archive-shadow: inset 0 -6px 10px #0005, inset 0 -1px #500, 1px 1px 3px #0003;
  }

  input, button, textarea, select, table {font-family: var(--archive-body) !important}
  :is(div, p, a, li, td, th, label, span, dt, dd):not([class*="icon"], [class*="ico"], [class*="fa-"]) {
    font-family: inherit !important;
  }
  h1, h2, h3, h4, h5, h6 {font-family: var(--archive-title) !important; font-weight: 400 !important}
  body {
    font-family: var(--archive-body) !important;
    color: #2a2a2a !important;
    background: white !important;
  }
  html.ao3-cn-results body :is(.pagerTitleCell,.countPageMark) {display: none !important}

  /* 首页标题 */
  #gs_hdr_hp_lgo, .searchmain .page-title > img[alt="CNKI"] {display: none !important}
  #gs_hdr_hp_lgow::before, .searchmain .page-title:has(img[alt="CNKI"])::before {
    display: inline-block;
    padding-left: 1.65em;
    background: var(--archive-mark) left center / 1.45em auto no-repeat;
    font: normal 24px/42px var(--archive-title);
    color: #900;
    letter-spacing: -.025em;
  }
  #gs_hdr_hp_lgow::before {content: "Google Scholar"; font-size: clamp(28px,5vw,42px); line-height: 1.4; white-space: nowrap}
  .searchmain .page-title:has(img[alt="CNKI"])::before {content: "中国知网 · CNKI"}

  #gs_ftr, #Recommendation, .searchmain .search-tab-content,
  .result-table-list thead tr, .searchmain .search-tab li.on {
    background: var(--archive-bar) !important;
    box-shadow: var(--archive-shadow) !important;
    color: white !important;
  }
  #gs_hdr:has(#gs_hdr_hp_lgow) :is(a,#gs_hdr_hpl .gs_lbl,#gs_lp_cur),
  #gs_ftr a, #gs_ftr button, #gs_ftr button .gs_lbl,
  .result-table-list thead :is(th, a) {
    color: white !important;
    background-color: transparent !important;
  }
  #gs_hdr:has(#gs_hdr_hp_lgow) :is(#gs_hdr_hpl,#gs_hdr_mnu) .gs_ico, #gs_ftr .gs_ico {filter: brightness(0) invert(1)}
  .searchmain .input-box, .search-box .search-input:not(.ao3-managed *) {
    color: #222 !important;
    background: white !important;
    border-radius: 2px !important;
    box-shadow: inset 1px 1px 4px #888 !important;
  }
  .searchmain .input-box .search-btn {
    background: linear-gradient(#b11, #800) !important;
    border-color: #600 !important;
    border-radius: 2px !important;
    color: white !important;
  }
  #gs_hdr_tsb:hover, .searchmain .search-btn:hover {filter: brightness(1.18)}
  #gs_hdr_tsi:focus, .searchmain .input-box:focus-within {outline: 2px solid #900 !important}

  /* 谷歌学术 */
  #gs_hdr:has(#gs_hdr_hp_lgow) {
    background: linear-gradient(#900, #700) top / 100% 60px no-repeat, white !important;
    box-shadow: none !important; color: white !important;
  }
  #gs_hp_main a, #gs_bdy_sb a, #gs_hp_giants {
    color: #900 !important;
  }
  #gs_hp_giants {font: 1.4rem/1.5 var(--archive-title) !important}
  #gs_res_ccl_mid .gs_r.gs_or:not(.ao3-card) {
    border: 1px solid #ddd !important;
    box-shadow: 1px 1px 3px #0002;
    padding: 1em !important;
    margin-bottom: 1em !important;
    box-sizing: border-box;
  }
  .gs_ri .gs_rt {
    font: normal 1.22em/1.35 var(--archive-title) !important;
    color: #900 !important;
  }
  .gs_ri .gs_a, .gs_ri .gs_a a, .gs_ri .gs_rs, .result-table-list tbody td:not(.name) a, .brief .author a {
    color: #333 !important;
    line-height: 1.55 !important;
  }
  .gs_ri .gs_rt a, .gs_ri .gs_fl a, .gs_or_ggsm a, .brief .keywords a {
    color: #900 !important;
    text-decoration: underline !important;
    text-underline-offset: 2px;
  }
  .gs_ri .gs_rt a:visited, .result-table-list td.name a:visited {color: #666 !important}
  .gs_ri a:hover, .result-table-list tbody a:hover, .brief .keywords a:hover {
    background: #900 !important;
    color: white !important;
  }

  /* 知网 */
  .searchmain .search-tab, .searchmain .search-tab-content {width: 970px; margin-inline: auto !important; box-sizing: border-box}
  .searchmain .search-tab {height: 36px}
  #mainBanner {background: #fff !important}
  .searchmain .search-tab-content {padding: 18px 12px; border-radius: 0 2px 2px 2px}
  .searchmain .search-tab li:not(.on), .result-table-list tbody tr:nth-child(even):not(.ao3-card) {
    background: #eee !important;
    color: #333 !important;
  }
  /* 首页服务、首发、榜单及推荐 */
  #mainBanner::after, .ranking-item-left .toptitle .download::before,
  .ranking-item-left .toptitle .download::after {content: none !important}
  .ranking-item-left, .ranking-hot-card, .recommend,
  .editor-content :is(.editor-new, .editor-hot, .editor-theme), .trends-news {
    background: #fff !important;
    border-radius: 0 !important;
    box-shadow: inset 0 0 0 1px #ccc, 1px 1px 3px #0002 !important;
  }
  .hotword-scope-tabs, .hot-tagrg .time {
    background: #eee !important;
    border-radius: 2px !important;
  }
  .common-service-content {background: #eee !important; border-radius: 2px !important; box-shadow: inset 0 0 0 1px #ccc, 1px 1px 3px #0002 !important}
  .common-service-topbar .selected-list li, .ranking .toggle-highlight,
  .hotword-scope-tab, .tab-header .tab-btn {
    background: linear-gradient(#fff, #ddd) !important;
    color: #333 !important;
    box-shadow: inset 0 0 0 1px #bbb, 0 1px 2px #0002 !important;
    border-radius: 3px !important;
  }
  .common-service-topbar .selected-list li a {color: inherit !important; text-align: center}
  #firstPublish :is(.label, .time), .column-module .title-wrap .title,
  .ranking .toptitle .download, .ranking-hot-card__title, .wrap-title,
  .editor-content .header-label, .new-products .title {
    font-family: var(--archive-title) !important;
    font-weight: 400 !important;
    color: #900 !important;
  }
  .column-module .title-wrap, .ranking .toptitle, .ranking-hot-card__head,
  .editor-content .header-label {box-shadow: inset 0 -1px #ccc}
  .ranking-hot-card .ranking-hot-card__body--realtime {background: white !important}
  .wrapper :is(.column-module, .articleRecommend, .ranking-hot-card, .recommend,
    .trends, .new-products) a:not([class*="icon"]) {
    color: #2a2a2a !important;
    text-decoration: underline !important;
    text-decoration-color: #aaa !important;
    text-underline-offset: 2px;
  }
  .ranking .ranking-hot-card--hotword :is(a, li, span):not(.active, .sprite-icon, :hover) {color: #900 !important}
  .wrapper :is(.column-module, .articleRecommend, .ranking-hot-card, .recommend,
    .trends, .new-products) a:not([class*="icon"]):hover, .sidefixedbar a, .footer {
    background-color: #900 !important;
    color: white !important;
  }
  .common-service-topbar .selected-list li:hover,
  .ranking .ranking-item-left .hot-tag .toggle-highlight:is(.active, :hover),
  .ranking :is(.toggle-highlight, .hotword-scope-tab):is(.active, :hover),
  .tab-header .tab-btn:is(.active, :hover) {background: #900 !important; color: white !important}
  .footer :is(a, p, span) {color: white !important}
  .column-module .title-wrap > .sprite-icon, .ranking-hot-card__play-icon,
  .common-service .btn-setting {filter: grayscale(1)}

  /* 检索、分组筛选、排序和分页 */
  .search-box .search-btn:not(.ao3-managed *) {
    background: #900 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2'%3E%3Ccircle cx='10' cy='10' r='7'/%3E%3Cpath d='M15 15L22 22'/%3E%3C/svg%3E") center / 21px no-repeat !important;
  }
  .search-box .search-btn:not(.ao3-managed *) > i {background-image: none !important}
  .result-table-list tbody tr:nth-child(odd):not(.ao3-card) {background: white !important}
  .result-table-list tbody td {background-color: transparent !important; color: #333 !important}
  .result-table-list td.name:not(.ao3-head) a {font: normal 1.125em/1.35 var(--archive-title) !important; color: #900 !important}
  .result-table-list td.name a:not(:hover) {border-bottom: 1px solid #aaa}
  .result-table-list td.name a:hover {color: white !important}
  .result-table-list tr:not(.ao3-card) td:last-child i {filter: grayscale(1)}
  .search-box, .result-table-list, .group-box, .result-con, .page-box {accent-color: #900}
  :is(.filter-box,.group-tit,.group-title,.group-hd,.result-filters,.sort-list-box,.search-box-wrap,.search-main:has(.search-box),.result-con .toolbar):not(:where(.ao3-managed,.ao3-managed *)) {
    background: linear-gradient(#fafafa, #eee) !important;
    color: #333 !important;
    border-color: #ccc !important;
    border-radius: 0 !important;
  }
  :is(.group-tit,.group-title,.group-hd):not(.ao3-managed *), .brief:not(.ao3-paper) .rowtit {
    font: 400 1.1em/1.5 var(--archive-title) !important;
    color: #900 !important;
  }
  .page-box a, .pages a, .result-con .sort a, .group-box a, .brief .row a {
    color: #900 !important;
    border-color: #ccc !important;
  }
  .page-box :is(.cur, .current, a:hover), .pages :is(.current, a:hover) {
    color: white !important;
    background: var(--archive-bar) !important;
    box-shadow: var(--archive-shadow) !important;
  }
  /* 原生未分类区域的配色补充，已接管的组件使用各自样式。 */
  [data-ao3~="ao3-dark"]:not(:where(.ao3-managed,.ao3-managed *)) {background: var(--archive-bar) !important; color: white !important}
  [data-ao3~="ao3-light"]:not(:where(.ao3-managed,.ao3-managed *)) {background: #eee !important; color: #333 !important}
  [data-ao3~="ao3-link"]:not(:hover,.active,.cur,.selected,.on,:where(.ao3-managed,.ao3-managed *)) {color: #900 !important}
  :is([data-ao3~="ao3-light"], [data-ao3~="ao3-dark"], .group-box, .page-box, .header, .nav, .sort-list)
    :is(li,a,span,button):is(.active,.cur,.selected,.on):not(:where(.ao3-managed,.ao3-managed *)) {
    color: white !important;
    background-color: #700 !important;
  }
  [data-ao3~="ao3-border"]:not(:where(.ao3-managed,.ao3-managed *)) {border-color: #aaa !important}
  [data-ao3~="ao3-dark"] :is(a,span,em,li):not(:hover,:where(.ao3-managed,.ao3-managed *)) {color: inherit !important}
  [data-ao3~="ao3-dark"] a:hover:not(:where(.ao3-managed,.ao3-managed *)) {color: #900 !important; background-color: white !important}
  .result-table-list thead th {background-image: none !important}
  .result-table-list tbody tr:hover:not(.ao3-card) {background: #f9eded !important}
  /* 高级检索直接使用原站表单，保留条件行、字段选择器和联想菜单。 */
  body.ao3-advanced :is(.search-main,.search-box-wrap,.search-box,.search-form,.adv-search,.search-content,.search-classify,.resource-tabs,.result-type),
  body.ao3-advanced [data-ao3~="ao3-dark"]:not(:where(.ao3-managed,.ao3-managed *)) {
    background: #eee !important; color: #222 !important; border-color: #bbb !important; box-shadow: none !important;
  }
  body.ao3-advanced .ao3-criteria {
    width: 94% !important; max-width: 1200px !important; margin: 1.3em auto !important; padding: 1.3em !important;
    box-sizing: border-box; background: #ddd !important; border: 2px solid #eee !important;
    box-shadow: inset 1px 1px 5px #aaa !important; color: #222 !important; font-size: 14px;
  }
  body.ao3-advanced .ao3-criteria :is(.content,.search-classify,.search-classify-content,.grade-search-content) {
    width: 100% !important; min-width: 0 !important; max-width: none !important; height: auto !important;
    box-sizing: border-box; margin: 0 !important; padding: 0 !important; background: none !important;
  }
  body.ao3-advanced .ao3-criteria .search-classify-menu {
    display: flex !important; align-items: center; flex-wrap: wrap; gap: .4em; width: 100% !important;
    height: auto !important; padding: 0 0 .8em !important; margin: 0 !important; list-style: none;
  }
  body.ao3-advanced .ao3-criteria .search-classify-menu > li {
    float: none !important; width: auto !important; height: auto !important; line-height: 1.5 !important;
    margin: 0 !important; padding: .5em .85em !important; border-radius: 3px !important;
  }
  body.ao3-advanced .ao3-criteria .search-classify-menu > .link {order: 1; margin-left: auto !important}
  body.ao3-advanced .grade-search-content > div:has(> .search-mainbox) {
    display: flex !important; align-items: stretch; gap: .8em; width: 100% !important; min-width: 0 !important;
  }
  body.ao3-advanced .ao3-criteria :is(.search-mainbox,.search-sidebar-b) {
    width: auto !important; min-width: 0 !important; height: auto !important; float: none !important;
    box-sizing: border-box; margin: 0 !important; background: white !important;
    border: 1px solid #ccc !important; box-shadow: none !important;
  }
  body.ao3-advanced .ao3-criteria .search-mainbox {display: flex !important; flex: 1; align-items: flex-start}
  body.ao3-advanced .ao3-criteria .search-sidebar-a {flex: none}
  body.ao3-advanced .ao3-criteria .search-middle {
    flex: 1; width: auto !important; min-width: 0 !important; height: auto !important;
    box-sizing: border-box; padding: 1em !important; margin: 0 !important;
  }
  body.ao3-advanced .ao3-criteria .search-sidebar-b {flex: 0 0 24%; padding: .8em !important}
  body.ao3-advanced .ao3-criteria .default-info {width: 100% !important; max-width: none !important; margin: 0 !important; color: #333 !important}
  body.ao3-advanced .ao3-criteria .search-sidebar-a :is(.icon-arrow,.nav-content,.top-bar) {
    background: #ddd !important; border-color: #aaa !important; color: #333 !important;
  }
  body.ao3-advanced .ao3-criteria .inputs-list {
    width: 100% !important; max-width: none !important; min-width: 0 !important; height: auto !important;
    margin: 0 !important; padding: 0 !important; border: 0 !important; background: none !important; box-shadow: none !important;
  }
  body.ao3-advanced .ao3-criteria .inputs-list > dd:has(> .input-box) {
    display: flex !important; align-items: center; gap: .5em; width: 100% !important; min-width: 0 !important;
    height: auto !important; margin: 0 0 .6em !important; padding: 0 1.7em 0 0 !important; box-sizing: border-box;
  }
  body.ao3-advanced .ao3-criteria .inputs-list > dd > :is(.nological,.logical) {
    flex: 0 0 4.5em; width: 4.5em !important; margin: 0 !important;
  }
  body.ao3-advanced .ao3-criteria .inputs-list .input-box {
    display: flex !important; flex: 1; align-items: center; gap: .4em; width: auto !important; min-width: 0 !important;
    height: auto !important; position: relative !important; padding: 0 !important; margin: 0 !important;
    background: none !important; border: 0 !important; box-shadow: none !important; float: none !important;
  }
  body.ao3-advanced .ao3-criteria .input-box > input[type=text] {
    flex: 1; position: static !important; float: none !important; width: auto !important; min-width: 0 !important;
    height: 2.2em !important; margin: 0 !important; padding-inline: .6em !important;
  }
  body.ao3-advanced .ao3-criteria .sort {
    position: relative !important; inset: auto !important; float: none !important; flex: none;
    width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important;
    background: transparent !important; border: 0 !important;
  }
  body.ao3-advanced .ao3-criteria .input-box > .reopt {width: 7em !important}
  body.ao3-advanced .ao3-criteria .input-box > .special {width: 4.6em !important}
  body.ao3-advanced .ao3-criteria .input-box > .simptrad {width: 6.2em !important}
  body.ao3-advanced .ao3-criteria .sort-default {
    display: flex !important; align-items: center; justify-content: space-between; gap: .4em; width: 100% !important; height: 2.2em !important;
    box-sizing: border-box; margin: 0 !important; padding: 0 .5em !important; line-height: 1.4 !important;
    color: #333 !important; border: 1px solid #aaa !important; border-radius: 3px !important;
    background: linear-gradient(white,#eee) !important;
  }
  body.ao3-advanced .ao3-criteria .sort-default :is(span,em) {color: #333 !important}
  body.ao3-advanced .ao3-criteria .sort-list.ao3-search-menu {
    position: absolute !important; inset: 100% auto auto 0 !important; z-index: 60;
    width: max-content !important; min-width: 100% !important; max-height: 60vh; overflow-y: auto;
  }
  body.ao3-advanced .ao3-criteria :is(.extend-indent-labels,.extend-row,.search-buttons) {
    display: flex; flex-wrap: wrap; align-items: center; gap: .6em; width: 100% !important; box-sizing: border-box;
    height: auto !important; margin: .8em 0 0 !important; padding: 0 !important;
  }
  body.ao3-advanced .ao3-criteria .extend {width: 100% !important; margin: .8em 0 !important; padding: 0 !important}
  body.ao3-advanced .ao3-criteria :is(.tit-date-box,.tit-dropdown-box) {
    display: flex; align-items: center; gap: .4em; width: auto !important; max-width: 100%;
    height: auto !important; margin: 0 !important; padding: 0 !important; background: none !important; border: 0 !important;
  }
  body.ao3-advanced .ao3-criteria .publishdate {width: 8em !important}
  body.ao3-advanced .ao3-criteria .search-buttons {justify-content: flex-end; border-top: 1px solid #bbb !important; padding-top: .8em !important}
  body.ao3-advanced .ao3-criteria :is(.btn-reset,.btn-search) {
    width: auto !important; min-width: 6em; height: auto !important; margin: 0 !important; padding: .4em .9em !important;
    text-align: center; line-height: 1.4 !important; border: 1px solid #aaa !important; border-radius: 3px !important;
    background: linear-gradient(white,#ddd) !important; color: #333 !important;
  }
  body.ao3-advanced .ao3-criteria :is(input[type=text],input[type=search],textarea,select) {
    background-color: #fff !important; color: #222 !important; border: 1px solid #aaa !important;
    box-shadow: inset 0 1px 4px #ccc !important; border-radius: 2px !important; box-sizing: border-box;
  }
  body.ao3-advanced :is(input,select,textarea):focus {outline: 2px solid #900 !important}
  body.ao3-advanced :is(button,input[type=button],input[type=submit],.search-btn,.btn-search) {
    border: 1px solid #aaa !important; border-radius: 3px !important; background: linear-gradient(white,#ddd) !important;
    color: #333 !important; box-shadow: 0 1px 1px #aaa;
  }
  body.ao3-advanced :is(.search-type,.search-tab,.resource-tabs,.search-classify) :is(.active,.cur,.on,.selected) {
    background: var(--archive-bar) !important; color: white !important; border-color: #700 !important;
  }
  body.ao3-advanced :is(input[type=checkbox],input[type=radio]) {accent-color: #900}
  body.ao3-advanced .ao3-criteria :is(a,label,legend) {color: #333 !important}
  body.ao3-advanced .ao3-criteria :is(a:hover,legend) {color: #900 !important}
  body.ao3-advanced .ao3-criteria legend {font: 20px var(--archive-title) !important}
  body.ao3-advanced .ao3-adv-heading {width: 94%; max-width: 1200px; margin: .8em auto; font: 28px/1.3 var(--archive-title); color: #333}
  body.ao3-advanced .ao3-criteria :is(input[type=text],input[type=search],select,button):not([class]) {
    min-height: 2em; margin: .25em; padding-inline: .4em; max-width: 100%;
  }
  @media (max-width: 1000px) {
    body.ao3-advanced .grade-search-content > div:has(> .search-mainbox) {flex-direction: column}
    body.ao3-advanced .ao3-criteria :is(.search-mainbox,.search-sidebar-b) {flex: none; width: 100% !important}
  }
  /* 详情页正文及元数据 */
  body .ao3-paper-frame, body .ao3-paper-column {
    float: none !important; width: 100% !important; max-width: none !important;
    box-sizing: border-box; padding-inline: 0 !important; background: white !important;
  }

  body .ao3-paper-frame {display: flex !important; flex-direction: column !important; height: auto !important}
  body .ao3-paper-frame > .ao3-paper-column {display: block !important; order: 0 !important; min-width: 0 !important}
  body .ao3-paper .ao3-facts > div > :is(.ao3-field,.ao3-value) {
    width: auto !important; height: auto !important; min-width: 0; text-align: left !important;
  }
  body .ao3-paper .ao3-facts > div > .ao3-field {
    display: block !important; white-space: nowrap !important; writing-mode: horizontal-tb !important;
  }
  body .ao3-paper .ao3-facts > div > .ao3-value {overflow-wrap: anywhere}
  body.ao3-detail :is(.ao3-related,.ao3-paper-extra,.ao3-paper-column,.ao3-paper)
    a:not(.ao3-action,.ao3-paper-buttons *,:where(.ao3-facts *,.author *,.ao3-byline *,.wx-tit *,.ao3-summary-row *,.ao3-publication *)),
  body.ao3-detail .ao3-related :is(h2,h3,h4,.title,.ao3-section-name) {color: #900 !important}
  body.ao3-detail .ao3-related :is(h2,h3,h4,.ao3-section-name)::before,
  body.ao3-detail .ao3-related :is(h2,h3,h4,.ao3-section-name)::after,
  body.ao3-detail .ao3-related :is(ul,li,div,span,h2,h3,h4) {border-color: #cbb !important}
  body.ao3-detail .ao3-related :is(.active,.current,.cur,.on,.selected,[aria-selected=true]),
  body.ao3-detail :is(.back-top,.backtotop,.go-top,.gotop,[title="返回顶部"]) {
    background: #900 !important; color: white !important; border-color: #700 !important;
  }
  body.ao3-detail .ao3-related :is(.active,.current,.cur,.on,.selected,[aria-selected=true]) a {color: white !important}
  body.ao3-detail :is(.ao3-paper-column,.ao3-paper,.ao3-paper-extra) :is(i:empty,svg,[class*="icon" i]):not(.ao3-read-action *) {filter: var(--ao3-red) !important}
  body .ao3-paper .wx-tit .author + .author {font-size: 15px !important}
  body.ao3-detail .ao3-paper-path {
    margin-top: 0 !important; padding-top: 0 !important; min-height: 0 !important;
  }
  .ao3-vacated {display: none !important}
  body.ao3-detail .ao3-paper {
    box-sizing: border-box; width: 96% !important; max-width: none !important; min-width: 0 !important;
    padding: 1em 0 0 !important; margin: 0 auto 1.75em !important; top: auto !important; background: white !important; border: 0 !important;
    color: #222 !important; font: 14px/1.5 var(--archive-body) !important; overflow-wrap: anywhere;
  }
  body .ao3-paper .ao3-paper-buttons {
    display: flex; flex-wrap: wrap; gap: .5em; justify-content: flex-end; margin: 0 0 .4em !important;
    width: auto !important; float: none !important; padding: 0 !important; background: none !important;
  }
  body .ao3-paper .ao3-facts {
    padding: 1em .75em; border: 1px solid #ccc; box-shadow: 1px 1px 5px #aaa; margin-bottom: 2.75em;
  }
  body.ao3-detail .ao3-paper .ao3-publication {
    display: flex !important; flex-wrap: wrap; gap: .6em 1em; align-items: center;
    width: 100% !important; margin: 0 0 .5em !important; padding: 0 !important;
  }
  body.ao3-detail .ao3-publication .ao3-source,
  body.ao3-detail .ao3-publication .ao3-source :is(a,span,div,p,b,em,strong) {
    display: inline !important; position: static !important; float: none !important;
    color: #111 !important; white-space: normal !important; line-height: 1.6 !important;
    margin: 0 !important; padding: 0 !important; text-indent: 0 !important;
  }
  body.ao3-detail .ao3-publication .ao3-source br {display: none}
  body.ao3-detail .ao3-publication .ao3-source a {margin-right: .7em !important}
  body.ao3-detail .ao3-paper .ao3-publication > .ao3-tool-row {
    position: static !important; margin: 0 0 0 auto !important; padding: 0 !important;
    width: auto !important; max-width: 100%; justify-content: flex-end !important;
  }
  body .ao3-paper .ao3-facts > div {
    display: grid; grid-template-columns: 25% minmax(0,1fr); padding: .32em 0 !important;
    margin: 0 !important; width: auto !important; height: auto !important; text-align: left !important;
  }
  body .ao3-paper .ao3-facts :is(p,span,a,div,.rowtit) {
    float: none !important; position: static !important; margin: 0 !important; padding: 0;
    color: #222 !important; font: inherit !important; background: none !important; white-space: normal !important;
  }
  body .ao3-paper .ao3-facts a {border-bottom: 1px dotted #333; text-decoration: none !important}
  body .ao3-paper :is(.wx-tit,.ao3-paper-title,.author) {text-align: center !important; background: none !important; border: 0 !important; width: auto !important; padding: 0 !important; margin: .45em auto !important}
  body .ao3-paper .ao3-paper-title {font: 400 clamp(22px,2.25vw,32px)/1.25 var(--archive-title) !important; color: #333 !important; margin: .5em auto !important}
  body .ao3-paper .ao3-byline {text-align: center !important; font: 19px/1.4 var(--archive-title) !important}
  body .ao3-paper :is(.author,.author a) {font: 400 19px/1.35 var(--archive-title) !important; color: #111 !important}
  @media(max-width:760px) {
    body .ao3-paper .ao3-facts > div {grid-template-columns: 32% minmax(0,1fr)}
  }
  /* 右侧服务面板不占正文宽度。 */
  body.ao3-detail :is(.ao3-paper-extra,.ao3-contents) {
    position: fixed !important; inset: 0 0 0 auto !important; margin: 0 !important;
    width: min(410px,88vw) !important; max-width: none !important; height: 100dvh !important;
    box-sizing: border-box; overflow: auto !important; overscroll-behavior: contain;
    background: #eee !important; box-shadow: -2px 0 8px #0004; z-index: 100001 !important;
  }
  body.ao3-detail :is(.ao3-paper-extra,.ao3-contents)[hidden] {display: none !important}
  body.ao3-detail .ao3-contents:not([hidden]) {
    display: block !important; inset: 0 auto 0 0 !important; transform: none !important;
    padding: 1.25em !important; box-shadow: 2px 0 8px #0004;
  }
  body.ao3-detail .ao3-contents :is(.ao3-outline,:has(.ao3-outline)) {
    display: block !important; position: static !important; width: auto !important;
    height: auto !important; max-height: none !important; margin: 0 !important;
    transform: none !important; visibility: visible !important; opacity: 1 !important;
  }
  body.ao3-detail .ao3-contents :is([class*="toggle" i],[class*="fold" i],[class*="switch" i],a:empty,i:empty):not(:has(.ao3-outline),.ao3-outline *) {display: none !important}
  body.ao3-detail .ao3-contents li {
    height: auto !important; white-space: normal !important; cursor: pointer;
    font: 14px/1.6 var(--archive-body) !important; padding-block: .45em; border-bottom: 1px solid #ccc;
  }
  body.ao3-detail .ao3-contents li:hover {color: #900 !important}
  body.ao3-detail .ao3-drawer-toggle {
    position: fixed !important; top: 50%; transform: translateY(-50%); right: 0; z-index: 100002; cursor: pointer;
    background: linear-gradient(#fff,#ddd); color: #900; border: 1px solid #aaa;
    border-radius: 4px 0 0 4px; width: 32px; height: 72px; padding: 0;
    writing-mode: vertical-rl; font: 14px/1 var(--archive-body); letter-spacing: .15em;
  }
  body.ao3-detail .ao3-drawer-toggle[aria-expanded=true] {right: min(410px,88vw)}
  body.ao3-detail .ao3-drawer-toggle.ao3-left {left: 0; right: auto; border-radius: 0 4px 4px 0}
  body.ao3-detail .ao3-drawer-toggle.ao3-left[aria-expanded=true] {left: min(410px,88vw)}
  body.ao3-detail :is(.ao3-reading,.ao3-reading-outer) {
    background: #fff !important; border: 0 !important; box-shadow: none !important;
    height: auto !important; text-align: right !important;
  }
  body.ao3-detail .ao3-tool-row {
    display: flex !important; flex-wrap: wrap !important; justify-content: flex-end !important;
    gap: .5em; align-items: center; padding-block: .5em !important; float: none !important;
    width: auto !important; height: auto !important; margin: 0 0 0 auto !important;
  }
  body .ao3-paper .ao3-paper-buttons :is(a,button),
  body.ao3-detail :is(.ao3-read-action,.ao3-text-action).ao3-action,
  body :is(#gs_n,#gs_nml,#pageNum,.pages,.page-num,.pagination,.page-box,.page-list,.laypage_main) :is(a,button,b,.current,.cur,[aria-current=page]) {
    display: inline-block !important; box-sizing: border-box; vertical-align: middle !important;
    width: auto !important; min-width: 2em !important; height: auto !important;
    margin: 0 !important; padding: .2em .75em !important; text-indent: 0 !important; float: none !important;
    background: linear-gradient(#fff,#ddd) !important; border: 1px solid #bbb !important;
    border-radius: 3px !important; box-shadow: 0 1px 1px #0002 !important;
    color: #333 !important; font: 14px/1.286 var(--archive-body) !important;
    text-decoration: none !important; text-align: center !important; white-space: nowrap !important;
  }
  body .ao3-paper .ao3-paper-buttons :is(a,button):is(:hover,:focus-visible), body.ao3-detail .ao3-action:is(:hover,:focus-visible),
  body :is(#gs_n,#gs_nml,#pageNum,.pages,.page-num,.pagination,.page-box,.page-list,.laypage_main) :is(a:hover,a:focus-visible,b,.current,.cur,.active,.selected,[aria-current=page],.active > a,.current > a) {
    background: #ccc !important; color: #111 !important; box-shadow: inset 1px 1px 4px #777 !important;
  }
  body :is(#gs_n,#gs_nml) table {margin: 0 auto !important; border-spacing: 5px !important; border-collapse: separate !important}
  body :is(#gs_n,#gs_nml) td {width: auto !important; height: auto !important; padding: 0 !important; vertical-align: middle !important; white-space: nowrap !important}
  body :is(#gs_n,#gs_nml) :is(.gs_ico,.gs_nma,.gs_nph,.gs_npl,.gs_nmr,.gs_npt) {display: none !important}
  body :is(#pageNum,.pages,.page-num,.pagination,.page-box,.page-list,.laypage_main) :is(a,button,b,.current,.cur) {margin: .2em !important}
  html.ao3-cn body .ao3-main .ao3-pager {
    display: flex !important; align-items: center; justify-content: center; flex-wrap: wrap;
    float: none !important; width: 100% !important; height: auto !important; box-sizing: border-box;
    margin-inline: 0 !important; padding-inline: 0 !important; translate: var(--ao3-center,0px) 0;
  }
  html.ao3-cn body .ao3-pager > * {float: none !important}
  body.ao3-detail .ao3-action :is(i,svg,img), body.ao3-detail .ao3-action::before {display: none !important}
  body.ao3-detail .ao3-action.ao3-text-action {font-size: 0 !important; min-width: 0 !important; padding: 3px 10px !important}
  body.ao3-detail .ao3-action.ao3-text-action::after {
    content: attr(data-ao3-label) !important; display: inline !important; position: static !important;
    color: #333 !important; background: none !important; font: 14px/18px var(--archive-body) !important;
  }
  body.ao3-detail .ao3-action.ao3-text-action > :is(span:empty,span[class*="icon"]) {display: none !important}
  body.ao3-detail .ao3-action * {color: inherit !important}
  body.ao3-detail .ao3-paper :is(.ao3-facts,.author,.ao3-byline,.wx-tit,.ao3-summary-row) :is(a,span,p,div,sup) {
    color: #222 !important;
  }

  body #gs_n td:has(> .gs_ico_nav_current):not(:has(a,b)) {
    color: #111 !important; background: #ccc !important; border: 1px solid #aaa !important;
    border-radius: 3px; padding: .2em .75em !important; box-shadow: inset 1px 1px 4px #777;
  }
  body #gs_n a:has(> .gs_ico_nav_previous:only-child)::before {content: "← "}
  body #gs_n a:has(> .gs_ico_nav_next:only-child)::after {content: " →"}
  body.ao3-detail .ao3-tool-row > li:has(.ao3-text-action),
  body.ao3-detail .ao3-reading > :is(li,span,div):has(.ao3-read-action) {
    float: none !important; display: block !important; background: transparent !important;
    width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important;
  }
  body.ao3-detail .ao3-paper .ao3-facts a:hover {color: #fff !important; background: #900 !important}
  body.ao3-detail .ao3-paper .author + .author a {font-size: inherit !important}
  body.ao3-detail .ao3-paper-frame > .ao3-paper-extra:not([hidden]) {display: block !important; transform: none !important}
  /* 详情页栏目和阅读区 */
  body.ao3-detail .ao3-reading {
    display: flex !important; flex-flow: row nowrap !important; justify-content: flex-end !important;
    align-items: center !important; gap: 8px; width: 96% !important; max-width: none !important;
    box-sizing: border-box; margin: 1em auto !important; padding: 0 !important; float: none !important; overflow-x: auto;
    justify-content: safe flex-end !important;
  }
  body.ao3-detail .ao3-reading .ao3-reading-group.ao3-reading-group {display: contents !important}
  body.ao3-detail .ao3-reading .ao3-reading-group::before,
  body.ao3-detail .ao3-reading .ao3-reading-group::after {content: none !important}
  body.ao3-detail .ao3-reading .ao3-read-action.ao3-action {
    flex: none !important; position: static !important; height: auto !important; line-height: 18px !important;
  }
  body.ao3-detail .ao3-reading .ao3-read-action :is(span,b) {
    font: inherit !important; background: none !important; margin: 0 !important; padding: 0 !important;
  }
  body.ao3-detail .ao3-rights {
    display: flex !important; align-items: flex-start; gap: .85em;
    width: 96% !important; margin: 1.75em auto !important; clear: both;
    font: 14px/1.5 var(--archive-body) !important; text-align: left !important;
  }
  body.ao3-detail .ao3-rights > .ao3-copyright,
  body.ao3-detail .ao3-rights > .ao3-copyright :is(span,p,a) {
    float: none !important; position: static !important; width: auto !important; height: auto !important;
    margin: 0 !important; padding: 0 !important; color: #222 !important; font: inherit !important;
    text-align: left !important; white-space: normal !important;
  }
  body.ao3-detail .ao3-scan.ao3-scan {
    flex: none !important; margin: 0 !important;
    width: max-content !important; text-align: center !important; height: auto !important;
  }
  body.ao3-detail .ao3-scan, body.ao3-detail .ao3-scan * {
    float: none !important; position: static !important; transform: none !important;
  }
  body.ao3-detail span.stats-sprites:not(.dfr-num),
  body.ao3-detail .stats-moudle,
  body.ao3-detail .ao3-bottom-favorite {display: none !important}
  body.ao3-detail .ao3-kudos.ao3-action {
    cursor: pointer !important; position: relative !important; overflow: visible !important;
    flex: none !important; inset: auto !important; align-self: center !important;
    filter: none !important; white-space: nowrap !important;
  }
  /* 原图标仍接收知网绑定的点击事件。 */
  body.ao3-detail .ao3-kudos.ao3-action.ao3-text-action > :first-child {
    display: block !important; opacity: 0 !important; position: absolute !important;
    inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important;
  }
  body.ao3-detail .ao3-kudos.ao3-action > :not(:first-child) {display: none !important}
  body.ao3-detail .ao3-kudos.ao3-action[aria-pressed=true]::after {color: #900 !important}
  body.ao3-detail .ao3-kudos-notice {
    display: block !important; position: static !important; clear: both !important;
    box-sizing: border-box; width: 96% !important; margin: .45em auto 1em !important; padding: .25em;
    background: #d4e1ef !important; border: 1px solid #b9c9d9; border-radius: .25em;
    box-shadow: inset 1px 1px 3px #444; text-align: left !important;
    font: 14px/1.2 var(--archive-body) !important; color: #222 !important;
  }
  body.ao3-detail .ao3-kudos-notice[hidden] {display: none !important}
  body.ao3-detail .ao3-kudos-notice.ao3-removed {
    background: #edd3d3 !important; border-color: #900; box-shadow: 1px 2px 3px #555;
  }
  body:has(.ao3-suggestions) #gs_ftr_sp {display: none !important}
  body:has(.ao3-suggestions) #gs_ftr {
    position: relative !important; inset: auto !important; margin: 0 !important;
    border-top: 0 !important; box-shadow: none !important;
  }
  body.ao3-detail .ao3-reading-outer {
    display: block !important; position: static !important; float: none !important;
    width: 100% !important; max-width: none !important; min-width: 0 !important;
    min-height: 0 !important; margin: 0 !important; padding: 0 !important; box-sizing: border-box;
  }
  body.ao3-detail .ao3-reading-outer::before, body.ao3-detail .ao3-reading-outer::after,
  body.ao3-detail .ao3-reading::before, body.ao3-detail .ao3-reading::after {content: none !important}
  body.ao3-detail .ao3-paper .ao3-summary-row {
    display: block !important; float: none !important; position: static !important; height: auto !important;
    box-sizing: border-box; width: min(60vw,100%) !important; max-width: none !important;
    border-top: 0 !important; border-bottom: 1px solid #333 !important; padding: 0 .75em 3em !important;
    margin: 1.5em auto 1em !important; font: 14px/1.5 var(--archive-body) !important;
    color: #222 !important; text-align: left !important; text-indent: 0 !important;
  }
  body.ao3-detail .ao3-paper .ao3-summary-row .rowtit {
    display: block !important; float: none !important; position: static !important;
    width: 100% !important; margin: 0 0 .5em !important; padding: 0 !important;
    border-bottom: 1px solid #333 !important; font: 400 19px/1.3 var(--archive-title) !important;
    color: #222 !important; text-align: left !important; text-indent: 0 !important;
  }
  body.ao3-detail .ao3-paper .ao3-summary-row :is(#ChDivSummary,#abstract_text,.abstract-text,.abstract-text-content,p,.text):not(.rowtit),
  body.ao3-detail .ao3-paper .ao3-summary-row > :is(div,p,span):not(.rowtit) {
    position: static !important; float: none !important; width: auto !important;
    height: auto !important; max-height: none !important; overflow: visible !important;
    margin-inline: .75em !important; padding: 0 !important; font: inherit !important;
    color: #222 !important; text-indent: 0 !important;
  }
  body.ao3-detail .ao3-paper .ao3-summary-row :is(#ChDivSummary,#abstract_text,.abstract-text,.abstract-text-content,p,.text):not(.rowtit) {
    display: block !important; margin-block: 0 !important;
  }
  body.ao3-detail :is(#ChDivSummaryMore,#ChDivSummaryReset) {display: none !important}
  @media(max-width: 760px) {
    body.ao3-detail .ao3-paper .ao3-summary-row {width: 96% !important}
  }

  /* 学术搜索的分页与相关搜索使用整页宽度。 */
  body #gs_n, body div#gs_nml:not(#gs_n *) {
    display: block !important; width: 100% !important; max-width: none !important; box-sizing: border-box;
    margin: 1.5em auto !important; padding: 0 !important; text-align: center !important; overflow-x: auto;
  }
  body #gs_n table {width: auto !important; table-layout: auto !important}
  body #gs_n :is(td > a,td > b,td:has(> .gs_ico_nav_current):not(:has(a,b))) {
    min-width: 2.35em !important; padding: 3px .42em !important; font: 14px/18px var(--archive-body) !important;
    box-sizing: border-box !important; vertical-align: middle !important;
  }
  body #gs_n td > a:has(b,.gs_ico_nav_previous,.gs_ico_nav_next) {padding-inline: .75em !important}
  body #gs_n a :is(b,strong,.current,.cur), body #gs_nml a b {
    display: inline !important; background: none !important; padding: 0 !important; margin: 0 !important;
    box-shadow: none !important; border: 0 !important; font: inherit !important; color: inherit !important;
  }
  body .ao3-suggestions {
    clear: both; display: block !important; width: 100% !important; max-width: none !important;
    box-sizing: border-box; margin: 4em 0 0 !important; padding: 2.75em 7% !important;
    background: var(--archive-bar) !important; color: white !important; font: 14px/1.5 var(--archive-body) !important;
  }
  body .ao3-suggestions .ao3-suggest-title {
    color: white !important; font: 15px/1.3 var(--archive-title) !important; margin: 0 0 1em !important;
  }
  body .ao3-suggestions .ao3-suggest-list {columns: 4; column-gap: 3em}
  body .ao3-suggestions .ao3-suggest-list a {
    display: block !important; color: white !important; font: 13px/1.5 var(--archive-body) !important;
    text-decoration: underline !important; text-underline-offset: 3px; padding: .23em 0 !important;
    width: fit-content !important; max-width: 100%; overflow-wrap: anywhere; break-inside: avoid;
  }
  body .ao3-suggestions a * {color: inherit !important; font: inherit !important}
  body .ao3-suggestions a:hover {background: white !important; color: #900 !important}
  @media (max-width: 800px) {body .ao3-suggestions .ao3-suggest-list {columns: 2}}
  @media (max-width: 480px) {body .ao3-suggestions .ao3-suggest-list {columns: 1}}

  @keyframes ao3-header-ready {from {opacity: 0} to {opacity: 1}}
  html:not(.ao3-cn):has(.search-box) body :is(.header,.search-box-wrap,.search-box,.resource-tabs,.result-type,.search-classify) {
    animation: ao3-header-ready 1ms .65s backwards;
  }

  .brief:not(.ao3-paper) h1:not(.ao3-paper-title) {font: normal 1.75em/1.35 var(--archive-title) !important; color: #900 !important; border-bottom: 1px solid #ccc; padding-bottom: .45em}

  /* 知网服务、资讯与联系方式 */
  .common-service-topbar .selected-list li em {display: none !important}
  .common-service-topbar .selected-list li a span {color: inherit !important}
  .wrapper :is(.trends, .new-products) {background: white !important; border-top: 1px solid #ccc}
  .wrapper :is(.trends, .new-products) .wrap-title i {display: none}
  .wrapper :is(.trends, .new-products) .wrap-title span {
    margin: 0; color: #900; font: 400 24px/1.3 var(--archive-title);
  }
  .wrapper :is(.trends, .new-products) .wrap-title span::before,
  .wrapper :is(.trends, .new-products) .wrap-title span::after {border-color: #bbb}
  .wrapper .trends .wrap-title a.more {
    top: 30px; background: linear-gradient(white,#ddd); border: 1px solid #bbb;
    border-radius: 3px; text-decoration: none !important;
  }
  .wrapper .trends .wrap-title a.more:hover {background: #900}
  .trends-news .item .data-time {background: #eee; color: #333}
  .trends-news .item .data-year {background: #900}
  .trends-news .item-con p, .new-products .item-text :is(.intro,.date) {color: #444 !important}
  .wrapper .trends-news .item-con a:not(:hover), .wrapper .new-products .item-text a:not(:hover),
  .trends-banner .rsTmb {color: #900 !important}
  .trends-news .item:hover, .trends-banner .rsThumb.rsNavSelected {background: #eee !important}
  .trends-banner :is(.rsThumbs, .rsThumb) {border-color: #ccc !important}
  .new-products .item {border-top: 3px solid #900; box-shadow: 1px 1px 3px #0002}
  .new-products .item:hover {box-shadow: 0 0 4px #999 !important}
  .footer .foot-top {background: #eee}
  .footer .foot-top :is(a,b,p,span) {color: #333 !important}
  .footer .foot-top :is(b,a:hover,a:hover span) {color: #900 !important}
  .footer .foot-top .weibo {border-color: #bbb}
  .footer .foot-top .weibo a .icon {background-color: #900 !important}

  /* 白色页头（知网检索、详情共用） */
  #gs_hdr:not(:has(#gs_hdr_hp_lgow)), html.ao3-cn body .ao3-nav {
    background: white !important; color: #900 !important; box-shadow: none !important;
    border: 0 !important; margin: 0 !important;
  }
  #gs_hdr:not(:has(#gs_hdr_hp_lgow)) :is(a,#gs_hdr_hpl .gs_lbl) {color: #900 !important}
  #gs_hdr #gs_hdr_lgo, .ao3-nav .ao3-brand {
    background: transparent !important; filter: none !important; color: #900 !important;
    text-indent: 0 !important; white-space: nowrap;
  }
  #gs_hdr #gs_hdr_lgo {width: max-content !important; font: 400 24px/60px var(--archive-title) !important}
  #gs_hdr #gs_hdr_lgo::before, .ao3-nav .ao3-brand::before {
    display: inline-block; background: var(--archive-mark) left center no-repeat;
    color: #900; vertical-align: middle; letter-spacing: -.025em;
  }
  #gs_hdr #gs_hdr_lgo::before {content: "Google Scholar"; padding-left: 42px; background-size: 36px auto}
  body .ao3-nav .ao3-brand {
    display: inline-flex !important; align-items: center; justify-content: flex-start;
    width: 126px !important; max-width: 100% !important; box-sizing: border-box;
    margin-left: 6px !important; padding: 0 !important; text-decoration: none !important;
    font-size: 0 !important; overflow: hidden !important;
  }
  .ao3-nav .ao3-brand::before {
    content: "中国知网"; font: 400 21px/42px var(--archive-title);
    padding-left: 34px; background-size: 30px auto;
  }
  .ao3-nav .ao3-brand > *, .ao3-nav .ao3-brand::after, .ao3-nav .ao3-logo-box > img,
  #gs_hdr_lgo img, #Recommendation .link-list > li.home:has(.trademark) {display: none !important}
  html.ao3-cn body .ao3-nav {
    position: relative !important; inset: auto !important; float: none !important; z-index: 80;
    width: 100% !important; max-width: none !important; min-width: 0 !important; min-height: 62px !important; height: auto !important;
    box-sizing: border-box; padding: 0 !important; overflow: visible !important;
  }
  body .ao3-nav:has(> #headerBox) {display: flex !important; align-items: center; justify-content: space-between}
  html.ao3-cn:has(.ao3-nav), html.ao3-cn body:has(.ao3-nav),
  html.ao3-cn body :is(#ModuleHeader:has(.ao3-nav),#ModuleHeader > :has(.ao3-nav),:has(> .ao3-nav),.ao3-nav), html.ao3-cn body .ao3-nav #headerBox {
    border-top: 0 !important; background: white !important; box-shadow: none !important;
  }
  html.ao3-cn:has(.ao3-nav)::before, html.ao3-cn body:has(.ao3-nav)::before,
  html.ao3-cn body :is(#ModuleHeader:has(.ao3-nav),#ModuleHeader > :has(.ao3-nav),:has(> .ao3-nav),.ao3-nav)::before,
  html.ao3-cn body .ao3-nav #headerBox::before {content: none !important}
  html.ao3-cn body .ao3-nav::after {
    content: "" !important; display: block !important; clear: both !important; position: static !important;
    height: 0 !important; border: 0 !important; background: none !important;
  }
  html.ao3-cn:has(#ModuleHeader .ao3-nav), html.ao3-cn body:has(#ModuleHeader .ao3-nav),
  html.ao3-cn body :is(.rootw:has(#ModuleHeader),.module-main:has(#ModuleSearch)),
  html.ao3-cn body :has(> .ao3-nav),
  html.ao3-cn body #ModuleHeader:has(.ao3-nav),
  html.ao3-cn body #ModuleHeader > :has(.ao3-nav),
  html.ao3-cn body #ModuleSearch:has(.ao3-result-nav) {
    width: 100% !important; min-width: 0 !important; max-width: none !important; margin-inline: 0 !important; padding-inline: 0 !important;
  }
  html.ao3-cn body :is(#ModuleHeader:has(.ao3-nav),#ModuleHeader > :has(.ao3-nav)) {
    margin-block: 0 !important; padding-block: 0 !important; height: auto !important; min-height: 0 !important;
    position: relative !important; inset: auto !important; border: 0 !important;
  }
  body .ao3-nav > :is(div,section,nav):only-child:has(.ao3-brand) {
    width: 100% !important; max-width: none !important; margin-inline: 0 !important; padding-inline: 0 !important;
    overflow: visible !important; box-sizing: border-box;
  }
  html.ao3-cn body .nxgpheader.ao3-nav {
    display: flex !important; align-items: center; flex-wrap: wrap; justify-content: flex-start; gap: 0;
  }
  html.ao3-cn body .nxgpheader.ao3-nav > :is(.ao3-brand,.left,.nxgphome-l,.nxgphome,.right) {
    position: relative !important; inset: auto !important; transform: none !important; float: none !important;
    flex: 0 0 auto; margin-block: 0 !important;
  }
  html.ao3-cn body .nxgpheader.ao3-nav > .right {
    display: flex !important; align-items: center; flex: 0 0 auto; width: auto !important;
    min-width: 0 !important; height: 62px !important; float: none !important; margin-left: auto !important;
  }
  html.ao3-cn body .nxgpheader.ao3-nav > .nxgphome-l {width: 86px !important; padding: 0 !important; margin-inline: 0 !important}
  html.ao3-cn body .nxgpheader.ao3-nav > .nxgphome {
    display: flex !important; align-items: center; width: auto !important; height: 62px !important;
    margin: 0 !important; padding: 0 !important; background: none !important;
  }
  html.ao3-cn body .nxgpheader.ao3-nav .nxgphome > .nxgphome-r {
    position: relative !important; inset: auto !important; float: none !important;
    width: clamp(96px,8.3vw,140px) !important; margin: 0 !important;
  }
  body .nxgpheader.ao3-nav > .right > #headerBox {flex: 0 0 auto; margin-left: auto !important}
  body .ao3-nav .ao3-logo-box {
    width: 132px !important; flex: 0 0 132px !important; margin-inline: 0 !important;
    padding-inline: 0 !important; box-sizing: border-box !important; background-image: none !important;
  }
  .ao3-nav .ao3-logo-box::before, .ao3-nav .ao3-logo-box::after {background-image: none !important}
  .ao3-nav :is(a,button,li) {border-color: #aaa !important}
  .ao3-nav :is(a,button):not(:hover,:where(.ao3-menu *,.ao3-utility *,.ao3-notifications *)),
  .ao3-nav #headerBox :is(a,button):not(:hover,:where(.ao3-menu *,.ao3-utility *,.ao3-notifications *)) {color: #900 !important}
  html.ao3-cn .ao3-nav .ao3-top-item {flex: 0 0 auto; margin-inline: 0 !important; box-sizing: border-box !important; height: 62px !important}
  html.ao3-cn .ao3-nav :has(> .ao3-top-item) {column-gap: 0 !important}
  html.ao3-cn .ao3-nav :is(.ao3-top-links,ul:has(> li.ao3-top-item)) {
    display: flex !important; align-items: center; flex-wrap: nowrap !important;
    width: auto !important; padding-inline: 0 !important; margin-inline: 0 !important;
  }
  html.ao3-cn .ao3-nav .ao3-top-item > :is(a,span):not(.ao3-menu) {
    color: #900 !important; background: transparent !important; -webkit-text-fill-color: currentColor !important;
  }
  html.ao3-cn .ao3-nav .ao3-top-item > .nxgp-title {
    display: flex !important; align-items: center; justify-content: center; text-align: center;
    box-sizing: border-box; width: 100% !important; height: 100% !important; margin: 0 !important; padding: 0 !important;
  }
  html.ao3-cn .ao3-nav .ao3-current {
    background: #eee !important; color: #900 !important; box-shadow: inset 0 -3px #900 !important;
  }
  html.ao3-cn .ao3-nav .ao3-current > :is(a,span) {color: #900 !important; background: transparent !important}
  html.ao3-cn body .ao3-nav .ao3-top-item > :is(a,span)::after,
  html.ao3-cn body .ao3-nav .ao3-top-item::after {content: none !important; display: none !important}
  html.ao3-cn body .ao3-nav .ao3-top-item > :is(i,em,svg,.icon-cate,[class*="arrow" i]),
  html.ao3-cn body .ao3-nav .ao3-top-item > :is(a,span) :is(i,em,svg,.icon-cate,[class*="arrow" i]) {display: none !important}
  html.ao3-cn .ao3-nav :is(.ao3-top-item,.ao3-trigger):is(:hover,:focus-within) {
    background: #ddd !important; color: #111 !important; box-shadow: none !important;
  }
  html.ao3-cn .ao3-nav :is(.ao3-top-item,.ao3-trigger):is(:hover,:focus-within) > :not(.ao3-menu,.ao3-utility,.ao3-notifications),
  html.ao3-cn .ao3-nav :is(.ao3-top-item,.ao3-trigger):is(:hover,:focus-within) > :not(.ao3-menu,.ao3-utility,.ao3-notifications) :is(a,button,span) {
    background: transparent !important; color: #111 !important; -webkit-text-fill-color: #111 !important;
  }
  body .ao3-nav #headerBox {min-width: max-content; overflow: visible !important}
  html.ao3-cn body .ao3-nav :is(#headerBox,#headerBox > div,#ecpHideUnit),
  html.ao3-cn body .ao3-nav :is([class*="login" i],[class*="account" i],div:has(#ecpHideUnit),div:has(> .ao3-signin)):not(.ao3-signin,button,a) {
    background-color: white !important;
  }
  html.ao3-cn body #headerBox .ao3-signin, html.ao3-cn body .ao3-signin.ao3-signin, .ao3-nav :is(a,button)[class*="login" i] {
    background: linear-gradient(#fff,#ddd) !important; border: 1px solid #aaa !important;
    border-radius: 3px !important; color: #900 !important; box-shadow: 0 1px 1px #0002 !important;
  }
  html.ao3-cn body .ao3-signin.ao3-signin :is(a,span) {color: inherit !important; border: 0 !important; background: none !important}
  html.ao3-cn body #headerBox .ao3-signin:is(:hover,:focus-visible),
  html.ao3-cn body .ao3-signin.ao3-signin:is(:hover,:focus-visible) {background: #900 !important; color: white !important; border-color: #700 !important}
  .ao3-paper-header {background: white !important}
  .ao3-paper-header:has(> .ao3-paper-brand) {display: flex; align-items: center; justify-content: space-between; min-height: 50px}
  body .ao3-paper-brand {
    padding-left: 44px; background: var(--archive-mark) left center/40px auto no-repeat;
    font: 24px/48px var(--archive-title) !important; color: #900 !important; text-decoration: none !important;
  }
  body .ao3-paper-brand + #headerBox {margin-right: 1em}

  /* 红色导航与检索框 */
  #gs_ab.ao3-bar, body :is(.ao3-cn-search,.ao3-page-nav), body.ao3-detail .ao3-node-bar {
    position: relative !important; inset: auto !important; float: none !important; clear: both; z-index: 55;
    display: flex !important; align-items: center; flex-wrap: wrap; gap: 0 !important; box-sizing: border-box;
    width: 100% !important; max-width: none !important; min-width: 0 !important;
    font: 14px/1.286 var(--archive-body) !important; color: white !important; padding: 0 .65em 0 2em !important;
    min-height: 30px !important; height: auto !important; margin: 0 !important; overflow: visible !important; border: 0 !important;
    background: var(--archive-bar) !important; box-shadow: inset 0 -6px 10px #0005,inset 0 -1px #300 !important;
  }
  body .ao3-page-nav {margin-bottom: 1.6em !important}
  html.ao3-cn body :has(> nav.ao3-result-nav) {
    width: 100% !important; min-width: 0 !important; max-width: none !important; margin-inline: 0 !important; padding-inline: 0 !important;
    height: auto !important; min-height: 0 !important;
  }
  body .ao3-result-nav {align-items: center !important}
  body.ao3-detail .ao3-node-bar {padding-left: 2.75em !important}
  body.ao3-detail .ao3-node-bar :not(:where(.ao3-native-search,.ao3-native-search *)) {
    color: white !important; font: inherit !important; text-align: left !important;
    background: transparent !important; padding: 0 !important; margin: 0 !important; height: auto !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links {
    display: flex !important; flex-wrap: wrap; align-self: stretch; align-items: stretch; position: static !important; float: none !important;
    padding: 0 !important; margin: 0 !important; width: auto !important; height: auto !important;
    background: none !important; list-style: none !important; overflow: visible !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links > li {
    position: relative !important; display: flex !important; align-items: stretch; float: none !important;
    width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important;
    border: 0 !important; background: none !important; overflow: visible !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links > li > :is(a,button), body .ao3-page-nav > a {
    position: static !important; display: flex !important; align-items: center; align-self: stretch;
    background: transparent !important; color: white !important; font: 14px/18px var(--archive-body) !important;
    border: 0 !important; padding: 0 .75em !important; min-height: 30px !important;
    width: auto !important; height: auto !important; margin: 0 !important; text-decoration: none !important;
    cursor: pointer; box-shadow: none !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links .gs_lbl {font: inherit !important; color: inherit !important; padding: 0 !important}
  #gs_ab.ao3-bar .ao3-nav-links > li:is(:hover,:focus-within) > :is(a,button),
  body .ao3-page-nav a:is(:hover,:focus-visible,[aria-current]) {background: #ddd !important; color: #111 !important}
  #gs_ab.ao3-bar :is(#gs_ab_md,.gs_ico) {display: none !important}
  :is(#gs_ab.ao3-bar,#gs_hdr:has(#gs_hdr_hp_lgow)) #gs_hdr_frm, body .ao3-native-search {
    display: flex !important; align-items: center; justify-content: flex-end;
    position: relative !important; margin: 0 0 0 auto !important; height: auto !important; gap: 10px;
  }
  :is(#gs_ab.ao3-bar,#gs_hdr:has(#gs_hdr_hp_lgow)) #gs_hdr_frm {
    padding: 0 !important; background: none !important; border: 0 !important;
  }
  #gs_ab.ao3-bar #gs_hdr_frm {width: min(100%,260px) !important}
  #gs_hdr:has(#gs_hdr_hp_lgow) #gs_hdr_frm {width: min(100%,600px) !important; margin-inline: auto !important}
  :is(#gs_ab,#gs_hdr) #gs_hdr_frm > :has(#gs_hdr_tsi), :is(#gs_ab,#gs_hdr) #gs_hdr_sb :is(.gs_hdr_sb_ctn,.gs_hdr_sb_ctrl) {
    min-width: 0 !important; height: auto !important; margin: 0 !important; padding: 0 !important;
    background: none !important; border: 0 !important; box-shadow: none !important;
  }
  :is(#gs_ab,#gs_hdr) #gs_hdr_frm > :has(#gs_hdr_tsi) {
    display: flex !important; align-items: center; flex: 1; gap: 0; width: 100% !important;
  }
  #gs_hdr:has(#gs_hdr_hp_lgow) #gs_hdr_frm > #gs_hdr_sb {display: block !important}
  :is(#gs_ab,#gs_hdr) #gs_hdr_sb .gs_hdr_sb_ctn {
    display: flex !important; flex-flow: row nowrap !important; align-items: center; gap: 10px;
    position: relative !important; inset: auto !important; flex: 1; float: none !important; width: auto !important;
    border-radius: 0 !important; overflow: visible !important;
  }
  :is(#gs_ab,#gs_hdr) #gs_hdr_sb .gs_hdr_sb_ctrl {
    display: flex !important; align-items: center; position: static !important; inset: auto !important;
    flex: none; float: none !important; width: auto !important;
  }
  :is(#gs_ab,#gs_hdr) #gs_hdr_frm #gs_hdr_tsi, body .ao3-native-search .ao3-query {
    font: 14px/23px var(--archive-body) !important; background: linear-gradient(#fff,#e6e6e6) !important;
    color: #222 !important; height: 23px !important; padding: 0 12px !important;
    border: 0 !important; border-radius: 2em !important; box-sizing: border-box; box-shadow: none !important;
  }
  :is(#gs_ab,#gs_hdr) #gs_hdr_frm #gs_hdr_tsi {
    display: block !important; flex: 1 !important; width: auto !important; min-width: 0 !important;
    min-height: 23px !important; max-height: 23px !important; resize: none !important;
    white-space: nowrap !important; overflow: hidden !important;
  }
  body .ao3-native-search .ao3-query {width: 185px !important}
  :is(#gs_ab,#gs_hdr) #gs_hdr_frm #gs_hdr_tsb, body .ao3-native-search :is(.ao3-search-submit,.ao3-search-action) {
    height: 25px !important; line-height: 23px !important;
    background: linear-gradient(white,#ddd) !important; color: #333 !important;
    border: 1px solid #aaa !important; border-radius: 3px !important; cursor: pointer;
    box-sizing: border-box; white-space: nowrap; position: static !important; transform: none !important;
    float: none !important; margin: 0 !important;
  }
  :is(#gs_ab,#gs_hdr) #gs_hdr_frm #gs_hdr_tsb {
    display: inline-flex !important; align-items: center; justify-content: center; width: 65px !important;
    flex: none; font-size: 0 !important; padding: 0 !important; text-indent: 0 !important;
  }
  :is(#gs_ab,#gs_hdr) #gs_hdr_tsb > *, body .ao3-icon-submit > *, body .ao3-search-submit > :is(i,svg) {display: none !important}
  :is(#gs_ab,#gs_hdr) #gs_hdr_tsb::after {content: "Search"; font: 14px/22px var(--archive-body); color: #333}
  body .ao3-icon-submit::after {content: "搜索" !important; display: inline !important; position: static !important; font: 14px/23px var(--archive-body) !important; color: #333 !important}
  body .ao3-native-search :is(.ao3-search-submit,.ao3-search-action) {font: 14px/23px var(--archive-body) !important; padding: 0 10px !important; width: auto !important; min-width: 0 !important}
  body .ao3-native-search .ao3-search-submit {min-width: 65px !important; text-indent: 0 !important; opacity: 1 !important}
  body .ao3-native-search .ao3-icon-submit {font-size: 0 !important}
  body .ao3-native-search a:has(> .ai-btn) {
    display: inline-flex !important; align-items: center !important; justify-content: center !important;
    position: static !important; transform: none !important; float: none !important;
    box-sizing: border-box !important; width: auto !important; min-width: 0 !important;
    height: 25px !important; min-height: 25px !important; margin: 0 !important; padding: 0 10px !important;
    border: 1px solid #aaa !important; border-radius: 3px !important;
    background: linear-gradient(white,#ddd) !important; box-shadow: 0 1px 1px #0002 !important;
    color: #333 !important; -webkit-text-fill-color: #333 !important;
    font: 14px/23px var(--archive-body) !important;
    text-decoration: none !important; vertical-align: middle !important;
  }
  body .ao3-native-search a:has(> .ai-btn) .ai-btn {
    display: inline-flex !important; align-items: center !important; justify-content: center !important;
    width: auto !important; min-width: 0 !important; height: 23px !important; min-height: 0 !important;
    margin: 0 !important; padding: 0 !important; border: 0 !important; background: transparent !important;
    box-shadow: none !important; color: #333 !important; -webkit-text-fill-color: #333 !important;
    font: 14px/23px var(--archive-body) !important;
  }
  body .ao3-native-search a:has(> .ai-btn) .ai-btn::before {content: none !important; display: none !important}
  body .ao3-native-search a:has(> .ai-btn) .ai-btn::after {
    content: "问AI" !important; display: inline !important; position: static !important;
    width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important;
    background: transparent !important; color: #333 !important; -webkit-text-fill-color: #333 !important;
    font: inherit !important; line-height: inherit !important; white-space: nowrap !important;
  }
  body .ao3-native-search a:has(> .ai-btn):is(:hover,:focus-visible) {
    background: #ccc !important; color: #111 !important; -webkit-text-fill-color: #111 !important;
    box-shadow: inset 1px 1px 4px #777 !important;
  }
  body .ao3-native-search {order: 1; flex: 0 1 auto; flex-wrap: wrap}
  body .ao3-result-nav > .search-box.ao3-native-search {
    width: auto !important; max-width: 100% !important; flex: 0 1 auto !important;
    min-width: 0 !important; height: auto !important; margin: 0 0 0 auto !important;
    justify-content: flex-end;
  }
  body .ao3-result-nav .ao3-native-search :is(.content,.search-main,div:has(> .ao3-search-action)) {
    display: flex !important; flex-flow: row wrap !important; align-items: center; justify-content: flex-end; gap: 10px;
    width: auto !important; min-width: 0 !important; max-width: none !important;
    height: auto !important; min-height: 0 !important; float: none !important; margin: 0 !important; padding: 0 !important;
  }
  body .ao3-native-search:not(.ao3-cn-search), body .ao3-native-search :is(.search-box-wrap,.search-main,.search-box) {
    position: relative !important; inset: auto !important; transform: none !important; float: none !important;
    width: auto !important; min-width: 0 !important; max-width: 100%; height: auto !important; min-height: 0 !important;
    padding: 0 !important; background: transparent !important; box-shadow: none !important; border: 0 !important; margin-block: 0 !important;
  }
  body .ao3-native-search :is(.search-box,.ao3-search-line) {
    display: flex !important; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 10px;
    margin: 0 !important; padding: 0 !important; position: relative !important; inset: auto !important;
    width: auto !important; height: auto !important; min-width: 0 !important; min-height: 0 !important;
    background: none !important; color: #222 !important;
  }
  body .ao3-native-search .input-box.ao3-search-line > * {order: 3}
  body .ao3-native-search .input-box.ao3-search-line > .sort.reopt {order: 0; flex: none; width: max-content !important; min-width: 0 !important}
  body .ao3-native-search .input-box.ao3-search-line > .ao3-query {order: 1; padding-right: 24px !important}
  body .ao3-native-search .input-box.ao3-search-line > .btn-clear {
    order: 2; position: static !important; inset: auto !important; transform: none !important;
    flex: none; width: 22px !important; margin: 0 0 0 -32px !important; z-index: 1; opacity: 0;
  }
  body .ao3-search-line:is(:hover,:focus-within) > .btn-clear {opacity: 1}
  body .ao3-native-search .input-box.ao3-search-line > a:not(.btn-cleartext) {
    height: 25px !important; margin: 0 !important; align-items: center; border: 0 !important; filter: var(--ao3-red) !important;
  }
  body .ao3-native-search :is(.ao3-query-wrap,.search-input:has(.ao3-query),.input-box:has(.ao3-query)) {
    margin: 0 !important; padding: 0 !important; background: none !important; box-shadow: none !important; border: 0 !important;
  }
  body .ao3-native-search .ao3-query-wrap {position: relative !important; width: 185px !important; height: 23px !important}
  body .ao3-native-search :is(.search-input,.input-box):has(.ao3-query):not(.ao3-query-wrap) {
    display: inline-flex !important; align-items: center; width: auto !important; height: auto !important; min-width: 0 !important;
  }
  body .ao3-query-wrap:has([class*="clear" i],[title*="清空"]) .ao3-query {padding-right: 28px !important}
  body .ao3-query-wrap :is([class*="clear" i],[title*="清空"]) {position: absolute !important; right: 4px !important; top: 50% !important; transform: translateY(-50%); margin: 0 !important}
  body .ao3-native-search .ao3-search-choice {
    position: relative !important; display: inline-flex !important; align-items: center; height: 40px !important;
    width: auto !important; min-height: 0 !important; padding: 0 .55em !important; margin: 0 !important;
    color: white !important; background: none !important; border: 0 !important; box-shadow: none !important;
  }
  body .ao3-search-choice > :not(.ao3-search-menu) {
    color: inherit !important; background: none !important; position: static !important; width: auto !important; min-width: 0 !important;
    height: auto !important; margin: 0 !important; padding: 0 !important; line-height: 1.286 !important; border: 0 !important; box-shadow: none !important;
  }
  body .ao3-native-search .ao3-search-choice > :not(.ao3-search-menu) :is(a,span,button) {color: inherit !important}
  body .ao3-native-search .ao3-search-choice:not(.ao3-search-picked):is(:hover,:focus-visible,:has(:focus-visible)) {background: #ddd !important; color: #111 !important}

  /* 检索结果分类栏与搜索表单分离。 */
  body .ao3-categories {
    position: relative; z-index: 40; overflow: visible !important;
    width: 100% !important; background: transparent !important; color: #333 !important;
    border: 0 !important; outline: 0 !important; box-shadow: none !important;
  }
  body .ao3-categories :is(ul,li,dt,dd,div,span,a,em,b,strong):not(.ao3-menu,.ao3-menu *) {
    background: transparent !important; color: inherit !important; text-shadow: none !important;
    border-color: transparent !important; border-image: none !important; box-shadow: none !important;
    font-size: 14px !important; line-height: 1.286 !important;
  }
  body .ao3-categories .ao3-category-list > :is(li,div,dd,a):not(.is-bottom-list):is(:hover,:focus-within),
  body .ao3-categories .ao3-category-list > :is(li,div,dd,a):not(.is-bottom-list):is(.cur,.selected,.on,.active) {
    background-color: #ddd !important; color: #111 !important; border-radius: 0 !important;
  }
  .ao3-categories :is(li,a,dt,dd,div)::before, .ao3-categories :is(li,a,dt,dd,div)::after {
    border-inline-color: transparent !important; background: transparent !important;
  }
  .ao3-categories .ao3-divider {visibility: hidden !important}
  body .ao3-category-list {
    display: flex !important; align-items: stretch !important; justify-content: flex-start !important; flex-wrap: wrap;
    width: auto !important; min-width: 0 !important; max-width: 100%; float: none !important;
    height: auto !important; min-height: 0 !important; position: static !important;
    margin: 0 !important; padding: 0 !important; list-style: none !important;
  }
  body .ao3-categories :is(div,section):has(.ao3-category-list) {
    width: auto !important; max-width: 100% !important; height: auto !important; min-height: 0 !important;
    position: relative !important; inset: auto !important; margin: 0 !important; padding: 0 !important;
  }
  body .top-doctype.ao3-categories {
    display: grid !important; grid-template-columns: repeat(11,minmax(0,1fr)); grid-template-rows: auto auto;
    align-items: start !important; align-content: start !important; column-gap: 0 !important; row-gap: 0 !important;
    width: 100% !important; height: auto !important; min-width: 0 !important; min-height: 0 !important;
    padding: 0 !important; margin: 0 !important;
  }
  body .top-doctype.ao3-categories > .content {
    display: grid !important; grid-column: 1 / -1; grid-row: 1 / -1;
    grid-template-columns: subgrid; grid-template-rows: subgrid; gap: 0 !important;
  }
  body .top-doctype .doctype-menus.ao3-category-list {
    display: grid !important; grid-column: 1 / -1; grid-row: 1 / -1;
    grid-template-columns: subgrid; grid-template-rows: subgrid; gap: 0 !important;
  }
  body .top-doctype .doctype-menus.ao3-category-list::before {content: ""; display: block; grid-column: 1 / 3; grid-row: 1}
  body .top-doctype .doctype-menus.ao3-category-list::after {content: none !important}
  body .top-doctype.ao3-categories .all-box {
    display: grid !important; grid-column: 1 / 3; grid-row: 1; grid-template-columns: subgrid; z-index: 1;
    width: auto !important; height: auto !important;
    min-width: 0 !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important;
  }
  body .top-doctype.ao3-categories .all-box > a.all {
    grid-column: 1; grid-row: 1; width: 100% !important; box-sizing: border-box !important;
  }
  body .top-doctype.ao3-categories .all-box > .switch-ChEn {
    display: flex !important; flex-direction: column !important; align-items: center !important;
    grid-column: 2; grid-row: 1; width: 100% !important;
  }
  body .top-doctype.ao3-categories #more {
    display: none !important;
  }
  body .top-doctype.ao3-categories .is-bottom-list {
    display: grid !important; grid-column: 2 / -1; grid-row: 2;
    grid-template-columns: repeat(10,minmax(0,1fr)); gap: 0 !important;
    align-items: stretch !important; align-content: start !important;
    width: 100% !important; min-width: 0 !important; height: auto !important;
    margin: 0 !important; padding: 0 !important; list-style: none !important;
  }
  body .ao3-result-categories :is(.content,.ao3-category-list) {
    border: 0 !important; outline: 0 !important; box-shadow: none !important;
  }
  body .top-doctype.ao3-categories .is-bottom-list > li.is-bottom:is(.is-hide,.ao3-category-duplicate) {display: none !important}
  body .top-doctype.ao3-categories .all-box :is(div,ul,li,a,span):not(.ao3-menu,.ao3-menu *),
  body .top-doctype .doctype-menus.ao3-category-list > li :is(a,span,em,p,b):not(.ao3-menu *) {
    height: auto !important; min-height: 0 !important; line-height: 1.286 !important;
    margin-block: 0 !important; padding-block: 0 !important;
    background: transparent !important; color: inherit !important; border-radius: 0 !important;
  }
  body .ao3-result-categories .is-bottom-list > li.is-bottom > a {
    display: flex !important; flex-direction: column !important; align-items: center !important;
    position: static !important; float: none !important; width: auto !important; height: auto !important;
    min-height: 0 !important; overflow: visible !important; padding: 0 !important;
  }
  body .ao3-result-categories .is-bottom-list > li.is-bottom > a > em {
    display: block !important; position: static !important; float: none !important;
    width: auto !important; height: auto !important; min-height: 0 !important;
    margin: 0 !important; padding: 0 !important; line-height: 1.286 !important;
    visibility: visible !important; opacity: 1 !important; overflow: visible !important;
  }
  html.ao3-cn-results body .ao3-categories :is(.ao3-category-list,.all-box) a > em:empty::before {content: "0" !important}
  body .ao3-result-categories .ao3-category-list > :is(li,div,dd,a) {
    align-self: flex-start !important; justify-content: flex-start !important; padding: .15em .6em !important;
  }
  body .ao3-result-categories .doctype-menus.ao3-category-list > li,
  body .ao3-result-categories .is-bottom-list.ao3-category-list > li {
    width: 100% !important; box-sizing: border-box !important; align-self: stretch !important;
  }
  body .ao3-categories :is([class*="swiper-button" i],[class*="slick-arrow" i],[class*="slide-arrow" i],[class*="prev" i],[class*="next" i]) {
    display: none !important;
  }
  body .ao3-categories .btn-wrap {display: none !important}
  body .ao3-category-list > :is(li,div,dd,a),
  body .top-doctype.ao3-categories .all-box > :is(a,div,ul,span):not(.is-bottom-list) {
    display: flex !important; flex-direction: column; align-items: center; align-self: stretch !important; justify-content: flex-start !important;
    flex: none !important; width: auto !important; min-width: 0 !important; height: auto !important; min-height: 0 !important;
    position: relative !important; inset: auto !important; float: none !important;
    margin: 0 !important; padding: .4em .75em !important; white-space: nowrap;
  }
  body .ao3-category-list > :is(li,div,dd) > :is(a,span):not(.ao3-menu) {position: static !important; float: none !important; width: auto !important; height: auto !important; padding-inline: 0 !important}
  @media (max-width: 760px) {
    body .top-doctype.ao3-categories {grid-template-columns: repeat(5,minmax(0,1fr)) !important; grid-template-rows: auto auto}
    body .top-doctype.ao3-categories .all-box > a.all {grid-column: 1; grid-row: 1}
    body .top-doctype.ao3-categories .all-box > .switch-ChEn {grid-column: 2; grid-row: 1}
    body .top-doctype .doctype-menus.ao3-category-list {
      display: grid !important; grid-column: 1 / -1; grid-row: 2;
      grid-template-columns: subgrid; grid-template-rows: auto;
    }
    body .top-doctype .doctype-menus.ao3-category-list::before {content: none}
    body .top-doctype.ao3-categories .is-bottom-list {
      grid-column: 1 / -1; grid-row: 3; grid-template-columns: repeat(5,minmax(0,1fr)) !important;
    }
    body .ao3-result-categories .doctype-menus.ao3-category-list > li,
    body .ao3-result-categories .is-bottom-list.ao3-category-list > li {width: auto !important}
  }

  /* 知网下拉菜单共用尺寸、字体、灰底与行距。 */
  html.ao3-cn body :is(.ao3-trigger,.ao3-utility-trigger), #Recommendation .link-list > li {position: relative !important; overflow: visible !important}
  html.ao3-cn body :is(.ao3-menu,.ao3-search-menu,.ao3-utility,.ao3-notifications), #Recommendation .dropdown-content {
    width: var(--archive-menu-width) !important; height: auto !important; box-sizing: border-box !important;
    margin: 0 !important; padding: .25em 0 !important; border: 0 !important; border-radius: 0 !important;
    background: linear-gradient(#ddd,#ccc) #ddd !important; box-shadow: 1px 1px 3px -1px #444 !important;
    color: #111 !important; font: var(--archive-menu-font) !important; text-align: left !important;
    opacity: 1 !important; white-space: normal !important; overflow-x: hidden !important;
  }
  html.ao3-cn body .ao3-trigger > .ao3-menu {
    display: none !important; position: absolute !important; inset: 100% auto auto 0 !important;
    z-index: 55 !important; visibility: visible !important; max-height: none !important; transform: none !important;
  }
  html.ao3-cn body .ao3-trigger:is(:hover,:focus-within) > .ao3-menu {display: block !important}
  html.ao3-cn body .ao3-trigger > .ao3-menu.ao3-end {left: auto !important; right: 0 !important}
  body .ao3-native-search .ao3-search-menu {display: none !important; position: absolute !important; inset: 100% auto auto 0 !important; margin: 0 !important; transform: none !important; z-index: 60; max-height: 70vh; overflow-y: auto}
  body .ao3-native-search .ao3-search-choice:not(.ao3-search-picked):is(:hover,:focus-visible,:has(:focus-visible)) .ao3-search-menu {display: block !important; visibility: visible !important}
  html.ao3-cn body :is(.ao3-utility,.ao3-notifications) {
    position: absolute !important; inset: 100% 0 auto auto !important; z-index: 10000 !important;
    transform: none !important; translate: none !important; animation: none !important; transition: none !important;
    max-height: 70vh !important; overflow-y: auto !important;
  }
  html.ao3-cn body :is(.ao3-menu,.ao3-search-menu) :is(div,ul,dl,dd,p,li,a,span,em),
  html.ao3-cn body :is(.ao3-utility,.ao3-notifications) *,
  #Recommendation .dropdown-content :is(a,span,em,h6,dt) {
    background: transparent !important; color: #111 !important; font: var(--archive-menu-font) !important;
    text-align: left !important; white-space: normal !important; border-color: #bbb !important;
  }
  html.ao3-cn body :is(.ao3-menu,.ao3-utility) :is(div,ul,dl,dd,p,li,a,span),
  html.ao3-cn body .ao3-notifications :is(div,ul,section,p,h3,h4,h5) {
    position: static !important; float: none !important; width: auto !important; height: auto !important;
    min-height: 0 !important; text-indent: 0 !important; transform: none !important; box-shadow: none !important;
  }
  html.ao3-cn body :is(.ao3-menu,.ao3-search-menu,.ao3-utility) :is(li,dd),
  #Recommendation .dropdown-arrow-r > .dropdown-content li {
    display: block !important; float: none !important; width: auto !important;
    height: auto !important; margin: 0 .25em !important; padding: 0 !important;
  }
  html.ao3-cn body :is(.ao3-menu,.ao3-utility) a,
  #Recommendation .dropdown .dropdown-content a, #Recommendation .dropdown-arrow-r .dropdown-content a {
    display: block !important; float: none !important; padding: .65em .5em !important; width: auto !important; height: auto !important;
  }
  html.ao3-cn body .ao3-search-menu :is(li,dd) {padding: .65em .5em !important}
  html.ao3-cn body :is(.ao3-menu,.ao3-search-menu,.ao3-utility) :is(li,dd):not(:last-child),
  html.ao3-cn body .ao3-menu > a:not(:last-child),
  #Recommendation .dropdown-arrow-r .dropdown-content li:not(:last-child) {border-bottom: 1px solid #888 !important}
  html.ao3-cn body .ao3-menu > a {margin: 0 .25em !important}
  html.ao3-cn body :is(.ao3-menu,.ao3-utility) a:hover,
  html.ao3-cn body .ao3-search-menu :is(li,dd):hover, #Recommendation .dropdown-content a:hover {background: #eee !important; color: #111 !important}
  html.ao3-cn body .ao3-utility :is(ul,dl,div,p) {display: block !important; margin: 0 !important; padding: 0 !important}
  html.ao3-cn body .ao3-utility :is(h3,h4,h5,strong) {margin: 0 !important; padding: .5em !important}
  html.ao3-cn body .ao3-utility a + a {border-top: 1px solid #888 !important}
  html.ao3-cn body .ao3-utility-trigger > .ao3-recharge {display: none !important; columns: auto !important}
  html.ao3-cn body .ao3-utility-trigger:is(:hover,:focus-within) > .ao3-recharge {display: block !important}
  html.ao3-cn body .ao3-recharge :is(ul,dl,div,li,dd,span):has(a) {display: contents !important}
  html.ao3-cn body .ao3-recharge a {position: static !important; box-sizing: border-box !important; min-width: 0 !important; border: 0 !important}
  html.ao3-cn body .ao3-recharge a.ao3-recharge-next {border-top: 1px solid #888 !important}
  html.ao3-cn body .ao3-bell {
    anchor-name: --ao3-bell; position: relative !important; flex: 0 0 var(--bell-width) !important;
    width: var(--bell-width) !important; min-width: 0 !important; max-width: var(--bell-width) !important;
    box-sizing: border-box !important; overflow: visible !important; transition: none !important;
  }
  html.ao3-cn body .ao3-notifications {
    position-anchor: --ao3-bell; top: anchor(bottom,100%) !important; right: anchor(right,0px) !important;
    padding: .6em .75em !important;
  }
  html.ao3-cn body .ao3-notifications :is(div,ul,section,p,h3,h4,h5) {margin: 0 !important; padding: 0 !important}
  html.ao3-cn body .ao3-notifications .ao3-view-more {
    display: block !important; width: fit-content !important; text-align: right !important;
    margin: .5em 0 0 auto !important; padding: 0 !important; float: none !important;
  }
  html.ao3-cn :is(.ao3-notifications,.ao3-utility)::before, html.ao3-cn :is(.ao3-notifications,.ao3-utility)::after,
  html.ao3-cn body .ao3-utility :is(a,li)::after, html.ao3-cn body .ao3-utility a::before {content: none !important}

  /* 首页菜单保留原有栏目结构。 */
  #slideBanner.top-banner, #Recommendation .mask-bg, #Recommendation .dropdown-content-close,
  #Recommendation .dropdown-content-left :is(h5,p), #Recommendation .dropdown-content h6 span::after {display: none !important}
  #Recommendation :is(.head-main,.head-left,.head-right,.link-list) {height: 100% !important; padding-block: 0 !important; box-sizing: border-box}
  #Recommendation .link-list {margin-block: 0 !important}
  #Recommendation .link-list > li {margin: 0 !important; padding: 0 !important; height: 100% !important}
  #Recommendation .link-list > li > a {
    display: flex !important; align-items: center; height: 100% !important; padding: 0 .75em !important;
    margin: 0 !important; box-sizing: border-box; background-image: none !important;
  }
  #Recommendation .link-list > li:is(:hover,:focus-within,.active) > a {background: #ddd !important; color: #111 !important}
  #Recommendation .link-list > :is(.dropdown,.dropdown-arrow-l,.dropdown-arrow-r) > .dropdown-content {
    position: absolute !important; inset: 100% auto auto 0 !important; z-index: 60;
    min-width: 0 !important; max-height: 75vh; overflow-y: auto; transform: none !important;
  }
  #Recommendation .link-list > .dropdown-arrow-r > .dropdown-content {left: auto !important; right: 0 !important; columns: auto !important}
  #Recommendation .link-list > :is(.dropdown,.dropdown-arrow-l,.dropdown-arrow-r):is(:hover,:focus-within) > .dropdown-content {display: block !important}
  #Recommendation .dropdown-content :is(.dropdown-content-left,.con,.dropdown-content-list,.unit,.new-unit,dl,dd) {
    position: static !important; float: none !important; display: block !important; background: none !important;
    width: auto !important; min-width: 0 !important; max-width: none !important; height: auto !important;
    white-space: normal !important; margin: 0 !important; padding: 0 !important; text-align: left !important;
  }
  #Recommendation .dropdown-content :is(h6,dt) {
    display: block !important; padding: .65em .5em !important; margin: 0 .25em !important; height: auto !important;
  }
  #Recommendation .dropdown .dropdown-content a {margin: 0 .25em !important}
  #Recommendation .dropdown .dropdown-content a, #Recommendation .dropdown-content h6 {border-bottom: 1px solid #888 !important}
  #Recommendation .dropdown-content :is(dt,h6) {font-weight: bold !important; text-indent: 0 !important}
  #Recommendation .dropdown-content h6 {background: #bbb !important}
  #Recommendation .head-right .dropdown-arrow-r a::after,
  #Recommendation .dropdown-arrow-r > .dropdown-content::before, #Recommendation .dropdown-arrow-r > .dropdown-content::after,
  #Recommendation .dropdown-arrow-r::before, #Recommendation .dropdown-arrow-r::after {content: none !important}

  /* 检索工具栏 */
  .ao3-tools, body .ao3-main :is(.result-filters,.sort-list-box,.toolbar) {
    background: linear-gradient(#fafafa,#eee) !important; color: #333 !important; box-shadow: none !important;
  }
  .ao3-tools :is(a,span,li,button,div):not(.active,.cur,.on) {color: #333 !important}
  .ao3-tools :is(.active,.cur,.on), body .ao3-main .sort-list-box :is(.active,.cur,.on) {background-color: #900 !important; color: white !important}
  body .toolbar .toolbar-col:has(> :is(#sortList,.sort-list-box)) {
    display: flex !important; flex-wrap: wrap !important; align-items: center !important; gap: .5em;
    box-sizing: border-box; width: 100% !important; height: auto !important; min-height: 38px !important;
    overflow: visible !important;
  }
  body .toolbar .toolbar-col:has(> :where(#sortList,.sort-list-box)) > :is(.checkcount,#batchOpsBox,#sortList,.sort-list-box,.statistic,#DivDisplayMode) {
    display: flex !important; align-items: center; flex: none !important; position: relative !important;
    inset: auto !important; float: none !important; width: auto !important; height: auto !important; margin: 0 !important;
  }
  body .toolbar .toolbar-col > :is(#sortList,.sort-list-box) {
    order: 1; margin-left: auto !important; gap: .4em; padding: 0 !important;
    border: 0 !important; background: transparent !important;
  }
  body .toolbar .toolbar-col #orderList {display: flex !important; align-items: center; width: auto !important; margin: 0 !important; padding: 0 !important}
  body .toolbar .toolbar-col > .statistic {order: 2}
  body .toolbar .toolbar-col > #DivDisplayMode {order: 3}

  /* 筛选栏目：统一标题、折叠箭头和选项样式。 */
  .ao3-columns .ao3-filters .ao3-filter-title, #gs_bdy_sb #gs_bdy_sb_in button.ao3-expander {
    display: flex !important; align-items: center !important; justify-content: flex-start; flex-wrap: nowrap !important;
    position: relative !important; gap: .35em; box-sizing: border-box; width: 100% !important;
    margin: 0 !important; padding: .25em 0 !important; text-indent: 0 !important;
    height: auto !important; min-height: 1.786em; color: #222 !important; font: 400 14px/1.286 var(--archive-body) !important;
    border: 0 !important; border-bottom: 1px solid #f3efec !important; background: none !important; box-shadow: none !important;
  }
  #gs_bdy_sb_in button.ao3-expander {cursor: pointer; border-radius: 0 !important}
  .ao3-filters .ao3-filter-title::before, #gs_bdy_sb_in button.ao3-expander::before {
    content: "" !important; flex: none; width: .72em; height: .72em; position: static !important;
    background: #222 !important; clip-path: polygon(25% 0,100% 50%,25% 100%); pointer-events: none;
  }
  .ao3-filters .ao3-filter-title.ao3-open::before,
  #gs_bdy_sb_in button.ao3-expander[aria-expanded=true]::before {clip-path: polygon(0 25%,100% 25%,50% 100%)}
  .ao3-filters .ao3-filter-title > :not(.ao3-group-arrow), .ao3-filters .ao3-group-sort :is(i,em,span,svg) {
    position: static !important; inset: auto !important; float: none !important;
    transform: none !important; margin: 0 !important; align-self: center !important; white-space: nowrap !important;
  }
  .ao3-filters .ao3-filter-title :is(span,b,strong) {font: inherit !important}
  .ao3-filters .ao3-filter-title > :is(.ao3-group-sort,:is(a,button,i,em,span):empty:last-child:not(.ao3-group-arrow)) {
    display: inline-flex !important; align-items: center; flex: none !important; order: 2 !important;
    margin-left: auto !important; padding: 0 !important;
  }
  .ao3-filters .ao3-filter-title > .ao3-group-arrow {
    position: absolute !important; inset: 0 auto 0 0 !important; margin: 0 !important;
    width: 1em !important; height: 100% !important; opacity: 0 !important; cursor: pointer;
  }
  .ao3-filters .ao3-topics::before {content: none !important}
  .ao3-filters .ao3-topics.ao3-collapsed, .ao3-filters .ao3-topics > .ao3-group-arrow {display: none !important}
  .ao3-filters .ao3-sort-heading :is(a,span,button):has(i) {
    display: inline-flex !important; align-items: center; font-size: 12px !important;
    padding: 0 !important; line-height: 1.5 !important; flex-shrink: 0;
  }
  .ao3-filters :is(#recommend,#recommend2,.ao3-hide-toggle), .ao3-columns > .ao3-hide-toggle,
  .ao3-filters dd :is(ul,ol):has(input[type=checkbox]) ~ :is(a,i,span,div,button):empty,
  .ao3-filters dd :is([class*="more" i],[class*="expand" i],[class*="fold" i],[class*="collapse" i],.up,.down,[title*="收起"]):empty:not(.ao3-filter-title *),
  .ao3-filters dd :is(ul,ol):has(input[type=checkbox])::after {display: none !important; content: none !important}
  .ao3-filters li:has(input[type=checkbox]):hover :is(a,label,span)[title]::after {content: none !important}

  #gs_bdy > #gs_rq_wrap, #gs_bdy > #gs_rq_wrap :is(.gs_ri,.gs_rs,.gs_rq_qa) {
    box-sizing: border-box; width: 100% !important; min-width: 0 !important; max-width: 100% !important;
  }
  #gs_bdy > #gs_rq_wrap, #gs_bdy > #gs_rq_wrap .gs_ri {margin: 0 !important; padding: 0 !important; float: none !important}
  #gs_bdy > #gs_rq_wrap .gs_rq_q {display: flex; align-items: center; gap: .5em}
  #gs_bdy > #gs_rq_wrap .gs_rq_q > span[dir] {flex: 1; min-width: 0; white-space: normal !important; overflow-wrap: anywhere}
  #gs_bdy > #gs_rq_wrap .gs_rq_ico {flex: none}

  @media (min-width: 760px) {
    #gs_bdy:has(#gs_res_ccl_mid) {
      display: grid !important; grid-template-columns: minmax(0,1fr) 23%;
      gap: 2.5%; align-items: start; width: 96% !important; margin: 1em auto;
    }
    #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_ccl {grid-area: 1/1; padding: 0 !important; min-width: 0}
    #gs_bdy #gs_res_ccl_mid, #gs_bdy #gs_res_ccl {width: auto !important; max-width: none !important}
    #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_sb {grid-area: 1/2; width: auto; display: block !important; padding: .5em 1em !important}
    #gs_bdy:has(> #gs_rq_wrap) {grid-template-rows: max-content 1fr; row-gap: 1em}
    #gs_bdy:has(> #gs_rq_wrap) #gs_bdy_ccl {grid-area: 1/1/3/2}
    #gs_bdy > #gs_rq_wrap {grid-area: 2/2}
    html.ao3-cn body :is(div,main,section):has(.ao3-columns),
    .ao3-columns > .ao3-main :is(div,section):has(table.ao3-list) {
      width: 100% !important; max-width: none !important; min-width: 0 !important;
      box-sizing: border-box !important; margin-inline: 0 !important; padding-inline: 0 !important;
    }
    html.ao3-cn body .ao3-columns {
      display: flex !important; flex-wrap: wrap; column-gap: 0 !important; align-items: flex-start;
      width: 96% !important; min-width: 0 !important; max-width: none !important;
      box-sizing: border-box !important; margin-inline: auto !important; padding-inline: 0 !important; float: none !important;
    }
    .ao3-columns > :is(.ao3-main,.ao3-filters) {
      box-sizing: border-box !important; min-width: 0 !important; max-width: none !important; flex: none !important;
    }
    .ao3-columns > .ao3-main {order: -2; margin-inline: 0 !important; width: 75% !important}
    .ao3-columns > .ao3-filters {
      order: -1; margin: 0 0 0 2% !important; width: 23% !important; display: block !important;
      height: auto !important; min-height: 0 !important; max-height: none !important; overflow: visible !important;
      padding: 1.286em !important;
    }
    .ao3-columns > .ao3-filters, #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_sb {
      margin-top: var(--ao3-gap,0px) !important; background: #ddd !important; box-shadow: inset 1px 0 5px #999 !important;
      border: 2px solid #f3efec !important; box-sizing: border-box; color: #2a2a2a; text-align: left !important;
      font: 14px/1.286 var(--archive-body) !important;
    }
    .ao3-filters > button.ao3-apply, #gs_bdy_sb > button.ao3-apply {
      display: block !important; width: 100% !important; height: auto !important; box-sizing: border-box; clear: both;
      cursor: pointer; text-align: center; font: inherit !important; margin: .5em 0 !important; padding: .25em 0 !important;
      color: #333 !important; background: linear-gradient(white,#ddd) !important;
      border: 1px solid #bbb !important; border-radius: .25em; box-shadow: 0 1px 1px #fff;
    }
    .ao3-filters > button.ao3-apply:hover, #gs_bdy_sb > button.ao3-apply:hover {box-shadow: inset 1px 1px 4px #888}
    .ao3-filters > button.ao3-apply:last-child, #gs_bdy_sb > button.ao3-apply:last-child {margin: .65em 0 0 !important}
    .ao3-sort {margin: 0 !important; padding: 0 !important; background: none !important}
    .ao3-sort label {display: block; width: 100%; text-align: left}
    .ao3-sort select {
      display: block; width: 100%; margin: .25em 0 .75em; color: #222;
      border: 1px solid #999; background: white; font: 14px/1.286 var(--archive-body);
    }
    .ao3-sort h4, #gs_bdy_sb_in :is(h3,h4,dt), .ao3-filters :is(h3,h4):not(.ao3-filter-title,.ao3-sort h4) {
      font: 700 16px/1.125 var(--archive-title) !important; border-bottom: 1px solid #f3efec !important;
      color: #2a2a2a !important; background: transparent !important; text-align: left !important;
      margin: 0 !important; padding: 0 !important;
    }
    .ao3-filters :is(ul,dl,dd,li), .ao3-filters > div,
    #gs_bdy_sb_in :is(ul,dl,dd,li,.gs_inw,.gs_ind) {
      list-style: none !important; box-sizing: border-box; margin: 0 !important; padding: 0 !important;
      width: 100% !important; float: none !important; border: 0 !important;
      text-align: left !important; background: transparent !important; box-shadow: none !important;
    }
    .ao3-columns .ao3-filters :is(div,section,dl,dd,ul,ol,fieldset):has(input[type=checkbox],.ao3-filter-title),
    .ao3-filters :is(.group-box,.group-list,.group-content,.group-item),
    #gs_bdy #gs_bdy_sb #gs_bdy_sb_in, #gs_bdy_sb_in :is(div,section):has(ul,.gs_inw,.gs_ind) {
      width: 100% !important; min-width: 0 !important; max-width: none !important;
      height: auto !important; min-height: 0 !important; max-height: none !important;
      overflow: visible !important; float: none !important; box-sizing: border-box;
      padding: 0 !important; margin: 0 !important; text-indent: 0 !important;
      background: transparent !important; border: 0 !important; box-shadow: none !important;
    }
    .ao3-columns .ao3-filters :is(div,section,dl,dd,ul,ol,fieldset):has(input[type=checkbox],.ao3-filter-title) {
      position: relative !important; inset: auto !important; transform: none !important;
      clear: both !important; transition: none !important;
    }
    .ao3-filters :is(a,label,li,dd), #gs_bdy_sb_in :is(a,label,li,dd) {font-size: 14px !important}
    .ao3-filters a:not(:hover,.active,.cur), #gs_bdy_sb_in a:not(:hover,.active,.cur) {color: #222 !important}
    .ao3-filters a:hover, #gs_bdy_sb_in a:is(:hover,:focus-visible) {background: #900 !important; color: white !important}
    .ao3-filters :is(input[type=checkbox],input[type=radio]),
    #gs_bdy_sb_in :is(input[type=checkbox],input[type=radio],.gs_cbx),
    #gs_bdy_sb_in ul:not(:has(.gs_cbx)) > li > :is(a,.gs_sel):not(:has(input))::before,
    #gs_bdy_sb_in ul:not(:has(.gs_cbx)) > li.gs_sel:not(:has(a,.gs_sel,input))::before {
      content: ""; appearance: none !important; display: inline-grid !important; place-content: center;
      margin: 0 .25em 0 0 !important; padding: 0 !important; vertical-align: middle;
      width: 16px !important; height: 16px !important; box-sizing: border-box;
      font: 14px/1 var(--archive-body) !important; border: 1px solid #aaa !important; border-radius: 50% !important;
      color: #aaa !important; background: linear-gradient(#fff 2%,#ddd 95%,#bbb) !important;
    }
    .ao3-filters input[type=radio]:checked, #gs_bdy_sb_in input[type=radio]:checked,
    #gs_bdy_sb_in ul:not(:has(.gs_cbx)) > li:is(.gs_sel,:has(> .gs_sel)) > :is(a,.gs_sel):not(:has(input))::before,
    #gs_bdy_sb_in ul:not(:has(.gs_cbx)) > li.gs_sel:not(:has(a,.gs_sel,input))::before {
      background: radial-gradient(circle,#222 0 1px,#666 1.4px,transparent 2px),linear-gradient(#ddd,#fff) !important;
      color: #222 !important; border-color: #333 !important;
    }
    .ao3-filters input[type=checkbox], #gs_bdy_sb_in :is(input[type=checkbox],.gs_cbx) {
      border-radius: .25em !important; width: 18px !important; height: 20px !important;
    }
    .ao3-filters input[type=checkbox]::before, #gs_bdy_sb_in :is(input[type=checkbox],.gs_cbx)::before {
      content: "✓" !important; position: static !important; background: none !important;
      color: #aaa !important; font: 16px/1 Arial,sans-serif !important; text-indent: 0 !important;
    }
    .ao3-filters input[type=checkbox]:checked, #gs_bdy_sb_in :is(input[type=checkbox]:checked,.gs_sel .gs_cbx,[aria-checked=true] .gs_cbx) {
      border-color: #2a2a2a !important; background: linear-gradient(#fff 2%,#d1f0d1 95%,#b3ccb3) !important;
    }
    .ao3-filters input[type=checkbox]:checked::before, #gs_bdy_sb_in :is(input[type=checkbox]:checked,.gs_sel .gs_cbx,[aria-checked=true] .gs_cbx)::before {color: green !important}
    .ao3-filters :is(label:has(input:checked),li:has(input:checked) > a,input:checked + a),
    #gs_bdy_sb_in :is(label:has(input:checked),.gs_sel,input:checked + a,[aria-checked=true]:has(.gs_cbx)) {font-weight: bold !important}
    .ao3-columns .ao3-filters :is(label:has(input:focus),li:has(> input:focus) > a),
    #gs_bdy_sb_in :is(a,button,[role=checkbox]):focus:has(.gs_cbx) {outline: 1px dotted #333 !important; outline-offset: 1px}
    .ao3-columns .ao3-filters label:has(input:focus) input {outline: none !important}
    .ao3-columns .ao3-filters input[type=checkbox]::after,
    #gs_bdy_sb_in :is(.gs_cbx > *,.gs_chk), #gs_bdy_sb_in .gs_cbx::after,
    #gs_bdy_sb_in .gs_in_cb:has(.gs_cbx) .gs_ico,
    #gs_bdy_sb_in :is(a,label,button,[role=checkbox]):has(.gs_cbx) :is(.gs_ico,svg),
    #gs_bdy_sb_in :is(a,label,button,[role=checkbox]):has(.gs_cbx)::before,
    #gs_bdy_sb_in :is(a,label,button,[role=checkbox]):has(.gs_cbx)::after {display: none !important; content: none !important}
    #gs_bdy_sb_in .gs_cbx {overflow: hidden !important; color: transparent !important; text-shadow: none !important}

    /* 两站只保留原生控件各自需要的排版调整。 */
    #gs_bdy_sb #gs_bdy_sb_in .gs_bdy_sb_sec {margin: 0 !important; padding: 0 !important; border: 0 !important}
    #gs_bdy_sb #gs_bdy_sb_in ul:not(.ao3-options) {padding: .25em 0 !important; border-bottom: 1px solid #f3efec !important}
    #gs_bdy_sb #gs_bdy_sb_in :is(ul > li,.gs_inw,.gs_ind) {
      height: auto !important; min-height: 0 !important; padding: .125em 0 !important;
      line-height: 1.35 !important; white-space: normal !important; text-indent: 0 !important;
    }
    #gs_bdy_sb #gs_bdy_sb_in li :is(.gs_inw,.gs_ind,a) {margin: 0 !important; padding: 0 !important; min-height: 0 !important; border: 0 !important}
    #gs_bdy_sb #gs_bdy_sb_in :is(.gs_in_cb,a,button,label):has(> .gs_cbx,> .gs_ico) {
      display: inline-flex !important; align-items: center; justify-content: flex-start;
      padding: 0 !important; margin-inline: 0 !important; height: auto !important; text-indent: 0 !important;
    }
    #gs_bdy_sb #gs_bdy_sb_in :is(.gs_cbx,.gs_ico) {position: static !important; transform: none !important; flex: none; margin: 0 .25em 0 0 !important}
    #gs_bdy_sb #gs_bdy_sb_in .gs_lbl {margin: 0 !important; padding: 0 !important}
    #gs_bdy_sb #gs_bdy_sb_in :is(a,label,button,.gs_in_cb):has(> .gs_cbx) {flex-direction: row !important; direction: ltr !important}
    #gs_bdy_sb #gs_bdy_sb_in .gs_cbx {order: -1 !important}
    #gs_bdy_sb #gs_bdy_sb_in :is(a,button).ao3-alert-link {display: flex !important; align-items: center; width: fit-content !important; margin-block: .75em .25em !important}
    #gs_bdy_sb #gs_bdy_sb_in :is(.ao3-options,.gs_bdy_sb_sec,.ao3-expander)::after,
    #gs_bdy_sb #gs_bdy_sb_in :is(.ao3-options,.gs_bdy_sb_sec)::before {content: none !important}
    #gs_bdy_sb #gs_bdy_sb_in :is(.ao3-expander,.ao3-options) + :is(hr,.gs_sep),
    #gs_bdy_sb #gs_bdy_sb_in :is(hr,.gs_sep):has(+ .ao3-expander), #gs_bdy_sb_in .ao3-native-sort {display: none !important}
    #gs_bdy_sb #gs_bdy_sb_in .ao3-options {padding: .35em 0 !important; border: 0 !important; box-shadow: none !important}
    #gs_bdy_sb #gs_bdy_sb_in .ao3-options[hidden] {display: none !important}
    #gs_bdy_sb #gs_bdy_sb_in .ao3-options > li > :is(a,.gs_sel),
    #gs_bdy_sb #gs_bdy_sb_in .ao3-options > li.gs_sel:not(:has(a,.gs_sel)) {
      display: inline-flex !important; align-items: center !important; vertical-align: middle;
      min-height: 1.65em !important; width: fit-content !important; text-indent: 0 !important;
    }
    #gs_bdy_sb #gs_bdy_sb_in .ao3-options a:is(:hover,:focus-visible) {text-decoration: none !important}
    #gs_bdy_sb #gs_bdy_sb_in .ao3-options a::before {flex: none; position: static !important}

    .ao3-filters li:has(input[type=checkbox]) {
      display: flex !important; align-items: baseline; gap: .28em; line-height: 1.5 !important;
      flex-wrap: wrap; position: relative !important; height: auto !important; min-height: 27px !important;
      padding: .25em 0 !important; overflow: visible !important;
    }
    .ao3-filters li:has(> input[type=checkbox]) {flex-wrap: nowrap}
    .ao3-filters li:has(input[type=checkbox]) :is(a,label,span) {
      position: static !important; transform: none !important; height: auto !important;
      white-space: normal !important; min-width: 0; max-width: none !important; width: auto !important;
      line-height: 1.5 !important; text-indent: 0 !important; overflow-wrap: anywhere;
      text-overflow: clip !important; overflow: visible !important; float: none !important;
      margin-inline: 0 !important; padding-inline: 0 !important;
    }
    .ao3-filters li:has(> input[type=checkbox]) > a {flex: 0 1 auto; min-width: 0}
    .ao3-filters li:has(> input[type=checkbox]) > :is(span,em,b):last-child {white-space: nowrap !important; flex-shrink: 0}
    .ao3-filters li > label:has(input[type=checkbox]) {padding-left: 21px !important; text-indent: -21px !important}
    .ao3-filters li:has(input[type=checkbox]) > input {position: static !important; flex: none; align-self: center}
    .ao3-filters :is(.active,.cur,.on,.selected):not(input,.ao3-filter-title) {background: #ccc !important; color: #222 !important; font-weight: bold}
    .ao3-filters :is(.active,.cur,.on,.selected) a {color: #222 !important}
  }

  /* 检索结果标题及两栏布局 */
  body h2.ao3-results-title {
    clear: both; margin: 1em 2% .8em !important; padding: 0 !important; text-align: left !important;
    font: 400 28px/1.3 var(--archive-title) !important; color: #2a2a2a !important;
    background: transparent !important; overflow-wrap: anywhere;
  }
  body .ao3-results-title a:not(:hover) {
    font: inherit !important; color: inherit !important; text-decoration: none !important;
    border-bottom: 1px dotted currentColor !important;
  }
  body .ao3-old-count,
  #gs_ab.ao3-bar:has(.ao3-nav-links > li) > :not(.ao3-nav-links,#gs_hdr_frm) {display: none !important}
  body .ao3-result-categories {
    width: 100% !important; box-sizing: border-box !important; margin: 0 0 .6em !important; padding: .3em .65em !important;
    border: 1px solid #ccc !important; background: linear-gradient(#fafafa,#eee) !important;
    color: #333 !important; box-shadow: none !important;
  }
  body #ModuleSearch > .ao3-result-categories {
    width: 96% !important; margin: 0 2% .6em !important; height: auto !important; float: none !important;
  }
  body.ao3-advanced .top-doctype.ao3-result-categories {
    width: 94% !important; max-width: 1200px !important; margin: 0 auto 1em !important; padding: .3em .65em !important;
  }
  @media (min-width: 1000px) {
    body #ModuleSearch > .ao3-result-categories {width: 72% !important}
  }
  @media (min-width: 760px) {
    body .ao3-columns, body .ao3-columns > .ao3-main {
      padding-top: 0 !important; margin-top: 0 !important; align-content: flex-start !important;
    }
    body h2.ao3-results-title:has(+ :is(.ao3-columns,.ao3-result-categories)) {
      display: flex !important; flex-wrap: wrap; align-items: baseline; gap: .25em .7em;
      width: 96% !important; max-width: none !important; margin: .8em auto .6em !important; height: auto !important;
      position: relative !important; inset: auto !important; z-index: 1; min-width: 0;
    }
    body .ao3-main :is(.ao3-tools,.result-filters,.sort-list-box,.toolbar) {
      width: 100% !important; box-sizing: border-box !important; border: 1px solid #ccc !important;
    }
    body .ao3-main .result-filters {padding-inline: 1em !important; text-align: left !important}
    body .ao3-main .sort-list-box :is(.active,.cur,.on) {border-radius: 3px !important}
    body .ao3-columns > .ao3-main > .ao3-tools {margin-top: 0 !important}
  }


  /* AO3 作品列表，共用标题、摘要、日期和标记。 */
  #gs_res_ccl_mid .gs_r.gs_or.ao3-card, .result-table-list tbody tr.ao3-card, body.ao3-advanced dd.ao3-card {
    display: flex; position: relative !important; box-sizing: border-box;
    padding: .429em .75em !important; margin: 0 0 .85em !important; border: 1px solid #ddd !important;
    background: white !important; box-shadow: none !important; color: #2a2a2a !important;
    font-size: 14px; line-height: 1.5; overflow-wrap: anywhere;
  }
  #gs_res_ccl_mid .gs_r.gs_or.ao3-card, body.ao3-advanced dd.ao3-card {flex-direction: column}
  .result-table-list tbody tr.ao3-card {
    flex-wrap: wrap; align-items: center; justify-content: flex-end;
    gap: 0 .65em; height: auto !important; width: 100%; padding-top: 8px !important;
  }
  .ao3-card .ao3-badges {
    position: absolute; left: 10px; top: 10px;
    display: grid; grid-template-columns: 25px 25px; grid-auto-rows: 25px; gap: 3px;
  }
  .ao3-card .ao3-badges b {
    display: grid; place-items: center; color: white; text-shadow: 0 1px 2px #333; cursor: help;
    box-shadow: inset 1px 1px 3px #fff9, inset -1px -1px 2px #0005;
    background: linear-gradient(125deg,#f5e931,#ba9800);
  }
  .ao3-card .ao3-badges b:nth-child(2) {background: linear-gradient(125deg,#416fe4,#192f93)}
  .ao3-card .ao3-badges b:nth-child(3) {background: linear-gradient(125deg,#d90000,#800)}
  .ao3-card .ao3-badges b:nth-child(4) {background: linear-gradient(125deg,#91c626,#477000)}
  .ao3-card .ao3-badges b.ao3-muted {background: linear-gradient(#eee,#fff); color: #888; box-shadow: inset 0 0 0 1px #ccc}
  .ao3-badges svg {width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round}
  .ao3-card .ao3-date {
    position: absolute; right: 10px; top: 10px; font: 400 12px/1.286 monospace !important; white-space: nowrap; color: #2a2a2a;
  }
  .ao3-card .ao3-head {font: 400 16px/1.125 var(--archive-title) !important; margin: 0 0 6px 65px; min-height: 55px; padding-right: 92px}
  .ao3-card .ao3-head :is(.gs_rt,.gs_a) {font: inherit !important; display: inline; white-space: normal; margin: 0}
  .ao3-card .ao3-head .gs_a a {line-height: inherit !important}
  .ao3-card .ao3-head .gs_a, .ao3-card .ao3-head .gs_a a:not(:hover) {color: #900 !important}
  .ao3-card .ao3-head .ao3-source {
    display: block !important; font-size: 14px !important; color: #222; margin-top: 5px;
    width: auto !important; line-height: 1.286 !important; white-space: normal !important;
  }
  .ao3-card :is(.ao3-source,.ao3-tags span) {text-decoration: underline dotted #555 !important; text-underline-offset: 3px}
  .ao3-card .ao3-head a {text-decoration: underline !important}
  .ao3-card .ao3-head a:not(:hover) {border-bottom: 0 !important}
  .ao3-card .gs_ri .gs_rs, .ao3-card .ao3-summary {
    margin: .6em 0; color: #222 !important; font: 14px/1.5 var(--archive-body) !important;
    white-space: normal !important; text-align: left; height: auto !important;
  }
  .ao3-card .gs_rs br {display: none}

  /* 高级检索推荐文献 */
  body.ao3-advanced #editor-recommd-wrap, body.ao3-advanced #editor-recommd-wrap > .content,
  body.ao3-advanced #editor-recommd-wrap .editor-recommd-detail {
    background: white !important; box-shadow: none !important;
  }
  body.ao3-advanced #editor-recommd-wrap::before, body.ao3-advanced #editor-recommd-wrap::after {background: none !important}
  body.ao3-advanced #editor-recommd-wrap > .content {
    display: flex !important; align-items: flex-start; gap: 1.2em;
    width: 94% !important; max-width: 1200px !important; min-width: 0 !important;
    box-sizing: border-box; margin: 0 auto !important; padding: 0 !important;
  }
  body.ao3-advanced #editor-recommd-wrap > .content > .editor-recommd-detail {
    flex: 1; width: auto !important; min-width: 0 !important; margin: 0 !important; padding: 0 !important; float: none !important;
  }
  body.ao3-advanced #editor-recommd-wrap .detail-list {width: 100% !important; min-width: 0 !important; padding: 0 !important; margin: 0 !important}
  body.ao3-advanced .ao3-card .ao3-head :is(h6,.baseinfo) {
    display: inline !important; font: inherit !important; margin: 0 !important; padding: 0 !important; color: #222 !important;
  }
  body.ao3-advanced .ao3-card .baseinfo > span {
    width: auto !important; padding: 0 !important; border: 0 !important; float: none !important; margin-inline: 0 !important;
  }
  body.ao3-advanced .ao3-card .ao3-head :is(.ao3-title,.ao3-authors) a {color: #900 !important}
  body.ao3-advanced .ao3-card .ao3-authors::before {content: " by "; color: #222}
  body.ao3-advanced .ao3-card .ao3-source a {color: #222 !important; text-decoration: underline dotted !important}
  body.ao3-advanced .ao3-card .ao3-date a {color: inherit !important; text-decoration: none !important}
  body.ao3-advanced .ao3-card .ao3-summary {display: block !important; height: auto !important; max-height: none !important; overflow: visible !important; -webkit-line-clamp: unset}
  body.ao3-advanced .ao3-card .author-recommend {
    background: #f5f5f5 !important; border: 1px solid #ddd !important; border-radius: 0 !important;
    margin: .6em 0 !important; padding: .65em !important; box-sizing: border-box; color: #222 !important;
  }
  body.ao3-advanced .ao3-card :is(.author-header,.author-content) {
    background: transparent !important; color: #333 !important; line-height: 1.5;
  }
  body.ao3-advanced .ao3-card .author-header {font-weight: bold; color: #900 !important}
  body.ao3-advanced .ao3-card .opts, body.ao3-advanced .ao3-card .opts :is(.opts-count,.opts-btn) {
    display: flex !important; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: .65em;
    width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important; float: none !important;
  }
  body.ao3-advanced .ao3-card .opts {margin-top: .6em !important}
  body.ao3-advanced .ao3-card .opts li {list-style: none; margin: 0 !important; padding: 0 !important; float: none !important}
  body.ao3-advanced .ao3-card .opts a {color: #333 !important; text-decoration: underline}
  @media (max-width: 760px) {
    body.ao3-advanced #editor-recommd-wrap > .content {flex-direction: column; align-items: stretch}
  }

  /* 谷歌学术原有链接与全文入口共用一行。 */
  #gs_res_ccl_mid .ao3-card :is(.gs_ri,.gs_rs,.ao3-actions) {
    width: 100% !important; max-width: none !important; min-width: 0 !important;
    box-sizing: border-box; padding-inline: 0 !important; margin-inline: 0 !important;
  }
  #gs_res_ccl_mid .ao3-card .gs_ri {float: none !important; display: block !important; margin: 0 !important; padding: 0 !important}
  #gs_res_ccl_mid .ao3-card .ao3-actions {
    display: flex !important; align-items: center; justify-content: flex-end; flex-wrap: wrap;
    gap: .25em .8em; margin: .8em 0 0 !important; height: auto !important; overflow: visible !important;
    padding: 0 !important; font: 14px/1.5 var(--archive-body) !important;
  }
  #gs_res_ccl_mid .ao3-actions :is(.gs_or_nvi,.gs_ggs,.gs_or_ggsm,.gs_ggsd,.gs_ggsS,.gs_ggsW,.ao3-expanded),
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggs,.gs_or_ggsm) :is(div,span):has(a,button,[role="button"]):not(.ao3-resource) {display: contents !important}
  #gs_res_ccl_mid .ao3-actions :is(.gs_or_mor,.ao3-more,br,a.ao3-duplicate),
  #gs_res_ccl_mid .ao3-actions > :is(span,div):empty:not([role]),
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggs,.gs_or_ggsm) :is(span,div):empty:not(a *,button *,[role=button]) {display: none !important}
  #gs_res_ccl_mid .ao3-actions :is(a,button,.ao3-resource):not(.ao3-more,.gs_or_mor,.ao3-duplicate,.ao3-separator) {
    display: inline-flex !important; align-items: center; align-self: center !important; gap: .2em;
    position: static !important; float: none !important; transform: none !important;
    width: auto !important; max-width: none !important; height: 21px !important; min-height: 0 !important;
    box-sizing: border-box !important; margin: 0 !important; padding: 0 !important;
    font: inherit !important; line-height: 21px !important; white-space: nowrap !important;
    text-decoration: underline !important; text-decoration-style: solid !important;
    border-bottom: 0 !important; vertical-align: middle !important;
  }
  #gs_res_ccl_mid .ao3-actions :is(a,button,.ao3-resource):not(:hover) {color: #222 !important}
  #gs_res_ccl_mid .ao3-actions .ao3-resource {
    flex: none !important; width: max-content !important; min-width: max-content !important;
    text-indent: 0 !important; overflow: visible !important; border: 0 !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-resource :is(span,div,b) {
    position: static !important; font: inherit !important; color: inherit !important;
    height: auto !important; max-width: none !important; width: auto !important; text-indent: 0 !important;
    padding-inline: 0 !important; margin-inline: 0 !important; min-width: 0 !important; overflow: visible !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-resource span {height: 21px !important; line-height: 21px !important}
  #gs_res_ccl_mid .ao3-actions .ao3-resource::after {margin-inline: 0 !important}
  #gs_res_ccl_mid .ao3-actions .ao3-pdf {order: 10}
  #gs_res_ccl_mid .ao3-actions .ao3-pdf:not(:hover) {color: #900 !important}
  #gs_res_ccl_mid .ao3-actions :is(.ao3-quick-read,.ao3-pdf) {
    display: inline-flex !important; align-items: center !important; align-self: center !important;
    flex: 0 0 max-content !important; width: max-content !important; min-width: max-content !important;
    height: 21px !important; min-height: 0 !important;
    box-sizing: border-box !important; font: 14px/21px var(--archive-body) !important;
    text-indent: 0 !important; visibility: visible !important; opacity: 1 !important;
    text-decoration: none !important; text-decoration-style: solid !important; border: 0 !important;
  }
  #gs_res_ccl_mid .ao3-actions a.gs_or_aia.ao3-quick-read,
  #gs_res_ccl_mid .ao3-actions a.ao3-resource.ao3-pdf {
    font: 14px/21px var(--archive-body) !important;
    overflow: visible !important; text-indent: 0 !important;
  }
  #gs_res_ccl_mid .ao3-actions :is(.ao3-quick-read,.ao3-pdf)::before,
  #gs_res_ccl_mid .ao3-actions :is(.ao3-quick-read,.ao3-pdf)::after {display: none !important; content: none !important}
  #gs_res_ccl_mid .ao3-actions .gs_or_aia.ao3-quick-read :is(svg,.gs_oph) {display: none !important}
  #gs_res_ccl_mid .ao3-actions .gs_or_aia.ao3-quick-read .gs_nph {
    display: inline !important; visibility: visible !important; opacity: 1 !important;
    font: 14px/21px var(--archive-body) !important; color: inherit !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-separator,
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggsd,.gs_ggsS,.gs_ggsW)::before,
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggsd,.gs_ggsS,.gs_ggsW)::after {display: none !important; content: none !important}
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggs,.gs_or_ggsm) :is(svg,img) {width: 1em !important; height: 1em !important; margin: 0 !important; position: static !important}
  #gs_res_ccl_mid .ao3-actions .ao3-quick-read {
    order: 9 !important; flex: 0 0 max-content !important; width: max-content !important;
    min-width: max-content !important; margin-left: -.3em !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-quick-read :is(.gs_ico,svg) {margin-left: 0 !important}

  /* 知网保留表格单元格和原生操作。 */
  table.ao3-list, table.ao3-list > tbody {display: block !important; width: 100% !important}
  table.ao3-list > colgroup, table.ao3-list > thead:not(:has(a,input,button,[onclick])) {display: none}
  .ao3-list tr.ao3-card > td {
    display: block; height: auto !important; width: auto !important; max-width: 100%;
    padding: 0 !important; border: 0 !important; white-space: normal !important;
    text-align: left !important; overflow: visible !important; line-height: 1.5 !important;
  }
  .ao3-list tr.ao3-card > td[data-stat] {
    display: inline-flex !important; flex: 0 0 auto; align-items: baseline; gap: .25em;
    width: max-content !important; max-width: none !important; white-space: nowrap !important; overflow-wrap: normal;
  }
  .ao3-list tr.ao3-card > td[data-stat] :is(a,span,div) {display: inline !important; float: none !important; width: auto !important; white-space: nowrap !important; font: inherit !important}
  .ao3-list tr.ao3-card > td[data-stat] br {display: none}
  .ao3-list .ao3-card > td[data-stat]::before {content: attr(data-stat); color: #222}
  .ao3-list tr.ao3-card > .ao3-head {position: static !important; padding-right: 92px !important; line-height: 1.22 !important; order: -3; flex: 1 0 calc(100% - 65px); box-sizing: border-box}
  .ao3-list tr.ao3-card > .ao3-info {order: -2; flex: 0 0 100%; margin-bottom: .25em}
  .ao3-list tr.ao3-card > td.ao3-hidden {display: none !important}
  .ao3-list tr .ao3-head :is(.ao3-title,.ao3-authors), .ao3-list tr td.ao3-head a {
    font: inherit !important; display: inline !important; white-space: normal !important;
    width: auto !important; max-width: none !important; float: none !important;
  }
  .ao3-list .ao3-head .ao3-authors, .ao3-list .ao3-head :is(.ao3-title,.ao3-authors) a:not(:hover) {color: #900 !important}
  .ao3-list .ao3-head .ao3-source a:not(:hover) {color: #222 !important}
  .ao3-list .ao3-head .ao3-source a {border: 0 !important; text-decoration: underline dotted !important; text-underline-offset: 3px}
  .ao3-list .ao3-info .ao3-tags {font: 14px/1.5 var(--archive-body); color: #222}
  .ao3-list .ao3-info .ao3-tags span {font: inherit !important}
  .ao3-list .ao3-tags span:hover {background: #eee}
  .ao3-list .ao3-info small {color: #666}
  .ao3-list tr.ao3-card > td:not(.ao3-head,.ao3-info) {font-size: 14px !important; white-space: nowrap !important}
  .ao3-list tr.ao3-card > td.operat {margin-right: -.5em !important}
  .ao3-list .ao3-card > td:first-child {margin-right: auto}
  .ao3-list .ao3-card:has(input:checked) {outline: 1px solid #900}
  @media (max-width: 760px) {
    .ao3-card .ao3-head, .ao3-list tr.ao3-card > .ao3-head {padding-right: 0 !important}
    .ao3-card .ao3-date {display: block; position: static}
  }

  /* 知网图标、首页选项与检索范围 */
  html.ao3-cn {--ao3-red: url("#ao3-blue-to-red")}
  html.ao3-cn body :is(i:empty,[class*="icon" i]:empty,[class*="arrow" i]:empty),
  html.ao3-cn body :is(.ao3-nav,.ao3-filters,.ao3-tools,.ao3-categories,.ao3-native-search,.ao3-list td:last-child) :is(i:empty,a:empty,button:empty,svg,img:not([src*="logo" i],[src*="avatar" i])) {
    filter: var(--ao3-red) !important;
  }
  html.ao3-cn body :is(i:empty,[class*="icon" i],[class*="arrow" i]):not(.ao3-brand) {color: #900 !important}
  html.ao3-cn body :is(.ao3-nav,.ao3-tools,.ao3-filters,.ao3-categories) :is(a,button,li,span)::after {
    border-top-color: #900; color: #900;
  }
  html.ao3-cn body .ao3-tools :is(.active,.cur,.on) :is(i,svg,[class*="arrow" i]),
  html.ao3-cn body .ao3-tools :is(.active,.cur,.on)::after {filter: brightness(0) invert(1) !important}


  html.ao3-cn .searchmain .option-list li[val] > i {
    display: inline-block !important; width: 16px !important; height: 16px !important; vertical-align: middle;
    box-sizing: border-box; margin-right: 4px; border-radius: 50% !important; border: 1px solid #aaa;
    background: linear-gradient(white,#ddd) !important; filter: none !important; cursor: pointer;
  }
  html.ao3-cn .searchmain .option-list li.selected[val] > i {
    background: radial-gradient(circle,#222 1px,#666 1.4px,transparent 2px),linear-gradient(#ddd,#fff) !important;
    border-color: #333 !important;
  }
  .searchmain .option-list li.selected[val] a {font-weight: bold !important}
  html.ao3-cn .searchmain .search-aux-btn-group .ai-btn, html.ao3-cn .ranking-hot-card__body,
  html.ao3-cn .ranking .download-icon {filter: var(--ao3-red) !important}
  html.ao3-cn .ao3-main .ao3-scope, html.ao3-cn .ao3-main .ao3-scope * {
    color: #333 !important; background: transparent !important; border-color: #bbb !important;
  }
  html.ao3-cn .ao3-main .ao3-scope.ao3-scope-button {
    display: inline-block; padding: .15em .65em !important; border: 1px solid #bbb !important;
    border-radius: .25em !important; background: linear-gradient(white,#ddd) !important;
    font: 13px/1.4 var(--archive-body) !important; vertical-align: middle !important;
  }
  html.ao3-cn .ao3-main .ao3-scope.ao3-scope-button:hover {box-shadow: inset 1px 1px 3px #888 !important}

`);


// 仅对尚未接管的原站元素识别蓝色背景和链接。
function blueLevel(color) {
  if (!color.startsWith('rgb')) return '';
  const [r, g, b, a] = color.match(/[\d.]+/g).map(Number);
  if (a === 0 || b <= r + 12 || b <= g + 5) return '';
  return a < 0.5 || r > 165 ? 'light' : 'dark';
}

function recolor(root) {
  const excluded = 'table,.ao3-managed,.search-btn,.brief,svg,[class*="icon"]';
  if (root.nodeType !== 1 || !root.isConnected || root.closest(excluded)) return;
  const changes = [];
  for (const el of [root, ...root.querySelectorAll('div,ul,li,a,span,button,label,dt,h3,nav,section')]) {
    if (el.closest(excluded)) continue;
    const css = getComputedStyle(el);
    const bg = blueLevel(css.backgroundColor);
    const classes = [];
    if (bg && css.backgroundImage === 'none' && !el.matches('a,button,li,span,label,.active,.cur,.selected,.on')) classes.push('ao3-' + bg);
    if (!bg && blueLevel(css.color) && !el.matches(':hover,.active,.cur,.selected,.on')) classes.push('ao3-link');
    if (css.borderTopWidth !== '0px' && blueLevel(css.borderTopColor)) classes.push('ao3-border');
    if (css.backgroundImage !== 'none' && el.offsetWidth >= 900 && el.offsetHeight < 180) {
      if (el.querySelector('.search-box,input[type=checkbox]') || el.textContent.includes('批量操作')) classes.push('ao3-light');
      else if (bg === 'dark' || (el.querySelectorAll('li').length >= 5 && !el.querySelector('img'))) classes.push('ao3-dark');
    }
    if (classes.length) changes.push([el, classes]);
  }
  for (const [el, classes] of changes) el.setAttribute('data-ao3', classes.join(' '));
}

// 保留站点原有链接、复选框和操作按钮。
function part(tag, cls, text = '') {
  const node = document.createElement(tag);
  node.className = cls;
  node.textContent = text;
  return node;
}

// 只规范作者之间的标点，保留链接、姓名内部标点和刊名。
function authors(container) {
  let names = '';
  let previous;
  for (const node of [...container.childNodes]) {
    if (node.classList?.contains('ao3-source')) break;
    if (node.nodeType === 3) node.data = node.data.replace(/\s*[,，;；、]\s*/g, '; ');
    if (!node.textContent.trim()) continue;
    if (previous?.matches?.('a') && node.matches?.('a') && !/[;；，,]$/.test(previous.textContent.trim())) {
      node.before('; ');
      names += '; ';
    }
    names += node.textContent;
    previous = node;
  }
  return names.trim();
}

function heading(head, type, date, names, citations, access) {
  const grid = part('span', 'ao3-badges');
  const team = /[;；，、]|et al\.|等$/.test(names);
  const book = /图书|书籍|book/i.test(type);
  const paths = [
    book ? 'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20' :
      'M5 2H14L19 7V22H5ZM14 2V8H19M8 12H16M8 16H14',
    team ? 'M11 7a3 3 0 1 1-6 0a3 3 0 1 1 6 0M2 20v-2a6 5 0 0 1 12 0v2M16 4a3 3 0 0 1 0 6M17 13q5 1 5 7' :
      'M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
    'M3 13Q3 6 10 5L7 11H10V19H3ZM14 13Q14 6 21 5L18 11H21V19H14Z',
    'M12 3V15M7 10L12 15L17 10M4 16V21H20V16'
  ];
  const labels = [type || '文献', names ? (team ? '合著' : '单一署名') : '未列作者',
    citations ? '被引：' + citations : '未列被引次数', access || '未显示全文入口'];
  const ns = 'http://www.w3.org/2000/svg';
  paths.forEach((d, i) => {
    const badge = part('b', '');
    badge.title = labels[i];
    badge.setAttribute('role', 'img');
    badge.setAttribute('aria-label', labels[i]);
    if (![type, names, citations, access][i]) badge.className = 'ao3-muted';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    svg.append(path);
    badge.append(svg);
    grid.append(badge);
  });
  head.prepend(grid);
  if (date) head.append(part('span', 'ao3-date', presentationDate(date)));
}

function scholarActions(card) {
  const bar = card.querySelector('.gs_ri .gs_fl.gs_flb, .gs_ri .gs_fl');
  if (!bar) return;
  bar.classList.add('ao3-actions');
  for (const node of [...bar.childNodes]) {
    if (node.nodeType === 3 && !node.data.trim()) node.remove();
  }
  for (const more of bar.querySelectorAll('a,button,[role="button"]')) {
    const label = more.getAttribute('aria-label') || more.title || more.textContent.trim();
    if (!more.matches('.gs_or_mor') && !/^(更多|More|»)(?:…|\.{3})?$/i.test(label)) continue;
    more.classList.add('ao3-more');
    const extra = more.nextElementSibling;
    if (extra?.matches('span,div') && extra.querySelector('a')) extra.classList.add('ao3-expanded');
  }
  for (const extra of bar.querySelectorAll('.gs_or_nvi,.ao3-expanded')) {
    extra.removeAttribute('hidden');
    extra.removeAttribute('aria-hidden');
  }
  // 移动原元素，保留原站的事件监听和链接地址。
  for (const group of card.querySelectorAll('.gs_ggs, .gs_or_ggsm')) {
    if (!bar.contains(group)) bar.append(group);
  }
  for (const link of card.querySelectorAll('a,button,[role="button"]')) {
    const text = link.textContent.trim();
    const accessible = link.getAttribute('aria-label') || link.title || link.getAttribute('data-title') || '';
    if (link.matches('.gs_or_ggsm_exp')) {
      link.classList.add('ao3-separator');
      continue;
    }
    const pseudoOwner = link.closest('.gs_ggs,.gs_or_ggsm,.gs_ggsd,.gs_ggsS,.gs_ggsW');
    const pseudoText = [link, pseudoOwner].filter((el, i, all) => el && all.indexOf(el) === i).flatMap(el =>
      ['::before','::after'].map(pseudo => getComputedStyle(el,pseudo).content)
        .filter(content => content && content !== 'none' && content !== 'normal')).join(' ');
    const pseudoGlyph = pseudoText.replace(/["']/g,'').trim();
    const className = typeof link.className === 'string' ? link.className : '';
    const href = link.getAttribute('href') || '';
    const hint = [text, accessible, className, href, pseudoText].join(' ');
    const quickRead = link.matches('.gs_or_aia') || /速读重点|quick[\s_-]*read|reading[-_\s]*highlights?/i.test(hint);
    const resource = quickRead ? null : link.closest('.gs_ggs,.gs_or_ggsm');
    const pdf = !quickRead && (!!link.closest('.gs_ggs') || /\bPDF\b/i.test(text + ' ' + accessible) ||
      /\bpdf\b/i.test(className + ' ' + pseudoText) || /\.pdf(?:[?#]|$)/i.test(href));
    if (/^[\s=‐‑‒–—−·•.]+$/.test(text) || /^[=‐‑‒–—−·•.]+$/.test(pseudoGlyph)) link.classList.add('ao3-separator');
    if (!quickRead && !resource && !pdf) continue;
    if (!bar.contains(link)) bar.append(link);
    link.classList.toggle('ao3-quick-read', quickRead);
    link.classList.toggle('ao3-resource', !!resource || pdf);
    link.classList.toggle('ao3-pdf', !!pdf);
    if (quickRead) {
      const label = link.matches('.gs_or_aia') && link.querySelector('.gs_nph');
      if (label) {
        label.textContent = '速读重点';
        link.querySelector('.gs_oph')?.remove();
      } else {
        link.textContent = '速读重点';
      }
    } else if (pdf) {
      link.textContent = 'PDF下载';
    }
  }
  const nativeAction = link => link.matches('.gs_or_sav,.gs_or_cit,.gs_or_cited,.gs_or_mor,.gs_or_nvi,.gs_nph') ||
    /^(保存|引用|被引用次数[:：]?\s*[\d,]*|相关文章|所有\s*\d+\s*个版本|HTML\s*版|网页快照|Save|Cite|Cited by|Related articles|All\s+\d+\s+versions|HTML version|More|Hide)$/i.test(link.textContent.trim()) ||
    /(?:[?&](?:cites|cluster)=|related:|cache:)/i.test(link.getAttribute('href') || '');
  const extraLinks = [...bar.querySelectorAll('a,button,[role="button"]')].filter(link =>
    !nativeAction(link) && !link.matches('.ao3-resource,.ao3-quick-read,.ao3-pdf,.ao3-separator') &&
    link.textContent.trim() && !/^[\s=‐‑‒–—−·•.]+$/.test(link.textContent.trim()));
  if (extraLinks.length === 1) {
    const link = extraLinks[0];
    link.classList.add('ao3-quick-read');
    link.textContent = '速读重点';
  } else {
    extraLinks.forEach(link => link.classList.add('ao3-separator'));
  }
  const resources = [...bar.querySelectorAll('a.ao3-resource')].filter(a => a.href && !/^javascript:/i.test(a.href));
  resources.forEach(link => link.classList.remove('ao3-duplicate'));
  for (const link of resources) {
    const copies = resources.filter(other => other.href === link.href);
    if (copies.length < 2) continue;
    const preferred = copies.find(other => /\[(PDF|HTML)\]/i.test(other.textContent)) || copies[0];
    if (link !== preferred) link.classList.add('ao3-duplicate');
  }
}

function presentationDate(value) {
  const parts = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/.exec(value);
  if (!parts) return value;
  const [, year, month, day] = parts;
  return day.padStart(2, '0') + ' ' + 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[month - 1] + ' ' + year;
}

function scholarCard(card) {
  const title = card.querySelector('.gs_ri .gs_rt');
  const details = card.querySelector('.gs_ri .gs_a');
  if (!title || !details) return;
  card.classList.add('ao3-card');
  const head = part('div', 'ao3-head');
  title.before(head);
  head.append(title, details.textContent.trim() ? ' by ' : '', details);
  const year = details.textContent.match(/\b(?:19|20)\d{2}\b/)?.[0];
  // 在作者与出处的分隔符处换行，保留学者主页链接。
  for (const node of details.childNodes) {
    if (node.nodeType !== 3) continue;
    const separator = /\s+[-–]\s+/.exec(node.data);
    if (!separator) continue;
    const last = node.splitText(separator.index);
    last.deleteData(0, separator[0].length);
    const source = part('span', 'ao3-source');
    details.append(source);
    while (source.previousSibling !== last) source.prepend(source.previousSibling);
    source.prepend(last);
    break;
  }
  const file = card.querySelector('.gs_or_ggsm a, .gs_ggs a');
  const citations = card.querySelector('a[href*="cites="]')?.textContent.match(/[0-9,]+/)?.[0];
  heading(head, title.querySelector('.gs_ct1')?.textContent.replace(/[\[\]]/g, '').trim() || '文献',
    year, authors(details), citations, file?.textContent.trim());
  scholarActions(card);
}

function metadata(root) {
  const read = selector => root.querySelector(selector)?.textContent.trim() || '';
  const summary = read('#ChDivSummary') || read('#abstract_text, .abstract-text, .abstract .text')
    || read('.abstract, .summary, .summary-text, [itemprop=abstract]')
    || root.querySelector('meta[name="citation_abstract"]')?.content || '';
  const keys = [...root.querySelectorAll('.keywords a, .keyword a, #ChDivKeyWord a, #ChDivKeyWords a')];
  const words = keys.length ? keys.map(a => a.textContent) :
    [read('.keywords, .keyword, #ChDivKeyWord, #ChDivKeyWords') || root.querySelector('meta[name="keywords" i]')?.content || ''];
  return {
    summary: summary.replace(/^\s*(摘要|Abstract)\s*[:：]?\s*/i, '').trim(),
    tags: [...new Set(words.flatMap(s => s.replace(/^关键词\s*[:：]?/, '').split(/[;；,，、]/)).map(s => s.trim()).filter(Boolean))]
  };
}

const pending = new Set();
const dwell = new Map();
const details = new Map();
let loading = false;
let blocked = false;
let firstView = true;
const visible = cnkiResults ? new IntersectionObserver(entries => {
  // 到达页尾时优先加载最后一篇，避免上方摘要先展开将它挤出视口。
  if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2) entries.reverse();
  for (const {target, isIntersecting} of entries) {
    clearTimeout(dwell.get(target));
    dwell.delete(target);
    pending.delete(target);
    if (!target.isConnected) visible.unobserve(target);
    else if (isIntersecting && firstView) pending.add(target);
    else if (isIntersecting) dwell.set(target, setTimeout(() => {
      dwell.delete(target);
      pending.add(target);
      loadDetails();
    }, 120));
  }
  firstView = false;
  loadDetails();
}) : null;

async function loadDetails() {
  if (loading || document.hidden) return;
  loading = true;
  for (const info of pending) {
    if (document.hidden) break;
    pending.delete(info);
    if (info.isConnected) {
      const rect = info.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= innerHeight) continue;
    }
    visible.unobserve(info);
    if (!info.isConnected) continue;
    const note = info.querySelector('small');
    const url = info.dataset.url;
    if (details.has(url)) {
      renderInfo(info, details.get(url));
      note.remove();
      continue;
    }
    if (blocked) {
      note.textContent = '已暂停加载，请打开题名查看详情';
      continue;
    }
    try {
      const response = await fetch(url, {mode: 'same-origin', signal: AbortSignal.timeout(6000)});
      if (response.status === 401 || response.status === 403 || response.status === 429 || response.url.includes('/verify/')) blocked = true;
      if (blocked || !response.ok) throw new Error();
      const html = await response.text();
      if (/<title[^>]*>[^<]*(安全验证|验证码|访问验证)/i.test(html)) {
        blocked = true;
        throw new Error();
      }
      if (!info.isConnected) continue;
      const template = document.createElement('template');
      template.innerHTML = html;
      const data = metadata(template.content);
      if (data.summary || data.tags.length) {
        if (details.size >= 100) details.delete(details.keys().next().value);
        details.set(url, data);
      }
      const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      renderInfo(info, data);
      if (atEnd) window.scrollTo(0, document.documentElement.scrollHeight);
      note.textContent = info.querySelector('.ao3-summary, .ao3-tags') ? '' : '请打开题名查看摘要与关键词';
    } catch {
      note.textContent = blocked ? '已暂停加载，请打开题名查看详情' : '详情暂不可用，请打开题名查看';
    }
  }
  loading = false;
}

if (cnkiResults) document.addEventListener('visibilitychange', loadDetails);

function renderInfo(info, {summary, tags}) {
  if (tags.length && !info.querySelector('.ao3-tags')) {
    const line = part('div', 'ao3-tags');
    tags.forEach((tag, i) => {
      if (i) line.append(', ');
      line.append(part('span', '', tag));
    });
    info.prepend(line);
  }
  if (summary && !info.querySelector('.ao3-summary')) {
    info.append(part('div', 'ao3-summary', summary));
  }
}

function cnkiCard(row) {
  const name = row.querySelector('td.name');
  const link = name?.querySelector('a.fz14, a[href*="/kcms"], a[href*="detail"]') || name?.querySelector('a[href]');
  if (!link) return;
  const table = row.closest('table');
  const headers = table.tHead?.rows[0]?.cells;
  const cells = [...row.cells];
  const field = (cls, pattern) => cells.find(td => pattern.test(headers?.[td.cellIndex]?.textContent.trim() || ''))
    || row.querySelector('td.' + cls);
  const author = field('author', /作者/);
  const source = field('source', /来源/);
  const date = field('date', /发表时间|出版日期/);
  const type = field('data', /数据库|文献类型/);
  const cites = field('quote', /被引/);
  const downloads = field('download', /下载/);
  const data = metadata(row);
  for (const node of row.querySelectorAll('.abstract, .summary, .keywords, .keyword')) {
    if (!node.contains(link)) node.hidden = true;
  }
  row.classList.add('ao3-card');
  table.classList.add('ao3-list');
  name.classList.add('ao3-head');
  let names = '';
  const title = part('span', 'ao3-title');
  title.append(...name.childNodes);
  name.append(title);
  for (const [cell, cls] of [[author, 'ao3-authors'], [source, 'ao3-source']]) {
    if (!cell || !cell.textContent.trim()) continue;
    const span = part('span', cls);
    span.append(...cell.childNodes);
    if (cell === author) {
      names = authors(span);
      name.append(' by ');
    }
    name.append(span);
    cell.classList.add('ao3-hidden');
  }
  const published = date?.textContent.trim().match(/\d{4}(?:[-./]\d{1,2}){0,2}/)?.[0];
  if (published) date.classList.add('ao3-hidden');
  heading(name, type?.textContent.trim() || '文献', published, names,
    cites?.textContent.trim(), row.querySelector('a[href*="download" i], a[title*="下载"], a.downloadlink, a[class*="download" i], [data-title*="下载"]') ? '下载入口' : '');
  for (const [cell, label] of [[cites,'被引：'],[downloads,'下载：']]) {
    const stat = cell || part('td','');
    if (!cell) row.insertBefore(stat, row.lastElementChild);
    stat.dataset.stat = label;
    if (!stat.textContent.trim()) stat.append('0');
  }
  const info = part('td', 'ao3-info');
  row.append(info);
  renderInfo(info, data);
  if (data.summary && data.tags.length) return;
  if (!link.href || link.origin !== location.origin || !/^\/kcms2?\//i.test(link.pathname)) {
    if (!data.summary) info.append(part('small', '', '请打开题名查看详情'));
    return;
  }
  if (details.has(link.href)) return renderInfo(info, details.get(link.href));
  info.dataset.url = link.href;
  info.append(part('small', '', '等待加载论文详情…'));
  visible.observe(info);
}

let filterPanels;
function cnkiChrome(side) {
  filterPanels?.disconnect();
  if (!side) return;
  const headingSelector = 'dl > dt,.group-title,.group-tit,.group-hd';
  const headingNames = /^(主题|来源类别|学科|发表年度|文献来源|作者|机构|基金|研究层次|关键词|文献类型|年度|OA出版)$/;
  const sortNames = /^(年度|作者)(时间|文献量)/;
  const closeText = /^[×✕x]$/i;
  const syncOpen = () => {
    const headings = [...side.querySelectorAll('.ao3-filter-title')];
    for (const heading of headings) {
      const panels = heading.parentElement.querySelectorAll(':scope > dd,:scope > .group-list,:scope > .group-content');
      heading.classList.toggle('ao3-open', [...panels].some(panel => panel.offsetHeight > 0));
    }
    const subject = headings.find(el => /^主题(?:可视化|统计图?)?$/.test(el.textContent.replace(/\s/g,'')));
    for (const tab of side.querySelectorAll('.ao3-topics')) {
      tab.classList.toggle('ao3-collapsed', !!subject && !subject.classList.contains('ao3-open'));
    }
  };
  for (const heading of side.querySelectorAll(headingSelector + ',h3,h4,div')) {
    if (heading.closest('.ao3-sort,li') || heading.parentElement.closest('.ao3-filter-title')) continue;
    const text = heading.textContent.replace(/\s/g, '');
    if (!heading.matches(headingSelector) && (!(headingNames.test(text) || sortNames.test(text)) ||
        heading.querySelector('input,ul,dl'))) continue;
    heading.classList.add('ao3-filter-title');
    heading.classList.toggle('ao3-sort-heading', sortNames.test(text));
    heading.classList.toggle('ao3-topics', /^(主要主题|次要主题)/.test(text));
    for (const control of heading.children) {
      const label = control.textContent.trim();
      if (label && !/^(可视化|统计|统计图)$/.test(label)) continue;
      const hint = [control, ...control.querySelectorAll('[class],[title],[aria-label]')].map(el =>
        [el.getAttribute('class'),el.title,el.getAttribute('aria-label')].join(' ')).join(' ');
      const sort = /可视化|统计|分析|排序|visual|chart|stat|analyse|sort/i.test(label + hint);
      control.classList.toggle('ao3-group-sort', sort);
      control.classList.toggle('ao3-group-arrow', !sort && /展开|收起|折叠|arrow|fold|collapse|toggle|expand|up|down/i.test(hint));
    }
  }
  // 隐藏推荐占位和原生侧栏收起控件。
  for (const el of side.querySelectorAll('#recommend,#recommend2,div,a,button,span,i,em,b')) {
    const close = closeText.test(el.textContent.trim()) || /^(关闭|close)$/i.test(el.title || el.getAttribute('aria-label') || '');
    if (!el.matches('#recommend,#recommend2') && (!close || el.closest('li,.ao3-filter-title'))) continue;
    let block = el;
    while (block.parentElement !== side && /^[\s×✕x]*$/i.test(block.parentElement.textContent) &&
        !block.parentElement.querySelector('input,select,dt,.ao3-apply')) block = block.parentElement;
    block.classList.add('ao3-hide-toggle');
  }
  for (const el of [...side.querySelectorAll('[title],[aria-label]'), ...side.parentElement.children]) {
    if (/收起(?:筛选|分组|侧栏)/.test(el.title || el.getAttribute('aria-label') || '') ||
        (!el.textContent.trim() && el.parentElement === side.parentElement &&
          /toggle|fold|collapse|switch|shrink/i.test(el.className))) el.classList.add('ao3-hide-toggle');
  }
  const edge = side.getBoundingClientRect().right;
  for (const el of [...side.querySelectorAll('a,button,i,span,div'), ...side.parentElement.children]) {
    if (!/^[‹›<>←→]?$/.test(el.textContent.trim()) || el.closest('li,.ao3-group-sort,.ao3-group-arrow')) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.width <= 24 && rect.height >= 24 && rect.height <= 64 &&
        Math.abs(rect.right - edge) <= 24) el.classList.add('ao3-hide-toggle');
  }
  filterPanels = new ResizeObserver(syncOpen);
  for (const panel of side.querySelectorAll('dl > dd,.group-list,.group-content')) filterPanels.observe(panel);
  syncOpen();
}

function cnkiCategories() {
  const candidates = [...document.querySelectorAll('.top-doctype,.ao3-categories'),
    ...document.querySelectorAll('.resource-tabs,.result-type,.search-classify,.search-type,[data-ao3~="ao3-dark"]')];
  for (const el of candidates) {
    if (el.closest('.ao3-nav,.ao3-filters,.ao3-menu') || el.matches('.search-box') ||
        el.parentElement.closest('.ao3-categories') ||
        el.querySelector('.search-box,.ao3-nav,#headerBox,header,table.result-table-list') ||
        /出版来源|我的CNKI/.test(el.textContent)) continue;
    if (!el.textContent.includes('学术期刊') || !el.textContent.includes('学位论文')) continue;
    const list = [el, ...el.querySelectorAll('ul,div')].find(node =>
      node.children.length >= 5 && [...node.children].some(item => item.textContent.trim().startsWith('学术期刊')) &&
      [...node.children].some(item => item.textContent.trim().startsWith('学位论文')));
    if (!list) continue;
    const extraList = el.querySelector('.is-bottom-list');
    if (advanced) el.classList.add('ao3-result-categories');
    else if (el.closest('#ModuleSearch')) el.parentElement.classList.add('ao3-result-categories');
    el.classList.add('ao3-categories','ao3-managed');
    for (const old of [el, ...el.querySelectorAll('.ao3-category-list')]) {
      old.classList.toggle('ao3-category-list', old === list);
    }
    list.classList.add('ao3-category-list');
    if (extraList && extraList !== list) {
      const duplicateLaw = [...extraList.children].find(item =>
        item.matches('li.is-bottom') && (item.querySelector('a[resource="LAW_STATUTE"]') || item.textContent.trim().startsWith('法律法规')));
      duplicateLaw?.classList.add('ao3-category-duplicate');
      extraList.classList.add('ao3-category-list');
    }
    for (const line of el.querySelectorAll('i,span,div,b,em')) {
      if (line.offsetWidth <= 3 && line.offsetHeight > 20 && !line.textContent.trim()) line.classList.add('ao3-divider');
    }
    return el;
  }
}

function headerLinks(root, content) {
  return [...root.querySelectorAll('ul')].find(ul =>
    !content?.contains(ul) && /出版来源|我的CNKI|CNKI AI/.test(ul.textContent) &&
    [...ul.children].some(li => /^检索/.test(li.textContent.trim())));
}

function cnkiHeader(content) {
  const existing = document.querySelector('.ao3-nav');
  if (existing && !existing.contains(content) && !existing.closest('.nxgpheader:not(.ao3-nav)')) return existing;
  const brandSelector = 'a.logo,a[class*="logo" i],[class*="logo" i] a,a:has(img[src*="logo" i]),a:has(img[alt*="知网"]),a:has(img[alt*="CNKI" i]),a[href="https://www.cnki.net/"]';
  const account = document.querySelector('#headerBox');
  let header = document.querySelector('.nxgpheader');
  if (header?.contains(content)) header = undefined;
  // 通过原生品牌、栏目及账户区域定位完整页头，避免把单个菜单当作导航栏。
  for (const anchor of header ? [] : [account, ...document.querySelectorAll(brandSelector)].filter(Boolean)) {
    if (content.contains(anchor) || !anchor.offsetWidth) continue;
    for (let node = anchor.parentElement; node !== document.body && !node.contains(content); node = node.parentElement) {
      if (node.querySelector('.search-box,table.result-table-list')) break;
      if (!/出版来源/.test(node.textContent) || !/我的CNKI|CNKI AI/.test(node.textContent)) continue;
      header = node;
      if (!account || node.contains(account)) break;
    }
    if (header) break;
  }
  if (header) {
    if (existing && existing !== header) existing.classList.remove('ao3-nav','ao3-managed');
    header.classList.add('ao3-nav','ao3-managed');
    headerLinks(header)?.classList.add('ao3-top-links');
    const brand = header.querySelector(brandSelector) || header.querySelector('a:has(img):not(#headerBox *)');
    if (brand && !brand.classList.contains('ao3-brand')) {
      const box = brand.parentElement;
      if (box.children.length === 1 && box.firstElementChild === brand) box.classList.add('ao3-logo-box');
      brand.classList.add('ao3-brand');
      brand.setAttribute('aria-label', '中国知网');
    }
  }
  return header;
}

// 列表原有排序入口仍负责切换及更新网址。
function sortControl(side, scope) {
  if (!side || !scope) return;
  if (side.querySelector(':scope > .ao3-sort') && scope.contains(side.ao3SortTarget)) return;
  const choices = [...scope.querySelectorAll('a,button,li,span')].filter(el =>
    !el.closest('.ao3-sort,table') && !el.querySelector('a,button') &&
    /^(按相关性排序|按日期排序|Sort by relevance|Sort by date|相关度|发表时间|被引|下载|综合)$/.test(el.textContent.trim()));
  const unique = [...new Map(choices.map(el => [el.textContent.trim(),el])).values()];
  if (unique.length < 2) return;
  side.ao3SortTarget = unique[0];
  const sort = part('div', 'ao3-sort');
  const label = part('label', '', 'Sort by');
  const select = document.createElement('select');
  const selected = '.active,.cur,.on,.gs_sel,[aria-current="true"]';
  for (const el of unique) {
    const option = new Option(el.textContent.trim());
    option.selected = !!el.closest(selected);
    select.add(option);
  }
  const apply = () => {
    const choice = unique[select.selectedIndex];
    if (!choice.closest(selected)) choice.click();
    document.querySelector('.ao3-results-title,#gs_res_ccl_mid,table.ao3-list')?.scrollIntoView({block:'start'});
  };
  select.onchange = () => unique[select.selectedIndex].click();
  label.append(select);
  sort.append(label, part('h4', '', 'Include'));
  for (const old of side.querySelectorAll(':scope > .ao3-sort,:scope > .ao3-apply')) old.remove();
  const top = part('button','ao3-apply','Sort and Filter');
  top.type = 'button';
  const bottom = top.cloneNode(true);
  top.onclick = bottom.onclick = apply;
  side.prepend(top,sort);
  side.append(bottom);
  if (side.id === 'gs_bdy_sb') {
    const list = unique[0].closest('ul');
    if (list && unique.every(el => list.contains(el)) && list.querySelectorAll('li').length === unique.length) {
      list.classList.add('ao3-native-sort');
    }
  }
}

function moveSortToolbar() {
  const toolbar = document.querySelector('.toolbar .toolbar-col');
  const sortList = document.querySelector('#sortList,.sort-list-box');
  if (toolbar && sortList && !toolbar.contains(sortList) && !sortList.contains(toolbar)) toolbar.append(sortList);
}

function cnkiLayout(table) {
  // 不移动结果节点，避免破坏站点绑定的筛选事件。
  for (let main = table.closest('.ao3-main') || table; main && main !== document.body; main = main.parentElement) {
    const side = [...main.parentElement.children].find(el => {
      if (el === main || el.querySelector('table.result-table-list')) return false;
      if (el.classList.contains('ao3-filters')) return true;
      const normal = el.offsetWidth >= 150 && el.offsetWidth <= 360 && el.offsetHeight > 120;
      const folded = el.offsetWidth < 40 && (/主要主题|来源类别/.test(el.textContent) || el.querySelector('.group-title,.group-tit'));
      return (normal || folded) && (el.querySelector('input[type=checkbox],.group-tit,.group-title,.group-list') ||
        /主要主题|来源类别|发表年度/.test(el.textContent));
    });
    if (!side || main.offsetWidth < 480) {
      if (main.classList.contains('ao3-main')) break;
      continue;
    }
    main.parentElement.classList.add('ao3-columns');
    main.classList.add('ao3-main');
    side.classList.add('ao3-filters','ao3-managed');
    break;
  }
  const area = table.closest('.ao3-main') || table.parentElement;
  for (const el of area.querySelectorAll(':is(a,span,b,em,strong,button,div):not(table *)')) {
    if (/^(总库|主题定制|检索历史|已选\s*\d+)$/.test(el.textContent.trim())) el.classList.add('ao3-scope');
    if (/^(主题定制|检索历史)$/.test(el.textContent.trim()) && !el.closest('.ao3-scope-button')) el.classList.add('ao3-scope-button');
  }
  for (const el of area.querySelectorAll('[data-ao3~="ao3-dark"], .result-filters, .toolbar, .sort-list-box')) {
    if (!el.contains(table) && el.offsetWidth > 450 && el.offsetHeight <= 80) el.classList.add('ao3-tools','ao3-managed');
  }
  const sortList = document.querySelector('#sortList,.sort-list-box');
  sortControl(area.parentElement.querySelector('.ao3-filters'), sortList || area.querySelector('.ao3-tools') || area);
}

function alignResults() {
  const pager = document.querySelector('.ao3-main #PageNext')?.parentElement ||
    document.querySelector('.ao3-main :is(#pageNum,.pages,.page-num,.pagination,.page-box,.page-list,.laypage_main):has(a)');
  if (pager && !pager.querySelector('table') && pager.querySelectorAll('a').length > 1) {
    pager.classList.add('ao3-pager');
    pager.style.removeProperty('--ao3-center');
    const rect = pager.getBoundingClientRect();
    pager.style.setProperty('--ao3-center', (document.documentElement.clientWidth - rect.left - rect.right) / 2 + 'px');
  }
  const card = document.querySelector('.ao3-card');
  const panel = document.querySelector('.ao3-filters, #gs_bdy_sb');
  if (!card || !panel || !matchMedia('(min-width:760px)').matches) return;
  const top = panel.getBoundingClientRect().top - parseFloat(getComputedStyle(panel).marginTop);
  const gap = card.getBoundingClientRect().top - top;
  if (gap >= 0 && gap < 300) panel.style.setProperty('--ao3-gap', gap + 'px');
}

function resultHeading(scholar) {
  const host = document.querySelector(scholar ? '#gs_bdy' : '.ao3-columns');
  if (!host) return;
  const cards = host.querySelectorAll('.ao3-card');
  if (!cards.length) return;
  const params = new URLSearchParams(location.search);
  const stats = scholar ? document.querySelector('#gs_ab_md') : host.querySelector('.ao3-main');
  if (!scholar && stats) {
    for (const node of stats.querySelectorAll(':is(div,span,p,li,em,b):not(table *)')) {
      if (node.querySelector('table')) continue;
      // 同一个容器还可能包含翻页按钮，只隐藏计数文字。
      if (node.querySelector('a,button,input')) {
        if ([...node.childNodes].some(n => n.nodeType === 3 && n.data.includes('共找到'))) {
          for (const child of [...node.childNodes]) {
            if (child.nodeType === 3 && /共找到|条结果/.test(child.data)) {
              child.replaceWith(part('span', 'ao3-old-count', child.data));
            } else if (child.matches?.('em,b,span') && /^[\d,，]+$/.test(child.textContent.trim())) {
              child.classList.add('ao3-old-count');
            }
          }
        }
        continue;
      }
      if (/^(?:共找到\s*[\d,，]+\s*条结果(?:\s*\d+\s*\/\s*\d+)?|\d+\s*\/\s*\d+)$/.test(node.textContent.trim())) {
        node.classList.add('ao3-old-count');
      }
    }
  }
  const text = (stats?.textContent.slice(0, 800) || '').replaceAll('，', ',');
  const total = (scholar ? '' : document.querySelector('.pagerTitleCell em')?.textContent.trim().match(/[\d,，]+/)?.[0])
    || text.match(/([\d,]+)\s*(?:条结果|篇文献|results?\b)/i)?.[1];
  const query = scholar ? params.get('q') : text.match(/(?:主题|篇名|关键词|全文|作者)[：:]\s*(.+?)(?=主题定制|检索历史|共找到|\n)/)?.[1]?.trim()
    || document.querySelector('#txt_search,.search-box input[type=text],.search-box textarea')?.value;
  const index = scholar ? Number(params.get('start')) + 1 : parseInt(cards[0].cells[0].textContent, 10) || 1;
  const end = index + cards.length - 1;
  const count = total ? Number(total.replaceAll(',', '')).toLocaleString('en-US') : '';
  const label = scholar
    ? index + ' - ' + end + (count ? ' of ' + (/约|about/i.test(text) ? '~' : '') + count : '') + ' Works' + (query ? ' in ' : '')
    : '第 ' + index + '–' + end + ' 条' + (count ? ' · 共 ' + count + ' 条结果' : '') + ' · ';
  let title = document.querySelector('.ao3-results-title');
  if (!title) {
    title = part('h2', 'ao3-results-title');
    host.before(title);
    if (!scholar) title.translate = false;
  }
  const topic = query || (scholar ? '' : '检索结果');
  if (!scholar) {
    const row = document.querySelector('#ModuleSearch .ao3-result-categories');
    if (row && title.nextElementSibling !== row) row.before(title);
  }
  if (title.textContent === label + topic) return;
  title.textContent = label;
  if (query) {
    const link = part('a', '', query);
    link.href = location.href;
    title.append(link);
  } else if (!scholar) title.append(topic);
  return true;
}

function resultNav(scholar) {
  if (scholar) {
    const bar = document.querySelector('#gs_ab');
    const form = document.querySelector('#gs_hdr_frm');
    if (!bar || !form || bar.classList.contains('ao3-bar')) return;
    const links = part('ul', 'ao3-nav-links');
    for (const el of bar.querySelectorAll('a,button')) {
      if (form.contains(el)) continue;
      if (!/个人学术档案|图书馆|my profile|my library/i.test(el.textContent)) continue;
      const item = part('li', '');
      item.append(el);
      links.append(item);
    }
    if (links.children.length) bar.prepend(links);
    bar.classList.add('ao3-bar');
    if (!bar.contains(form)) bar.append(form);
    return;
  }

  const search = document.querySelector('#txt_search')?.closest('.search-box') || document.querySelector('.search-box');
  if (!search) return;
  const field = search.querySelector('#txt_search') || search.querySelector('input[type=text],textarea');
  const submit = search.querySelector('.search-btn,button[type=submit],input[type=submit]');
  cnkiHeader(search);
  const category = cnkiCategories();
  let searchGroup = search.closest('.ao3-native-search') || search;
  // 保留完整检索控件容器，搜索表单单独放入红色导航栏。
  for (let parent = searchGroup.parentElement; parent.matches('.search-box-wrap,.search-main'); parent = parent.parentElement) {
    if ((category && parent.contains(category)) || parent.querySelector('.ao3-nav,#headerBox,table.result-table-list')) break;
    searchGroup = parent;
  }
  let bar = searchGroup.closest('.ao3-cn-search');
  if (!bar) {
    bar = part('nav','ao3-cn-search ao3-managed ao3-result-nav');
    searchGroup.before(bar);
    bar.append(searchGroup);
  }
  searchGroup.classList.add('ao3-native-search');
  searchGroup.querySelector('.input-box > .sort.reopt')?.classList.add('ao3-search-choice');

  if (field) {
    field.classList.add('ao3-query');
    const wrap = field.parentElement;
    if (wrap !== search && !wrap.contains(submit) && !wrap.querySelector('ul,dl,select')) wrap.classList.add('ao3-query-wrap');
    if (submit) {
      let line = wrap;
      while (line !== searchGroup && !line.contains(submit)) line = line.parentElement;
      if (line !== searchGroup) line.classList.add('ao3-search-line');
    }
  }
  if (submit) {
    submit.classList.add('ao3-search-submit');
    if (submit.matches('input')) {
      if (!/搜索|检索/.test(submit.value)) submit.value = '搜索';
    } else {
      submit.classList.add('ao3-icon-submit');
      if (!submit.hasAttribute('aria-label')) submit.setAttribute('aria-label','搜索');
    }
  }
  for (const control of searchGroup.querySelectorAll('a,button,input[type=button]')) {
    if (/^(结果中检索|检索设置)$/.test((control.value || control.textContent).trim())) control.classList.add('ao3-search-action');
  }
  for (const menu of searchGroup.querySelectorAll('ul:not(.ao3-search-menu),dl:not(.ao3-search-menu),[role=listbox]:not(.ao3-search-menu)')) {
    if (/主题/.test(menu.textContent) && /篇名|关键词|作者/.test(menu.textContent)) {
      menu.classList.add('ao3-search-menu');
      const trigger = menu.closest('.sort.reopt') || menu.parentElement;
      if (trigger.contains(field) || trigger.contains(submit)) continue;
      trigger.classList.add('ao3-search-choice');
      menu.addEventListener('click', () => trigger.classList.add('ao3-search-picked'));
      trigger.addEventListener('pointerenter', () => trigger.classList.remove('ao3-search-picked'));
      trigger.addEventListener('focusin', () => trigger.classList.remove('ao3-search-picked'));
    }
  }
}



const headerSelector = '.ao3-nav,.ao3-paper-header,#headerBox,header,.header,#Recommendation';

function matchesOrContains(node, selector) {
  return node.nodeType === 1 && (node.matches(selector) || node.querySelector(selector));
}

function headerChanged(target, nodes) {
  const selector = headerSelector + ',[class*="login" i]';
  return nodes.length && (target.closest(selector) || nodes.some(node =>
    matchesOrContains(node, selector) || /更新\s*通知|使用帮助|帮助中心|充值中心|购买知网卡/.test(node.textContent)));
}

function utilityMenus(roots) {
  for (const nav of roots) {
    for (const panel of nav.querySelectorAll('ul,dl,div,section,p,span,li,dd')) {
      if (panel.closest('.ao3-utility,.ao3-notifications,#Recommendation .dropdown-arrow-r')) continue;
      const text = panel.textContent;
      if (/出版来源(?!导航)|机构登录|个人登录|读者服务|更新通知/.test(text)) continue;
      const trigger = panel.parentElement;
      const recharge = /^(充值中心购买知网卡|购买知网卡充值中心)$/.test(text.replace(/[\s|｜]/g,''));
      if (!recharge && !/使用帮助|帮助中心/.test(text) &&
          !(panel.querySelector('a') && (trigger.matches('[title*="帮助"],[class*="help" i]') ||
            trigger.querySelector(':scope > [title*="帮助"],:scope > [aria-label*="帮助"]')))) continue;
      if (!recharge) {
        const style = getComputedStyle(panel);
        if (!['absolute','fixed'].includes(style.position) && style.display !== 'none') continue;
      }
      panel.classList.remove('ao3-menu','ao3-end');
      panel.classList.add('ao3-utility');
      if (recharge) {
        panel.classList.add('ao3-recharge');
        panel.querySelectorAll('a')[1]?.classList.add('ao3-recharge-next');
      }
      trigger.classList.add('ao3-utility-trigger');
      for (const node of panel.querySelectorAll('a')) {
        const separator = node.nextSibling;
        if (separator?.nodeType === 3 && /^[\s|｜]+$/.test(separator.data)) separator.remove();
      }
    }
    if (nav.querySelector('.ao3-notifications') || !/更新\s*通知/.test(nav.textContent)) continue;
    let popup = [...nav.querySelectorAll('*')].reverse().find(el =>
      /更新\s*通知/.test(el.textContent) && !el.matches('script,style'));
    if (!popup || popup.closest('.ao3-notifications')) continue;
    const shared = el => el === nav || /充值|机构登录|个人登录|出版来源/.test(el.textContent);
    while (!shared(popup.parentElement) && !/查看\s*更多/.test(popup.textContent)) popup = popup.parentElement;
    if (shared(popup) || !/查看\s*更多/.test(popup.textContent)) continue;
    // 取包含通知正文的整个弹层，避免原站定位与正文偏移叠加。
    while (!shared(popup.parentElement) && !shared(popup.parentElement.parentElement) &&
           (getComputedStyle(popup.parentElement).position === 'absolute' ||
           (popup.parentElement.childElementCount === 1 &&
            (popup.parentElement.offsetWidth === 0 || popup.parentElement.offsetWidth > 80)))) {
      popup = popup.parentElement;
    }
    const bell = shared(popup.parentElement) ? popup.previousElementSibling : popup.parentElement;
    popup.classList.remove('ao3-menu','ao3-end');
    popup.classList.add('ao3-notifications');
    const more = [...popup.querySelectorAll('a,button,span,div,p')].reverse().find(el => /^查看\s*更多$/.test(el.textContent.trim()));
    if (more) (more.closest('a,button') || more).classList.add('ao3-view-more');
    if (bell && !shared(bell) && (bell.contains(popup) || bell.offsetWidth <= 80)) {
      const width = bell.offsetWidth;
      bell.style.setProperty('--bell-width', (width && width <= 80 ? width : 24) + 'px');
      bell.classList.add('ao3-bell');
    }
  }
}

function headerMenus() {
  const roots = [...document.querySelectorAll(headerSelector)].filter(root => !root.parentElement.closest(headerSelector));
  roots.forEach(markLogin);
  utilityMenus(roots);
  const menus = document.querySelectorAll('.ao3-nav :is(div,ul,dl,section), .ao3-categories :is(li,.ao3-trigger) > :is(ul,dl,.menu,div:has(ul,dl),div[class*="menu" i],.dropdown-menu,[class*="subnav" i],[class*="sub-menu" i])');
  for (const menu of menus) {
    if (menu.closest('.ao3-menu *,.ao3-utility-trigger,.ao3-notifications,.ao3-bell') ||
        menu.matches('.ao3-category-list,.ao3-categories') || !menu.querySelector('a,li,dd')) continue;
    // 登录面板可能在普通菜单初始化后才填充。
    if (menu.closest('#headerBox,[class*="login" i],[id*="login" i],[class*="account" i]') ||
        menu.querySelector('iframe,#headerBox,[href*="login" i],.ao3-brand,input') || /登录|退出|注册|个人中心/.test(menu.textContent)) {
      menu.classList.remove('ao3-menu','ao3-end');
      continue;
    }
    const style = getComputedStyle(menu);
    if (!menu.classList.contains('ao3-menu') && style.position !== 'absolute' && style.position !== 'fixed' && style.display !== 'none') continue;
    const trigger = menu.parentElement;
    if (!trigger.closest('.ao3-categories') && !/检索|出版来源|CNKI|总库|资源|服务/.test(trigger.innerText)) continue;
    if (trigger.offsetWidth > 340 || !trigger.textContent.trim()) continue;
    trigger.classList.add('ao3-trigger');
    menu.classList.add('ao3-menu');
    menu.classList.toggle('ao3-end', trigger.getBoundingClientRect().left + menuWidth > innerWidth);
  }
  // 两个知网页面的白栏从同一组原生栏目识别尺寸和选中态。
  for (const item of document.querySelectorAll('.ao3-nav :is(li,div,a,span,.ao3-trigger)')) {
    if (item.closest('.ao3-menu,.ao3-utility,.ao3-notifications,#headerBox') ||
        item.parentElement.closest('.ao3-top-item') || item.offsetHeight < 40 || item.offsetWidth > 240) continue;
    const text = item.innerText.trim();
    const label = /^(总库|检索|CNKI AI|出版来源|我的CNKI)/.exec(text)?.[0];
    if (!label || (!item.matches('li,.ao3-trigger') && label !== text)) continue;
    item.classList.add('ao3-top-item');
    item.classList.toggle('ao3-current', label === '检索');
  }
}

function markLogin(root) {
  for (const el of root.querySelectorAll('a,button,span,input[type=button],div')) {
    if (el.childElementCount && !el.matches('a,button')) continue;
    if (!/^(机构登录|个人登录)$/.test((el.matches('input') ? el.value : el.textContent).trim())) continue;
    const button = el.closest('a,button,input,[role=button]') || el;
    button.classList.add('ao3-signin');
  }
}

function removeFallbackHeader() {
  document.querySelector('[data-ao3-placeholder]')?.remove();
  const old = document.querySelector('.ao3-paper-header');
  old?.querySelector('.ao3-paper-brand:not(.ao3-brand)')?.remove();
  old?.querySelector('.ao3-paper-brand.ao3-brand')?.classList.remove('ao3-paper-brand');
  old?.classList.remove('ao3-paper-header');
}

// 详情页复用白色原生页头，检索框使用已有的文献知网节红栏。
function paperNav(paper) {
  const header = cnkiHeader(paper);
  if (!header) return pageNav(paper, null);
  document.querySelector('.ao3-page-nav')?.remove();
  removeFallbackHeader();
  const bar = document.querySelector('.ao3-node-bar');
  if (!bar || bar.querySelector('.ao3-native-search') || !headerLinks(header)) return;
  const form = part('form','ao3-native-search');
  form.action = '/kns8s/defaultresult/index';
  const field = part('input','ao3-query');
  field.name = 'kw';
  field.required = true;
  field.setAttribute('aria-label','检索词');
  form.append(field,part('button','ao3-search-submit','搜索'));
  bar.append(form);
}

function pageNav(content, header) {
  let nav = document.querySelector('.ao3-page-nav');
  if (header) removeFallbackHeader();
  if (nav) {
    if (header && nav.previousElementSibling !== header) header.after(nav);
    return;
  }
  header ||= document.querySelector('body > .header,body > header,#header,.top-header');
  if (!header || header.contains(content)) {
    header = part('header','');
    header.dataset.ao3Placeholder = '';
    document.body.prepend(header);
  }
  if (!header.classList.contains('ao3-nav')) {
    header.classList.add('ao3-paper-header');
    if (!header.querySelector('.logo,[class*="logo" i],a[href*="www.cnki.net"]')) {
      const brand = part('a','ao3-paper-brand','中国知网');
      brand.href = 'https://www.cnki.net/';
      header.prepend(brand);
    }
  }
  nav = part('nav','ao3-page-nav');
  for (const [label,url] of [['首页','https://www.cnki.net/'],['高级检索','/kns8s/AdvSearch'],['出版物检索','https://navi.cnki.net/knavi']]) {
    const link = part('a','',label);
    link.href = url;
    if (advanced && label === '高级检索') link.setAttribute('aria-current','page');
    nav.append(link);
  }
  header.after(nav);
}

function advancedLayout() {
  const input = document.querySelector('#gradetxt,.adv-search,.search-main,.search-form,.search-box-wrap,main form') ||
    document.querySelector('main input,.search-box input,textarea,form input[type=text],input[type=search],input[type=text]');
  const criteria = input?.closest('.adv-search,.search-main,.search-box-wrap,.search-form,form,.search-box') ||
    document.querySelector('.adv-search,.search-main,.search-box-wrap,.search-box,main') || input?.parentElement;
  if (!input || !criteria || criteria === document.body) return;
  document.body.classList.add('ao3-advanced');
  pageNav(criteria, cnkiHeader(criteria));
  criteria.classList.add('ao3-criteria','ao3-managed');
  if (!document.querySelector('h1,.ao3-adv-heading')) criteria.before(part('h1','ao3-adv-heading','高级检索'));
  for (const menu of criteria.querySelectorAll('.sort > .sort-list')) menu.classList.add('ao3-search-menu');
  cnkiCategories();
  for (const card of document.querySelectorAll('#editor-recommd-wrap .detail-list > dd:has(> h6 > a):has(> .baseinfo):not(.ao3-card)')) {
    const title = card.querySelector(':scope > h6');
    const info = card.querySelector(':scope > .baseinfo');
    const author = info.querySelector('span:has(a[id="author"])');
    const source = info.querySelector('span:has(a[id="journal"])');
    const date = info.querySelector('span:has(.nopointer)');
    const type = info.querySelector(':scope > em');
    const counts = card.querySelector('.opts-count');
    const citations = counts?.querySelector('li:first-child em')?.textContent.trim();
    const head = part('div','ao3-head');
    card.classList.add('ao3-card','ao3-managed');
    title.classList.add('ao3-title');
    author?.classList.add('ao3-authors');
    source?.classList.add('ao3-source');
    date?.classList.add('ao3-date');
    title.before(head);
    head.append(title,info);
    heading(head, type?.textContent.trim() || '文献', '', author ? authors(author) : '',
      citations, card.querySelector('.opts-btn .downloadlink') ? '下载入口' : '');
    if (type && counts) {
      const item = part('li','');
      item.append(type);
      counts.prepend(item);
    }
    card.querySelector(':scope > .abstract')?.classList.add('ao3-summary');
  }
}

const paperParts = 'h1,.article-title,.doc-title,.paper-title,.row,.btns,#ChDivSummary,#abstract_text,.abstract-text,.abstract,.summary-text,[itemprop="abstract"],[itemprop="headline"]';
function paperDrawer(extra, left = false) {
  const cls = left ? 'ao3-contents' : 'ao3-paper-extra';
  if (extra.classList.contains(cls)) return;
  extra.classList.add(cls);
  extra.id ||= left ? 'ao3-contents' : 'ao3-services';
  let toggle = document.querySelector(left ? '.ao3-drawer-toggle.ao3-left' : '.ao3-drawer-toggle:not(.ao3-left)');
  if (!toggle) {
    toggle = part('button','ao3-drawer-toggle');
    toggle.type = 'button';
    toggle.classList.toggle('ao3-left',left);
    toggle.textContent = left ? '目录' : '服务';
    document.body.append(toggle);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.click();
        toggle.focus();
      }
    });
  }
  toggle.setAttribute('aria-controls', extra.id);
  const show = open => {
    extra.hidden = !open;
    toggle.title = (open ? '收起' : '展开') + (left ? '目录' : '服务推荐和 AI');
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.onclick = () => show(extra.hidden);
  show(false);
}

function paperContents(paper) {
  if (document.querySelector('.ao3-contents')) return;
  const list = [...document.querySelectorAll('ul,ol')].find(el =>
    !el.contains(paper) && !el.closest('.ao3-nav,.ao3-paper-extra,.ao3-related,footer') &&
    (paper.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING || el.closest('[class*="catalog" i],[class*="outline" i],[class*="directory" i]')) &&
    [...el.querySelectorAll('li')].filter(item => /^\d+(?:\.\d+)*[、.\s]+\S/.test(item.textContent.trim())).length >= 2);
  if (!list) return;
  let panel = list;
  while (panel.parentElement !== document.body && !panel.parentElement.contains(paper) &&
         !panel.parentElement.querySelector('h1,.ao3-node-bar,.ao3-publication,.ao3-facts,.ao3-nav')) {
    panel = panel.parentElement;
  }
  list.classList.add('ao3-outline');
  paperDrawer(panel,true);
  list.addEventListener('click', e => {
    if (!panel.hidden && e.target.closest('li')) document.querySelector('.ao3-drawer-toggle.ao3-left')?.click();
  });
}

function paperActions(root) {
  const icons = {cite:'引用',quote:'引用',collect:'收藏',share:'分享',print:'打印',subscribe:'订阅',note:'笔记',recommend:'推荐',like:'点赞'};
  for (const el of root.querySelectorAll('[title],[aria-label],[data-title],[data-original-title],[class*="icon-"],[class*="btn-"]')) {
    if (el.closest('header,nav,footer,.ao3-facts,.ao3-action,.ao3-paper-extra,.ao3-related')) continue;
    const name = (el.title || el.getAttribute('aria-label') || el.dataset.title || el.dataset.originalTitle || icons[el.className.toString().match(/(?:icon|btn)-(\w+)/)?.[1]] || '').trim();
    if (!/^(?:取消|添加|导出|复制|查看|论文|文献|在线|生成|加入|CNKI\s*)?(?:引用|参考文献|收藏|分享|打印|订阅|关注|笔记|记笔记|推荐|荐购|纠错|反馈|点赞|赞|AI|AI阅读|AI问答|AI分析|导出与分析|导出参考文献|收藏夹|推荐给朋友|引用格式|记事本|关注本文|下载引用)$/.test(name)) continue;
    const action = el.closest('a,button,[role=button],li') || el;
    if (action.querySelector('ul,form') || action.textContent.trim().length > 14) continue;
    action.dataset.ao3Label = name;
    if (!action.hasAttribute('aria-label')) action.setAttribute('aria-label', name);
    action.classList.add('ao3-action','ao3-text-action');
    if (action.id === 'addfavtokpc' && !action.dataset.ao3CollectBound) {
      const nativeCollect = action.querySelector('a[onclick*="AddFavToMyCnki"]');
      if (nativeCollect) {
        action.dataset.ao3CollectBound = 'true';
        action.addEventListener('click', event => {
          if (!nativeCollect.contains(event.target)) nativeCollect.click();
        });
      }
    }
    const bar = action.parentElement.matches('li') ? action.parentElement.parentElement : action.parentElement;
    if (bar.querySelectorAll('[title],[aria-label],[data-title]').length >= 2 && !bar.querySelector('h1,.ao3-paper')) bar.classList.add('ao3-tool-row');
  }
}

function paperKudos() {
  const summary = document.querySelector('.ao3-summary-row');
  const reading = document.querySelector('.ao3-reading');
  if (!summary || !reading) return;
  const range = document.createRange();
  range.setStartAfter(summary);
  range.setEndBefore(reading);
  if (range.collapsed) return;
  const like = [...document.querySelectorAll('body.ao3-detail span.stats-sprites.dfr-num')]
    .find(el => range.intersectsNode(el));
  if (!like) return;
  like.classList.add('ao3-kudos','ao3-action','ao3-text-action');
  like.dataset.ao3Label = 'Kudos ♥';
  like.setAttribute('aria-label','Kudos ♥');
  reading.prepend(like);
  const notice = part('div','ao3-kudos-notice');
  notice.setAttribute('role','status');
  notice.hidden = true;
  reading.after(notice);
  const selected = '.active,.selected,.liked,.on,[title*="取消点赞"],[aria-pressed="true"]';
  let pressed = like.matches(selected) || !!like.querySelector(selected);
  like.setAttribute('aria-pressed', String(pressed));
  like.addEventListener('click', () => {
    pressed = !pressed;
    like.setAttribute('aria-pressed', String(pressed));
    notice.classList.toggle('ao3-removed', !pressed);
    notice.textContent = pressed ? 'Thank you for leaving kudos!' : 'You have removed your kudos.';
    notice.hidden = false;
  }, true);
}

function readingLayout() {
  // 顶部工具栏也有 AI 阅读，只以下载按钮附近的操作组为准。
  const download = [...document.querySelectorAll('.ao3-read-action')].find(el =>
    !el.closest('.ao3-paper-extra,.ao3-tool-row') && /^(CAJ|PDF)下载$/i.test(el.textContent.replace(/\s/g,'')));
  if (!download) return;
  let bar = download.parentElement;
  while (bar && bar !== document.body && !bar.querySelector('h1,.ao3-paper')) {
    const actions = [...bar.querySelectorAll('.ao3-read-action')];
    if (actions.some(a => /阅读/.test(a.textContent))) {
      bar.classList.add('ao3-reading');
      for (const action of actions) {
        for (let group = action.parentElement; group !== bar; group = group.parentElement) {
          group.classList.add('ao3-reading-group');
        }
      }
      break;
    }
    bar = bar.parentElement;
  }
  if (!bar?.classList.contains('ao3-reading')) return;
  for (let outer = bar; outer && outer !== document.body; outer = outer.parentElement) {
    if (outer.querySelector('h1,.ao3-paper,.ao3-related')) break;
    if (outer !== bar) outer.classList.add('ao3-reading-outer');
    for (const child of outer.children) {
      if (!child.contains(bar) && /扫码阅读/.test(child.textContent)) child.classList.add('ao3-scan');
    }
  }
  const scan = document.querySelector('.ao3-scan:not(.ao3-rights *)');
  const copyright = document.querySelector('.ao3-copyright:has(> img)') ||
    document.querySelector('.ao3-copyright:not(:has(.ao3-copyright))');
  if (scan && copyright && !scan.contains(copyright) && !copyright.contains(scan)) {
    let strip = bar;
    while (strip.parentElement.matches('.ao3-reading-outer')) strip = strip.parentElement;
    const rights = part('div','ao3-rights');
    rights.append(scan,copyright);
    const notice = document.querySelector('.ao3-kudos-notice');
    (notice || strip).after(rights);
  }
}

function scholarFooter() {
  const body = document.querySelector('#gs_bdy:has(#gs_res_ccl_mid)');
  if (!body) return;
  const pager = body.querySelector('#gs_n') || document.querySelector('#gs_n');
  if (pager && body.contains(pager)) body.after(pager);
  const anchor = pager || body;
  if (document.querySelector('.ao3-suggestions') && !body.querySelector('.gs_qsuggest')) return;
  const heading = [...body.querySelectorAll('h2,h3,h4,.gs_rt,.gs_qsuggest_title,div:not(.ao3-card *),span:not(.ao3-card *)')].find(el =>
    el.childElementCount <= 1 && /^(相关搜索|相關搜尋|Related searches)$/i.test(el.textContent.trim()));
  if (!heading) return;
  let group = heading.parentElement;
  while (group && group !== body && group.querySelectorAll('a[href]').length < 2) group = group.parentElement;
  if (!group || group === body || group.querySelector('.ao3-card,#gs_bdy_sb,form') || group.id === 'gs_res_ccl_mid') return;
  const footer = part('section','ao3-suggestions');
  const list = part('div','ao3-suggest-list');
  footer.append(part('h3','ao3-suggest-title',heading.textContent.trim()),list);
  list.append(...group.querySelectorAll('a[href]'));
  group.remove();
  document.querySelector('.ao3-suggestions')?.remove();
  const bottom = document.querySelector('#gs_ftr');
  if (bottom) bottom.before(footer);
  else anchor.after(footer);
}

function paperTools(root) {
  paperActions(root);
  for (const el of root.querySelectorAll('a,button,input[type=button],li,span,div,h1,h2,h3,h4,p,strong')) {
    if (el.childElementCount > 4 || el.closest('.ao3-facts,.ao3-paper-extra,.ao3-read-action')) continue;
    const text = (el.value || el.textContent).toString().replace(/\s/g,'');
    if (/^[©ⓒ]?中国知网网络首发[，,]未经许可[，,]禁止转载、摘编[。.]?$/.test(text) &&
        !el.closest('.ao3-rights') && !el.querySelector('ul,ol,button')) el.classList.add('ao3-copyright');
    if (text === '文献知网节' && !el.closest('.ao3-node-bar')) {
      let node = el;
      while (node.parentElement !== document.body && node.parentElement.textContent.trim() === '文献知网节') node = node.parentElement;
      node.classList.add('ao3-node-bar');
    }
    if (/^(CNKIAI阅读|AI阅读|HTML阅读|原版阅读|在线阅读|CAJ下载|PDF下载|我是作者[，,]?免费下载)$/.test(text)) {
      const action = el.closest('a,button,[role=button]') || el.querySelector('a,button,[role=button]') || el;
      action.classList.add('ao3-action','ao3-read-action');
    }
    if (/^(相关文献推荐|主编推荐|相似文献)$/.test(text)) {
      el.classList.add('ao3-section-name');
      let block = el.parentElement;
      while (block && block !== document.body && !block.querySelector('a,ul')) block = block.parentElement;
      if (block && block !== document.body && !block.querySelector('h1')) block.classList.add('ao3-related');
    }
  }
  readingLayout();
}

function publicationRow(facts) {
  if (!facts.isConnected || document.querySelector('.ao3-publication')) return;
  const tools = document.querySelector('.ao3-tool-row:has([data-ao3-label="引用"]):has([data-ao3-label="收藏"])');
  const link = [...document.querySelectorAll('a')].find(a => a.textContent.includes('查看该刊数据库收录来源'));
  if (!tools || !link) return;
  let source = link.parentElement;
  while (!source.textContent.includes('网络首发时间') && source.parentElement !== document.body &&
         source.parentElement.textContent.includes('网络首发时间') &&
         !source.parentElement.contains(tools) && !source.parentElement.contains(facts)) source = source.parentElement;
  if (source.contains(tools) || source.contains(facts) || source.querySelector('h1')) return;
  const previous = [source.parentElement, tools.parentElement];
  const line = part('div','ao3-publication');
  source.classList.add('ao3-source');
  line.append(source);
  if (!source.textContent.includes('网络首发时间')) {
    const date = [...document.querySelectorAll('span,p,div')].find(el =>
      el.textContent.length < 100 && el.textContent.includes('网络首发时间') && !el.contains(tools));
    if (date) {
      previous.push(date.parentElement);
      date.classList.add('ao3-source');
      line.append(date);
    }
  }
  line.append(tools);
  facts.before(line);
  for (let node of previous) {
    while (node && node !== document.body && !node.contains(facts) && !node.textContent.trim() &&
           !node.querySelector('img,button,input,iframe')) {
      node.classList.add('ao3-vacated');
      node = node.parentElement;
    }
  }
  for (let node = facts.parentElement.parentElement; node && node !== document.body && !node.querySelector('.ao3-nav'); node = node.parentElement) {
    node.classList.add('ao3-paper-path');
  }
}

function paperLayout() {
  const meta = name => document.querySelector('meta[name="' + name + '" i]')?.content.trim();
  let summary = document.querySelector('#ChDivSummary,#abstract_text,.abstract-text,.abstract,.summary-text,[itemprop="abstract"]');
  let title = document.querySelector('.brief h1,.wx-tit h1,.doc h1,.article-title,.doc-title,.paper-title,[itemprop="headline"],main h1') || document.querySelector('h1:not(header *, .header *)');
  const name = meta('citation_title') || meta('DC.Title') || document.querySelector('meta[property="og:title"]')?.content;
  if (!title && !name && !summary) return;
  const anchor = title || summary;
  let paper = anchor?.closest('.brief,.article-content,.doc,article,main,.main') || document.querySelector('main,article,.brief,.doc');
  if (!paper || (anchor && !paper.contains(anchor)) || (summary && !paper.contains(summary))) {
    paper = anchor?.parentElement;
    while (paper && summary && !paper.contains(summary)) paper = paper.parentElement;
  }
  if (!paper || paper === document.body || paper === document.documentElement) return;
  if (!title) {
    title = part('h1','',name || document.title.replace(/\s*[-_]\s*中国知网.*$/, ''));
    paper.prepend(title);
  }
  const summaryLabel = [...paper.querySelectorAll('.rowtit,strong,b,label,span,dt,em,div,p')].find(el =>
    !el.closest('.ao3-facts') && /^摘\s*要\s*[:：]?$/.test(el.textContent.trim()));
  if (summaryLabel && !summaryLabel.parentElement.contains(title)) {
    summary = summaryLabel.parentElement.closest('.row') || summaryLabel.parentElement;
    summaryLabel.classList.add('rowtit');
  }
  if (!summary && meta('citation_abstract')) {
    summary = part('div','abstract-text',meta('citation_abstract'));
    paper.append(summary);
  }
  const summaryMore = paper.querySelector('#ChDivSummaryMore');
  if (summaryMore && !summaryMore.dataset.ao3Expanded) {
    const collapsed = document.body.classList.contains('ao3-detail')
      ? summaryMore.style.display !== 'none'
      : getComputedStyle(summaryMore).display !== 'none';
    if (collapsed) {
      summaryMore.dataset.ao3Expanded = 'true';
      summaryMore.click();
    }
  }
  title.classList.add('ao3-paper-title');
  paper.classList.add('ao3-paper');
  document.body.classList.add('ao3-detail');
  paperTools(document.body);
  paperNav(paper);
  for (let column = paper; column.parentElement !== document.body; column = column.parentElement) {
    const extra = [...column.parentElement.children].find(el => el !== column &&
      el.matches('aside,div,section') && /服务推荐|AI文献综述/.test(el.textContent));
    if (!extra) continue;
    column.parentElement.classList.add('ao3-paper-frame');
    column.classList.add('ao3-paper-column');
    paperDrawer(extra);
    break;
  }
  const byline = paper.querySelector('#authorpart,.author,.authors,.author-list,[itemprop="author"],.ao3-byline');
  if (byline) byline.classList.add('ao3-byline');
  else {
    const authors = [...document.querySelectorAll('meta[name="citation_author" i]')].map(el => el.content);
    if (authors.length) title.after(part('div','ao3-byline',authors.join('; ')));
  }


  const facts = paper.querySelector('.ao3-facts') || part('section', 'ao3-facts');
  const labels = [...paper.querySelectorAll('.row .rowtit:not(.ao3-facts *)')];
  const summaryRow = summary?.querySelector('.rowtit') ? summary : summary?.closest('.row,.abstract') || (summary?.parentElement.querySelector(':scope > .rowtit') ? summary.parentElement : summary);
  if (summaryRow) {
    summaryRow.classList.add('ao3-summary-row');
    let heading = summaryRow.querySelector('.rowtit');
    if (!heading) heading = part('span','rowtit','摘要：');
    if (heading !== summaryRow.firstElementChild) summaryRow.prepend(heading);
  }
  const fields = [
    ['来源','citation_journal_title'], ['发表时间','citation_publication_date'],
    ['卷','citation_volume'], ['期','citation_issue'], ['DOI','citation_doi'], ['关键词','keywords']
  ];
  if (!facts.isConnected) for (const [label,name] of fields) {
    const value = meta(name) || (name === 'citation_publication_date' && meta('citation_date'));
    if (!value || labels.some(el => el.textContent.includes(label))) continue;
    const row = part('div','');
    row.append(part('span','ao3-field',label + '：'), part('span','ao3-value',value));
    facts.append(row);
  }
  for (const label of labels) {
    let row = label.parentElement;
    if (row.children.length === 1 && row.textContent.trim() === label.textContent.trim() && !row.matches('.row')) row = row.parentElement;
    if (row.contains(summary) || row.contains(title) || row.closest('.btns,.ao3-summary-row')) continue;
    if (!/关键词|基金|分类号|专辑|专题|DOI|来源|发表时间|页码|机构|语种|作者单位|文献类型|网络首发|在线公开时间/.test(label.textContent)) continue;
    // 一个原站 row 可包含多组字段。单独取值，避免继承原来的浮动和窄列宽度。
    const field = part('div','');
    const content = part('div','ao3-value');
    const start = label.parentElement === row ? label : label.parentElement;
    while (start.nextSibling && !start.nextSibling.matches?.('.rowtit')) content.append(start.nextSibling);
    field.append(part('span','ao3-field',label.textContent.trim()), content);
    facts.append(field);
    start.remove();
    if (!row.children.length && !row.textContent.trim()) row.hidden = true;
  }
  if (facts.childElementCount && !facts.isConnected) paper.prepend(facts);
  const actions = paper.querySelector('.btns,.operate-btn,.download-btns,.btn-group');
  if (actions && !actions.closest('.ao3-publication') && !actions.matches('.ao3-reading,.ao3-reading-group,.ao3-reading-outer') && !actions.contains(title) && !actions.classList.contains('ao3-paper-buttons')) {
    actions.classList.add('ao3-paper-buttons');
    paper.prepend(actions);
  }
  publicationRow(facts);
  paperContents(paper);
}

function watchCnkiPage() {
  if (advanced) {
    recolor(document.body);
    advancedLayout();
  } else paperLayout();
  headerMenus();
  let kudosFrame;
  const updateKudos = () => {
    if (!detail || kudosFrame || document.querySelector('.ao3-kudos')) return;
    kudosFrame = requestAnimationFrame(() => { kudosFrame = 0; paperKudos(); });
  };
  updateKudos();
  new MutationObserver(records => {
    let navChanged = false;
    let layoutChanged = false;
    let toolsChanged = false;
    let contentsChanged = false;
    for (const {target,addedNodes} of records) {
      if (!addedNodes.length || target.closest('.ao3-card')) continue;
      const nodes = [...addedNodes].filter(node => node.isConnected);
      if (!nodes.length) continue;
      navChanged ||= !!headerChanged(target, nodes);
      if (advanced) {
        nodes.forEach(recolor);
        layoutChanged ||= nodes.some(node => matchesOrContains(node,'.top-doctype,.detail-list,.sort-list,dd:has(> h6 > a)'));
        continue;
      }
      if (target.closest('.ao3-facts,.ao3-paper-buttons,.ao3-page-nav,.ao3-node-bar')) continue;
      layoutChanged ||= nodes.some(node => matchesOrContains(node,paperParts) ||
        /^摘\s*要\s*[：:]/.test(node.textContent.trim()) || /服务推荐|AI文献综述/.test(node.textContent));
      toolsChanged ||= nodes.some(node => /文献知网节|阅读|下载|禁止转载|相关文献推荐|主编推荐|相似文献/.test(node.textContent) ||
        matchesOrContains(node,'[title],[aria-label]'));
      contentsChanged ||= nodes.some(node => matchesOrContains(node,'li,ul,ol'));
    }
    if (advanced) {
      if (navChanged || layoutChanged || !document.querySelector('.ao3-criteria')) advancedLayout();
    } else {
      if (layoutChanged) paperLayout();
      else {
        if (toolsChanged) paperTools(document.body);
        const paper = document.querySelector('.ao3-paper');
        if (paper && contentsChanged) paperContents(paper);
        if (paper && (navChanged || toolsChanged)) paperNav(paper);
      }
      updateKudos();
    }
    if (navChanged || (advanced && layoutChanged)) headerMenus();
  }).observe(document.body, {childList:true, subtree:true});
}


function scholarFilters() {
  for (const link of document.querySelectorAll('#gs_bdy_sb_in a,#gs_bdy_sb_in button')) {
    if (/创建快讯|Create alert/i.test(link.textContent)) link.classList.add('ao3-alert-link');
  }
  const groups = [
    ['时间', /时间不限|自定义范围|Any time|Custom range/i],
    ['语言', /不限语言|中文网页|Any language/i],
    ['类型', /类型不限|评论性文章|Any type|Review articles/i]
  ];
  for (const list of document.querySelectorAll('#gs_bdy_sb_in ul:not(.ao3-native-sort,.ao3-options)')) {
    const group = groups.find(([, pattern]) => pattern.test(list.textContent));
    if (!group || list.querySelector('ul,.gs_cbx')) continue;
    const button = part('button','ao3-expander',group[0]);
    button.type = 'button';
    list.classList.add('ao3-options');
    list.id ||= 'ao3-options-' + groups.indexOf(group);
    button.setAttribute('aria-controls',list.id);
    button.setAttribute('aria-expanded','true');
    button.onclick = () => {
      list.hidden = !list.hidden;
      button.setAttribute('aria-expanded',String(!list.hidden));
    };
    list.before(button);
  }
}

function watchResults(scholar) {
  if (!scholar) recolor(document.body);
  const selector = scholar ? '#gs_res_ccl_mid .gs_r.gs_or:not(.ao3-card)' :
    '.result-table-list tbody tr:not(.ao3-card):has(> td.name)';
  const nativeNav = '.ao3-cn-search,.ao3-categories,.search-box,.resource-tabs,.result-type,.search-classify,.search-type';
  const update = (navChanged = false, filtersChanged = false) => {
    const rows = document.querySelectorAll(selector);
    if (!scholar) {
      if (navChanged || !document.querySelector('.ao3-cn-search')) {
        resultNav(false);
        headerMenus();
      }
      rows.forEach(cnkiCard);
      const table = document.querySelector('table.ao3-list');
      const columns = table?.closest('.ao3-columns');
      const layoutChanged = table && (rows.length || !columns?.querySelector(':scope > .ao3-filters'));
      if (layoutChanged) cnkiLayout(table);
      if (layoutChanged || filtersChanged) cnkiChrome(document.querySelector('.ao3-filters'));
      moveSortToolbar();
    } else {
      rows.forEach(scholarCard);
      if (document.querySelector('#gs_res_ccl_mid')) {
        const filters = document.querySelector('#gs_bdy_sb');
        sortControl(filters, document.querySelector('#gs_bdy_sb_in'));
        scholarFilters();
        const labs = document.querySelector('#gs_rq_wrap');
        if (filters && labs && labs.previousElementSibling !== filters) filters.after(labs);
      }
      resultNav(true);
      scholarFooter();
    }
    const headingChanged = resultHeading(scholar);
    if (rows.length || headingChanged) requestAnimationFrame(alignResults);
  };
  update(true);
  window.addEventListener('resize', alignResults);
  window.addEventListener('load', alignResults, {once: true});
  new MutationObserver(records => {
    let navChanged = false;
    let resultsChanged = false;
    let filtersChanged = false;
    for (const {target, addedNodes} of records) {
      const el = target.nodeType === 1 ? target : target.parentElement;
      if (!el) continue;
      if (scholar && addedNodes.length && el.closest('.ao3-card') &&
          [...addedNodes].some(node => matchesOrContains(node,'a,button,[role="button"]'))) scholarActions(el.closest('.ao3-card'));
      if (el.closest('.ao3-card,.ao3-results-title')) continue;
      const nodes = [...addedNodes].filter(node => node.isConnected);
      if (scholar) {
        resultsChanged ||= !!el.closest('#gs_bdy,#gs_ab,#gs_n,#gs_ftr') || nodes.some(node => matchesOrContains(node,'#gs_bdy,#gs_ab,#gs_res_ccl_mid'));
      } else {
        if (el.closest('.ao3-filters')) {
          filtersChanged = true;
          continue;
        }
        nodes.forEach(recolor);
        navChanged ||= !!headerChanged(el,nodes) || !!el.closest(nativeNav) || nodes.some(node =>
          matchesOrContains(node,nativeNav) || (node.textContent.includes('学术期刊') && node.textContent.includes('学位论文')));
        resultsChanged ||= !!el.closest('.ao3-columns,.result-table-list,.toolbar,.sort-list-box') ||
          nodes.some(node => matchesOrContains(node,'.result-table-list,.toolbar,.sort-list-box'));
      }
    }
    if (navChanged || resultsChanged) update(navChanged,filtersChanged);
    else if (filtersChanged) cnkiChrome(document.querySelector('.ao3-filters'));
  }).observe(document.body, {childList: true, subtree: true, characterData: true});
}

function siteIcon() {
  if (location.hostname.endsWith('cnki.net')) {
    document.documentElement.classList.add('ao3-cn');
    // 仅按蓝色超出红色的分量调整图标，保留白底和原有红色。
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
    svg.innerHTML = '<filter id="ao3-blue-to-red" color-interpolation-filters="sRGB">' +
      '<feColorMatrix values=".45 0 .55 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0"/>' +
      '<feBlend in2="SourceGraphic" mode="lighten" result="red"/>' +
      '<feColorMatrix in="SourceGraphic" values="0 0 0 0 1 1 1 -1 0 0 1.3 0 -.3 0 0 0 0 0 1 0"/>' +
      '<feBlend in2="red" mode="darken"/>' +
      '<feComposite in2="SourceGraphic" operator="in"/></filter>';
    document.body.append(svg);
  }
  for (const nativeIcon of document.head.querySelectorAll('link[rel~="icon" i]')) nativeIcon.remove();
  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.type = 'image/svg+xml';
  icon.setAttribute('sizes', 'any');
  icon.href = archiveMark.replace("viewBox='0 0 72 56'", "width='72' height='72' viewBox='0 -8 72 72'")
    .replace("stroke-width='3'", "stroke-width='4.5'");
  document.head.append(icon);
}
function start() {
  siteIcon();
  if (kns && /安全验证|验证码|访问验证/.test(document.title)) return;
  if (cnkiResults || (isScholar && (location.pathname === '/scholar' || document.querySelector('#gs_res_ccl_mid')))) watchResults(isScholar);
  else if (advanced || detail) watchCnkiPage();
  else if (document.querySelector('#Recommendation')) headerMenus();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
else start();
