const hexToRgb = require("../../src/utils/hexToRgb");

describe("hexToRgb", () => {
  test("converts valid hex to rgb", () => {
    expect(hexToRgb("#FF0000")).toEqual({ r: 255, g: 0, b: 0 });
  });

  test("works without #", () => {
    expect(hexToRgb("00FF00")).toEqual({ r: 0, g: 255, b: 0 });
  });

  test("returns null for invalid hex", () => {
    expect(hexToRgb("ZZZZZZ")).toBeNull();
  });

  test("returns null for wrong length", () => {
    expect(hexToRgb("#FFF")).toBeNull();
  });
});
