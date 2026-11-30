# Porto: the public page

The public page of **Porto**, the native port that replaces VIctory's console emulation with a native PC backend. Two tabs (**Simple** for everyone, **Advanced** for developers), in Portuguese and English.

Live: https://moesuito-dev.github.io/porto-site/

The project itself lives in private repositories; to contribute, join through the [Discord](https://discord.gg/YefQaJUK4x).

## Run

```bash
npm install
npm run dev        # http://localhost:5173/porto-site/
npm run build      # type-checks, then builds dist/
npm run preview    # serves dist/ at http://localhost:4173/porto-site/
```

## Update the content

- **Texts:** `src/content/pt.ts` and `src/content/en.ts`. Both follow `src/content/types.ts`, so the build fails if a text exists in one language and not in the other. Inside a text, `**bold**` and `` `code` `` are rendered.
- **Progress (tasks and gates):** `src/content/data.json`, generated, never edited by hand. **Normally nobody touches it here:** whoever merges a PR into `porto` runs `pwsh tools/task.ps1 after-merge` there, which regenerates this file and pushes it (Porto ADR 0030). To do it by hand, with a checkout of the private `porto` repository next to this one and the `gh` CLI authenticated:

  ```bash
  PORTO_DIR=../porto npm run sync
  ```

  It copies only task IDs, titles, tracks, stages and states, and the gate states. No people, no paths, no issue text.

After a change, commit and push to `main`; the workflow in `.github/workflows/pages.yml` publishes the page.

## What never goes in

Nothing that helps anyone obtain the game (links, release names, folders), no personal data or machine paths, no code or strings from the executable, nothing under NDA, no names taken from the executable. Numbers come from the `porto` repository (`PLAN.md`, `docs/STATUS.md`) with their evidence level (measured, estimate, target); an unvalidated result does not go in as a result.

## License

GPL-3.0, like Porto and VIctory.
