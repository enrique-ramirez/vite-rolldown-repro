Minimal reproduction for a Vite 8.0.10 regression: public resolver APIs (`createIdResolver`, `config.createResolver`) pass incomplete plugin configs to rolldown, causing the rc.17 napi binding to throw `Missing field 'environmentConsumer'` / `Missing field 'tsconfigPaths'` errors.

Run `npm ci && node repro.mjs` to reproduce.