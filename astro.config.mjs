import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  // Pages are static by default; the membership API opts into on-demand rendering.
  output: "static",
  integrations: [tailwind()],
  site: "http://ccpac.vercel.app",
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
    maxDuration: 8,
  }),
});
