import dayjs, { Dayjs } from "dayjs";
import { ComponentTypes } from "@twin-shared";
import moment from "moment";

export const convertTimeValue = (timeValue: string, use12hours) => {
  if (timeValue) {
    if (use12hours) {
      if (
        timeValue.toLowerCase().includes("a") ||
        timeValue.toLowerCase().includes("p")
      ) {
        return dayjs(timeValue, ["hh:mm:ss A", "hh:mm A"]).format("hh:mm:ss A");
      }
      return dayjs(timeValue, [
        "HH:mm:ss",
        "HH:mm",
        "hh:mm:ss A",
        "hh:mm A",
      ]).format("hh:mm:ss A");
    } else {
      // Convert 12-hour format with AM/PM to 24-hour format
      return dayjs(timeValue, [
        "hh:mm:ss A",
        "hh:mm A",
        "HH:mm:ss",
        "HH:mm",
      ]).format("HH:mm:ss");
    }
  }
};

export const convertDateTime = (value: any, component: any) => {
  let dateFormat = getDateFormat(component);
  if (component.comp_type === ComponentTypes.DateTimeInput) {
    if (value) {
      let momentObj = moment(value, 'YYYY-MM-DDTHH:mm:ss Z');
      return dayjs(momentObj.toDate());
    }
  }

  if (component.comp_type === ComponentTypes.DateInput) {
    if (value) {
      let momentObj = moment(value, 'YYYY-MM-DDTHH:mm:ss Z');
      return dayjs(momentObj.toDate());
    }
  }

  if (component.comp_type === ComponentTypes.DateRangeInput) {
    return Array.isArray(value)
      ? value.map((v: any) => (v ? dayjs(moment(v, dateFormat).toDate()) : null))
      : value;
  }

  if (component.comp_type === ComponentTypes.TimeInput) {
    if (!value) return value;
    const seconds = dayjs(value, "HH:mm:ss");
    return seconds.isValid() ? seconds : null;
  }

  if (component.comp_type === ComponentTypes.TimeRangeInput) {
    let timeFormat = component?.time_format ? component?.time_format : "HH:mm";
    if (component.use12hours) {
      timeFormat = timeFormat.replace("HH", "hh");
      if (!timeFormat?.toLowerCase().includes("a")) {
        timeFormat = timeFormat.toLowerCase() + " A";
      }
    }

    return Array.isArray(value)
      ? value.map((v: any) => {
        if (!v) return null;
        return dayjs(convertTimeValue(v, component.use12hours), timeFormat);
      })
      : value;
  }

  return value;
};

export const getDateFormat = (component: any): string => {
  const formatMap: Record<string, string> = {
    year: "YYYY",
    month: "YYYY-MM",
    week: "YYYY-W",
    day: "YYYY-MM-DD",
  };
  return formatMap[component?.granularity] || "YYYY-MM-DD";
};

export const formatDateTime = (value: any, component: any) => {
  let format = getDateFormat(component);

  if (component.comp_type === ComponentTypes.DateInput) {
    const jsDate = value ? value.toDate() : null;
    return jsDate && moment(jsDate).isValid() ? moment(jsDate).format(format) : null;
  }

  if (component.comp_type === ComponentTypes.DateRangeInput) {
    return Array.isArray(value)
      ? value.map((v: any) => {
        const jsDate = v?.toDate?.();
        return jsDate && moment(jsDate).isValid() ? moment(jsDate).format(format) : null;
      })
      : [];
  }

  if (component.comp_type === ComponentTypes.TimeInput) {
    return value ? value.format(component?.time_format || "HH:mm") : null;
  }

  if (component.comp_type === ComponentTypes.TimeRangeInput) {
    return Array.isArray(value)
      ? value.map((v: any) => {
        const seconds = dayjs(v, "HH:mm:ss");
        return seconds.isValid() ? seconds.format(component?.time_format || "HH:mm") : null;
      })
      : [];
  }
  if (component.comp_type === ComponentTypes.DateTimeInput) {
    // return value ? value.format(format+'T'+component?.time_format || "HH:mm") : null;

    const timeFormat = component?.time_format
      ? `${component.time_format} Z`
      : "HH:mm Z";
    const dateTimeFormat = `${format}T${timeFormat}`;

    const parsed = dayjs(value);
    return parsed.isValid() ? parsed.format(dateTimeFormat) : null;
  }


  return value;
};

export const getBrowserId = (): string => btoa(window.navigator.userAgent);

export const isSameBrowser = (browserId: string): boolean => browserId === getBrowserId();

export const defaultFontSize = 12;

export const defaultBubbleMessageFontSize = 18;

export const defaultFontScaleValue = 1;

export const disableTimeFromMinMaxTime = (minTime: Dayjs, maxTime: Dayjs) => {

  if (minTime && maxTime) {
    const minHour = minTime.hour();
    const maxHour = maxTime.hour();
    const minMinute = minTime.minute();
    const maxMinute = maxTime.minute();
    const minSecond = minTime.second();
    const maxSecond = maxTime.second();

    const disabledHours = () => {
      const allHours = Array.from({ length: 24 }, (_, i) => i);
      if (minHour <= maxHour) {
        // Normal case: e.g. 08 to 18
        return allHours.filter((hour) => hour < minHour || hour > maxHour);
      } 
      // Overnight case: e.g. 22 to 06
      return allHours.filter((hour) => hour > maxHour && hour < minHour);
    }; 

    const disabledMinutes = (selectedHour) => {
      if (minHour === maxHour && selectedHour === minHour) {
        // Edge case: Same hour, restrict both sides
        return [
          ...Array.from({ length: minMinute }, (_, i) => i),
          ...Array.from({ length: 60 - maxMinute - 1 }, (_, i) => maxMinute + 1 + i),
        ];
      }
      if (selectedHour === minHour) {
        return Array.from({ length: minMinute }, (_, i) => i); // before minMinute
      }
      if (selectedHour === maxHour) {
        return Array.from({ length: 60 - maxMinute - 1 }, (_, i) => maxMinute + 1 + i);
      }
      return [];
    };

    const disabledSeconds = (selectedHour, selectedMinute) => {
      if (
        minHour === maxHour &&
        minMinute === maxMinute &&
        selectedHour === minHour &&
        selectedMinute === minMinute
      ) {
        return [
          ...Array.from({ length: minSecond }, (_, i) => i),
          ...Array.from({ length: 60 - maxSecond - 1 }, (_, i) => maxSecond + 1 + i),
        ];
      }

      if (
        selectedHour === minHour &&
        selectedMinute === minMinute
      ) {
        return Array.from({ length: minSecond }, (_, i) => i);
      }
      if (
        selectedHour === maxHour &&
        selectedMinute === maxMinute
      ) {
        return Array.from({ length: 60 - maxSecond - 1 }, (_, i) => maxSecond + 1 + i);
      }
      return [];
    };
    return { disabledHours, disabledMinutes, disabledSeconds };
  }
  return {};
};

export const getMinMaxDateFromRules = (validation_rules: any[]): { minDate?: Dayjs, maxDate?: Dayjs } => {
  const minOffsetRule = validation_rules?.find((r: any) => r.comp_type === "validation:min_date_offset");
  const maxOffsetRule = validation_rules?.find((r: any) => r.comp_type === "validation:max_date_offset");
  const minRule = validation_rules?.find((r: any) => r.min_date);
  const maxRule = validation_rules?.find((r: any) => r.max_date);

  let minDate: Dayjs | undefined;
  let maxDate: Dayjs | undefined;

  // Handle minDate
  if (minOffsetRule?.reference_date) {
    minDate = dayjs(minOffsetRule.reference_date).add(minOffsetRule.offset_days, "day");
    if (isDateOnly(minOffsetRule.reference_date)) minDate = minDate.startOf("day");
  } else if (minRule?.min_date) {
    minDate = dayjs(minRule.min_date);
    if (isDateOnly(minRule.min_date)) minDate = minDate.startOf("day");
  }

  // Handle maxDate
  if (maxOffsetRule?.reference_date) {
    maxDate = dayjs(maxOffsetRule.reference_date).add(maxOffsetRule.offset_days, "day");
    if (isDateOnly(maxOffsetRule.reference_date)) maxDate = maxDate.endOf("day");
  } else if (maxRule?.max_date) {
    maxDate = dayjs(maxRule.max_date);
    if (isDateOnly(maxRule.max_date)) maxDate = maxDate.endOf("day");
  }

  return { minDate, maxDate };
};

const isDateOnly = (value: string) => {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
};

export const getMinMaxTimeFromRules = (  validation_rules: any[]): { minTime?: Dayjs; maxTime?: Dayjs } => {
  let minTime: Dayjs | undefined;
  let maxTime: Dayjs | undefined;

  const minRule = validation_rules?.find(
    (r: any) => r.comp_type === 'validation:min_time' && r.min_time
  );
  const maxRule = validation_rules?.find(
    (r: any) => r.comp_type === 'validation:max_time' && r.max_time
  );
  const intervalRule = validation_rules?.find(
    (r: any) => r.comp_type === 'validation:time_interval' && r.start_time && r.end_time
  );

  if (intervalRule) {
    minTime = dayjs(`1970-01-01T${intervalRule.start_time}`);
    maxTime = dayjs(`1970-01-01T${intervalRule.end_time}`);
  } else {
    if (minRule?.min_time) {
      minTime = dayjs(`1970-01-01T${minRule.min_time}`);
    }
    if (maxRule?.max_time) {
      maxTime = dayjs(`1970-01-01T${maxRule.max_time}`);
    }
  }

  return { minTime, maxTime };
};

