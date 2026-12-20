import globals from "globals";
import { config as baseConfig } from "./base.js";

export const nestJsConfig = [
  ...baseConfig,
  {
    languageOptions: {
      globals: { ...globals.node },
      parserOptions: { projectService: true, emitDecoratorMetadata: true },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-extraneous-class": "off",
    },
  },
];
