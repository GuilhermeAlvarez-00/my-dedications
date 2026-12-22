import { Controller, Get, Version } from "@nestjs/common";
import { StatusUseCase } from "./use-cases/status.usecase.js";

@Controller("status")
export class StatusController {
  constructor(private statusUseCase: StatusUseCase) {}
  @Version("1")
  @Get()
  async status() {
    return await this.statusUseCase.execute();
  }
}
