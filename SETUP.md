# #MehRaib Wedding Invitation — GitHub Pages Setup Guide

A static wedding invitation (TanStack Start + React + Tailwind, prerendered to plain HTML/JS).
Each guest gets a personal link showing their name and only the events they're invited to.

---

## 1. Requirements
- A GitHub account
- [Bun](https://bun.sh) 1.x installed locally (only needed to run/preview it on your machine)
- Your guest Google Sheet

## 2. Run it locally
```bash
unzip mehraib-invitation.zip -d mehraib && cd mehraib
bun install
bun run dev          # http://localhost:8080
bun run test         # guest-list rules
```
Try: `http://localhost:8080/?guest=Imran` and `http://localhost:8080/?links`

## 3. Edit the content
Everything lives in **`src/config/invitation.ts`**:
| Field | What it controls |
|---|---|
| `groom`, `bride` | Names and parents' names |
| `hashtag` | `#MehRaib` |
| `events[]` | Name, Urdu title, ISO start time (`+05:00` = PKT), labels, venue, dress code, Maps link |
| `musicUrl` | Background music file path (inside `public/`) |
| `sheetId`, `sheetNameColumn`, `sheetColumns` | Which Google Sheet and which columns map to which event |
| `rsvpEndpoint` | Google Apps Script URL that stores RSVPs (step 6) |

Colors/fonts: `src/styles.css` (tokens at the top). Page layout: `src/components/invite/`.

## 4. Add background music
1. Copy your audio file to `public/music.mp3` (or any name, then update `musicUrl`).
2. Keep it small (< 5 MB, 128 kbps MP3 is ideal) so it loads fast on mobile.
3. Music starts when the guest taps **Open** (browsers block autoplay before a tap). A floating button pauses/plays it. If the file is missing, the button is hidden.

## 5. Guest list (Google Sheet)
1. Open the sheet → **Share** → General access: **Anyone with the link → Viewer**.
2. Layout (first row = headers):

| Names | Shalima | Mehndi | Nikah |
|---|---|---|---|
| Imran | 4 | 4 | 2 |
| Jafar chachu | 4 | 4 | |
| kaka immi | 2 | | |

   - A number = invited, with that many seats. Blank or 0 = not invited.
   - `Shalima` = Wedding (change in `sheetColumns` if you rename columns).
3. The page reads the **first tab** live, so edits show up immediately — no redeploy needed.
4. Personal links: open `https://<your-site>/?links` → **Copy link** next to each guest.
   Link format: `https://<your-site>/?guest=Jafar%20chachu`
5. Without the sheet: `?guest=Ali&events=nikah,wedding` invites "Ali" to just those events.
6. A guest not found in the sheet (or no `?guest=`) sees all three events.

> Note: the sheet is publicly readable by anyone who has its ID (it's in the site code). Don't put phone numbers or private notes in it.

## 6. Enable RSVPs (Google Apps Script)
1. In the guest sheet: **Extensions → Apps Script**.
2. Delete the sample code and paste the contents of `docs/rsvp-apps-script.gs`. Save.
3. **Deploy → New deployment** → type **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Authorize when asked (Advanced → Go to project → Allow).
5. Copy the **Web app URL** (ends in `/exec`) into `rsvpEndpoint` in `src/config/invitation.ts`.
6. Replies appear in a new **RSVP** tab: Timestamp, Guest, Nikah, Mehndi, Wedding (e.g. `Yes (3)` / `No`), Message.
7. If you change the script later, use **Deploy → Manage deployments → Edit → New version** (the URL stays the same).

## 7. Deploy to GitHub Pages
1. Create a new GitHub repository, e.g. `mehraib` (public, or private on a paid plan).
2. Push the code:
   ```bash
   cd mehraib
   git init && git add -A && git commit -m "Wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<you>/mehraib.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow `.github/workflows/deploy-pages.yml` runs on every push to `main`
   (watch it under the **Actions** tab, ~2 min).
5. Your site: `https://<you>.github.io/mehraib/`
   Guest link: `https://<you>.github.io/mehraib/?guest=Imran`

### Custom domain (optional)
1. Settings → Pages → Custom domain → e.g. `mehraib.com`; add the DNS records GitHub shows.
2. In `.github/workflows/deploy-pages.yml` change `BASE_PATH: /${{ github.event.repository.name }}/` to `BASE_PATH: /`.
3. Add a file `public/CNAME` containing just your domain. Push.

### Build manually (any static host)
```bash
BASE_PATH=/ bun run build     # or BASE_PATH=/repo-name/
# upload the contents of dist/client/
```

## 8. Test before sending
- [ ] Open a guest link on your phone; name shows on the cover
- [ ] Only that guest's events appear, with seat counts
- [ ] Music plays after tapping Open
- [ ] GET DIRECTIONS opens Google Maps
- [ ] ADD TO CALENDAR → Google Calendar and the .ics file both work
- [ ] Submit an RSVP and check the RSVP tab in the sheet

## 9. Troubleshooting
| Problem | Fix |
|---|---|
| Name shows but all events appear | Name in the link doesn't exactly match the sheet (case is ignored, spaces matter), or the sheet isn't shared publicly |
| "We couldn't send your response" | `rsvpEndpoint` empty/wrong, or the script's access isn't "Anyone" |
| Blank page / missing styles on GitHub | Pages source not set to GitHub Actions, or `BASE_PATH` doesn't match the repo name |
| No music button | File missing at `public/<musicUrl>` |
| Changed config but site unchanged | Wait for the Actions run to finish, then hard-refresh |
