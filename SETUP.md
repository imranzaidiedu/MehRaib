# #MehRaib Wedding Invitation — GitHub Pages Setup Guide

A static wedding invitation built with TanStack Start, React and Tailwind. Each link can show a guest's name and one of three event groups. It includes scroll animations, confetti, background music, RSVP collection and an interactive venue map.

---

## 1. Requirements
- A GitHub account
- [Bun](https://bun.sh) 1.x to run or build the project locally
- Access to the guest workbook and the separate RSVP workbook

## 2. Run it locally
```bash
unzip mehraib-invitation-v2.zip -d mehraib && cd mehraib
bun install
bun run dev          # http://localhost:8080
bun run test         # event-filter, guest-list and RSVP rules
```

Try these local addresses:
- `http://localhost:8080/?guest=Imran%20Kazmi%20with%20Family&value=1`
- `http://localhost:8080/?value=2`
- `http://localhost:8080/?value=3`
- `http://localhost:8080/?links` — the host's personal-link tool

## 3. Choose the events in each link

Add `value` to the URL. The selected events appear in the event cards, RSVP form and venue map.

| URL value | Events shown |
|---|---|
| `?value=1` | Nikah only |
| `?value=2` | Mehndi and Wedding Ceremony |
| `?value=3` | Wedding Ceremony only |
| No `value` | All three events |

Combine it with a guest name:
```text
https://<your-site>/?guest=Imran%20Kazmi%20with%20Family&value=2
```

The guest-name tool at `/?links` has buttons for all four groups and adds the chosen value to every copied link.

For a custom combination not covered by the three values, use `?events=nikah,mehndi` (any comma-separated mix of `nikah`, `mehndi`, `wedding`). This override takes priority over `value`.

## 4. Edit the invitation content
Everything editable lives in **`src/config/invitation.ts`**:

| Field | What it controls |
|---|---|
| `groom`, `bride` | Names and parents' names |
| `hashtag` | `#MehRaib` |
| `events[]` | Event name, Urdu title, ISO start time (`+05:00` = PKT), labels, venue, dress code and Maps link |
| `coordinates` | Saved latitude/longitude for that event's marker on the on-page map |
| `musicUrl` | Background audio file inside `public/` |
| `sheetId`, `sheetName` | Guest workbook and worksheet |
| `rsvpEndpoint` | Apps Script web-app URL for the RSVP workbook |

Colors, fonts and animations: `src/styles.css`. Layout: `src/components/invite/`.

## 5. Guest names — Invitation worksheet only

The site reads **only the `Invitation` worksheet** in this workbook:
`https://docs.google.com/spreadsheets/d/1Q3yAgLNuIk8Rvs-YWpqs1iklvADb8OKR0v2C1-vfZvU/edit`

It does not read Sheet1, Sheet2 or any other tab.

1. Open the workbook → **Share** → General access: **Anyone with the link → Viewer**.
2. Keep `Invitation` as a **single column of guest names, with no header**. Blank rows are ignored.
3. Use the exact name in the guest link. Matching ignores uppercase/lowercase, but spelling and spaces otherwise need to match.
4. Edits appear on the next page load; no website redeploy is needed.
5. If a supplied name is not found, the typed name still appears and the URL's event value still works.
6. Without `guest`/`name`, the cover says “Our Dear Guest”.

> The guest worksheet is publicly readable by anyone who has the workbook ID. Keep phone numbers and private notes out of it.

## 6. Add background music
1. Copy an audio file to `public/music.mp3`, or change `musicUrl` to its filename.
2. Keep it small (under 5 MB; 128 kbps MP3 is ideal).
3. Music starts after the guest taps **Open**. The floating button pauses/plays it.
4. If the file is absent, the music button stays hidden.

## 7. Connect RSVPs to the separate response workbook

Destination workbook:
`https://docs.google.com/spreadsheets/d/1HHGkKTV5wHmOwEBa3zye7KIZtcrP32-HX41-E7MWLQM/edit`

Its `Sheet1` already has these columns:

| Name | Number of guests |
|---|---|

A normal Google Sheet editing link cannot accept submissions from a static website. The included Apps Script is the secure, no-server bridge; the sheet URL itself is **not** the `rsvpEndpoint`.

### One-time setup
1. Open the **RSVP-Responses** workbook above.
2. Choose **Extensions → Apps Script**.
3. Delete the sample code and paste all of **`docs/rsvp-apps-script.gs`**. Save.
4. Choose **Deploy → New deployment → Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Authorize the script when Google asks.
6. Copy the resulting **Web app URL**, which ends in `/exec`.
7. Paste that URL into `rsvpEndpoint` in `src/config/invitation.ts`, then rebuild/redeploy the site.
8. Submit a test RSVP and check `Sheet1`. Delete the test row afterward if desired.

Each submission appends exactly two values:
- **Name:** the guest's entered name
- **Number of guests:** `1` when the guest accepts any event, or `0` when every shown event is declined

If you edit the script later, use **Deploy → Manage deployments → Edit → New version**. The web-app URL stays the same.

## 8. Venue map
- One interactive map appears beside the RSVP form on larger screens and below it on phones.
- It contains only the venues selected by the URL value.
- Coordinates are saved in `src/config/invitation.ts`; the page does not geocode addresses on every visit.
- Map tiles and attribution are provided by OpenStreetMap. No Google Maps API key is required.
- Each numbered venue entry still links to the original Google Maps directions.

## 9. Animation and accessibility
- Event cards, RSVP and the map reveal as the guest scrolls.
- Small confetti bursts celebrate opening, scrolling milestones and an attending RSVP.
- Floating decorative pieces move gently with scrolling.
- Guests whose device requests reduced motion receive the content without these movements or confetti.

## 10. Deploy to GitHub Pages
1. Create a GitHub repository, for example `mehraib`.
2. From the extracted project folder:
   ```bash
   git init
   git add -A
   git commit -m "MehRaib wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<you>/mehraib.git
   git push -u origin main
   ```
3. In the repository choose **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The included `.github/workflows/deploy-pages.yml` runs on every push to `main`. Watch it under **Actions**.
5. Your site will be `https://<you>.github.io/mehraib/`.

A guest link then looks like:
`https://<you>.github.io/mehraib/?guest=Imran%20Kazmi%20with%20Family&value=2`

### MG copy of the invitation
The deploy also publishes an identical copy at `https://<you>.github.io/mehraib/MG/`
(see the "Build the MG copy" step in `.github/workflows/deploy-pages.yml`). It uses the
same content, guest worksheet and RSVP workbook as the main site, except:
- RSVP contacts: main shows Syed Azhar Hussain and Imran Bin Azhar; MG shows Syed Azhar
  Hussain, Syed Hassan Mushtaq Zaidi, Syed Tammar Hassan and Syed Turab Hassan.
- Nikah hosts: MG adds "Tammar & Sakina" above "Imran & Masooma".
- Opening line: MG reads "With the blessings of Allah and Shah Sahib, …".

In `src/config/invitation.ts`, `__MG_COPY__ ? <MG version> : <main version>` marks what differs.
Its guest links look like:
`https://<you>.github.io/mehraib/MG/?guest=Imran%20Kazmi%20and%20Family&value=2`
and its `/MG/?links` tool creates links for the copy.

### Custom domain (optional)
1. Choose **Settings → Pages → Custom domain** and add the DNS records GitHub shows.
2. In `.github/workflows/deploy-pages.yml`, change `BASE_PATH: /${{ github.event.repository.name }}/` to `BASE_PATH: /`.
3. Add `public/CNAME` containing only your domain, then push.

### Build manually for another static host
```bash
BASE_PATH=/ bun run build     # or BASE_PATH=/repo-name/
# Upload the contents of .output/public/
```

## 11. Test before sharing
- [ ] `value=1` shows only Nikah in the cards, RSVP and map
- [ ] `value=2` shows Mehndi and Wedding in all three places
- [ ] `value=3` shows only Wedding in all three places
- [ ] A guest link shows the matching name from the Invitation worksheet
- [ ] The `/?links` group selector changes copied links correctly
- [ ] The cover opens, confetti appears, and content reveals while scrolling
- [ ] Music plays after tapping Open (when `public/music.mp3` exists)
- [ ] Map markers and Get directions open the correct venues
- [ ] Add to calendar works for Google Calendar and the downloaded `.ics` file
- [ ] A test RSVP adds the name and guest count to the RSVP workbook
- [ ] Repeat the main checks on a phone

## 12. Troubleshooting

| Problem | Fix |
|---|---|
| Guest name does not appear | Check exact spelling/spaces, the `Invitation` tab name, and public Viewer access |
| Wrong events appear | Check `value=1`, `2` or `3`; an `events=` parameter overrides it |
| RSVP says it could not send | `rsvpEndpoint` must be the Apps Script `/exec` URL, not the spreadsheet editing URL |
| RSVP does not appear in the workbook | Redeploy the script as a new version; confirm access is Anyone and the workbook/tab IDs in the script are unchanged |
| Blank page or missing styles on GitHub | Set Pages source to GitHub Actions and confirm `BASE_PATH` matches the repository name |
| No music button | Add the file pointed to by `musicUrl` under `public/` |
| Map is empty | Check the saved coordinates and your network connection to OpenStreetMap |
| Config changes are not live | Wait for the GitHub Actions run, then hard-refresh |
