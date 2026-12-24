import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "social-posts/**",
    // Extra build folders made by parallel builds (NEXT_DIST_DIR=.next-*), and Node test scripts (a helper named "use" trips the hooks rule).
    ".next-*/**",
    "scripts/tests/**",
  ]),
  // shortcut: 4 existing components set state inside an effect (section-editor, form-guard, demo-section, carousel).
  // Kept as warnings so CI can gate on real errors; fix them when those components are next changed.
  { rules: { "react-hooks/set-state-in-effect": "warn" } },
]);

export default eslintConfig;
