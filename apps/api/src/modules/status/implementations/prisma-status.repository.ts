import { Injectable } from "@nestjs/common";
import { StatusRepository } from "../status.repository.js";
import { PrismaService } from "../../../database/prisma/prisma.service.js";

@Injectable()
export class PrismaStatusRepository implements StatusRepository {
  constructor(private prisma: PrismaService) {}

  async getServerVersion(): Promise<string> {
    const [row] = await this.prisma.$queryRaw<{ server_version: string }[]>`SHOW server_version`;

    return row?.server_version ?? "";
  }

  async getMaxConnections(): Promise<number> {
    const [row] = await this.prisma.$queryRaw<{ max_connections: string }[]>`SHOW max_connections`;

    return Number(row?.max_connections) || 0;
  }

  async getOpenedConnections(): Promise<number> {
    const [row] = await this.prisma.$queryRaw<
      { count: number }[]
    >`SELECT count(*)::int FROM pg_stat_activity WHERE datname = current_database();`;

    return row?.count ?? 0;
  }
}
