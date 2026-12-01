# Advent calendar

## 1. Add your content
1. Unzip, then open `studio.html` in Chrome, Edge, Firefox or Safari on a computer.
2. Add names, a Spotify playlist link, photos, voice notes, coupons and messages.
   In Spotify: Share > Copy link. Replace the starter "search" links with real song links to get a player.
3. Preview, choose a password, download `calendar-data.json`.
   To change the password later, type a new one and download again.

## Test on your computer
Put `calendar-data.json` in this folder, open a terminal here and run `python -m http.server 8000`
(Windows: `py -m http.server 8000`, Mac: `python3 -m http.server 8000`). Visit http://localhost:8000
To test another day, change your computer's date, reload, then set it back to automatic.

## 2. Publish free on GitHub Pages
1. Create an account at github.com, then New repository. Choose **Public** and a name that doesn't reveal the surprise.
2. "uploading an existing file": drag in the files from this folder plus your `calendar-data.json`, but NOT `studio.html` (it can show every day to anyone with the password). Commit.
3. Settings > Pages > Source: **Deploy from a branch** > `main` / `(root)` > Save.
4. After a few minutes your link is `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Updating later
Edit in the studio, download again, upload the new `calendar-data.json` to the repository (same name).
You can publish today and keep adding future days.

## Good to know
- The site and files are public, but your photos, voice notes and messages are encrypted.
  Use a long password that isn't easy to guess. Never upload the original photos or recordings.
- Keep a copy of `calendar-data.json` and the password. A forgotten password can't be recovered.
- Anyone with the password can see everything, and date locks are playful, not secure.
- Music starts when she taps play (browsers block autoplay). Spotify may only play previews if she isn't logged in.
- Opened doors and redeemed coupons are remembered only on the device she uses.
- "Redeem" opens the share menu (or copies a message) so she can send it to you. You aren't notified automatically.
