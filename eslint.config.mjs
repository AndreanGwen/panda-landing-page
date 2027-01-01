import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // The site is a static export that ships its own pre-optimised WebP
      // assets (mascots, brand icon). Plain <img> keeps the export simple
      // and avoids the Image Optimization API, which is unavailable here.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "next-env.d.ts",
    "preview/**",
    ".opencode/**",
  ]),
]);

export default eslintConfig;
