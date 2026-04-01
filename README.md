# Appraisily Photo Checklist Extension

Minimal Manifest V3 Chrome extension MVP for helping users collect appraisal-ready photos before requesting an appraisal.

## What It Does

This extension is a narrow intake-quality helper.

Users can:
- choose an item type
- work through an appraisal-ready photo checklist
- mark shots complete
- save simple notes locally
- copy a clean checklist summary

It does not:
- estimate value
- authenticate items
- require login
- sync data to a backend

## Why It Exists

Online appraisal requests are only as good as the photos and notes that come with them.

This extension helps users document an item more clearly before they submit it for review. The goal is better intake quality, not automated valuation.

## Tech

- Manifest V3
- popup-only UI
- local-only storage via `chrome.storage.local`
- no unnecessary permissions beyond `storage`

## Files

- `manifest.json` – Chrome Manifest V3 entrypoint
- `popup.html` / `popup.css` / `popup.js` – popup UI
- `data/checklists.js` – item-type checklist definitions
- `icons/` – extension icons
- `scripts/build.mjs` – validates and packages the extension

## Build

```bash
cd /srv/repos/tools/appraisily-photo-checklist-extension
npm run build
```

Outputs:
- unpacked extension: `dist/unpacked/`
- upload zip: `dist/appraisily-photo-checklist-extension-v0.1.0.zip`

## Local Test Flow

1. Select an item type
2. Check off completed photos
3. Add notes for dimensions, marks, or damage
4. Click `Copy summary`
5. Paste the summary into your appraisal intake notes or upload flow

## Load Locally In Chrome

1. Open `chrome://extensions`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select:
   - `/srv/repos/tools/appraisily-photo-checklist-extension/dist/unpacked`

## Recommended Store URLs

- Website: `https://appraisily.com/resources/appraisal-photo-checklist`
- Support: `https://appraisily.com/resources/appraisal-photo-checklist`
- Privacy: `https://appraisily.com/privacy`

## License

Internal Appraisily project. Add a public license file before publishing the repository externally.
