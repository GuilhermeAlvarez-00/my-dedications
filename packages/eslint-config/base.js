import js from "@eslint/js";
import tseslint from "typescript-eslint";
import eslintConfigPrettier from "eslint-config-prettier";
import turboPlugin from "eslint-plugin-turbo";
import onlyWarn from "eslint-plugin-only-warn";

export const config = [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  eslintConfigPrettier,
  { plugins: { turbo: turboPlugin }, rules: { "turbo/no-undeclared-env-vars": "warn" } },
  { plugins: { onlyWarn } },
  { ignores: ["dist/**", "coverage/**"] },
];
