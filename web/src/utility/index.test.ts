import { ComponentTypes } from "@twin-shared";
import dayjs from "dayjs";
import {
  convertDateTime,
  convertTimeValue,
  formatDateTime,
  getMinMaxTimeFromRules,
} from ".";

describe("Utility", () => {

  describe("convertTimeValue", () => {
    it("should convert time to 12-hour format if use12hours is true", () => {
      const timeValue = "15:30:00";
      const use12hours = true;
      const result = convertTimeValue(timeValue, use12hours);
      expect(result).toBe(dayjs(timeValue, "HH:mm:ss").format("hh:mm:ss A"));
    });

    it("should convert time + A to 12-hour format if use12hours is true", () => {
      const timeValue = "15:30:00 A";
      const use12hours = true;
      const result = convertTimeValue(timeValue, use12hours);
      expect(result).toBe(dayjs(timeValue, "HH:mm:ss").format("hh:mm:ss A"));
    });

    it("should convert time to 24-hour format if use12hours is false", () => {
      const timeValue = "03:30:00 PM";
      const use12hours = false;
      const result = convertTimeValue(timeValue, use12hours);
      expect(result).toBe(dayjs(timeValue, "hh:mm:ss A").format("HH:mm:ss"));
    });

    it("should return undefined when value not define", () => {
      const timeValue = "";
      const use12hours = false;
      const result = convertTimeValue(timeValue, use12hours);
      expect(result).toBe(undefined);
    });
  });

  describe("convertDateTime", () => {
    it("should return a valid Day.js object for DateInput", () => {
      const value = "2023-09-01";
      const component = { comp_type: ComponentTypes.DateInput };
      const result = convertDateTime(value, component);
      expect(dayjs.isDayjs(result)).toBe(true);
      expect(result.format("YYYY-MM-DD")).toBe(value);
    });

    it("should return null when value is not defined for DateInput", () => {
      const value = "";
      const component = { comp_type: ComponentTypes.DateInput };
      const result = convertDateTime(value, component);
      expect(result).toBe("");
    });

    it("should return array of valid Day.js objects for DateRangeInput", () => {
      const value = ["2023-09-01", "2023-09-02"];
      const component = { comp_type: ComponentTypes.DateRangeInput };
      const result = convertDateTime(value, component);
      expect(result.map((d: any) => dayjs.isDayjs(d))).toEqual([true, true]);
    });

    it("should return same value when value is not an array for DateRangeInput", () => {
      const value = "2023-09-01";
      const component = { comp_type: ComponentTypes.DateRangeInput };
      const result = convertDateTime(value, component);
      expect(result).toBe(value);
    });

    it("should return null when value is not defined for DateRangeInput", () => {
      const value = ["", ""];
      const component = { comp_type: ComponentTypes.DateRangeInput };
      const result = convertDateTime(value, component);
      expect(result).toEqual([null, null]);
    });

    it("should return valid time for TimeInput", () => {
      const time = "15:30:00";
      const component = { comp_type: ComponentTypes.TimeInput };
      const result = convertDateTime(`1970-01-01 ${time}`, component);
      expect(result.format("HH:mm:ss")).toBe(time);
    });

    it("should return valid time for TimeRangeInput when value is not an array", () => {
      const times = "15:30:00";

      const component = {
        comp_type: ComponentTypes.TimeRangeInput,
        format: "HH:mm",
        use12hours: true,
      };
      const result = convertDateTime(times, component);
      expect(result).toBe("15:30:00");
    });

    it("should return valid time for TimeRangeInput", () => {
      const times = ["15:00:00", "15:30:00"];

      const component = {
        comp_type: ComponentTypes.TimeRangeInput,
        format: "HH:mm:ss",
        use12hours: false,
      };
      const result = convertDateTime(times, component);
      expect(typeof result).toBe("object");
    });

    it("should return null array when value set as invalid", () => {
      const times = [null, null];

      const component = {
        comp_type: ComponentTypes.TimeRangeInput,
        format: "HH:mm:ss",
        use12hours: false,
      };
      const result = convertDateTime(times, component);
      expect(typeof result).toBe("object");
      expect(result[0]).toBe(null);
      expect(result[1]).toBe(null);
    });

    it("should return same value  when no type is defined", () => {
      const times = "15:00:00";

      const component = {
        comp_type: "",
        format: "HH:mm:ss",
        use12hours: false,
      };
      const result = convertDateTime(times, component);
      expect(result).toBe("15:00:00");
    });
  });

  describe("formatDateTime", () => {
    it("should format DateInput according to granularity", () => {
      const value = dayjs("2023-09-01");
      const component = { comp_type: ComponentTypes.DateInput, granularity: "day" };
      const result = formatDateTime(value, component);
      expect(result).toBe("2023-09-01");
    });

    it("should return null when value is not pass", () => {
      const value = "";
      const component = { comp_type: ComponentTypes.DateInput, granularity: "day" };
      const result = formatDateTime(value, component);
      expect(result).toBe(null);
    });

    it("should format TimeInput correctly", () => {
      const time = "15:30:00";
      const value = dayjs(`1970-01-01 ${time}`, "HH:mm:ss");
      const component = { comp_type: ComponentTypes.TimeInput, time_format: "HH:mm:ss" };
      const result = formatDateTime(value, component);
      expect(result).toBe("15:30:00");
    });

    it("should return null when value is empty", () => {
      const time = "";
      const component = { comp_type: ComponentTypes.TimeInput, format: "HH:mm:ss" };
      const result = formatDateTime(time, component);
      expect(result).toBe(null);
    });

    it("should format DateRangeInput correctly", () => {
      const value = [dayjs("2023-09-01"), dayjs("2023-09-02")];
      const component = {
        comp_type: ComponentTypes.DateRangeInput,
        granularity: "day",
      };
      const result = formatDateTime(value, component);
      expect(result[0]).toBe("2023-09-01");
      expect(result[1]).toBe("2023-09-02");
    });

    it("should return null array when date not valid", () => {
      const value = [dayjs("Test"), dayjs("Test")];
      const component = {
        comp_type: ComponentTypes.DateRangeInput,
        granularity: "day",
      };
      const result = formatDateTime(value, component);
      expect(result[0]).toBe(null);
      expect(result[1]).toBe(null);
    });

    it("should return empty array when value is not an array ", () => {
      const value = "2023-09-01";
      const component = {
        comp_type: ComponentTypes.DateRangeInput,
        granularity: "day",
      };
      const result = formatDateTime(value, component);
      expect(typeof result).toBe("object");
      expect(result.length).toBe(0);
    });

    it("should format TimeRangeInput correctly", () => {
      const times = ["15:30:00", "15:40:00"];
      const format = (time) => dayjs(`1970-01-01 ${time}`, "HH:mm:ss");
      const value = times.map((v) => format(v));
      const component = {
        comp_type: ComponentTypes.TimeRangeInput,
        time_format: "HH:mm:ss",
      };
      const result = formatDateTime(value, component);
      expect(result[0]).toBe("15:30:00");
      expect(result[1]).toBe("15:40:00");
    });

    it("should return null array when pass invalid dates", () => {
      const times = ["Test", "Test"];
      const format = (time) => dayjs(`1970-01-01 ${time}`, "HH:mm:ss");
      const value = times.map((v) => format(v));
      const component = {
        comp_type: ComponentTypes.TimeRangeInput,
        format: "HH:mm:ss",
      };
      const result = formatDateTime(value, component);
      expect(result[0]).toBe(null);
      expect(result[1]).toBe(null);
    });

    it("should return empty array when value is not an array", () => {
      const times = "15:30:00";
      const component = {
        comp_type: ComponentTypes.TimeRangeInput,
        format: "HH:mm:ss",
      };
      const result = formatDateTime(times, component);

      expect(typeof result).toBe("object");
      expect(result.length).toBe(0);
    });

    it("should return value if no type pass", () => {
      const value = "2023-09-01";
      const component = {
        comp_type: null,
        format: "HH:mm:ss",
      };
      const result = formatDateTime(value, component);
      expect(result).toBe(value);
    });

    it("should return year if granularity is year", () => {
      const value = dayjs("2023-09-01");
      const component = { comp_type: ComponentTypes.DateInput, granularity: "year" };
      const result = formatDateTime(value, component);
      expect(result).toBe("2023");
    });

    it("should return month if granularity is month", () => {
      const value = dayjs("2023-09-01");
      const component = {
        comp_type: ComponentTypes.DateInput,
        granularity: "month",
      };
      const result = formatDateTime(value, component);
      expect(result).toBe("2023-09");
    });

    it("should return day if granularity is day", () => {
      const value = dayjs("2023-09-01");
      const component = { comp_type: ComponentTypes.DateInput, granularity: "day" };
      const result = formatDateTime(value, component);
      expect(result).toBe("2023-09-01");
    });

    it("should return default value if granularity nit set", () => {
      const value = dayjs("2023-09-01");
      const component = { comp_type: ComponentTypes.DateInput, granularity: null };
      const result = formatDateTime(value, component);
      expect(result).toBe("2023-09-01");
    });
  });

  describe("getMinMaxTimeFromRules", () => {
  it("should return min/max time from rules", () => {
    const rules = [
      { 
        min_time: "09:00:00", 
        comp_type:"validation:min_time"
      },
      { max_time: "18:00:00",
        comp_type:"validation:max_time"
       },
    ];
    const { minTime, maxTime } = getMinMaxTimeFromRules(rules);
    expect(minTime.format("HH:mm:ss")).toBe("09:00:00");
    expect(maxTime.format("HH:mm:ss")).toBe("18:00:00");
  });

  it("should return undefined if no rules", () => {
    const { minTime, maxTime } = getMinMaxTimeFromRules([]);
    expect(minTime).toBeUndefined();
    expect(maxTime).toBeUndefined();
  });

  it("should handle undefined validation_rules", () => {
    const { minTime, maxTime } = getMinMaxTimeFromRules(undefined);
    expect(minTime).toBeUndefined();
    expect(maxTime).toBeUndefined();
  });
});


});


