import { nestJsConfig } from "@my-dedications/eslint-config/nest-js";

export default [
  ...nestJsConfig,
  {
    languageOptions: {
      parserOptions: {
        projectService: { allowDefaultProject: ["eslint.config.js"] },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
];
