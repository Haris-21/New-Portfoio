import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // This rule (new in eslint-plugin-react-hooks v6, aimed at React
      // Compiler compatibility) flags the standard "sync mount state /
      // media-query state via useEffect" pattern used throughout this repo
      // (theme mount-guards, prefers-reduced-motion checks, etc). That
      // pattern is idiomatic React — even next-themes' own docs use it —
      // so it's kept as a warning rather than a build-blocking error.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
