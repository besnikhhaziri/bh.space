<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use a shared SiteShell for the five public pages and route-specific head metadata so navigation and identity remain consistent.
- Keep editorial sample content in a browser-safe content module; no persistence is implied; the contact form validates and opens a mailto draft until managed email sending is configured.
- Render the original animated ASCII planet with a display-density-aware browser canvas and respect reduced motion so the artwork stays crisp and works safely with SSR.

- Keep project descriptions in a browser-safe shared module and use project detail routes for clickable entries, so every project has a real destination.
- Keep the text-only header wordmark and its hover underline and the eight-ray star favicon; keep the ASCII planet as artwork rather than the brand mark.
- Keep click interactions silent and manage the persistent light/dark display preference in SiteShell; theme changes notify canvas artwork so its colors stay synchronized.
- Keep opt-in ambient music in a browser-safe shared audio hook so playback survives page navigation and never starts without a user gesture.
- Use project artwork cards and a reusable illustrated post-list variant; keep the compact post list on the home page for scannability.

- Keep heritage artwork in the shared header beside the controls and the function graph beside the Home greeting, with separate browser-safe exports so each illustration has one placement and inherits the existing theme.
- Keep tiny pixel pets in a shared transparent two-dimensional browser overlay with an accessible pause control and reduced-motion support; reserve the header area and leave the overlay non-blocking outside individual pets.

- Pixel pets roam freely over page content (only the header is avoided); the owner rejected content avoidance because it made pets look stuck.
