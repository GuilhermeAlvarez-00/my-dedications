import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { validateEnv } from "./config/env.js";
import { PrismaModule } from "./database/prisma/prisma.module.js";
import { StatusModule } from "./modules/status/status.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    PrismaModule,
    StatusModule,
  ],
})
export class AppModule {}
