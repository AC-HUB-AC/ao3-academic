# AO3 Academic · 学术档案馆

[简体中文](README.md) · **English**

An AO3-themed desktop browser skin for [Google Scholar](https://scholar.google.com/) and [CNKI](https://www.cnki.net/).

## Homepage previews

### Google Scholar

![Google Scholar search box, book icon and dark red navigation bar](google.png)

### CNKI

![CNKI search box, search modes and publication filters](cnki.png)

## Install

1. Install the [Tampermonkey extension](https://www.tampermonkey.net/). In Chrome or Edge, enable **Allow User Scripts** in the extension details. If the option is missing, see the [official permissions guide](https://www.tampermonkey.net/faq.php?locale=en&q=Q209).
2. Open [ao3-academic.user.js](ao3-academic.user.js) on GitHub, click **Raw**, and copy the script.
3. Click the Tampermonkey extension icon, then choose **Add a new script…**.

   ![Open the browser extensions menu and select Tampermonkey](image-1.png)
   ![Choose Add a new script in the Tampermonkey menu](image-2.png)

4. Clear the editor, paste in the full script, and press **Ctrl+S**.

   ![Paste the script into the Tampermonkey editor](image-3.png)

5. Make sure the script is enabled in **Installed Scripts**.

## Coverage

- Google Scholar home and search results on the main domain and some regional domains. CNKI's main-site homepage, advanced search, search listings and some article details on `kns.cnki.net`. University proxy domains are not included.

If you encounter layout or readability issues, please open an Issue with your browser version, page URL and a screenshot. Please redact account details, institution names and search terms first.
