# Lead Backend — Google Sheets + Apps Script (৳0/month)

The contact form stores every submission as a row in **your own private Google
Spreadsheet**, with an optional email notification to you. No paid services.

## One-time setup (~5 minutes)

1. **Create the spreadsheet**: go to [sheets.new](https://sheets.new), name it
   e.g. `TopTen Leads`. You can rename/delete columns later — the script keeps
   existing leads intact and never overwrites rows.
2. **Open Apps Script inside it**: menu **Extensions → Apps Script**. Delete the
   placeholder code.
3. **Paste the backend**: copy the full contents of `Code.gs` (next to this
   README) into the editor and save (Ctrl/Cmd+S).
4. **Configure** (top of `Code.gs`):
   - `NOTIFY_EMAIL` — your email address to receive a notification for every
     new lead. Leave `''` to disable emails entirely.
   - `ENABLE_EMAIL` — `true`/`false` master switch.
   - `SPREADSHEET_ID` — leave `''` (the script is container-bound to this sheet).
   - `TIMEZONE` — defaults to `Asia/Dhaka`.
5. **Deploy**: **Deploy → New deployment → ⚙ Web app**
   - Description: `lead backend v1`
   - Execute as: **Me** (your account — this is what keeps the sheet private)
   - Who has access: **Anyone** (this only lets people reach the script, NOT the
     spreadsheet — the sheet itself stays private to you)
   - Click **Deploy** → authorise the script when Google asks (it needs
     permission to write to your sheet and send email on your behalf).
6. **Copy the Web App URL** (ends in `/exec`).
7. **Connect the site**: open `assets/js/site-content.js`, find
   `contact.leadEndpoint` (marked `REPLACE-CONFIG-LEAD-ENDPOINT`) and paste the
   URL between the quotes. Save, and redeploy/upload the site.

Until step 7 is done, the form falls back to the previous WhatsApp/email
compose flow — no leads are lost, nothing breaks.

## How it works

- The form POSTs (into a hidden iframe — this is what makes cross-origin
  Apps Script reliable) to your Web App URL.
- `doPost` validates server-side, drops honeypot bots, sanitises and appends a
  row with a unique `Lead ID` (e.g. `TT-20261127-184512-X9F2`), a server
  timestamp and `Lead Status = New`.
- The script answers with a small confirmation page that `postMessage`s
  `{type:'topten-lead', ok:true, leadId}` back to the website — the success
  message is shown **only after the row is confirmed saved**.
- If the notification email fails, the lead is already saved and untouched.

## Columns created automatically

Submission Date · Lead ID · Name · Company · Email · Phone / WhatsApp ·
Requested Service · Budget Selection · Custom Budget · Project Description ·
Website URL · Referrer URL · UTM Source · UTM Medium · UTM Campaign · Lead Status

The header is verified on every submission; if someone edits it, the script
refuses to write rather than corrupting your data.

## Sending a test lead

Open the site's contact page, submit the form once, and check the sheet — a
`New` row with today's timestamp should appear. Test leads can simply be
deleted from the sheet; future submissions always append below.

## Updating the script later

Edit `Code.gs` in the Apps Script editor and **Deploy → Manage deployments →
edit the existing deployment → Version: New version → Deploy**. The Web App URL
stays the same.
