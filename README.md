# Mi-Helper Alpha UX study screener

Recruitment page and screener for the Mi-Helper Alpha UX home study, served by GitHub Pages at https://study.mihelper.com.

- `index.html` — the page. Not indexed by search engines (`noindex` + `robots.txt`); share the link directly.
- `setup/screener-to-sheet.gs` — Google Apps Script that saves each application as a row in a Google Sheet. Setup steps are at the top of the file. Paste the deployed web app URL into `SUBMIT_URL` near the bottom of `index.html`.

Until `SUBMIT_URL` is set, the page runs in preview mode and does not send applications anywhere.
