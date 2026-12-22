import { Injectable } from "@nestjs/common";
import { StatusRepository } from "../status.repository.js";
import type { StatusResponse } from "../types.js";

@Injectable()
export class StatusUseCase {
  constructor(private statusRepository: StatusRepository) {}

  async execute(): Promise<StatusResponse> {
    const serverVersion = await this.statusRepository.getServerVersion();
    const maxConnections = await this.statusRepository.getMaxConnections();
    const openedConnections = await this.statusRepository.getOpenedConnections();

    return {
      dependencies: {
        database: {
          version: serverVersion,
          max_connections: Number(maxConnections),
          opened_connections: Number(openedConnections),
        },
      },
    };
  }
}
