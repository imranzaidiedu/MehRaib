<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All invitation content (couple, events, music, sheet, RSVP endpoint) lives in src/config/invitation.ts — why: one place to tweak.
- Site must stay fully static (only `/` prerendered; guest-link list is `/?links`, client-side data only) — why: deployed to GitHub Pages via .github/workflows/deploy-pages.yml with BASE_PATH.
- Guest names come only from the public Google Sheet's headerless, single-column `Invitation` worksheet; `?value=1|2|3` selects fixed event groups and `?events=` overrides — why: personal links and event combinations without a backend.
- Venue coordinates are saved in invitation config and rendered with Leaflet/OpenStreetMap — why: one static, keyless map without geocoding on page views.
- RSVPs post to a Google Apps Script web app (docs/rsvp-apps-script.gs) targeting the separate response workbook's Name and Number of guests columns — why: no server on GitHub Pages.
