// Import necessary modules and mock window properties
import {
  getOS,
  getBrowser,
  randomId,
  filterInputs,
  hexToRgba,
  debounce,
  getTimezoneOffset,
  hoursMinutesSeconds,
  to60With60,
  hoursMinutes,
  to60,
  removeTimezoneOffset,
} from "..";
import { OS, Browser } from "../../enums";

describe("Utility", () => {
  describe("randomId", () => {
    it("should generate a random ID of length 7", () => {
      const id = randomId();
      expect(id).toHaveLength(7);
    });
    it("should generate a unique ID each time", () => {
      const id1 = randomId();
      const id2 = randomId();
      expect(id1).not.toBe(id2);
    });
  });

  describe("getOS", () => {
    afterEach(() => {
      jest.restoreAllMocks();
    });

    it("should return MacOS for macOS platforms", () => {
      jest
        .spyOn(window.navigator, "platform", "get")
        .mockReturnValue("MacIntel");
      expect(getOS()).toBe(OS.MacOS);
    });

    it("should return Windows for Windows platforms", () => {
      jest.spyOn(window.navigator, "platform", "get").mockReturnValue("Win32");
      expect(getOS()).toBe(OS.Windows);
    });

    it("should return iOS for iOS platforms", () => {
      jest.spyOn(window.navigator, "platform", "get").mockReturnValue("iPhone");
      expect(getOS()).toBe(OS.IOS);
    });

    it("should return Android for Android userAgent", () => {
      jest
        .spyOn(window.navigator, "userAgent", "get")
        .mockReturnValue("Android");
      expect(getOS()).toBe(OS.Android);
    });

    it("should return Linux for Linux platforms", () => {
      jest.spyOn(window.navigator, "platform", "get").mockReturnValue("Linux");
      expect(getOS()).toBe(OS.Linux);
    });

    it("should return null for unknown platforms", () => {
      jest
        .spyOn(window.navigator, "platform", "get")
        .mockReturnValue("UnknownPlatform");
      expect(getOS()).toBeNull();
    });
  });

  describe("debounce", () => {
    jest.useFakeTimers();

    it("should debounce a function call", () => {
      const fn = jest.fn();
      const debouncedFn = debounce(fn, 300);

      debouncedFn();
      debouncedFn();
      debouncedFn();

      expect(fn).not.toBeCalled();

      jest.advanceTimersByTime(300);

      expect(fn).toHaveBeenCalledTimes(1);
    });

    it("should pass arguments to the debounced function", () => {
      const fn = jest.fn();
      const debouncedFn = debounce(fn, 300);

      debouncedFn("arg1", "arg2");

      jest.advanceTimersByTime(300);

      expect(fn).toHaveBeenCalledWith("arg1", "arg2");
    });

    it("should call callback function with default timeout", () => {
      const fn = jest.fn();
      const debouncedFn = debounce(fn);

      debouncedFn("arg1", "arg2");

      jest.advanceTimersByTime(300);

      expect(fn).toHaveBeenCalledWith("arg1", "arg2");
    });
  });

  describe("filterInputs", () => {
    it("should filter out inputs correctly for a simple input component", () => {
      const component = { type: "input:text", title: "Title 1" };
      const result = filterInputs(component);
      expect(result).toEqual([{ ...component, parentTitle: undefined }]);
    });

    it("should recursively filter inputs within wrappers", () => {
      const component = {
        type: "wrapper:input_with_addons",
        children: [{ type: "input:text", title: "Child 1" }],
        before: { type: "input:password", title: "Before 1" },
        after: { type: "input:file", title: "After 1" },
      };
      const result = filterInputs(component);
      expect(result).toEqual([
        { type: "input:text", title: "Child 1" },
        { type: "input:password", title: "Before 1" },
        { type: "input:file", title: "After 1" },
      ]);
    });

    it("should recursively filter inputs within wrappers", () => {
      const component = {
        type: "wrapper:row",
        children: [{ type: "input:text", title: "Child 1" }],
      };
      const result = filterInputs(component);
      expect(result).toEqual([{ type: "input:text", title: "Child 1" }]);
    });

    it("should return empty array when no type define", () => {
      const component = {
        type: "",
        children: [{ type: "input:text", title: "Child 1" }],
      };
      const result = filterInputs(component);
      expect(result).toEqual([]);
    });
  });

  describe("hexToRgba", () => {
    it("should convert hex color to rgba with given alpha", () => {
      expect(hexToRgba("#ff5733", 0.5)).toBe("rgba(255, 87, 51, 0.5)");
      expect(hexToRgba("#00ff00", 1)).toBe("rgba(0, 255, 0, 1)");
    });

    it("should convert hex color to rgba with 0 alpha", () => {
      expect(hexToRgba("#123456", 0)).toBe("rgba(18, 52, 86, 0)");
    });

    it("should handle edge case of minimum and maximum hex values", () => {
      expect(hexToRgba("#000000", 0.75)).toBe("rgba(0, 0, 0, 0.75)"); // Black
      expect(hexToRgba("#ffffff", 0.9)).toBe("rgba(255, 255, 255, 0.9)"); // White
    });

    it("should return a valid rgba string when alpha is undefined or null", () => {
      expect(hexToRgba("#abcdef", null)).toBe("rgba(171, 205, 239, null)");
      expect(hexToRgba("#123456", undefined)).toBe(
        "rgba(18, 52, 86, undefined)"
      );
    });
  });

  describe("hoursMinutesSeconds array", () => {
    it("should contain exactly 24 items", () => {
      expect(hoursMinutesSeconds).toHaveLength(24);
    });

    it('should have items with correct labels and values from "00" to "23" and to60With60 as children', () => {
      const expectedHoursMinutesSeconds = Array.from(
        { length: 24 },
        (_, i) => ({
          label: i.toString().padStart(2, "0"),
          value: i.toString().padStart(2, "0"),
          children: to60With60,
        })
      );

      expect(hoursMinutesSeconds).toEqual(expectedHoursMinutesSeconds);
    });

    it('should have "00" as the first item with to60With60 as children', () => {
      expect(hoursMinutesSeconds[0]).toEqual({
        label: "00",
        value: "00",
        children: to60With60,
      });
    });

    it('should have "23" as the last item with to60With60 as children', () => {
      expect(hoursMinutesSeconds[23]).toEqual({
        label: "23",
        value: "23",
        children: to60With60,
      });
    });
  });

  describe("hoursMinutes array", () => {
    it("should contain exactly 24 items", () => {
      expect(hoursMinutes).toHaveLength(24);
    });

    it('should have items with correct labels and values from "00" to "23" and to60 as children', () => {
      const expectedHoursMinutes = Array.from({ length: 24 }, (_, i) => ({
        label: i.toString().padStart(2, "0"),
        value: i.toString().padStart(2, "0"),
        children: to60,
      }));

      expect(hoursMinutes).toEqual(expectedHoursMinutes);
    });

    it('should have "00" as the first item with to60 as children', () => {
      expect(hoursMinutes[0]).toEqual({
        label: "00",
        value: "00",
        children: to60,
      });
    });

    it('should have "23" as the last item with to60 as children', () => {
      expect(hoursMinutes[23]).toEqual({
        label: "23",
        value: "23",
        children: to60,
      });
    });
  });

  describe("getBrowser", () => {
    beforeEach(() => {
      jest.restoreAllMocks();
    });

    it("should detect Opera browser", () => {
      Object.defineProperty(window, "opr", {
        value: { addons: true },
        writable: true,
      });
      expect(getBrowser()).toBe(Browser.Opera);
    });

    it("should detect Firefox browser", () => {
      Object.defineProperty(window, "opr", {});
      Object.defineProperty(window, "InstallTrigger", {
        value: false,
        writable: true,
      });
      expect(getBrowser()).toBe(Browser.Firefox);
    });
  });

  describe("to60With60 array", () => {
    it("should contain exactly 60 items", () => {
      expect(to60With60).toHaveLength(60);
    });

    it('should have items with correct labels and values from "00" to "59" and to60 as children', () => {
      const expectedTo60With60 = Array.from({ length: 60 }, (_, i) => ({
        label: i.toString().padStart(2, "0"),
        value: i.toString().padStart(2, "0"),
        children: to60,
      }));

      expect(to60With60).toEqual(expectedTo60With60);
    });

    it('should have "00" as the first item with to60 as children', () => {
      expect(to60With60[0]).toEqual({
        label: "00",
        value: "00",
        children: to60,
      });
    });

    it('should have "59" as the last item with to60 as children', () => {
      expect(to60With60[59]).toEqual({
        label: "59",
        value: "59",
        children: to60,
      });
    });
  });

  describe("to60 array", () => {
    it("should contain exactly 60 items", () => {
      expect(to60).toHaveLength(60);
    });

    it('should have items with correct labels and values from "00" to "59"', () => {
      const expectedTo60 = Array.from({ length: 60 }, (_, i) => ({
        label: i.toString().padStart(2, "0"),
        value: i.toString().padStart(2, "0"),
      }));

      expect(to60).toEqual(expectedTo60);
    });

    it('should have "00" as the first item', () => {
      expect(to60[0]).toEqual({
        label: "00",
        value: "00",
      });
    });

    it('should have "59" as the last item', () => {
      expect(to60[59]).toEqual({
        label: "59",
        value: "59",
      });
    });
  });

  describe("getTimezoneOffset", () => {
    // Save the original Date object so it can be restored later
    const originalDate = Date;

    afterEach(() => {
      // Restore the original Date after each test
      global.Date = originalDate;
    });

    it('should return the timezone offset in "+hh:mm" format when offset is positive', () => {
      // Mock getTimezoneOffset to return -330 minutes (for IST, which is UTC+5:30)
      const mockDate = new Date();
      jest.spyOn(mockDate, "getTimezoneOffset").mockReturnValue(-330);
      global.Date = jest.fn(() => mockDate);

      expect(getTimezoneOffset()).toBe("+05:30");
    });

    it('should return the timezone offset in "-hh:mm" format when offset is negative', () => {
      // Mock getTimezoneOffset to return 480 minutes (for PST, which is UTC-08:00)
      const mockDate = new Date();
      jest.spyOn(mockDate, "getTimezoneOffset").mockReturnValue(480);
      global.Date = jest.fn(() => mockDate);

      expect(getTimezoneOffset()).toBe("-08:00");
    });

    it("should handle timezone offsets that are exactly on the hour", () => {
      // Mock getTimezoneOffset to return -120 minutes (UTC+02:00)
      const mockDate = new Date();
      jest.spyOn(mockDate, "getTimezoneOffset").mockReturnValue(-120);
      global.Date = jest.fn(() => mockDate);

      expect(getTimezoneOffset()).toBe("+02:00");
    });

    it("should handle timezone offsets with zero minutes (UTC+00:00)", () => {
      // Mock getTimezoneOffset to return 0 minutes (UTC+00:00)
      const mockDate = new Date();
      jest.spyOn(mockDate, "getTimezoneOffset").mockReturnValue(0);
      global.Date = jest.fn(() => mockDate);

      expect(getTimezoneOffset()).toBe("+00:00");
    });
  });

  describe("removeTimezoneOffset", () => {
    it("should return the value without modification if it is null", () => {
      expect(removeTimezoneOffset(null)).toBeNull();
    });

    it("should return the value without modification if it is undefined", () => {
      expect(removeTimezoneOffset(undefined)).toBeUndefined();
    });

    it("should return the value without modification if it has no timezone offset", () => {
      expect(removeTimezoneOffset("2024-10-31T12:45:00")).toBe(
        "2024-10-31T12:45:00"
      );
    });

    it("should remove the timezone offset if present", () => {
      expect(removeTimezoneOffset("2024-10-31T12:45:00+05:30")).toBe(
        "2024-10-31T12:45:00"
      );
      expect(removeTimezoneOffset("2024-10-31T12:45:00-08:00")).toBe(
        "2024-10-31T12:45:00"
      );
    });

    it("should remove the timezone offset and trim any extra spaces", () => {
      expect(removeTimezoneOffset("2024-10-31T12:45:00+05:30")).toBe(
        "2024-10-31T12:45:00"
      );
      expect(removeTimezoneOffset("  2024-10-31T12:45:00-08:00")).toBe(
        "2024-10-31T12:45:00"
      );
    });

    it("should return the original value if no timezone offset indicator (+ or -) is present", () => {
      expect(removeTimezoneOffset("2024-10-31T12:45:00 UTC")).toBe(
        "2024-10-31T12:45:00 UTC"
      );
    });

    it("should handle an empty string by returning it as is", () => {
      expect(removeTimezoneOffset("")).toBe("");
    });
  });
});
