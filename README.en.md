# AO3 Academic · 学术档案馆

[简体中文](README.md) · **English**

A desktop browser theme for [Google Scholar](https://scholar.google.com/) and [CNKI](https://www.cnki.net/). Inspired by the default [AO3](https://archiveofourown.org/) skin, it pairs dark red navigation bars and serif headings with fine gray borders on white.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome or Edge, enable **Allow User Scripts** in the extension details. If the switch is missing, see the [permissions guide](https://www.tampermonkey.net/faq.php?locale=en&q=Q209).
2. Open [ao3-academic.user.js](ao3-academic.user.js) on GitHub and click **Raw**.
3. Click **Install** in Tampermonkey and refresh Scholar or CNKI. One installation covers both sites.

If you see plain code, copy the entire script. Open Tampermonkey → Create a new script, replace all the default text and press Ctrl+S. You can also copy the code from a downloaded file using a text editor.

For a manual upgrade, replace the entire existing script in the Tampermonkey dashboard, save and refresh. If upgrading from Stylus, disable the old theme first. To restore the original appearance, switch off **AO3 Academic · 学术档案馆** in the Tampermonkey dashboard and reload the page.

## Search results

Both sites use an AO3-inspired list. At viewport widths of 1,000 pixels or more, filters appear on the right and the main search box stays at the top. Authors are separated by semicolons. Hover over the four icons for publication type, single or multiple authorship, citations and full-text links. Gray icons indicate information the script could not identify in the listing. Google Scholar expands More by default and groups reading highlights, citations and versions in one action bar. PDF links appear last in red. On narrow screens, whole actions wrap to the next line.

On CNKI article pages, the services and AI panel starts closed. Use the arrow on the right to open it. Click again or press Esc to close it.

CNKI cards use paper keywords as tags and the abstract as the summary. When either field is missing, initially visible abstract areas enter the queue immediately. Subsequent entries wait about 120 ms in view. Same-origin requests run one at a time. Results are reused in memory on the current page. Verification or access limits pause loading. Click a title to read the original entry. No paper data is sent to third parties.

## Homepage previews

### Google Scholar

![Google Scholar navigation bar, book icon and search box](google.png)

### CNKI

![CNKI search box, search modes and publication filters](cnki.png)

## Coverage

- Google Scholar home and results pages on the main domain and selected regional domains. CNKI homepage, advanced search, search listings and some article details on kns.cnki.net. University proxy domains are outside the URL list.
- Previews show static copies of the homepages in Chrome. Version 1.18.0 was tested in Edge with offline samples for CNKI reading bar alignment, Chinese abstract headings and dividers, Google Scholar footer spacing, pagination on both sites, filter icon placement, the services drawer, metadata layout, download button colors, delayed article navigation, rapid pagination and scrolling, advanced search submission, abstract fetching and reuse, navigation before results arrive, article layout, sign-in button colors, link spacing, paginated result headings, duplicate resource links, filter hover styles and keyboard selection. Live search and article pages still need verification.
- Body text and headings follow the AO3 default font stacks. Chinese glyphs depend on system fonts. The script inserts CSS via GM_addStyle and adapts dynamically loaded CNKI search controls based on their colors.

To report a layout or contrast issue, include your browser version, page path and a screenshot in Issues. Redact account details, institution names and search terms first.
