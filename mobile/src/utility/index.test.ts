import {
  hours12,
  amPm,
  minutes,
  seconds,
  to60WithAmPm,
  to60with60WithAmPm,
  hours12WithAmPm,
  hours12MinutesSecondsWithAmPm,
  formatTime,
} from './index'; // Adjust the path to your file

describe('Utility', () => {
  describe('amPm array', () => {
    it('should contain exactly two items', () => {
      expect(amPm).toHaveLength(2);
    });

    it('should have correct labels and values for AM and PM', () => {
      expect(amPm).toEqual([
        {label: 'AM', value: 'AM'},
        {label: 'PM', value: 'PM'},
      ]);
    });

    it('should have "AM" as the first item', () => {
      expect(amPm[0]).toEqual({label: 'AM', value: 'AM'});
    });

    it('should have "PM" as the second item', () => {
      expect(amPm[1]).toEqual({label: 'PM', value: 'PM'});
    });
  });

  describe('hours12 array', () => {
    it('should contain exactly 12 items', () => {
      expect(hours12).toHaveLength(12);
    });

    it('should have items with correct labels and values from "01" to "12"', () => {
      const expectedHours = Array.from({length: 12}, (_, i) => ({
        label: (i + 1).toString().padStart(2, '0'),
        value: (i + 1).toString().padStart(2, '0'),
      }));

      expect(hours12).toEqual(expectedHours);
    });

    it('should have "01" as the first item', () => {
      expect(hours12[0]).toEqual({label: '01', value: '01'});
    });

    it('should have "12" as the last item', () => {
      expect(hours12[11]).toEqual({label: '12', value: '12'});
    });
  });

  describe('minutes array', () => {
    it('should contain exactly 60 items', () => {
      expect(minutes).toHaveLength(60);
    });

    it('should have items with correct labels and values from "00" to "59"', () => {
      const expectedMinutes = Array.from({length: 60}, (_, i) => ({
        label: i.toString().padStart(2, '0'),
        value: i.toString().padStart(2, '0'),
      }));

      expect(minutes).toEqual(expectedMinutes);
    });

    it('should have "00" as the first item', () => {
      expect(minutes[0]).toEqual({label: '00', value: '00'});
    });

    it('should have "59" as the last item', () => {
      expect(minutes[59]).toEqual({label: '59', value: '59'});
    });
  });

  describe('seconds array', () => {
    it('should contain exactly 60 items', () => {
      expect(seconds).toHaveLength(60);
    });

    it('should have items with correct labels and values from "00" to "59"', () => {
      const expectedSeconds = Array.from({length: 60}, (_, i) => ({
        label: i.toString().padStart(2, '0'),
        value: i.toString().padStart(2, '0'),
      }));

      expect(seconds).toEqual(expectedSeconds);
    });

    it('should have "00" as the first item', () => {
      expect(seconds[0]).toEqual({label: '00', value: '00'});
    });

    it('should have "59" as the last item', () => {
      expect(seconds[59]).toEqual({label: '59', value: '59'});
    });
  });

  describe('to60WithAmPm array', () => {
    it('should contain exactly 60 items', () => {
      expect(to60WithAmPm).toHaveLength(60);
    });

    it('should have items with correct labels, values from "00" to "59", and amPm as children', () => {
      const expectedTo60WithAmPm = Array.from({length: 60}, (_, i) => ({
        label: i.toString().padStart(2, '0'),
        value: i.toString().padStart(2, '0'),
        children: amPm,
      }));

      expect(to60WithAmPm).toEqual(expectedTo60WithAmPm);
    });

    it('should have "00" as the first item with amPm as children', () => {
      expect(to60WithAmPm[0]).toEqual({
        label: '00',
        value: '00',
        children: amPm,
      });
    });

    it('should have "59" as the last item with amPm as children', () => {
      expect(to60WithAmPm[59]).toEqual({
        label: '59',
        value: '59',
        children: amPm,
      });
    });
  });

  describe('to60with60WithAmPm array', () => {
    it('should contain exactly 60 items', () => {
      expect(to60with60WithAmPm).toHaveLength(60);
    });

    it('should have items with correct labels, values from "00" to "59", and to60WithAmPm as children', () => {
      const expectedTo60with60WithAmPm = Array.from({length: 60}, (_, i) => ({
        label: i.toString().padStart(2, '0'),
        value: i.toString().padStart(2, '0'),
        children: to60WithAmPm,
      }));

      expect(to60with60WithAmPm).toEqual(expectedTo60with60WithAmPm);
    });

    it('should have "00" as the first item with to60WithAmPm as children', () => {
      expect(to60with60WithAmPm[0]).toEqual({
        label: '00',
        value: '00',
        children: to60WithAmPm,
      });
    });

    it('should have "59" as the last item with to60WithAmPm as children', () => {
      expect(to60with60WithAmPm[59]).toEqual({
        label: '59',
        value: '59',
        children: to60WithAmPm,
      });
    });
  });

  describe('hours12WithAmPm array', () => {
    it('should contain exactly 12 items', () => {
      expect(hours12WithAmPm).toHaveLength(12);
    });

    it('should have items with correct labels and values from "01" to "12" and to60WithAmPm as children', () => {
      const expectedHours12WithAmPm = Array.from({length: 12}, (_, i) => {
        const hour = i === 0 ? 12 : i;
        const hourStr = hour.toString().padStart(2, '0');
        return {
          label: hourStr,
          value: hourStr,
          children: to60WithAmPm,
        };
      });

      expect(hours12WithAmPm).toEqual(expectedHours12WithAmPm);
    });

    it('should have "01" as the first item with to60WithAmPm as children', () => {
      expect(hours12WithAmPm[1]).toEqual({
        label: '01',
        value: '01',
        children: to60WithAmPm,
      });
    });

    it('should have "12" as the last item with to60WithAmPm as children', () => {
      expect(hours12WithAmPm[0]).toEqual({
        label: '12',
        value: '12',
        children: to60WithAmPm,
      });
    });
  });

  describe('hours12MinutesSecondsWithAmPm array', () => {
    it('should contain exactly 12 items', () => {
      expect(hours12MinutesSecondsWithAmPm).toHaveLength(12);
    });

    it('should have items with correct labels and values from "01" to "12" and to60with60WithAmPm as children', () => {
      const expectedHours12MinutesSecondsWithAmPm = Array.from(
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

      expect(hours12MinutesSecondsWithAmPm).toEqual(
        expectedHours12MinutesSecondsWithAmPm,
      );
    });

    it('should have "01" as the first item with to60with60WithAmPm as children', () => {
      expect(hours12MinutesSecondsWithAmPm[1]).toEqual({
        label: '01',
        value: '01',
        children: to60with60WithAmPm,
      });
    });

    it('should have "12" as the last item with to60with60WithAmPm as children', () => {
      expect(hours12MinutesSecondsWithAmPm[0]).toEqual({
        label: '12',
        value: '12',
        children: to60with60WithAmPm,
      });
    });
  });

  describe('formatTime', () => {
    it('should format time in minutes and seconds when hours are 0', () => {
      expect(formatTime(45)).toBe('0:45');
      expect(formatTime(125)).toBe('2:05');
      expect(formatTime(3599)).toBe('59:59');
    });

    it('should format time in hours, minutes, and seconds when hours are greater than 0', () => {
      expect(formatTime(3600)).toBe('1:00:00');
      expect(formatTime(3661)).toBe('1:01:01');
      expect(formatTime(7325)).toBe('2:02:05');
    });

    it('should handle edge cases for 0 seconds', () => {
      expect(formatTime(0)).toBe('0:00');
    });

    it('should format single-digit minutes and seconds with leading zeros', () => {
      expect(formatTime(61)).toBe('1:01');
      expect(formatTime(3661)).toBe('1:01:01');
      expect(formatTime(359)).toBe('5:59');
    });
  });
});
