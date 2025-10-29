import { VeggiesTheme } from "../VeggiesTheme";

describe("VeggiesTheme", () => {
  describe("Light Theme Configuration", () => {
    const { Light: ThemeConfig } = VeggiesTheme;

    it("should have the correct name and isDark property", () => {
      expect(ThemeConfig.name).toBe("veggies");
      expect(ThemeConfig.isDark).toBe(false);
    });

    it("should inherit colors from TwinBaseTheme", () => {
      expect(ThemeConfig.colors).toMatchObject({
        primary: expect.any(String),
        secondary: expect.any(String),
        tertiary: expect.any(String),
        background: expect.any(String),
        surface: expect.any(String),
        textPrimary: expect.any(String),
        textSecondary: expect.any(String),
        success: expect.any(String),
        warning: expect.any(String),
        error: expect.any(String),
        info: expect.any(String),
        hover: expect.any(String),
        active: expect.any(String),
      });
    });

    it("should contain a predefined colorList with 20 colors", () => {
      expect(ThemeConfig.colorList).toHaveLength(20);
    });

    it("should have an empty font property", () => {
      expect(ThemeConfig.font).toBe("");
    });

    it("should have Light theme background images for different devices", () => {
      expect(ThemeConfig.backgroundImage).toMatchObject({
        mobile: expect.any(String),
        tab: expect.any(String),
        desktop: expect.any(String),
      });
    });
  });

  describe("Dark Theme Configuration", () => {
    const { Dark: DarkThemeConfig } = VeggiesTheme;

    it("should have the correct name and isDark property", () => {
      expect(DarkThemeConfig.name).toBe("veggies");
      expect(DarkThemeConfig.isDark).toBe(true);
    });

    it("should have specific colors defined for Dark theme", () => {
      expect(DarkThemeConfig.colors).toEqual({
        primary: "#148898",
        secondary: "#DD7E6B",
        tertiary: "#2b2401",
        background: "#000000",
        surface: "#808080",
        textPrimary: "#FFFFFF",
        textSecondary: "#e8e8e8",
        disabledText: "#BDBDBD",
        border: "#E0E0E0",
        success: "#4CAF50",
        warning: "#FFC107",
        error: "#F44336",
        info: "#2196F3",
        hover: "#1565C0",
        active: "#0D47A1",
        disabledBackground: "#F0F0F0",
        disabledBorder: "#E0E0E0",
      });
    });

    it("should contain a predefined colorList with 20 colors", () => {
      expect(DarkThemeConfig.colorList).toHaveLength(20);
    });

    it("should have an empty font property", () => {
      expect(DarkThemeConfig.font).toBe("");
    });

    it("should have Dark theme background images for different devices", () => {
      expect(DarkThemeConfig.backgroundImage).toMatchObject({
        mobile: expect.any(String),
        tab: expect.any(String),
        desktop: expect.any(String),
      });
    });
  });
});
