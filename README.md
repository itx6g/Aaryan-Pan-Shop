# Aryan Pan Shop — Google Drive Backup & Restore

## What changed
- Backup now uploads the latest product rates and purchase history directly to the signed-in Google Drive.
- Restore downloads the latest backup directly from Google Drive and restores it in the website.
- No JSON file download/upload or manual Google Drive browsing is needed.
- The backup is stored in Google Drive's private `appDataFolder` (hidden app data area), not as a visible file in My Drive.
- The same backup file is updated on each Backup, instead of creating many copies.

## One-time free Google setup required
Google OAuth requires a Web application client ID. The website cannot connect to a Google account until this is configured.

1. Open https://console.cloud.google.com/ and create/select a Google Cloud project.
2. In **APIs & Services → Library**, enable **Google Drive API**.
3. In **Google Auth Platform** (or OAuth consent screen), configure the app name and audience. While in Testing, add the Google account you will use as a test user.
4. Create **OAuth client ID → Web application**.
5. Under **Authorized JavaScript origins**, add the exact website origin, for example `https://your-site.pages.dev` (no page path). For local testing, add `http://localhost:8000`.
6. Copy the Web client ID into `drive-config.js`, replacing `PASTE_YOUR_GOOGLE_OAUTH_WEB_CLIENT_ID_HERE`.
7. Upload all website files again, including `drive-config.js`.

The website requests only the `drive.appdata` permission. It does not read your normal Drive files. Google may show a consent popup the first time; after permission is granted, Backup and Restore buttons run directly. OAuth access tokens are kept only in the page memory and are not saved in local storage.

## Important
- Backup includes product catalog/rates and saved purchase history. The currently open unsaved bill is not included.
- Restore replaces the current device's product catalog and purchase history after confirmation.
- Google account storage and Google's quota/availability rules apply. No paid Firebase or paid Google Drive subscription is required for this design.
- If you publish the OAuth app beyond test users, Google may require additional app verification depending on the requested scope and publishing setup.
