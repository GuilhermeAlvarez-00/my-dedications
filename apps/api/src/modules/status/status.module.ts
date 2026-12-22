import { Module } from "@nestjs/common";
import { StatusController } from "./status.controller.js";
import { StatusUseCase } from "./use-cases/status.usecase.js";
import { StatusRepository } from "./status.repository.js";
import { PrismaStatusRepository } from "./implementations/prisma-status.repository.js";

@Module({
  controllers: [StatusController],
  providers: [StatusUseCase, { provide: StatusRepository, useClass: PrismaStatusRepository }],
})
export class StatusModule {}
