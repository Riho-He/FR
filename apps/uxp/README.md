# apps/uxp

Minimal UXP panel skeleton for Photoshop 2021+.

## Requirements

- Photoshop 22.0+
- UXP Developer Tool (UDT)
- Node.js 18+

## Build

```bash
pnpm --filter @fr/uxp build
```

This bundles `src/index.ts` to `plugin/index.js`.

## Load with UDT

1. Open UXP Developer Tool.
2. Click **Add Plugin**.
3. Select `/Users/riho/Desktop/FR DEMO/apps/uxp/plugin/manifest.json`.
4. Click **Load** (or **Reload** after code updates).
5. Open panel in Photoshop and verify the UI appears.

## Verify run path

1. Run mock server: `pnpm dev`.
2. In panel, input prompt and click **Run (Mock)**.
3. Output should show JSON including `jobId` and `status`.

## Notes

- If loading fails, try running UDT with admin permission.
- Manifest changes may require plugin reload/restart.
