const request = require("supertest");
test("health", async () => {
  const res = await request("http://localhost:3000").get("/api/health");
  expect(res.status).toBe(200);
  expect(res.body.ok).toBe(true);
});
