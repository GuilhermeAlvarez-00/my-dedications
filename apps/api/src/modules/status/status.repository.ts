export abstract class StatusRepository {
  abstract getServerVersion(): Promise<string>;
  abstract getMaxConnections(): Promise<string>;
  abstract getOpenedConnections(): Promise<string>;
}
