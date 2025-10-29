import { MarineTheme } from "../MarineTheme"; 
import { ThemeName } from "../ITwinTheme";

describe("MarineTheme", () => {
  describe("Light Theme", () => {
    const { Light: ThemeConfig } = MarineTheme;

    it("should have the correct name", () => {
      expect(ThemeConfig.name).toBe(ThemeName.MARINE);
    });

    it("should not be dark", () => {
      expect(ThemeConfig.isDark).toBe(false);
    });

    it("should contain base colors", () => {
      expect(ThemeConfig.colors).toHaveProperty("primary");
      expect(ThemeConfig.colors).toHaveProperty("background");
    });

    it("should have a defined colorList array with 20 colors", () => {
      expect(ThemeConfig.colorList).toHaveLength(20);
    });

    it("should have correct background images for mobile, tab, and desktop", () => {
      expect(ThemeConfig.backgroundImage).toHaveProperty("mobile");
      expect(ThemeConfig.backgroundImage).toHaveProperty("tab");
      expect(ThemeConfig.backgroundImage).toHaveProperty("desktop");
    });
  });

  describe("Dark Theme", () => {
    const { Dark: DarkThemeConfig } = MarineTheme;

    it("should have the correct name", () => {
      expect(DarkThemeConfig.name).toBe(ThemeName.MARINE);
    });

    it("should be dark", () => {
      expect(DarkThemeConfig.isDark).toBe(true);
    });

    it("should have correct dark theme colors", () => {
      expect(DarkThemeConfig.colors.primary).toBe("#148898");
      expect(DarkThemeConfig.colors.background).toBe("#000000");
      expect(DarkThemeConfig.colors.textPrimary).toBe("#FFFFFF");
    });

    it("should have a defined colorList array with 20 colors", () => {
      expect(DarkThemeConfig.colorList).toHaveLength(20);
    });

    it("should have correct background images for mobile, tab, and desktop", () => {
      expect(DarkThemeConfig.backgroundImage).toHaveProperty("mobile");
      expect(DarkThemeConfig.backgroundImage).toHaveProperty("tab");
      expect(DarkThemeConfig.backgroundImage).toHaveProperty("desktop");
    });
  });
});
