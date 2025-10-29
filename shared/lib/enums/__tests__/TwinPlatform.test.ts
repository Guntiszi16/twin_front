import { TwinPlatform } from "../TwinPlatform";
describe("TwinPlatform Enum", () => {
  it("should have correct values for each TwinPlatform", () => {
    expect(TwinPlatform.Web).toBe("web");
    expect(TwinPlatform.Ios).toBe("ios");
    expect(TwinPlatform.Android).toBe("android");
  });

  it("should contain the correct keys", () => {
    expect(Object.keys(TwinPlatform)).toEqual(["Web", "Ios", "Android"]);
  });
});
