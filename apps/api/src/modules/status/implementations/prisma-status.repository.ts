import { Injectable } from "@nestjs/common";
import { StatusRepository } from "../status.repository.js";
import { PrismaService } from "../../../database/prisma/prisma.service.js";

export type ServerVersion = {
  server_version: string;
}[];

export type MaxConnections = {
  max_connections: string;
}[];

export type OpenedConnections = {
  count: string;
}[];

@Injectable()
export class PrismaStatusRepository implements StatusRepository {
  constructor(private prisma: PrismaService) {}

  async getServerVersion(): Promise<string> {
    const result = await this.prisma.$queryRaw<ServerVersion>`SHOW server_version`;

    return result?.[0]?.server_version ?? "";
  }

  async getMaxConnections(): Promise<string> {
    const result = await this.prisma.$queryRaw<MaxConnections>`SHOW max_connections`;

    return result?.[0]?.max_connections ?? "";
  }

  async getOpenedConnections(): Promise<string> {
    const dbName = process.env.POSTGRES_DB;

    const result = await this.prisma
      .$queryRaw<OpenedConnections>`SELECT count(*)::int FROM pg_stat_activity WHERE datname = ${dbName};`;

    return result?.[0]?.count ?? "";
  }
}
