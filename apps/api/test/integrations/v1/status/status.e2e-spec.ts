import request from "supertest";
import { test, expect } from "vitest";
import { StatusResponse } from "../../../../src/modules/status/types.js";
import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { AppModule } from "../../../../src/app.module.js";
import { configureApp } from "../../../../src/app.setup.js";

let app: INestApplication;

beforeAll(async () => {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
  app = moduleRef.createNestApplication();
  configureApp(app);
  await app.init();
});

test("GET to /v1/status should return 200", async () => {
  const response = await request(app.getHttpServer()).get("/v1/status").expect(200);
  const db = response.body.dependencies.database as StatusResponse["dependencies"]["database"];

  expect(db.version).toMatch(/^18\.\d+/);
  expect(db.max_connections).toBeGreaterThan(0);
  expect(db.opened_connections).toBeGreaterThanOrEqual(1);
  expect(db.opened_connections).toBeLessThanOrEqual(db.max_connections);
});
