// ==UserScript==
// @name         AO3 Academic · 学术档案馆
// @namespace    ao3-academic.userstyles
// @version      1.1.0
// @description  AO3-inspired theme for Google Scholar and CNKI
// @description:zh-CN 谷歌学术与中国知网的 AO3 风格主题
// @author       AO3 Academic contributors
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

GM_addStyle(`
  :root {
    --archive-title: Georgia, "Songti SC", SimSun, serif;
    --archive-bar: repeating-linear-gradient(115deg, #ffffff05 0 1px, transparent 1px 4px), #900;
    --archive-shadow: inset 0 -6px 10px #0005, inset 0 -1px #500, 1px 1px 3px #0003;
  }

  body {
    font-family: "Lucida Grande", Verdana, "Microsoft YaHei", sans-serif !important;
    color: #2a2a2a !important;
    background: white !important;
  }

  /* 首页标题 */
  #gs_hdr_hp_lgo, .searchmain .page-title > img[alt="CNKI"] {display: none !important}
  #gs_hdr_hp_lgow::before, .searchmain .page-title:has(img[alt="CNKI"])::before {
    content: "Google Scholar";
    display: inline-block;
    padding-left: 1.65em;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 56'%3E%3Cg fill='none' stroke='%23900' stroke-width='3' stroke-linejoin='round'%3E%3Cpath d='M36 49Q25 37 4 41L6 13Q24 11 36 23Q48 11 66 13L68 41Q47 37 36 49V23M12 13V6Q26 7 36 20Q46 7 60 6V13M11 47Q24 44 36 51Q48 44 61 47'/%3E%3C/g%3E%3C/svg%3E") left center / 1.45em auto no-repeat;
    font: normal clamp(24px, 6vw, 44px)/1.4 var(--archive-title);
    color: #900;
    letter-spacing: -.025em;
  }
  .searchmain .page-title:has(img[alt="CNKI"])::before {content: "中国知网 · CNKI"}

  #gs_hdr, #gs_ftr, #Recommendation, .searchmain .search-tab-content,
  .result-table-list thead tr, .searchmain .search-tab li.on {
    background: var(--archive-bar) !important;
    box-shadow: var(--archive-shadow) !important;
    color: white !important;
  }
  #gs_hdr a, #gs_hdr_hpl a .gs_lbl, #gs_lp_cur, #gs_ftr a, #gs_ftr button, #gs_ftr button .gs_lbl,
  .result-table-list thead :is(th, a) {
    color: white !important;
    background-color: transparent !important;
  }
  #gs_hdr_hpl .gs_ico, #gs_hdr_mnu .gs_ico, #gs_hdr_lgo, #gs_ftr .gs_ico {filter: brightness(0) invert(1)}
  #gs_hdr_tsi, .searchmain .input-box, #gradetxt, .search-box .search-input {
    color: #222 !important;
    background: white !important;
    border-radius: 2px !important;
    box-shadow: inset 1px 1px 4px #888 !important;
  }
  #gs_hdr_tsb, .searchmain .input-box .search-btn, .search-box .search-btn {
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
    box-shadow: none !important;
  }
  #gs_hp_main a, #gs_bdy_sb a, #gs_hp_giants {
    color: #900 !important;
  }
  #gs_hp_giants {font: 1.4rem/1.5 var(--archive-title) !important}
  #gs_res_ccl_mid .gs_r.gs_or {
    border: 1px solid #ddd !important;
    box-shadow: 1px 1px 3px #0002;
    padding: 1em !important;
    margin-bottom: 1em !important;
    box-sizing: border-box;
  }
  .gs_ri .gs_rt, .result-table-list td.name a, .brief h1 {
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
  .searchmain .search-tab li:not(.on), .result-table-list tbody tr:nth-child(even) {
    background: #eee !important;
    color: #333 !important;
  }
  .result-table-list thead th {background-image: none !important}
  .result-table-list tbody tr:hover {background: #f9eded !important}
  .brief h1 {font-size: 1.75em !important; border-bottom: 1px solid #ccc; padding-bottom: .45em}
`);
