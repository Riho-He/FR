# FR (Dual-Stack Photoshop Panel)

`FR` is a pnpm monorepo that supports Photoshop panel development across generations:
- UXP panel for Photoshop 2021+.
- CEP panel for Photoshop 2018-2020.
- Shared TypeScript SDK in `packages/core`.
- Local mock inference service in `tools/mock-server`.

## Compatibility Matrix

| Stack | Photoshop | Runtime | Status |
| --- | --- | --- | --- |
| UXP (`apps/uxp`) | 2021+ (22.0+) | UXP (manifest v5) | M0 ready |
| CEP (`apps/cep`) | 2018-2020 (19.x-21.x) | CEP/CSXS (runtime 7.0) | M0 ready |

## Quick Commands

```bash
pnpm install
pnpm lint
pnpm test
pnpm build
pnpm dev
```

- `pnpm dev` starts local mock server at `http://127.0.0.1:8787`.

## UXP Verification (PS 2021+)

1. Start mock server: `pnpm dev`.
2. Ensure `pnpm build` has generated `apps/uxp/plugin/index.js`.
3. Open **UXP Developer Tool (UDT)**.
4. Click **Add Plugin** and choose:
   - `/Users/riho/Desktop/FR DEMO/apps/uxp/plugin/manifest.json`
5. Load/reload plugin, then open panel from Photoshop plugin menu.
6. Input prompt and click **Run (Mock)**.
7. Confirm response shows `jobId`, `status`, `message`.

## CEP Verification (PS 2018-2020)

1. Copy folder `apps/cep` into CEP extension install path (see app README).
2. Restart Photoshop.
3. Open panel from **Window > Extensions > FR CEP Panel**.
4. Input prompt and click **Run Host Script**.
5. Confirm Photoshop shows alert: `FR CEP OK: <prompt>` and client panel shows callback result.

## Repo Layout

```text
apps/
  uxp/
  cep/
packages/
  core/
tools/
  mock-server/
```

## Notes

- Current scope is M0 only: network/mock + host call path.
- No pixel IO / layer writeback implemented yet.
