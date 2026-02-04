const request = require("supertest");
const app = require("../../src/app");

describe("GET /api/hex-to-rgb", () => {
  test("returns rgb values for valid hex", async () => {
    const res = await request(app)
      .get("/api/hex-to-rgb")
      .query({ hex: "#0000FF" });

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      hex: "#0000FF",
      rgb: { r: 0, g: 0, b: 255 }
    });
  });

  test("returns 400 for invalid hex", async () => {
    const res = await request(app)
      .get("/api/hex-to-rgb")
      .query({ hex: "INVALID" });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});
