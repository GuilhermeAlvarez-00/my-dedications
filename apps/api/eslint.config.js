import { nestJsConfig } from "@my-dedications/eslint-config/nest-js";

export default [
  ...nestJsConfig,
  {
    languageOptions: {
      parserOptions: {
        projectService: { allowDefaultProject: ["eslint.config.js", "prisma7.config.ts"] },
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
];
