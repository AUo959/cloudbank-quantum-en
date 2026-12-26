# Aurora Constellation Command Interface (cloudbank-quantum-en)

<!-- ORIONCORE:BEGIN v1.0 -->
**[Start in ORIONCORE](https://github.com/AUo959/Aurora_ORIONCORE_Directory_Main/blob/main/docs/research/ORION__PROTOCOL__UNIVERSAL_ENTRY__v1.0__2026-12-26.md)** for Aurora project orientation, work coordination and cross-repository handoffs. This repository retains its own source history and review process.
<!-- ORIONCORE:END -->

This repository is the **QUANTUM-VAULT** frontend spoke of the Aurora
constellation: the analyst workstation and simulation dashboard for Aurora /
Orion Station. It is a static React + Vite app. Every push to `main` builds and
deploys it to GitHub Pages through `.github/workflows/pages.yml`.

| Constellation role | Value |
| --- | --- |
| Designation | `QUANTUM-VAULT` (`.aurora/constellation.json`) |
| Upstream | `aurora-cloudbank-symbolic` (CONSTELLATION-PRIME hub), `AuroraOS` (AURORA-RUNTIME) |
| Portfolio registry | `AUo959/Aurora_ORIONCORE_Directory_Main` `docs/ORION__REGISTRY__AURORA_PORTFOLIO_CANON__v1.0__2026-04-02.md` |
| Canon authority | `AUo959/CanonRec`; this app only reads offline snapshots and never writes canon |

## Workspace views

| View | Data source |
| --- | --- |
| Aurora | Scripted sample conversation: bundled opening messages and canned replies (`src/views/AuroraChatView.tsx`); no model is called |
| Simulation | Bundled sample data |
| Forecast | Bundled example forecast (`src/lib/constellation.ts`) |
| Knowledge | Public `knowledge-index.json` files from the QGIA library and spine repos |
| Canon Operations | Offline snapshot; synthetic fixture by default (see below) |
| Network | Bundled constellation topology |

Node status, sync times, and the event feed in `src/lib/constellation.ts`, and
the Aurora chat replies (including their health and sync claims), are
illustrative sample data, not live telemetry or model output.

## Running in Spark/Codespaces

Use Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or later.

- Dev server binds to `0.0.0.0` on port `5000` (config in `vite.config.ts`).

```bash
npm run dev
```

Use `PORT=xxxx npm run dev` to override.

- Preview build binds to `0.0.0.0:5001`:

```bash
npm run build
npm run preview
```

Use `PREVIEW_PORT=yyyy npm run preview` to override.

## Canon Operations review

Choose **Canon Operations** in the workspace navigation to inspect an offline snapshot. The included synthetic habitat exercise covers the forecast, L1 approval, CanonRec staging, native GUMAS replay, Chronicle projection, calibration attachment, and reconciliation recommendation. Its pins point to the isolated evidence repository used by the synthetic fixture.

Select a timeline row to view its repository, commit, source path, SHA-256, and receipt hash. **Open snapshot** loads a version `1.0` export from a local JSON file. Invalid snapshots display a validation error and the current snapshot remains available. The route displays the snapshot's evidence labels and runs in read-only mode until an authorized bridge is available.

[Snapshot format](src/lib/canonOperations.ts) · [Synthetic example](src/fixtures/canon-operations-synthetic.json)

## Git Workflow Helpers

- Enable local git hooks:

```bash
bash scripts/setup-githooks.sh
```

This installs a `pre-push` hook that prevents pushing when your branch is behind or diverged. It fetches the remote ref and suggests the correct rebase command.

- Auto-merge PRs targeting `main`:
  - Add the label `automerge` to the PR.
  - The workflow `.github/workflows/enable-automerge.yml` will enable GitHub’s auto-merge (squash) for that PR.

Note: PRs labeled `no-automerge` will be skipped by the auto-labeler.
