import * as Module from '..';

describe('Enums in Module', () => {
  describe('StationaryActionType Enum', () => {
    it('should have correct values for each StationaryActionType', () => {
      expect(Module.StationaryActionType.SHOW).toBe("show");
      expect(Module.StationaryActionType.HIDE).toBe("hide");
    });
  });

  describe('StationaryType Enum', () => {
    it('should have correct values for each StationaryType', () => {
      expect(Module.StationaryType.CART).toBe("cart");
      expect(Module.StationaryType.LIST).toBe("list");
    });
  });

  describe('StationaryPositionType Enum', () => {
    it('should have correct values for each StationaryPositionType', () => {
      expect(Module.StationaryPositionType.TOP_LEFT).toBe("top-left");
      expect(Module.StationaryPositionType.TOP_RIGHT).toBe("top-right");
    });
  });

  describe('TwinAppEvent Enum', () => {
    it('should have correct values for each TwinAppEvent', () => {
      expect(Module.TwinAppEvent.onAppOnline).toBe("app.online.event");
      expect(Module.TwinAppEvent.onScrollToEnd).toBe("app.scrollTo.end");
      expect(Module.TwinAppEvent.onScrollToElement).toBe("app.scrollTo.element");
      expect(Module.TwinAppEvent.onReconnecting).toBe("app.reconnecting");
      expect(Module.TwinAppEvent.onConnecting).toBe("app.connecting");
      expect(Module.TwinAppEvent.onConnectionError).toBe("app.connection.error");
    });
  });

  describe('OS Enum', () => {
    it('should have correct values for each OS', () => {
      expect(Module.OS.Windows).toBe("Windows");
      expect(Module.OS.MacOS).toBe("MacOS");
      expect(Module.OS.Linux).toBe("Linux");
      expect(Module.OS.IOS).toBe("ios");
      expect(Module.OS.Android).toBe("Android");
    });
  });

  describe('Browser Enum', () => {
    it('should have correct values for each Browser', () => {
      expect(Module.Browser.Firefox).toBe("Firefox");
      expect(Module.Browser.Chrome).toBe("Chrome");
      expect(Module.Browser.Safari).toBe("Safari");
      expect(Module.Browser.Opera).toBe("Opera");
      expect(Module.Browser.IE).toBe("IE");
      expect(Module.Browser.Edge).toBe("Edge");
      expect(Module.Browser.EdgeChromium).toBe("EdgeChromium");
      expect(Module.Browser.Blink).toBe("Blink");
    });
  });
});