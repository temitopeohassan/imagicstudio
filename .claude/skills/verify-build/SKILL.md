---
name: verify-build
description: Verify that changes to this Vite React app compile and boot. Use after nontrivial edits, since there are no tests — the build is the main correctness signal.
---

This project has no test suite, so `npm run build` is the primary way to confirm a change is sound.

Run these steps and report the outcome:

1. **Production build** — run `npm run build`. It must finish with `✓ built in ...` and no errors. Common failures:
   - Unresolved import (a deleted/renamed file) — fix the import or restore the file.
   - JSX-in-`.js` parse error — confirm `vite.config.js` still has the esbuild `loader: 'jsx'` / `include: /src\/.*\.jsx?$/` config.

2. **Dev-server boot (optional, for runtime changes)** — start `npm run dev`, wait for `VITE ... ready`, confirm `http://localhost:3000/` responds, then stop the server. On Windows, stop it with PowerShell: `Get-Process node | Stop-Process -Force`.

3. If the change touches routing or the blog store, note that blog data lives in `localStorage` (`imagic_blog_posts`) — a fresh browser/profile re-seeds sample posts from `src/utils/blogStore.js`.

Report clearly whether the build passed, and paste any error output if it failed.
