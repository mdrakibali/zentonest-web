import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersResponseStoreServiceBindingConfig } from "@vinext/cloudflare/cache/config";

const resetSender =
  process.env.ZENTONEST_RESET_FROM ?? "studio@zentonest.example";

const responseStore = await createWorkersResponseStoreServiceBindingConfig({
  worker: {
    name: "zentonest-response-store",
    compatibilityDate: "2026-12-03",
    compatibilityFlags: ["nodejs_compat"],
  },
  bucket: "zentonest-response-store-cache-bodies",
});

export const responseStoreServiceBinding = responseStore.serviceBindingWorker;

export default defineConfig({
  worker: defineWorker({
    ...responseStore.applicationWorker,
    name: "zentonest",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-03",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...responseStore.applicationWorker.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      DB: bindings.d1({
        name: "zentonest-studio",
        id: process.env.ZENTONEST_D1_ID,
      }),
      MEDIA: bindings.r2({ name: "zentonest-studio-media" }),
      CONTENT_MEDIA: bindings.r2({ name: "zentonest-content-media" }),
      RESET_EMAIL: bindings.sendEmail({
        allowedSenderAddresses: [resetSender],
      }),
      RESET_FROM: bindings.text(resetSender),
      APP_ORIGIN: bindings.text(
        process.env.ZENTONEST_APP_ORIGIN ?? "http://localhost:5173",
      ),
      LOGIN_LIMIT: bindings.rateLimit({
        namespace: "1001",
        simple: { limit: 5, period: 60 },
      }),
      RESET_LIMIT: bindings.rateLimit({
        namespace: "1003",
        simple: { limit: 3, period: 60 },
      }),
      INQUIRY_LIMIT: bindings.rateLimit({
        namespace: "1002",
        simple: { limit: 5, period: 60 },
      }),
    },
  }),
});
