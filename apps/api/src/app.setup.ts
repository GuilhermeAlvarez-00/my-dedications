import { INestApplication, VersioningType } from "@nestjs/common";

export const configureApp = (app: INestApplication) => {
  app.enableShutdownHooks();
  app.enableVersioning({ type: VersioningType.URI });
};
