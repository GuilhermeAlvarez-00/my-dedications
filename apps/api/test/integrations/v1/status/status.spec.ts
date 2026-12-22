import { test, expect } from "vitest";
import { StatusResponse } from "../../../../src/modules/status/types.js";

test("GET to /v1/status should return 200", async () => {
  const response = await fetch("http://localhost:3001/v1/status");

  expect(response.status).toBe(200);

  const body = (await response.json()) as StatusResponse;

  expect(body.dependencies.database.version.split(" ")[0]).toBe("18.7");
  expect(body.dependencies.database.max_connections).toBe(100);
  expect(body.dependencies.database.opened_connections).toBe(1);
});
