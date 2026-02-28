# FR Roadmap Spec

## Milestones

### M0 - Panel + Mock path (current scope)
- `apps/uxp` panel can be loaded in Photoshop (22.0+).
- `apps/uxp` can submit prompt to local mock inference service and render response.
- `apps/cep` panel can be loaded in Photoshop 2018-2020.
- `apps/cep` panel button can call `host/index.jsx` via `CSInterface.evalScript`.
- `packages/core` provides reusable TS SDK for submit/poll APIs.
- CI runs lint/test/build on push and PR.

### M1 - Real AIGC API integration
- Support configurable remote inference endpoint and auth.
- Add error handling, retries, and job lifecycle states.
- Add environment-specific config management.

### M2 - Image IO / mask / layer writeback
- UXP imaging API for pixel read/write.
- CEP JSX path for legacy image import/export workflows.
- Layer/mask aware pipeline and output writeback.
