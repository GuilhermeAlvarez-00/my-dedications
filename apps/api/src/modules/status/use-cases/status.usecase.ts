import { Injectable } from "@nestjs/common";
import { StatusRepository } from "../status.repository.js";
import type { StatusResponse } from "../types.js";

@Injectable()
export class StatusUseCase {
  constructor(private statusRepository: StatusRepository) {}

  async execute(): Promise<StatusResponse> {
    const [serverVersion, maxConnections, openedConnections] = await Promise.all([
      await this.statusRepository.getServerVersion(),
      await this.statusRepository.getMaxConnections(),
      await this.statusRepository.getOpenedConnections(),
    ]);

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
