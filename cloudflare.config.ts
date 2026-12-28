import { bindings, defineConfig, defineWorker, exports } from "cf/config";
import * as entrypoint from "./worker/index.ts" with { type: "cf-worker" };

const worker = defineWorker({
  name: "seminary-games",
  compatibilityDate: "2026-11-01",
  entrypoint,
  // Pages are static files; only /api/* runs the Worker.
  assets: { runWorkerFirst: ["/api/*"], htmlHandling: "auto-trailing-slash" },
  domains: ["coolseminarygames.win", "www.coolseminarygames.win"],
  exports: {
    GameRoom: exports.durableObject({ storage: "sqlite" })
  },
  // Counted per network. A whole class usually shares one address, so these are set well above normal use.
  env: {
    ROOM_CREATE_LIMIT: bindings.rateLimit({ namespace: "7301", simple: { limit: 20, period: 60 } }),
    ROOM_LOOKUP_LIMIT: bindings.rateLimit({ namespace: "7302", simple: { limit: 300, period: 60 } })
  }
});

export default defineConfig({ worker });
