import { TwinBaseTheme } from "../TwinBaseTheme"; 

describe("TwinBaseTheme", () => {
  it("should have a null name by default", () => {
    expect(TwinBaseTheme.name).toBeNull();
  });

  it("should be a light theme by default", () => {
    expect(TwinBaseTheme.isDark).toBe(false);
  });

  describe("Colors", () => {
    const colors = TwinBaseTheme.colors;

    it("should have primary color set to #148898", () => {
      expect(colors.primary).toBe("#148898");
    });

    it("should have background color set to #FFFFFF", () => {
      expect(colors.background).toBe("#FFFFFF");
    });

    it("should contain other specific colors", () => {
      expect(colors.secondary).toBe("#DD7E6B");
      expect(colors.tertiary).toBe("#FFEF9F");
      expect(colors.textPrimary).toBe("#000000");
      expect(colors.textSecondary).toBe("#808080");
      expect(colors.success).toBe("#4CAF50");
      expect(colors.warning).toBe("#FFC107");
      expect(colors.error).toBe("#F44336");
      expect(colors.info).toBe("#2196F3");
      expect(colors.hover).toBe("#1565C0");
      expect(colors.active).toBe("#0D47A1");
    });
  });

  it("should have a colorList with 20 colors", () => {
    expect(TwinBaseTheme.colorList).toHaveLength(20);
  });

  it("should have a defined but empty font", () => {
    expect(TwinBaseTheme.font).toBe("");
  });

  describe("Background Images", () => {
    const backgroundImage = TwinBaseTheme.backgroundImage;

    it("should have null images for mobile, tab, and desktop by default", () => {
      expect(backgroundImage.mobile).toBeNull();
      expect(backgroundImage.tab).toBeNull();
      expect(backgroundImage.desktop).toBeNull();
    });
  });
});
