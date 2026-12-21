# AO3 Academic · 学术档案馆

[简体中文](README.md) · **English**

A desktop browser theme for [Google Scholar](https://scholar.google.com/) and [CNKI](https://www.cnki.net/). Inspired by the default [AO3](https://archiveofourown.org/) skin, it pairs dark red navigation bars and serif headings with fine gray borders on white.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/). In Chrome or Edge, enable **Allow User Scripts** in the extension details. If the switch is missing, see the [permissions guide](https://www.tampermonkey.net/faq.php?locale=en&q=Q209).
2. Open [ao3-academic.user.js](ao3-academic.user.js) on GitHub and click **Raw**.
3. Click **Install** in Tampermonkey and refresh Scholar or CNKI. One installation covers both sites.

If you see plain code, copy the entire script. Open Tampermonkey → Create a new script, replace all the default text and press Ctrl+S. You can also copy the code from a downloaded file using a text editor.

If upgrading from Stylus, disable the old theme first. To restore the original appearance, switch off **AO3 Academic · 学术档案馆** in the Tampermonkey dashboard and reload the page.

## Homepage previews

### Google Scholar

![Google Scholar navigation bar, book icon and search box](google.png)

### CNKI

![CNKI search box, search modes and publication filters](cnki.png)

## Coverage

- Google Scholar home and results pages on the main domain and selected regional domains. CNKI homepage, search listings and some article details on kns.cnki.net. University proxy domains are outside the URL list.
- Previews show static copies of the homepages in Chrome. Search input was tested on both copies. Results were checked on local samples only. CNKI article pages remain untested.
- The script only calls GM_addStyle to insert CSS with an embedded book icon. It does not read search terms or make network requests.

To report a layout or contrast issue, include your browser version, page path and a screenshot in Issues. Redact account details, institution names and search terms first.
