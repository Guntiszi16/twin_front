import { AppMode } from "../AppMode"; 

describe("AppMode Enum", () => {
  it('should have a "voice" mode with the correct value', () => {
    expect(AppMode.voice).toBe("voice");
  });

  it('should have a "text" mode with the correct value', () => {
    expect(AppMode.text).toBe("text");
  });

  it("should contain only the defined modes", () => {
    expect(Object.values(AppMode)).toEqual(["voice", "text"]);
  });
});
