export abstract class StatusRepository {
  abstract getServerVersion(): Promise<string>;
  abstract getMaxConnections(): Promise<number>;
  abstract getOpenedConnections(): Promise<number>;
}
