import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { ConfigService } from "@nestjs/config";
import type { Env } from "./config/env.js";
import { VersioningType } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableShutdownHooks();
  app.enableVersioning({
    type: VersioningType.URI,
  });

  const config = app.get<ConfigService<Env, true>>(ConfigService);

  const port = config.get("PORT", { infer: true });
  await app.listen(port);
}
await bootstrap();
