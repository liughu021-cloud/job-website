# Job Search Website (GitHub Pages)

This repository is a static job search website built with HTML/CSS, plus optional submission pages that can upload attachments to Google Drive using Google Apps Script.

## Files

- `index.html`: main site (Home / About / Skills / Portfolio / Resume / Contact)
- `styles.css`: site styles
- `submit-*.html`: submission pages (one page per submit button)
- `submit.js`: client-side upload logic (needs an Apps Script URL)
- `apps-script/Code.gs`: Google Apps Script backend (stores uploads in Drive + logs to Sheet)

## Configure “real attachment upload”

GitHub Pages is static, so to **actually store attachments** you need a small backend. This setup uses Google Apps Script.

### 1) Create Apps Script project

1. Open Google Drive → New → More → Google Apps Script
2. Paste the contents of `apps-script/Code.gs` into the script editor (replace existing code)
3. Save

### 2) Deploy as a Web App

1. Deploy → New deployment
2. Type: **Web app**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. Deploy, then copy the Web App URL (it looks like `https://script.google.com/.../exec`)

### 3) Add the Web App URL to the website

Open `submit.js` and set:

```js
const APPS_SCRIPT_WEB_APP_URL = "PASTE_YOUR_URL_HERE";
```

### 4) Test

Open `index.html` locally, click any **Submit** button, attach a file, and submit.

Expected results:
- A Drive folder named `JobSite_Submissions` is created (or reused)
- Uploaded files are saved there (shareable links)
- A Google Sheet named `submissions` is created in that folder with a `Submissions` tab logging each submission

## Resume PDF button

If you want the Resume button to work on GitHub Pages, place your PDF at the repo root as:

- `resume.pdf`

