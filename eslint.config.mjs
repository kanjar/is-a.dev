import tsParser from "@typescript-eslint/parser";
import astro from "eslint-plugin-astro";
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["dist/**", ".astro/**"] },
  js.configs.recommended,
  ...astro.configs["flat/recommended"],
  {
    files: ["**/*.astro"],
    languageOptions: { parserOptions: { parser: tsParser } },
  },
  {
    files: ["**/*.mjs", "**/*.cjs"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["public/**/*.js"],
    languageOptions: { sourceType: "script", globals: globals.browser },
  },
];
