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
- Keep editorial sample content in a browser-safe content module; no persistence or contact delivery is implied.
- Render the original animated ASCII planet with a browser canvas and respect reduced motion so the artwork works safely with SSR.
