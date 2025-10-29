import {
  removeTimezoneOffset,
} from '@twin-shared';
import moment, { Moment } from 'moment';
import { PixelRatio, Platform } from 'react-native';
 

type TimeNode = {
  label: string;
  value: string;
  children?: TimeNode[];
};


export const fontSize = PixelRatio.getPixelSizeForLayoutSize(
  Platform.OS === 'ios' ? 5.5 : 4.5,
);

export const defaultFontSizeForPicker = 18;

export const defaultFontSize = 14;

export const defaultInputFieldFontSize = 17;

export const defaultInputFieldMinHeight = 47

export const defaultFontScaleValue = 1;

export const amPm = [
  {label: 'AM', value: 'AM'},
  {label: 'PM', value: 'PM'},
];

export const hours12 = Array.from({length: 12}, (_, i) => ({
  label: (i + 1).toString().padStart(2, '0'), // e.g., '01', '02', ..., '12'
  value: (i + 1).toString().padStart(2, '0'),
}));

// Array representing minutes (00 to 59)
export const minutes = Array.from({length: 60}, (_, i) => ({
  label: i.toString().padStart(2, '0'), // e.g., '00', '01', ..., '59'
  value: i.toString().padStart(2, '0'),
}));

export const seconds = Array.from({length: 60}, (_, i) => ({
  label: i.toString().padStart(2, '0'), // e.g., '00', '01', ..., '59'
  value: i.toString().padStart(2, '0'),
}));

export const to60WithAmPm = Array.from({length: 60}, (_, i) => ({
  label: i.toString().padStart(2, '0'),
  value: i.toString().padStart(2, '0'),
  children: amPm,
}));

export const to60with60WithAmPm = Array.from({length: 60}, (_, i) => ({
  label: i.toString().padStart(2, '0'),
  value: i.toString().padStart(2, '0'),
  children: to60WithAmPm,
}));

export const hours12WithAmPm = Array.from({length: 12}, (_, i) => {
  const hour = i === 0 ? 12 : i;
  const hourStr = hour.toString().padStart(2, '0');
  return {
    label: hourStr,
    value: hourStr,
    children: to60WithAmPm,
  };
});

export const hours12MinutesSecondsWithAmPm = Array.from(
  {length: 12},
  (_, i) => {
    const hour = i === 0 ? 12 : i;
    const hourStr = hour.toString().padStart(2, '0');
    return {
      label: hourStr,
      value: hourStr,
      children: to60with60WithAmPm,
    };
  },
);

export const formatTime = (time: number) => {
  const hrs = Math.floor(time / 3600);
  const mins = Math.floor((time % 3600) / 60);
  const secs = Math.floor(time % 60);
  if (hrs > 0) {
    return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  } else {
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
};



export function filterPickerDataWithAmPm({
  pickerData,
  selectedDate,
  minDateTime,
  maxDateTime,
}: {
  pickerData: TimeNode[];
  selectedDate: Date;
  minDateTime?: Date;
  maxDateTime?: Date;
}): TimeNode[] {
  const selectedDay = moment(selectedDate).format('YYYY-MM-DD');

  const minMoment = minDateTime ? moment(minDateTime) : null;
  const maxMoment = maxDateTime ? moment(maxDateTime) : null;

  return pickerData
    .map((hourNode) => {
      const hour = parseInt(hourNode.value); // 1-12

      const newMinutes = hourNode.children
        ?.map((minuteNode) => {
          const minute = parseInt(minuteNode.value);

          const newAmPm = minuteNode.children?.filter((amPmNode) => {
            const amPm = amPmNode.value; // "AM" or "PM"

            // Convert to 24-hour
            let hour24 = hour % 12; // 12 → 0
            if (amPm === 'PM') hour24 += 12;

            const time = moment(`${selectedDay} ${hour24}:${minute}`, 'YYYY-MM-DD HH:mm');

            if (minMoment && time.isBefore(minMoment)) return false;
            if (maxMoment && time.isAfter(maxMoment)) return false;

            return true;
          });

          if (newAmPm?.length) {
            return {
              ...minuteNode,
              children: newAmPm,
            };
          }

          return null;
        })
        .filter(Boolean);

      if (newMinutes?.length) {
        return {
          ...hourNode,
          children: newMinutes,
        };
      }

      return null;
    })
    .filter(Boolean) as TimeNode[];
}

export function convert24To12HourFormat(time: string, use12hours: boolean, format: string) {
  if (!time) return [];
  if (!use12hours) {
    if (time.includes('AM') || time.includes('PM')) {
      const momentTime = moment(time, 'hh:mm:ss A').format(format);
      return momentTime.split(':').filter(Boolean);
    }
    return time.split(':').filter(Boolean);
  }
  time = time.toUpperCase();
  if (time.includes('AM') || time.includes('PM')) {
    const [hour, minute, second, amPm] = time.split(/[: ]/);
    return [
      hour.padStart(2, '0'),
      minute.padStart(2, '0'),
      second ? second.padStart(2, '0') : undefined,
      amPm,
    ].filter(Boolean);
  }
  const [hour24, minute, second] = time.split(':');
  let hour = parseInt(hour24, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return [
    hour.toString().padStart(2, '0'),
    minute.padStart(2, '0'),
    second ? second.padStart(2, '0') : undefined,
    ampm,
  ].filter(Boolean);
}


export function getDateFormat(granularity: string) {
  switch (granularity) {
    case 'year':
      return 'YYYY';
    case 'month':
      return 'YYYY-MM';
    case 'week':
      return 'YYYY-W';
    case 'day':
    default:
      return 'YYYY-MM-DD';
  }
}


export const getMinMaxDateFromRules = (
  validation_rules: any[]
): { minDate?: Moment; maxDate?: Moment } => {
  const minOffsetRule = validation_rules?.find(
    (r: any) => r.comp_type === "validation:min_date_offset"
  );
  const maxOffsetRule = validation_rules?.find(
    (r: any) => r.comp_type === "validation:max_date_offset"
  );
  const minRule = validation_rules?.find((r: any) => r.min_date);
  const maxRule = validation_rules?.find((r: any) => r.max_date);

  let minDate: Moment | undefined;
  let maxDate: Moment | undefined;

  // Handle minDate
  if (minOffsetRule?.reference_date) {
    minDate = moment(minOffsetRule.reference_date).add(minOffsetRule.offset_days, "days");
    if (isDateOnly(minOffsetRule.reference_date)) minDate = minDate.startOf("day");
  } else if (minRule?.min_date) {
    minDate = moment(minRule.min_date);
    if (isDateOnly(minRule.min_date)) minDate = minDate.startOf("day");
  }

  // Handle maxDate
  if (maxOffsetRule?.reference_date) {
    maxDate = moment(maxOffsetRule.reference_date).add(maxOffsetRule.offset_days, "days");
    if (isDateOnly(maxOffsetRule.reference_date)) maxDate = maxDate.endOf("day");
  } else if (maxRule?.max_date) {
    maxDate = moment(maxRule.max_date);
    if (isDateOnly(maxRule.max_date)) maxDate = maxDate.endOf("day");
  }

  return { minDate, maxDate };
};

const isDateOnly = (value: string): boolean => {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
};



export const getMinMaxTimeFromRules = (
  validation_rules: any[]
): { minTime?: Moment; maxTime?: Moment } => {
  const intervalRule = validation_rules?.find(
    (r: any) =>
      r.comp_type === 'validation:time_interval' &&
      r.start_time &&
      r.end_time
  );

  if (intervalRule) {
    const minTime = moment(`1970-01-01T${intervalRule.start_time}`, 'YYYY-MM-DDTHH:mm:ss');
    const maxTime = moment(`1970-01-01T${intervalRule.end_time}`, 'YYYY-MM-DDTHH:mm:ss');
    return { minTime, maxTime };
  }

  const minRuleTime = validation_rules?.find(
    (r: any) => r.comp_type === 'validation:min_time' && r.min_time
  );
  const maxRuleTime = validation_rules?.find(
    (r: any) => r.comp_type === 'validation:max_time' && r.max_time
  );

  const minTime = minRuleTime
    ? moment(`1970-01-01T${minRuleTime.min_time}`, 'YYYY-MM-DDTHH:mm:ss')
    : undefined;

  const maxTime = maxRuleTime
    ? moment(`1970-01-01T${maxRuleTime.max_time}`, 'YYYY-MM-DDTHH:mm:ss')
    : undefined;

  return { minTime, maxTime };
};

export const isHourInRange = (hour: number, min?: moment.Moment, max?: moment.Moment) => {
  if (min && hour < min.hour()) return false;
  if (max && hour > max.hour()) return false;
  return true;
};

export const isMinuteInRange = (hour: number, minute: number, min?: moment.Moment, max?: moment.Moment) => {
  if (min && hour === min.hour() && minute < min.minute()) return false;
  if (max && hour === max.hour() && minute > max.minute()) return false;
  return true;
};

export const isSecondInRange = (hour: number, minute: number, second: number, min?: moment.Moment, max?: moment.Moment) => {
  if (min && hour === min.hour() && minute === min.minute() && second < min.second()) return false;
  if (max && hour === max.hour() && minute === max.minute() && second > max.second()) return false;
  return true;
};

export function filterTimePickerData(
  pickerData: TimeNode[],
  minTime?: moment.Moment,
  maxTime?: moment.Moment,
  is24HourFormat: boolean = true
): TimeNode[] {
  return pickerData
    .map((hourNode) => {
      const hour = parseInt(hourNode.value);
      const hour24 = is24HourFormat ? hour : (hour % 12) + (hourNode.children?.[0]?.children?.[0]?.value === 'PM' ? 12 : 0);

      if (!isHourInRange(hour24, minTime, maxTime)) {
        return null;
      }

      if (!hourNode.children) {
        return hourNode;
      }

      const newMinutes = hourNode.children
        .map((minuteNode) => {
          const minute = parseInt(minuteNode.value);

          if (!isMinuteInRange(hour24, minute, minTime, maxTime)) {
            return null;
          }

          if (!minuteNode.children) {
            return minuteNode;
          }

          // Handle AM/PM for 12-hour format
          if (!is24HourFormat) {
            const newAmPm = minuteNode.children.filter((amPmNode) => {
              const amPm = amPmNode.value;
              const adjustedHour = (hour % 12) + (amPm === 'PM' ? 12 : 0);
              return isHourInRange(adjustedHour, minTime, maxTime);
            });

            if (newAmPm.length === 0) {
              return null;
            }

            return {
              ...minuteNode,
              children: newAmPm,
            };
          }

          // Handle seconds for both formats
          if (minuteNode.children[0]?.children) {
            const newSeconds = minuteNode.children[0].children.filter((secondNode) => {
              const second = parseInt(secondNode.value);
              return isSecondInRange(hour24, minute, second, minTime, maxTime);
            });

            if (newSeconds.length === 0) {
              return null;
            }

            return {
              ...minuteNode,
              children: [
                {
                  ...minuteNode.children[0],
                  children: newSeconds,
                },
              ],
            };
          }

          return minuteNode;
        })
        .filter(Boolean);

      if (newMinutes.length === 0) {
        return null;
      }

      return {
        ...hourNode,
        children: newMinutes,
      };
    })
    .filter(Boolean) as TimeNode[];
}

export const formatTimeFromLabels = (labels: any, use12hours:boolean) => {
    labels = removeTimezoneOffset(labels);
    let timeValue = labels.join(':');
    if (use12hours) {
      timeValue = timeValue.replace(':AM', ' AM');
      timeValue = timeValue.replace(':PM', ' PM');
    }
    return timeValue;
};



// Get time format string
export const getTimeFormat = (component: any) => {
  let format = component?.time_format || "HH:mm";
  if (component.use12hours) {
    format = format.replace("HH", "hh");
    if (!format.toLowerCase().includes("a")) {
      format = format + " A";
    }
  }
  return format;
};

// Get number of columns for Picker
export const getTimeInputColumns = (component: any) => {
  let cols = 1;
  if (/mm|ss/.test(component.time_format)) cols += 1;
  if (/ss/.test(component.time_format)) cols += 1;
  if (component.use12hours || /hh|A/.test(component.time_format)) cols += 1;
  return cols;
};

// Manage value for Picker
export const getManagedTimeValue = (data: any, component: any) => {
  let dataValue = data[component.comp_id];
  dataValue = removeTimezoneOffset(dataValue);
  // Extract only the HH:mm:ss part if extra data is present
  if (typeof dataValue === 'string' && dataValue.includes(':')) {
    const parts = dataValue.split(':');
    if (parts.length >= 3) {
      dataValue = `${parts[0]}:${parts[1]}:${parts[2]}`;
    }
  }
  return dataValue
    ? convert24To12HourFormat(dataValue, component.use12hours, component.time_format)
    : [];
};

export const getManagedTimeValueRange = (data: any, component: any, index: number) => {
  let dataValue = undefined;
  if (
    data[component.comp_id] &&
    data[component.comp_id].length > index &&
    data[component.comp_id][index]
  ) {
    dataValue = data[component.comp_id][index];
  }
  if (dataValue) {
    dataValue = removeTimezoneOffset(dataValue);
  }
  return dataValue
    ? convert24To12HourFormat(dataValue, component.use12hours, component.time_format)
    : [];
};

export const getManagedInputValue = (data: any, component: any, index: number, formatValue: Function) => {
  let dataValue = undefined;
  if (
    data[component.comp_id] &&
    data[component.comp_id].length > index &&
    data[component.comp_id][index]
  ) {
    dataValue = data[component.comp_id][index];
  }
  if (dataValue) {
    dataValue = removeTimezoneOffset(dataValue);
  }
  return dataValue
    ? formatValue(convert24To12HourFormat(dataValue, component.use12hours, component.time_format))
    : component.placeholder && component.placeholder.length > index
      ? component.placeholder[index]
      : '';
};

const isInTimeRange = (totalSeconds, minSeconds, maxSeconds) => {
  return minSeconds <= maxSeconds
    ? totalSeconds >= minSeconds && totalSeconds <= maxSeconds
    : totalSeconds >= minSeconds || totalSeconds <= maxSeconds;
};


export const generateTimePickerData = ({
  timeFormat = "HH:mm",
  minTime = "00:00:00",
  maxTime = "23:59:59",
}) => {
  const use12Hours = timeFormat.includes("hh") || timeFormat.includes("A");
  const includeSeconds = timeFormat.includes("ss");
  const includeMinutes = timeFormat.includes("mm") || includeSeconds;

  const parseTimeToSeconds = (timeStr) => {
    const [h = 0, m = 0, s = 0] = timeStr.split(":").map(Number);
    return h * 3600 + m * 60 + s;
  };

  const min = parseTimeToSeconds(minTime);
  const max = parseTimeToSeconds(maxTime);

  const minHour = Math.floor(min / 3600);
  const maxHour = Math.floor(max / 3600);

  const formatNumber = (num) => num.toString().padStart(2, "0");

  const pickerData = [];
  const hourStart = use12Hours ? 1 : 0;
  const hourEnd = use12Hours ? 12 : 23;

  // Helper: generate array of hours for picker, sorted starting from minHour in 24h format
  // For 12h format, convert minHour 24h to 12h scale for rotation.
  const getSortedHours = () => {
    let hours24 = [];
    for (let h = hourStart; h <= hourEnd; h++) {
      // For 12h format, we generate hours 1 to 12 (not 0-23)
      hours24.push(h);
    }

    if (use12Hours) {
      // Convert minHour 24h to 12h hour value for rotation
      const minHour12 = minHour % 12 === 0 ? 12 : minHour % 12;

      // Find index of minHour12 in hours24 array
      const startIndex = hours24.indexOf(minHour12);
      if (startIndex === -1) return hours24; // fallback

      // Rotate array so minHour12 comes first
      return [...hours24.slice(startIndex), ...hours24.slice(0, startIndex)];
    } else {
      // For 24h format, rotate from minHour if minHour is within hourStart-hourEnd
      if (minHour < hourStart || minHour > hourEnd) return hours24;

      const startIndex = hours24.indexOf(minHour);
      if (startIndex === -1) return hours24;

      return [...hours24.slice(startIndex), ...hours24.slice(0, startIndex)];
    }
  };

  const sortedHours = getSortedHours();

  for (const h of sortedHours) {
    const hourLabel = formatNumber(h);
    const hourNode = { label: hourLabel, value: hourLabel, children: [] };

    if (includeMinutes) {
      for (let m = 0; m < 60; m++) {
        const minuteLabel = formatNumber(m);
        const minuteNode = { label: minuteLabel, value: minuteLabel, children: [] };

        if (includeSeconds) {
          for (let s = 0; s < 60; s++) {
            const secondLabel = formatNumber(s);
            const secondNode = { label: secondLabel, value: secondLabel, children: [] };

            if (use12Hours) {
              ["AM", "PM"].forEach((ampm) => {
                const h24 = ((h % 12) + (ampm === "PM" ? 12 : 0)) % 24;
                const total = h24 * 3600 + m * 60 + s;
                if (isInTimeRange(total, min, max)) {
                  secondNode.children.push({ label: ampm, value: ampm });
                }
              });

              if (secondNode.children.length > 0) {
                minuteNode.children.push(secondNode);
              }
            } else {
              const h24 = h;
              const total = h24 * 3600 + m * 60 + s;
              if (isInTimeRange(total, min, max)) {
                minuteNode.children.push(secondNode);
              }
            }
          }
          if (minuteNode.children.length > 0) {
            hourNode.children.push(minuteNode);
          }
        } else {
          if (use12Hours) {
            ["AM", "PM"].forEach((ampm) => {
              const h24 = ((h % 12) + (ampm === "PM" ? 12 : 0)) % 24;
              const total = h24 * 3600 + m * 60;
              if (isInTimeRange(total, min, max)) {
                minuteNode.children.push({ label: ampm, value: ampm });
              }
            });

            if (minuteNode.children.length > 0) {
              hourNode.children.push(minuteNode);
            }
          } else {
            const h24 = h;
            const total = h24 * 3600 + m * 60;
            if (isInTimeRange(total, min, max)) {
              hourNode.children.push(minuteNode);
            }
          }
        }
      }
      if (hourNode.children.length > 0) {
        pickerData.push(hourNode);
      }
    } else {
      if (use12Hours) {
        ["AM", "PM"].forEach((ampm) => {
          const h24 = ((h % 12) + (ampm === "PM" ? 12 : 0)) % 24;
          const total = h24 * 3600;
          if (isInTimeRange(total, min, max)) {
            hourNode.children.push({ label: ampm, value: ampm });
          }
        });
        if (hourNode.children.length > 0) {
          pickerData.push(hourNode);
        }
      } else {
        const h24 = h;
        const total = h24 * 3600;
        if (isInTimeRange(total, min, max)) {
          pickerData.push(hourNode);
        }
      }
    }
  }
  return pickerData;
};