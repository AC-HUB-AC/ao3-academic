// ==UserScript==
// @name         AO3 Academic · 学术档案馆
// @namespace    ao3-academic.userstyles
// @version      1.10.0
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

const archiveMark = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 72 56'%3E%3Cg fill='none' stroke='%23900' stroke-width='3' stroke-linejoin='round'%3E%3Cpath d='M36 49Q25 37 4 41L6 13Q24 11 36 23Q48 11 66 13L68 41Q47 37 36 49V23M12 13V6Q26 7 36 20Q46 7 60 6V13M11 47Q24 44 36 51Q48 44 61 47'/%3E%3C/g%3E%3C/svg%3E";

GM_addStyle(`
  :root {
    --archive-mark: url("${archiveMark}");
    --archive-title: Georgia, serif;
    --archive-body: "Lucida Grande", "Lucida Sans Unicode", Verdana, Helvetica, sans-serif, "GNU Unifont";
    --archive-bar: repeating-linear-gradient(115deg, #ffffff05 0 1px, transparent 1px 4px), #900;
    --archive-shadow: inset 0 -6px 10px #0005, inset 0 -1px #500, 1px 1px 3px #0003;
  }

  body, input, button, textarea, select, table {font-family: var(--archive-body) !important}
  :is(div, p, a, li, td, th, label, span, dt, dd):not([class*="icon"], [class*="ico"], [class*="fa-"]) {
    font-family: inherit !important;
  }
  h1, h2, h3, h4, h5, h6 {font-family: var(--archive-title) !important; font-weight: 400 !important}
  body {
    color: #2a2a2a !important;
    background: white !important;
  }

  /* 首页标题 */
  #gs_hdr_hp_lgo, .searchmain .page-title > img[alt="CNKI"] {display: none !important}
  #gs_hdr_hp_lgow::before, .searchmain .page-title:has(img[alt="CNKI"])::before {
    content: "Google Scholar";
    display: inline-block;
    padding-left: 1.65em;
    background: var(--archive-mark) left center / 1.45em auto no-repeat;
    font: normal 24px/42px var(--archive-title);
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
  #gs_hdr_hpl .gs_ico, #gs_hdr_mnu .gs_ico, #gs_ftr .gs_ico {filter: brightness(0) invert(1)}
  #gs_hdr_tsi, .searchmain .input-box, #gradetxt, .search-box .search-input {
    color: #222 !important;
    background: white !important;
    border-radius: 2px !important;
    box-shadow: inset 1px 1px 4px #888 !important;
  }
  #gs_hdr_tsb, .searchmain .input-box .search-btn {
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
  /* 首页服务、首发、榜单及推荐 */
  #mainBanner::after, .ranking-item-left .toptitle .download::before,
  .ranking-item-left .toptitle .download::after {content: none !important}
  .common-service-content, .ranking-item-left, .ranking-hot-card, .recommend,
  .editor-content :is(.editor-new, .editor-hot, .editor-theme), .trends-news {
    background: #fff !important;
    border-radius: 0 !important;
    box-shadow: inset 0 0 0 1px #ccc, 1px 1px 3px #0002 !important;
  }
  .common-service-content, .hotword-scope-tabs, .hot-tagrg .time {
    background: #eee !important;
    border-radius: 2px !important;
  }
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
    .trends, .new-products) a:not([class*="icon"]):hover,
  .common-service-topbar .selected-list li:hover,
  .ranking .ranking-item-left .hot-tag .toggle-highlight:is(.active, :hover), .ranking :is(.toggle-highlight, .hotword-scope-tab):is(.active, :hover),
  .tab-header .tab-btn:is(.active, :hover), .sidefixedbar a, .footer {
    background-color: #900 !important;
    color: white !important;
  }
  .common-service-topbar .selected-list li:hover,
  .ranking :is(.toggle-highlight, .hotword-scope-tab):is(.active, :hover),
  .tab-header .tab-btn:is(.active, :hover) {background-image: none !important}
  .footer :is(a, p, span) {color: white !important}
  .column-module .title-wrap > .sprite-icon, .ranking-hot-card__play-icon,
  .common-service .btn-setting, .ranking .download-icon {filter: grayscale(1)}

  /* 检索、分组筛选、排序和分页 */
  .search-box .search-btn {
    background: #900 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2'%3E%3Ccircle cx='10' cy='10' r='7'/%3E%3Cpath d='M15 15L22 22'/%3E%3C/svg%3E") center / 21px no-repeat !important;
  }
  .search-box .search-btn > i {background-image: none !important}
  .result-table-list tbody tr:nth-child(odd) {background: white !important}
  .result-table-list tbody td {background-color: transparent !important; color: #333 !important}
  .result-table-list td.name a {font-size: 1.125em !important}
  .result-table-list td.name a:not(:hover) {border-bottom: 1px solid #aaa}
  .result-table-list td.name a:hover {color: white !important}
  .result-table-list td:last-child i {filter: grayscale(1)}
  .search-box, .result-table-list, .group-box, .result-con, .page-box {accent-color: #900}
  .filter-box, .group-tit, .group-title, .group-hd, .result-filters, .sort-list-box,
  .search-box-wrap, .search-main:has(.search-box), .result-con .toolbar {
    background: linear-gradient(#fafafa, #eee) !important;
    color: #333 !important;
    border-color: #ccc !important;
    border-radius: 0 !important;
  }
  .group-tit, .group-title, .group-hd, .brief .rowtit {
    font: 400 1.1em/1.5 var(--archive-title) !important;
    color: #900 !important;
  }
  .page-box a, .pages a, .result-con .sort a, .group-box a, .brief .row a {
    color: #900 !important;
    border-color: #ccc !important;
  }
  .page-box :is(.cur, .current, a:hover), .pages :is(.current, a:hover),
  .search-type:has(li), .resource-tabs, .result-type, .search-classify {
    color: white !important;
    background: var(--archive-bar) !important;
    box-shadow: var(--archive-shadow) !important;
  }
  [data-ao3~="ao3-dark"] {background: var(--archive-bar) !important; color: white !important}
  [data-ao3~="ao3-light"] {background: #eee !important; color: #333 !important}
  [data-ao3~="ao3-link"]:not(:hover, .active, .cur, .selected, .on) {color: #900 !important}
  :is([data-ao3~="ao3-light"], [data-ao3~="ao3-dark"], .group-box, .page-box, .header, .nav, .sort-list)
    :is(li, a, span, button):is(.active, .cur, .selected, .on) {
    color: white !important;
    background-color: #700 !important;
  }
  [data-ao3~="ao3-border"] {border-color: #aaa !important}
  [data-ao3~="ao3-dark"] :is(a, span, em, li):not(:hover) {color: inherit !important}
  [data-ao3~="ao3-dark"] a:hover {color: #900 !important; background-color: white !important}
  .result-table-list thead th {background-image: none !important}
  .result-table-list tbody tr:hover {background: #f9eded !important}
  .brief h1 {font-size: 1.75em !important; border-bottom: 1px solid #ccc; padding-bottom: .45em}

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

  /* 页头和导航栏 */
  #gs_hdr:not(:has(#gs_hdr_hp_lgow)), .ao3-nav {
    background: white !important; color: #900 !important; box-shadow: none !important;
  }
  #gs_hdr:not(:has(#gs_hdr_hp_lgow)) :is(a,#gs_hdr_hpl .gs_lbl) {color: #900 !important}
  #gs_hdr:not(:has(#gs_hdr_hp_lgow)) #gs_hdr_mnu .gs_ico {filter: none}
  #gs_hdr #gs_hdr_lgo, .ao3-nav .ao3-brand {
    background: transparent !important; filter: none !important; color: #900 !important;
    text-indent: 0 !important; white-space: nowrap;
  }
  #gs_hdr #gs_hdr_lgo {width: max-content !important; font: 400 24px/60px var(--archive-title) !important}
  #gs_hdr #gs_hdr_lgo::before, .ao3-nav .ao3-brand::before {
    content: "Google Scholar"; display: inline-block; padding-left: 42px;
    background: var(--archive-mark) left center / 36px auto no-repeat;
    color: #900; vertical-align: middle; letter-spacing: -.025em;
  }
  .ao3-nav .ao3-brand {
    display: inline-flex !important; align-items: center; justify-content: flex-start;
    width: 126px !important; max-width: 100% !important; box-sizing: border-box;
    padding: 0 !important; text-decoration: none !important; font-size: 0 !important; overflow: hidden !important;
  }
  .ao3-nav .ao3-brand::before {
    content: "中国知网"; font: 400 21px/42px var(--archive-title);
    padding-left: 34px; background-size: 30px auto;
  }
  .ao3-nav .ao3-brand > *, .ao3-nav .ao3-brand::after, #gs_hdr_lgo img,
  #Recommendation .link-list > li.home:has(.trademark) {display: none !important}
  .ao3-nav .ao3-logo-box {background-image: none !important}
  .ao3-nav .ao3-logo-box::before, .ao3-nav .ao3-logo-box::after {background-image: none !important}
  .ao3-nav .ao3-logo-box > img {display: none !important}
  :is(.ao3-categories, .resource-tabs, .result-type, .search-classify) :is(ul,li,dt,dd,a,span,div) {
    border-inline-color: transparent !important; border-image: none !important;
  }
  :is(.ao3-categories, .resource-tabs, .result-type, .search-classify) :is(li,dt,dd,li > a) {
    background-image: none !important; box-shadow: none !important;
  }
  .ao3-categories .ao3-divider {visibility: hidden !important}
  .ao3-categories :is(li,a,dt,dd,div)::before, .ao3-categories :is(li,a,dt,dd,div)::after {
    border-inline-color: transparent !important; background-image: none !important; background-color: transparent !important;
  }

  /* 检索页导航和筛选 */
  .ao3-nav, .ao3-nav[data-ao3] {background: white !important; box-shadow: none !important}
  .ao3-nav :is(a,button,li) {border-color: #aaa !important}
  .ao3-nav :is(a,button):not(:hover,.ao3-current) {color: #900 !important}
  .ao3-nav :is(li, a, button):is(.active,.on,.cur,.selected,.ao3-current),
  .ao3-nav li.ao3-current > a, .ao3-nav a:hover {
    background: var(--archive-bar) !important; color: white !important;
  }
  .ao3-nav :is(a,button)[class*="login" i] {background: linear-gradient(#fff,#ddd) !important; color: #333 !important}
  .ao3-nav .ao3-current > :is(a,span), .ao3-nav .ao3-current > a span {color: white !important}
  .ao3-tools, .ao3-tools[data-ao3] {background: linear-gradient(#fafafa,#eee) !important; box-shadow: inset 0 0 0 1px #ccc !important}
  .ao3-tools, .ao3-tools[data-ao3] :is(a,span,li,button,div):not(.active,.cur,.on), .ao3-tools :is(a,span,li,button,div):not(.active,.cur,.on) {color: #333 !important}
  .ao3-tools :is(.active,.cur,.on) {background-color: #900 !important; color: white !important}
  @media (min-width: 1000px) {
    #gs_bdy:has(#gs_res_ccl_mid) {
      display: grid !important; grid-template-columns: minmax(0,1fr) 23%;
      gap: 2.5%; align-items: start; width: 96% !important; margin: 1em auto;
    }
    #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_ccl {grid-area: 1/1; padding: 0 !important; min-width: 0}
    #gs_bdy #gs_res_ccl_mid, #gs_bdy #gs_res_ccl {width: auto !important; max-width: none !important}
    #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_sb {grid-area: 1/2; width: auto; display: block !important}
    #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_sb_in {margin: 0; padding: 0; width: auto}
    .ao3-columns {display: flex !important; flex-wrap: wrap; justify-content: space-between; align-items: flex-start}
    .ao3-columns > .ao3-main {order: -2; margin-inline: 0 !important; min-width: 0; flex: 1 1 70%; max-width: 100%}
    .ao3-columns > .ao3-filters {order: -1; margin: 0 0 0 2.5% !important; flex: 0 0 23%; width: 23% !important; display: block !important}
    :is(.ao3-columns > .ao3-filters, #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_sb) {
      margin-top: var(--ao3-gap,0px) !important; background: #ddd !important; box-shadow: inset 1px 0 5px #999 !important;
      border: 2px solid #f3efec !important; box-sizing: border-box; color: #2a2a2a;
      padding: 1.286em !important; text-align: left !important;
      font: 14px/1.286 var(--archive-body) !important;
    }
    :is(.ao3-filters, #gs_bdy:has(#gs_res_ccl_mid) #gs_bdy_sb)::before {
      content: "Sort and Filter"; display: block; text-align: center;
      font: inherit; margin: 1em 0; padding: .25em 0;
      color: #333; background: linear-gradient(white,#ddd);
      border: 1px solid #bbb; border-radius: .25em; box-shadow: 0 1px 1px #fff;
    }
    :is(.ao3-filters, #gs_bdy_sb_in) :is(ul,dl,dd,li,.gs_inw,.gs_ind),
    .ao3-filters > div {
      list-style: none !important; box-sizing: border-box; margin: 0 !important; padding: 0 !important;
      width: 100% !important; float: none !important; border: 0 !important;
      text-align: left !important; background: transparent !important; box-shadow: none !important;
    }
    .ao3-filters :is(.group-box, .group-list, .group-content, .group-item, [data-ao3~="ao3-light"]) {
      width: auto !important; padding-inline: 0 !important; margin-inline: 0 !important;
      background: transparent !important; border: 0 !important; box-shadow: none !important;
    }
    .ao3-filters :is(ul,dl) > li:is(.active,.on,.cur) {background: #eee !important; color: #222 !important; font-weight: bold}
    :is(.ao3-filters,#gs_bdy_sb_in) :is(h3,h4,dt,.group-title,.group-tit,.group-hd,.ao3-filter-title) {
      display: block; text-align: left !important; padding: 0 !important; height: auto !important;
      margin: 1.286em 0 0 !important; color: #2a2a2a !important; background: transparent !important;
      font: 700 16px/1.125 var(--archive-title) !important; border-bottom: 1px solid #f3efec !important;
    }
    :is(.ao3-filters,#gs_bdy_sb_in) :is(ul,dl) + :is(ul,dl) {margin-top: 1em !important}
    :is(.ao3-filters,#gs_bdy_sb_in) :is(ul > li, .gs_inw, .gs_ind) {
      border-bottom: 1px solid #f3efec !important; padding: .25em 0 !important;
      min-height: 1.786em; height: auto !important; line-height: 1.286 !important;
      white-space: normal !important;
    }
    :is(.ao3-filters,#gs_bdy_sb_in) :is(a,label,li,dd) {font-size: 14px !important; line-height: 1.286 !important}
    :is(.ao3-filters,#gs_bdy_sb_in) a:not(:hover,.active,.cur) {color: #222 !important}
    :is(.ao3-filters,#gs_bdy_sb_in) a:hover {background: #900 !important; color: white !important}
    :is(.ao3-filters,#gs_bdy_sb_in) :is(input[type=checkbox],.gs_cbx) {
      appearance: none; display: inline-grid !important; place-content: center;
      margin: 0 .25em 0 0 !important; padding: 0 !important; vertical-align: middle;
      width: 16px !important; height: 16px !important; box-sizing: border-box;
      font: 14px/1 var(--archive-body) !important; border: 1px solid #aaa !important; border-radius: 50% !important;
      color: #aaa !important; background: linear-gradient(#fff 2%,#ddd 95%,#bbb) !important;
    }
    :is(.ao3-filters,#gs_bdy_sb_in) :is(input[type=checkbox],.gs_cbx)::before {content: none !important}
    :is(.ao3-filters,#gs_bdy_sb_in) :is(input:checked,.gs_sel .gs_cbx,[aria-checked=true] .gs_cbx) {
      background: radial-gradient(circle,#222 0 1px,#666 1.4px,transparent 2px),linear-gradient(#ddd,#fff) !important;
      color: #222 !important; border-color: #333 !important;
    }
    :is(.ao3-filters,#gs_bdy_sb_in) :is(label:has(input:checked),.gs_sel,input:checked + a) {font-weight: bold !important}
    .ao3-columns .ao3-filters input[type=checkbox]::after,
    #gs_bdy_sb_in .gs_cbx::after, #gs_bdy_sb_in .gs_cbx > *, #gs_bdy_sb_in .gs_cbx + .gs_chk {content: none !important; display: none !important}
    /* 只清除包含筛选项的布局容器，保留原站隐藏面板与控件事件。 */
    #gs_bdy #gs_bdy_sb #gs_bdy_sb_in,
    #gs_bdy_sb_in :is(div,section):has(ul, .gs_inw, .gs_ind),
    .ao3-columns .ao3-filters :is(div,section,dl,dd,ul):has(input[type=checkbox],.ao3-filter-title) {
      width: 100% !important; max-width: none !important; min-width: 0 !important;
      height: auto !important; min-height: 0 !important; max-height: none !important;
      overflow: visible !important; float: none !important; box-sizing: border-box !important;
      padding: 0 !important; margin: 0 !important; text-indent: 0 !important;
      background: transparent !important; border: none !important; box-shadow: none !important;
    }
    #gs_bdy_sb_in :is(ul,li,.gs_ind,.gs_inw), :is(.ao3-filters,#gs_bdy_sb_in) ul > li:has(input[type=checkbox]) {
      margin-inline: 0 !important; padding-inline: 0 !important; text-indent: 0 !important;
      border-bottom: 0 !important; background: transparent !important;
    }
    #gs_bdy_sb_in ul {margin-block: .7em !important; border-top: 1px dotted #777 !important}
    #gs_bdy_sb_in ul:first-child {margin-top: 0 !important}
    #gs_bdy_sb_in li a {margin-inline: 0 !important; padding-inline: 0 !important}
    #gs_bdy_sb_in .gs_sel {font-weight: 700}
    .ao3-columns .ao3-filters {height: auto !important; max-height: none !important; overflow: visible !important}
    :is(.ao3-filters,#gs_bdy_sb_in) :is(.group-title,.group-tit,.group-hd,.ao3-filter-title):not(.ao3-sort) {
      margin: .35em 0 !important; text-indent: 0 !important; padding: .2em 0 !important;
      font: 400 14px/1.5 var(--archive-body) !important; border-bottom: 1px dotted #777 !important;
    }
    .ao3-filters .ao3-filter-title :is(span,b,strong) {font: inherit !important; margin: 0 !important; float: none !important}
    /* 分组和列表在悬停时也占据实际高度，隐藏的选项卡保持隐藏。 */
    .ao3-columns .ao3-filters :is(div,section,dl,dd,ul,ol,li,fieldset):has(input[type=checkbox],.ao3-filter-title) {
      position: relative !important; inset: auto !important; transform: none !important;
      height: auto !important; max-height: none !important; float: none !important;
      clear: both !important; margin-block: 0 !important; transition: none !important;
    }
    .ao3-columns .ao3-filters :is(div,section,dl,dd,ul,ol,fieldset):has(input[type=checkbox]) {
      overflow: clip !important; padding-block: 2px !important;
    }
    .ao3-columns .ao3-filters li:has(input[type=checkbox]) {
      overflow: visible !important; min-height: 27px !important;
    }
    .ao3-columns .ao3-filters :is(label:has(input:checked),li:has(input:checked) > a),
    #gs_bdy_sb_in :is(.gs_sel,[aria-checked=true]):has(.gs_cbx) {font-weight: 700 !important}
    .ao3-columns .ao3-filters :is(label:has(input:focus),li:has(> input:focus) > a),
    #gs_bdy_sb_in :is(a,button,[role=checkbox]):focus:has(.gs_cbx) {
      outline: 1px dotted #333 !important; outline-offset: 1px;
    }
    .ao3-columns .ao3-filters label:has(input:focus) input {outline: none !important}

    .ao3-filters li:has(input[type=checkbox]) {
      display: flex; align-items: baseline; gap: .28em; line-height: 1.5 !important;
      flex-wrap: wrap; background: transparent !important;
    }
    .ao3-filters li:has(input[type=checkbox]) :is(a,label,span) {
      white-space: normal !important; max-width: none !important; width: auto !important;
      text-overflow: clip !important; overflow: visible !important; float: none !important;
      margin-inline: 0 !important; padding-inline: 0 !important;
    }
    .ao3-filters li:has(input[type=checkbox]) > a {flex: 1; min-width: 5em}
    .ao3-filters li:has(input[type=checkbox]) > input {position: static !important; flex: none; align-self: center}
    .ao3-filters :is(div,ul):has(> li > input[type=checkbox]) {padding-bottom: .25em !important}
    .ao3-filters :is(.active,.cur,.on,.selected):not(input) {background: #ccc !important; color: #222 !important; font-weight: bold}
    .ao3-filters :is(.active,.cur,.on,.selected) a {color: #222 !important}
    .ao3-filters :is(.ao3-filter-title,.group-title,.group-tit,.group-hd) :is(i,button) {filter: grayscale(1)}
    .ao3-filters .ao3-filter-more {position: static !important; display: block; margin: .25em auto !important; filter: grayscale(1)}
    :is(.ao3-filters,#gs_bdy_sb) > .ao3-sort {margin: 0 !important; padding: 0 !important; background: none !important}
    .ao3-sort label {display: block; width: 100%; text-align: left}
    .ao3-sort select {
      display: block; width: 100%; margin: .5em 0 1.93em; color: #222;
      border: 1px solid #999; background: white; font: 14px/1.286 var(--archive-body);
    }
    .ao3-sort h4 {font: 700 16px/1.125 var(--archive-title) !important; margin: 0; border-bottom: 1px solid #f3efec}
    #gs_bdy_sb_in .ao3-native-sort {display: none !important}
    .ao3-filters .ao3-hide-toggle, .ao3-columns > .ao3-hide-toggle {display: none !important}
  }

  /* AO3 作品列表 */
  #gs_res_ccl_mid .gs_r.gs_or.ao3-card, .result-table-list tbody tr.ao3-card {
    position: relative !important;
    box-sizing: border-box;
    padding: .429em .75em !important;
    margin: 0 0 .85em !important;
    border: 1px solid #ddd !important;
    background: #fff !important;
    box-shadow: none !important;
    color: #2a2a2a !important;
    font-size: 14px;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }
  .ao3-card .ao3-badges {
    position: absolute; left: 10px; top: 10px;
    display: grid; grid-template-columns: 25px 25px; grid-auto-rows: 25px; gap: 3px;
  }
  .ao3-card .ao3-badges b {
    display: grid; place-items: center;
    color: white; text-shadow: 0 1px 2px #333; cursor: help;
    box-shadow: inset 1px 1px 3px #fff9, inset -1px -1px 2px #0005;
    background: linear-gradient(125deg, #f5e931, #ba9800);
  }
  .ao3-card .ao3-badges b:nth-child(2) {background: linear-gradient(125deg,#416fe4,#192f93)}
  .ao3-card .ao3-badges b:nth-child(3) {background: linear-gradient(125deg,#d90000,#800)}
  .ao3-card .ao3-badges b:nth-child(4) {background: linear-gradient(125deg,#91c626,#477000)}
  .ao3-card .ao3-badges b.ao3-muted {background: linear-gradient(#eee,#fff); color: #888; box-shadow: inset 0 0 0 1px #ccc}
  .ao3-badges svg {width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round}
  .ao3-card .ao3-date {
    position: absolute; right: 10px; top: 10px; font: 400 12px/1.286 monospace !important; white-space: nowrap; color: #2a2a2a;
  }
  .ao3-card .ao3-head {margin: 0 0 6px 65px; min-height: 55px; padding-right: 92px}
  .ao3-card .ao3-head, .ao3-card .ao3-head .gs_rt, .ao3-card .ao3-head .gs_a {
    font: 400 16px/1.125 var(--archive-title) !important;
  }
  .ao3-card .ao3-head :is(.gs_rt, .gs_a) {display: inline; white-space: normal; margin: 0}
  .ao3-card .ao3-head .gs_a, .ao3-card .ao3-head .gs_a a:not(:hover) {color: #900 !important}
  .ao3-card .ao3-source {display: block; color: #222; font-size: 14px}
  .ao3-card .gs_rs br {display: none}
  .ao3-card .ao3-head .gs_a {line-height: inherit !important}
  .ao3-card .ao3-head .gs_a a {line-height: inherit !important}
  .ao3-card .ao3-head .ao3-source {margin-top: 5px; width: auto !important; line-height: 1.286 !important; white-space: normal !important}
  .ao3-card .ao3-source, .ao3-card .ao3-tags span {
    text-decoration: underline dotted #555 !important; text-underline-offset: 3px;
  }
  .ao3-card .ao3-head a:not(:hover) {border-bottom: 0 !important}
  .ao3-card .ao3-head a {text-decoration: underline !important}
  .ao3-card .gs_ri {margin: 0 !important; padding: 0 !important}
  .ao3-card .gs_ri .gs_rs, .ao3-card .ao3-summary {
    margin: .6em 0; color: #222 !important; font: 14px/1.5 var(--archive-body) !important;
    white-space: normal !important; text-align: left; height: auto !important;
  }
  #gs_res_ccl_mid .gs_r.gs_or.ao3-card {display: flex; flex-direction: column}
  #gs_ab.ao3-bar .ao3-article-label {display: none !important}
  #gs_res_ccl_mid .ao3-actions :is(a,button,.ao3-resource,.ao3-resource span) {
    transform: none !important; vertical-align: middle !important; align-self: center !important;
    margin-block: 0 !important; padding-block: 0 !important; line-height: 21px !important;
    min-height: 0 !important; height: 21px !important; box-sizing: border-box !important;
  }
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggs,.gs_or_ggsm) :is(svg,img) {
    width: 1em !important; height: 1em !important; margin: 0 !important; position: static !important;
  }
  @media (min-width: 1000px) {
    body .ao3-columns, body .ao3-columns > .ao3-main {
      padding-top: 0 !important; margin-top: 0 !important; align-content: flex-start !important;
    }
    body h2.ao3-results-title:has(+ .ao3-columns) {
      display: block !important; width: 100% !important; max-width: var(--ao3-results-width); margin: .85em 0 .65em var(--ao3-start) !important; height: auto !important;
      position: relative !important; inset: auto !important; z-index: 1; min-width: 0;
    }
    body .ao3-columns > .ao3-main > .ao3-tools {margin-top: 0 !important; border-color: #ccc !important}
    body .ao3-nav .ao3-current:not(.ao3-nav-links *) {
      background: #eee !important; color: #900 !important; box-shadow: inset 0 -3px #900 !important;
    }
    body .ao3-nav li.ao3-current:not(.ao3-nav-links *) > :is(a,span) {color: #900 !important; background: transparent !important}
    body .ao3-categories.ao3-categories {
      background: linear-gradient(#fafafa,#eee) !important; color: #333 !important;
      border-bottom: 1px solid #bbb !important; box-shadow: none !important;
    }
    body .ao3-categories.ao3-categories :is(ul,li,dt,dd,div,span,a,em,b,strong) {
      background-color: transparent !important; color: #333 !important; text-shadow: none !important;
      border-color: transparent !important; font-size: 14px !important;
    }
    body .ao3-categories.ao3-categories :is(li,a,dt,dd):is(.cur,.selected,.on,.active,:hover) {
      background: #ddd !important; box-shadow: inset 0 -2px #900 !important;
    }
    body .ao3-categories ul {list-style: none !important}
    body .ao3-categories > ul:has(> li:nth-child(2)) {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
      gap: 0 1em; margin-block: 0 !important; padding-block: .5em;
    }
  }

  #gs_res_ccl_mid .ao3-actions a.ao3-duplicate {display: none !important}
  .ao3-columns .ao3-filters li:has(input[type=checkbox]):hover,
  .ao3-columns .ao3-filters li:has(input[type=checkbox]) :is(label,a,span) {
    position: static !important; transform: none !important; height: auto !important;
    min-width: 0; overflow-wrap: anywhere; line-height: 1.5 !important; text-indent: 0 !important;
  }
  .ao3-columns .ao3-filters li:has(input[type=checkbox]):hover :is(a,label,span)[title]::after {content: none !important}
  body h2.ao3-results-title {
    clear: both; margin: 1em 2% .8em !important; padding: 0 !important; text-align: left !important;
    font: 400 28px/1.3 var(--archive-title) !important; color: #2a2a2a !important;
    background: transparent !important; overflow-wrap: anywhere;
  }
  body .ao3-results-title a:not(:hover) {
    font: inherit !important; color: inherit !important; text-decoration: none !important;
    border-bottom: 1px dotted currentColor !important;
  }
  body .ao3-folded, body .ao3-old-count,
  #gs_ab.ao3-bar:has(.ao3-nav-links > li) > :not(.ao3-nav-links,#gs_hdr_frm) {display: none !important}
  #gs_ab.ao3-bar, body nav.ao3-cn-search {
    position: relative; clear: both; z-index: 55; display: flex !important; align-items: center;
    flex-wrap: wrap; gap: 0 !important; box-sizing: border-box; width: 100% !important;
    font: 14px/1.286 var(--archive-body) !important; padding: 0 .65em 0 2em !important;
    min-height: 30px; margin: 0 !important; overflow: visible !important;
    background: var(--archive-bar) !important; box-shadow: inset 0 -6px 10px #0005,inset 0 -1px #300 !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links, body nav .ao3-nav-links {
    display: flex !important; flex-wrap: wrap; position: static !important; float: none !important;
    padding: 0 !important; margin: 0 !important; width: auto !important; height: auto !important;
    background: none !important; list-style: none !important; overflow: visible !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links > li, body nav.ao3-cn-search .ao3-nav-links > li {
    position: relative !important; display: block !important; float: none !important;
    width: auto !important; height: auto !important; margin: 0 !important; padding: 0 !important;
    border: 0 !important; background: none !important; overflow: visible !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links > li > :is(a,button), body nav.ao3-cn-search .ao3-nav-links > li > :is(a,span),
  body nav.ao3-cn-search .ao3-settings {
    position: static !important; display: block !important; background: transparent !important;
    color: white !important; font: 14px/18px var(--archive-body) !important; border: 0 !important;
    padding: .429em .75em !important; width: auto !important; height: auto !important;
    margin: 0 !important; text-decoration: none !important; cursor: pointer; box-shadow: none !important;
  }
  #gs_ab.ao3-bar .ao3-nav-links .gs_lbl {font: inherit !important; color: inherit !important; padding: 0 !important}
  #gs_ab.ao3-bar .ao3-nav-links > li:hover > a, body nav.ao3-cn-search .ao3-nav-links > li:is(:hover,:focus-within) > :is(a,span),
  body nav.ao3-cn-search .ao3-settings:is(:hover,[aria-expanded=true]) {background: #ddd !important; color: #111 !important}
  .ao3-quick {display: flex; gap: 10px; align-items: center; margin: 0 0 0 auto; max-width: 100%}
  body .ao3-quick input {font: 14px/23px var(--archive-body); background: linear-gradient(white,#ddd) !important; color: #222 !important; width: 185px; height: 23px; padding: 0 12px; border: none; border-radius: 2em; box-sizing: border-box}
  body .ao3-quick button {font: 14px/23px var(--archive-body); height: 25px; padding: 0 10px; background: linear-gradient(white,#ddd); color: #333; border: 1px solid #aaa; border-radius: 3px; cursor: pointer}
  body .ao3-categories {position: relative; z-index: 40; overflow: visible !important}
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) :is(li,.ao3-trigger):has(> .ao3-menu) {position: relative !important; overflow: visible !important}
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) :is(li,.ao3-trigger) > .ao3-menu.ao3-menu {
    display: none !important; position: absolute !important; inset: 100% auto auto 0 !important;
    z-index: 55 !important; background: linear-gradient(#ddd,#ccc) #ddd !important;
    opacity: 1 !important; visibility: visible !important; border: none !important; border-radius: 0 !important;
    width: 20em !important; height: auto !important; max-height: none !important; padding: .25em 0 !important;
    margin: 0 !important; transform: none !important; box-shadow: 1px 1px 3px -1px #444 !important;
    font: 14px/1.286 var(--archive-body) !important;
  }
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) :is(li,.ao3-trigger):is(:hover,:focus-within) > .ao3-menu.ao3-menu {display: block !important}
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) :is(li,.ao3-trigger) > .ao3-menu.ao3-end {left: auto !important; right: 0 !important}
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) .ao3-menu :is(li,a,span,em) {
    float: none !important; background: transparent !important; color: #111 !important; text-align: left !important;
    width: auto !important; height: auto !important; font: inherit !important; box-shadow: none !important;
  }
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) .ao3-menu li {display: block !important; margin: 0 .25em !important; padding: 0 !important}
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) .ao3-menu li:not(:last-child) {border-bottom: 1px solid #888 !important}
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) .ao3-menu a {display: block !important; padding: .75em .5em .5em !important}
  body :is(.ao3-nav-links,.ao3-categories,.ao3-nav) .ao3-menu a:hover {background: #eee !important}


  #gs_ab.ao3-bar, body nav.ao3-cn-search {border: none !important}
  #gs_hdr:not(:has(#gs_hdr_hp_lgow)), body .ao3-nav {border-block: none !important; margin-bottom: 0 !important}
  body .ao3-nav:has(.ao3-brand) {
    position: relative; z-index: 80; width: 100% !important; max-width: none !important;
    margin-inline: 0 !important; box-sizing: border-box; overflow: visible !important;
  }
  body .ao3-nav :is(div,section,nav):has(.ao3-brand):not(.ao3-logo-box) {
    margin-inline: 0 !important; padding-inline: 0 !important; max-width: none !important;
    width: 100% !important; overflow: visible !important; box-sizing: border-box;
  }
  body .ao3-nav .ao3-brand {margin-left: 6px !important; padding-left: 0 !important}
  body .ao3-nav .ao3-logo-box {margin-left: 0 !important; padding-left: 0 !important}
  body .ao3-nav .ao3-trigger {position: relative !important; overflow: visible !important}
  body .ao3-nav .ao3-trigger:is(:hover,:focus-within) {background: #ddd !important; color: #111 !important}
  body .ao3-nav .ao3-menu :is(div,ul,dl,dd,p,li,a,span) {
    position: static !important; float: none !important; background: transparent !important;
    opacity: 1 !important; visibility: visible !important; color: #111 !important;
    font: 14px/18px var(--archive-body) !important; text-indent: 0 !important;
    text-align: left !important; height: auto !important; min-height: 0 !important;
  }
  body .ao3-nav .ao3-menu > a:not(:last-child) {border-bottom: 1px solid #888 !important}
  body .ao3-nav .ao3-menu > a {margin: 0 .25em !important}
  body .ao3-nav .ao3-menu a:hover {background: #eee !important}
  #gs_res_ccl_mid .ao3-actions > :is(span,div):empty:not([role]) {display: none !important}
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggs,.gs_or_ggsm) :is(span,div):empty:not(a *,button *,[role=button]) {display: none !important}
  #gs_res_ccl_mid .ao3-actions .ao3-resource :is(span,div) {
    padding-inline: 0 !important; margin-inline: 0 !important; min-width: 0 !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-resource::after {margin-inline: 0 !important}
  html.ao3-cn {--ao3-red: url("#ao3-blue-to-red")}
  html.ao3-cn body :is(i:empty,[class*="icon" i]:empty,[class*="arrow" i]:empty,.ao3-filter-more:empty),
  html.ao3-cn body :is(.ao3-nav,.ao3-filters,.ao3-tools,.ao3-categories,.ao3-list td:last-child) :is(i:empty,a:empty,button:empty,svg,img:not([src*="logo" i],[src*="avatar" i])) {
    filter: var(--ao3-red) !important;
  }
  html.ao3-cn body :is(i:empty,[class*="icon" i],[class*="arrow" i]):not(.ao3-brand) {color: #900 !important}
  html.ao3-cn body :is(.ao3-nav,.ao3-tools,.ao3-filters,.ao3-categories) :is(a,button,li,span)::after {
    border-top-color: #900; color: #900;
  }


  #gs_ab.ao3-bar #gs_ab_md, #gs_ab.ao3-bar .gs_ico {display: none !important}
  #gs_ab.ao3-bar #gs_hdr_frm {
    display: flex !important; align-items: center; gap: 10px; position: relative !important;
    margin: 0 0 0 auto !important; padding: 0 !important; width: min(100%,265px) !important;
    height: auto !important; background: none !important; border: none !important;
  }
  #gs_ab #gs_hdr_frm > :has(#gs_hdr_tsi) {flex: 1; min-width: 0; padding: 0 !important; border: 0 !important; background: none !important}
  #gs_ab #gs_hdr_frm #gs_hdr_tsi, .ao3-cn-search .search-box :is(input[type=text],#txt_search,.search-input) {
    background: linear-gradient(white,#ddd) !important; color: #222 !important;
    border: none !important; border-radius: 2em !important; padding-inline: 12px !important; box-sizing: border-box;
  }
  #gs_ab #gs_hdr_frm #gs_hdr_tsi {width: 100% !important; min-width: 0; height: 23px !important; font: 14px/23px var(--archive-body) !important}
  #gs_ab #gs_hdr_frm #gs_hdr_tsb {
    position: static !important; width: 65px !important; flex: none; height: 25px !important;
    border: 1px solid #aaa !important; border-radius: 3px !important; background: linear-gradient(#fff,#ddd) !important;
    font-size: 0 !important; padding: 0 !important; text-indent: 0 !important;
  }
  #gs_ab #gs_hdr_tsb > * {display: none !important}
  #gs_ab #gs_hdr_tsb::after {content: "Search"; font: 14px/22px var(--archive-body); color: #333}

  .ao3-card .gs_ri .ao3-actions {
    display: flex !important; align-items: center; justify-content: flex-end; flex-wrap: wrap;
    gap: .25em .8em; margin: .8em 0 0 !important; width: 100% !important;
    height: auto !important; overflow: visible !important; padding: 0 !important;
    font: 14px/1.5 var(--archive-body) !important;
  }
  .ao3-card .gs_ri .ao3-actions :is(.gs_or_nvi,.gs_ggs,.gs_or_ggsm,.gs_ggsd,.gs_ggsS,.gs_ggsW,.ao3-expanded) {display: contents !important}
  .ao3-card .gs_ri .ao3-actions :is(.gs_or_mor,.ao3-more,br) {display: none !important}
  .ao3-card .gs_ri .ao3-actions :is(a,button) {
    float: none !important; position: static !important; display: inline-flex !important;
    align-items: center; gap: .2em; white-space: nowrap !important;
    margin: 0 !important; padding: 0 !important; width: auto !important; max-width: none !important;
    text-decoration: underline !important; font: inherit !important; vertical-align: baseline;
  }
  .ao3-card .gs_ri .ao3-actions :is(a,button):not(:hover) {color: #222 !important}
  .ao3-card .gs_ri .ao3-actions .ao3-pdf {order: 10}
  .ao3-card .gs_ri .ao3-actions a.ao3-pdf:not(:hover) {color: #900 !important}
  .ao3-card .gs_ri .ao3-actions a.ao3-pdf span {color: inherit !important; font: inherit !important}
  #gs_res_ccl_mid .ao3-card .gs_ri, #gs_res_ccl_mid .ao3-card .gs_rs,
  #gs_res_ccl_mid .ao3-card .ao3-actions {
    width: 100% !important; max-width: none !important; min-width: 0 !important;
    box-sizing: border-box; padding-inline: 0 !important; margin-inline: 0 !important;
  }
  #gs_res_ccl_mid .ao3-card .gs_ri {float: none !important; display: block !important}
  #gs_res_ccl_mid .ao3-actions :is(.gs_ggs,.gs_or_ggsm) :is(div,span):has(a,button,[role="button"]) {
    display: contents !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-resource {
    flex: none !important; position: static !important; width: max-content !important;
    min-width: max-content !important; height: auto !important; overflow: visible !important;
    display: inline-flex !important; align-items: center; text-indent: 0 !important;
    font: 14px/1.5 var(--archive-body) !important; white-space: nowrap !important;
    padding: 0 !important; margin: 0 !important; border: none !important;
    text-decoration: underline !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-resource:not(:hover) {color: #222 !important}
  #gs_res_ccl_mid .ao3-actions .ao3-resource.ao3-pdf:not(:hover) {color: #900 !important}
  #gs_res_ccl_mid .ao3-actions .ao3-resource :is(span,div,b) {
    position: static !important; font: inherit !important; color: inherit !important;
    height: auto !important; max-width: none !important; width: auto !important;
    text-indent: 0 !important; overflow: visible !important;
  }
  #gs_res_ccl_mid .ao3-actions .ao3-labeled > * {display: none !important}
  .ao3-labeled::after {content: attr(data-ao3-label)}

  .ao3-list tr.ao3-card > td[data-stat] {
    display: inline-flex !important; flex: 0 0 auto; align-items: baseline; gap: .25em;
    width: max-content !important; max-width: none !important; white-space: nowrap !important; overflow-wrap: normal;
  }
  .ao3-list tr.ao3-card > td[data-stat] :is(a,span,div) {
    display: inline !important; float: none !important; width: auto !important;
    white-space: nowrap !important; font: inherit !important;
  }
  .ao3-list tr.ao3-card > td[data-stat] br {display: none}

  table.ao3-list, table.ao3-list > tbody {display: block !important; width: 100% !important}
  table.ao3-list > colgroup, table.ao3-list > thead:not(:has(a, input, button, [onclick])) {display: none}
  .result-table-list tbody tr.ao3-card {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end;
    gap: 0 .65em; height: auto !important; width: 100%; padding-top: 8px !important;
  }
  .ao3-list tr.ao3-card > td {
    display: block; height: auto !important; width: auto !important; max-width: 100%;
    padding: 0 !important; border: 0 !important; white-space: normal !important;
    text-align: left !important; overflow: visible !important; line-height: 1.5 !important;
  }
  .ao3-list tr.ao3-card > .ao3-head {position: static !important; padding-right: 92px !important; line-height: 1.22 !important; order: -3; flex: 1 0 calc(100% - 65px); box-sizing: border-box}
  .ao3-list tr.ao3-card > .ao3-info {order: -2; flex: 0 0 100%; margin-bottom: .25em}
  .ao3-list tr.ao3-card > td.ao3-hidden {display: none !important}
  .ao3-list tr .ao3-head :is(.ao3-title, .ao3-authors, .ao3-source), .ao3-list tr td.ao3-head a {
    font: inherit !important; display: inline !important; white-space: normal !important;
    width: auto !important; max-width: none !important; float: none !important; line-height: inherit !important;
  }
  .ao3-list .ao3-head .ao3-authors, .ao3-list .ao3-head :is(.ao3-title, .ao3-authors) a:not(:hover) {color: #900 !important}
  .ao3-list tr .ao3-head .ao3-source {display: block !important; font-size: 14px !important}
  .ao3-list .ao3-head .ao3-source a:not(:hover) {color: #222 !important}
  .ao3-list .ao3-head .ao3-source a {border: none !important;text-decoration: underline dotted !important; text-underline-offset: 3px}
  .ao3-list .ao3-info .ao3-tags {font-size: 14px; line-height: 1.5; color: #222}
  .ao3-list .ao3-info .ao3-tags span {font: inherit !important}
  .ao3-list .ao3-tags span:hover {background: #eee}
  .ao3-list .ao3-info small {color: #666}
  .ao3-list .ao3-card > td[data-stat]:not(:empty)::before {content: attr(data-stat) " "; color: #222}
  .ao3-list tr.ao3-card > td:not(.ao3-head,.ao3-info) {font-size: 14px !important; white-space: nowrap !important}
  .ao3-list .ao3-card > td:first-child {margin-right: auto}
  .ao3-list .ao3-card:has(input:checked) {outline: 1px solid #900}
  @media (max-width: 760px) {
    .ao3-card .ao3-head, .ao3-list tr.ao3-card > .ao3-head {padding-right: 0 !important}
    .ao3-card .ao3-date {display: block; position: static}
  }

`);


// 知网各检索模板的类名不同，按原有配色识别导航、选项和筛选栏。
if (location.hostname === 'kns.cnki.net' && /^\/(kns8s?|starter)\//.test(location.pathname)) {
  function blueLevel(color) {
    if (!color.startsWith('rgb')) return '';
    const [r, g, b, a] = color.match(/[\d.]+/g).map(Number);
    if (a === 0 || b <= r + 12 || b <= g + 5) return '';
    return a < 0.5 || r > 165 ? 'light' : 'dark';
  }

  function recolor(root) {
    const changes = [];
    for (const el of [root, ...root.querySelectorAll('div, ul, li, a, span, button, label, dt, h3, nav, section')]) {
      if (el.closest('table, .search-btn, .brief, svg, [class*="icon"]')) continue;
      const css = getComputedStyle(el);
      const bg = blueLevel(css.backgroundColor);
      const classes = [];
      if (bg && css.backgroundImage === 'none' && !el.matches('a, button, li, span, label, .active, .cur, .selected, .on')) classes.push('ao3-' + bg);
      if (!bg && blueLevel(css.color) && !el.matches(':hover, .active, .cur, .selected, .on')) classes.push('ao3-link');
      if (css.borderTopWidth !== '0px' && blueLevel(css.borderTopColor)) classes.push('ao3-border');
      // 横幅可能整张使用背景图，保留小控件原有的图标。
      if (css.backgroundImage !== 'none' && el.offsetWidth >= 900 && el.offsetHeight < 180) {
        if (el.querySelector('.search-box')) classes.push('ao3-light');
        else if (el.querySelector('input[type=checkbox]') || el.textContent.includes('批量操作')) classes.push('ao3-light');
        else if (bg === 'dark' || (el.querySelectorAll('li').length >= 5 && !el.querySelector('img'))) classes.push('ao3-dark');
      }
      if (classes.length) changes.push([el, classes]);
    }
    for (const [el, classes] of changes) el.setAttribute('data-ao3', classes.join(' '));
  }

  function start() {
    recolor(document.body);
    new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === 1 && node.isConnected && !node.closest('table')) recolor(node);
        }
      }
    }).observe(document.body, {childList: true, subtree: true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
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
  for (const link of bar.querySelectorAll('.gs_ggs :is(a,button,[role="button"]),.gs_or_ggsm :is(a,button,[role="button"])')) {
    link.classList.add('ao3-resource');
    const label = link.getAttribute('aria-label') || link.title;
    if (label && !link.textContent.trim()) {
      link.classList.add('ao3-labeled');
      link.dataset.ao3Label = label;
    }
    if (/\bPDF\b/i.test(link.textContent) || /\.pdf(?:[?#]|$)/i.test(link.href)) {
      link.classList.add('ao3-pdf');
    }
  }
  const resources = [...bar.querySelectorAll('a')].filter(a => /^\s*\[(PDF|HTML)\]/i.test(a.textContent));
  for (const a of resources) {
    const short = a.textContent.trim().match(/^\[(PDF|HTML)\]$/i);
    const duplicate = resources.some(other => other !== a && (other.textContent.trim().length > a.textContent.trim().length ||
      (other.textContent.trim() === a.textContent.trim() && resources.indexOf(other) < resources.indexOf(a))) &&
      (other.href === a.href || (short && other.textContent.trim().startsWith(short[0]))));
    a.classList.toggle('ao3-duplicate', duplicate);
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
    || read('.abstract, .summary')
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
let loading = false;
let blocked = false;
const visible = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (isIntersecting) pending.add(target);
    else pending.delete(target);
  }
  loadDetails();
});

async function loadDetails() {
  if (loading) return;
  loading = true;
  for (const info of pending) {
    pending.delete(info);
    visible.unobserve(info);
    if (!info.isConnected) continue;
    const note = info.querySelector('small');
    if (blocked) {
      note.textContent = '已暂停加载，请打开题名查看详情';
      continue;
    }
    try {
      const response = await fetch(info.dataset.url, {mode: 'same-origin', signal: AbortSignal.timeout(12000)});
      if (response.status === 401 || response.status === 403 || response.status === 429 || response.url.includes('/verify/')) blocked = true;
      if (blocked || !response.ok) throw new Error();
      const html = await response.text();
      if (/<title[^>]*>\s*(安全验证|验证码|访问验证)/.test(html)) {
        blocked = true;
        throw new Error();
      }
      const template = document.createElement('template');
      template.innerHTML = html;
      renderInfo(info, metadata(template.content));
      note.textContent = info.querySelector('.ao3-summary, .ao3-tags') ? '' : '请打开题名查看摘要与关键词';
    } catch {
      note.textContent = '详情暂不可用，请打开题名查看';
    }
  }
  loading = false;
}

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
  if (cites) cites.dataset.stat = '被引:';
  if (downloads) downloads.dataset.stat = '下载:';
  const info = part('td', 'ao3-info');
  row.append(info);
  renderInfo(info, data);
  if (data.summary && data.tags.length) return;
  if (!link.href || link.origin !== location.origin || !/^\/kcms2?\//i.test(link.pathname)) {
    if (!data.summary) info.append(part('small', '', '请打开题名查看详情'));
    return;
  }
  info.dataset.url = link.href;
  info.append(part('small', '', '正在读取论文详情…'));
  visible.observe(info);
}

function cnkiChrome(side) {
  for (const el of [...side.querySelectorAll('div,span,a,button,i,h3,h4,dt'), ...side.parentElement.children]) {
    if (el === side || el.classList.contains('ao3-main')) continue;
    const title = el.title || el.getAttribute('aria-label') || '';
    const rect = el.getBoundingClientRect();
    const css = getComputedStyle(el);
    if (/收起(?:筛选|分组|侧栏)/.test(title) ||
        (rect.width > 0 && rect.width <= 24 && rect.height >= 30 && rect.height <= 60 &&
        (css.position === 'absolute' || /toggle|fold|collapse|switch|shrink/i.test(el.className) ||
          rect.right >= side.getBoundingClientRect().right - 24) && !el.textContent.trim() && !el.querySelector('input'))) {
      el.classList.add('ao3-hide-toggle');
    }
    if (rect.height && rect.height < 28 && /more|showmore/i.test(el.className) && !el.textContent.trim()) {
      el.classList.add('ao3-filter-more');
    }
    if (/^(主题|来源类别|学科|发表年度|文献来源|作者|机构|基金|研究层次|关键词|文献类型|年度|OA出版)$/.test(el.textContent.trim()) && rect.width > 100) {
      el.classList.add('ao3-filter-title');
    }
  }
}

function cnkiCategories() {
  for (const el of document.querySelectorAll('[data-ao3~="ao3-dark"], .resource-tabs, .result-type, .search-classify, .search-type')) {
    if (!el.textContent.includes('学术期刊') || !el.textContent.includes('学位论文')) continue;
    el.classList.add('ao3-categories');
    for (const line of el.querySelectorAll('i,span,div,b,em')) {
      if (line.offsetWidth <= 3 && line.offsetHeight > 20 && !line.textContent.trim()) line.classList.add('ao3-divider');
    }
  }
}

function cnkiHeader(search) {
  const top = search.getBoundingClientRect().top;
  const rows = document.querySelectorAll('header,nav,.header,[class*="head"],[class*="nav"],body > div');
  for (const el of rows) {
    if (el.offsetWidth < 700 || el.offsetHeight > 120 || el.offsetHeight < 25 || el.contains(search)) continue;
    if (el.getBoundingClientRect().bottom > top + 3 || !el.textContent.includes('检索')) continue;
    el.classList.add('ao3-nav');
    const brand = el.querySelector('a.logo, .logo a, a:has(img[src*="logo" i]), a[href="https://www.cnki.net/"]');
    if (brand && !brand.classList.contains('ao3-brand')) {
      const box = brand.parentElement;
      if (box.offsetWidth < 220 && box.querySelectorAll('a').length === 1) box.classList.add('ao3-logo-box');
      brand.classList.add('ao3-brand');
      brand.setAttribute('aria-label', '中国知网');
    }
    for (const item of el.querySelectorAll('li,a,span,div')) {
      if (!item.offsetWidth || item.offsetWidth > 240 || !/^检索(?:\s|$)/.test(item.innerText.trim())) continue;
      item.classList.add('ao3-current');
      const tab = item.closest('li');
      if (tab && tab.offsetWidth < 240) tab.classList.add('ao3-current');
    }
  }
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
  for (const el of unique) {
    const option = new Option(el.textContent.trim());
    option.selected = !!el.closest('.active,.cur,.on,.gs_sel,[aria-current="true"]');
    select.add(option);
  }
  select.onchange = () => unique[select.selectedIndex].click();
  label.append(select);
  sort.append(label, part('h4', '', 'Include'));
  side.querySelector(':scope > .ao3-sort')?.remove();
  side.prepend(sort);
  if (side.id === 'gs_bdy_sb') {
    const list = unique[0].closest('ul');
    if (list && unique.every(el => list.contains(el)) && list.querySelectorAll('li').length === unique.length) {
      list.classList.add('ao3-native-sort');
    }
  }
}

function cnkiLayout(table) {
  // 不移动结果节点，避免破坏站点绑定的筛选事件。
  for (let main = table; main && main !== document.body; main = main.parentElement) {
    if (main.classList.contains('ao3-main')) break;
    const side = [...main.parentElement.children].find(el =>
      el !== main && ((el.offsetWidth >= 150 && el.offsetWidth <= 360 && el.offsetHeight > 120) ||
        (el.offsetWidth < 40 && (/主要主题|来源类别/.test(el.textContent) || el.querySelector('.group-title,.group-tit')))) && (el.querySelector('input[type=checkbox], .group-tit, .group-title, .group-list') ||
        /主要主题|来源类别|发表年度/.test(el.textContent)) &&
      !el.querySelector('table.result-table-list'));
    if (!side || main.offsetWidth < 480) continue;
    main.parentElement.classList.add('ao3-columns');
    main.classList.add('ao3-main');
    side.classList.add('ao3-filters');
    cnkiChrome(side);
    break;
  }
  cnkiCategories();
  const search = document.querySelector('.search-box');
  if (search) cnkiHeader(search);
  const area = table.closest('.ao3-main') || table.parentElement;
  for (const el of area.querySelectorAll('[data-ao3~="ao3-dark"], .result-filters, .toolbar, .sort-list-box')) {
    if (!el.contains(table) && el.offsetWidth > 450 && el.offsetHeight <= 80) el.classList.add('ao3-tools');
  }
  sortControl(area.parentElement.querySelector('.ao3-filters'), area.querySelector('.ao3-tools') || area);
}

function alignResults() {
  const card = document.querySelector('.ao3-card');
  const panel = document.querySelector('.ao3-filters, #gs_bdy_sb');
  if (!card || !panel || !matchMedia('(min-width:1000px)').matches) return;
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
  const total = text.match(/([\d,]+)\s*(?:条结果|篇文献|results?\b)/i)?.[1];
  const query = scholar ? params.get('q') : text.match(/(?:主题|篇名|关键词|全文|作者)[：:]\s*(.+?)(?=主题定制|检索历史|共找到|\n)/)?.[1]?.trim()
    || document.querySelector('#txt_search,.search-box input[type=text],.search-box textarea')?.value;
  const index = scholar ? Number(params.get('start')) + 1 : parseInt(cards[0].cells[0].textContent, 10) || 1;
  const range = index + ' - ' + (index + cards.length - 1);
  const count = total ? ' of ' + (/约|about/i.test(text) ? '~' : '') + Number(total.replaceAll(',', '')).toLocaleString('en-US') : '';
  const label = range + count + ' Works' + (query ? ' in ' : '');
  let title = document.querySelector('.ao3-results-title');
  if (!title) {
    title = part('h2', 'ao3-results-title');
    host.before(title);
    if (!scholar) {
      const place = () => {
        title.style.setProperty('--ao3-results-width', host.offsetWidth + 'px');
        title.style.setProperty('--ao3-start', (host.getBoundingClientRect().left - host.parentElement.getBoundingClientRect().left) + 'px');
      };
      new ResizeObserver(place).observe(host);
      place();
    }
  }
  if (title.textContent === label + (query || '')) return;
  title.textContent = label;
  requestAnimationFrame(alignResults);
  if (query) {
    const link = part('a', '', query);
    link.href = location.href;
    title.append(link);
  }
}

function resultNav(scholar) {
  if (scholar) {
    const bar = document.querySelector('#gs_ab');
    const form = document.querySelector('#gs_hdr_frm');
    if (!bar || !form || bar.contains(form)) return;
    const links = part('ul', 'ao3-nav-links');
    for (const el of bar.querySelectorAll('a,button')) {
      if (!/个人学术档案|图书馆|my profile|my library/i.test(el.textContent)) continue;
      const item = part('li', '');
      item.append(el);
      links.append(item);
    }
    if (links.children.length) bar.prepend(links);
    bar.classList.add('ao3-bar');
    bar.append(form);
    return;
  }

  const search = document.querySelector('.search-box');
  if (!search || document.querySelector('.ao3-cn-search')) return;
  let panel = search;
  while (panel.parentElement !== document.body && panel.parentElement.offsetHeight <= 110 &&
    !panel.parentElement.querySelector('.ao3-nav, .ao3-categories, table')) panel = panel.parentElement;
  const input = search.querySelector('#txt_search,input[type=text],textarea');
  const submit = search.querySelector('.search-btn,button[type=submit],input[type=submit]');
  const links = [...document.querySelectorAll('.ao3-nav ul')].find(ul =>
    !ul.querySelector('.ao3-brand,input') && [...ul.children].some(li => /^检索/.test(li.textContent.trim())));
  if (!input || !submit) return;
  const bar = part('nav', 'ao3-cn-search ao3-with-links');
  panel.before(bar);
  if (links) {
    links.classList.add('ao3-nav-links');
    bar.append(links);
  }
  const toggle = part('button', 'ao3-settings', '检索选项');
  toggle.type = 'button';
  const form = part('form', 'ao3-quick');
  const field = part('input', '');
  field.setAttribute('aria-label', '检索词');
  field.value = input.value;
  form.append(field, part('button', '', 'Search'));
  bar.append(toggle, form);
  // 原站的字段、联想与高级检索保留在原位置。
  const expand = open => {
    panel.classList.toggle('ao3-folded', !open);
    toggle.setAttribute('aria-expanded', String(open));
    requestAnimationFrame(alignResults);
  };
  expand(false);
  toggle.onclick = () => expand(panel.classList.contains('ao3-folded'));
  input.addEventListener('input', () => { field.value = input.value; });
  field.oninput = () => { input.value = field.value; };
  form.onsubmit = event => {
    event.preventDefault();
    input.value = field.value;
    input.dispatchEvent(new Event('input', {bubbles: true}));
    input.dispatchEvent(new Event('change', {bubbles: true}));
    submit.click();
  };
}



function headerMenus() {
  for (const menu of document.querySelectorAll('.ao3-nav :is(div,ul,dl,section):not(.ao3-menu,.ao3-menu *)')) {
    if (!menu.querySelector('a') || menu.querySelector('.ao3-brand,input') || menu.matches('.ao3-nav')) continue;
    const style = getComputedStyle(menu);
    if (style.position !== 'absolute' && style.display !== 'none') continue;
    const trigger = menu.parentElement;
    if (!trigger.closest('.ao3-nav') || trigger.offsetWidth > 340 || !trigger.textContent.trim()) continue;
    trigger.classList.add('ao3-trigger');
    menu.classList.add('ao3-menu');
    menu.classList.toggle('ao3-end', trigger.getBoundingClientRect().left + 280 > innerWidth);
  }
}

function watchResults() {
  const scholar = location.hostname.startsWith('scholar.');
  if (scholar && document.querySelector('#gs_res_ccl_mid')) {
    sortControl(document.querySelector('#gs_bdy_sb'), document.querySelector('#gs_bdy_sb_in'));
  }
  const selector = scholar ? '#gs_res_ccl_mid .gs_r.gs_or:not(.ao3-card)' :
    '.result-table-list tbody tr:not(.ao3-card):has(> td.name)';
  const update = () => {
    const rows = document.querySelectorAll(selector);
    rows.forEach(scholar ? scholarCard : cnkiCard);
    if (rows.length) requestAnimationFrame(alignResults);
    if (!scholar) {
      const table = document.querySelector('table.ao3-list');
      if (table && (rows.length || !table.closest('.ao3-main'))) cnkiLayout(table);
    }
    if (rows.length) {
      resultNav(scholar);
      if (!scholar) {
        headerMenus();
        for (const menu of document.querySelectorAll(':is(.ao3-nav-links,.ao3-categories,.ao3-nav) :is(li,.ao3-trigger) > :is(ul,dl,.menu,div:has(ul,dl),div[class*="menu" i],.dropdown-menu,[class*="subnav" i],[class*="sub-menu" i])')) {
          menu.classList.add('ao3-menu');
          menu.classList.toggle('ao3-end', menu.parentElement.getBoundingClientRect().left + 280 > innerWidth);
        }
      }
    }
    resultHeading(scholar);
  };
  update();
  window.addEventListener('resize', alignResults);
  window.addEventListener('load', alignResults, {once: true});
  new MutationObserver(records => {
    for (const {target, addedNodes} of records) {
      if (!scholar && addedNodes.length && target.closest?.('.ao3-nav')) headerMenus();
      const bar = target.closest?.('.ao3-actions');
      if (bar && addedNodes.length) scholarActions(bar.closest('.ao3-card'));
    }
    update();
  }).observe(document.body, {childList: true, subtree: true, characterData: true});
}
if (location.hostname.startsWith('scholar.') || location.pathname.startsWith('/kns8')) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchResults, {once: true});
  else watchResults();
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
  const icon = part('link', 'ao3-icon');
  icon.rel = 'icon';
  icon.type = 'image/svg+xml';
  icon.href = archiveMark.replace("viewBox='0 0 72 56'%3E", "viewBox='0 0 72 56'%3E%3Crect width='72' height='56' fill='white'/%3E");
  document.head.append(icon);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', siteIcon, {once: true});
else siteIcon();
