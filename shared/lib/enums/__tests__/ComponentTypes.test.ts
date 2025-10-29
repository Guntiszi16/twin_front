import { ComponentTypes, ListOfStationaryComponents } from "../ComponentTypes";

describe("ComponentTypes Enum", () => {
  it("should define all expected component types with correct values", () => {
    expect(ComponentTypes.TextInput).toBe("input:text");
    expect(ComponentTypes.PasswordInput).toBe("input:password");
    expect(ComponentTypes.NumberInput).toBe("input:number");
    expect(ComponentTypes.DateInput).toBe("input:date");
    expect(ComponentTypes.DateRangeInput).toBe("input:date_range");
    expect(ComponentTypes.TimeInput).toBe("input:time");
    expect(ComponentTypes.TimeRangeInput).toBe("input:time_range");
    expect(ComponentTypes.SwitchInput).toBe("input:switch");
    expect(ComponentTypes.SelectInput).toBe("input:select");
    expect(ComponentTypes.MultiSelectInput).toBe("input:multi_select");
    expect(ComponentTypes.RadioInput).toBe("input:radio");
    expect(ComponentTypes.RadioButtonInput).toBe("input:radio_button");
    expect(ComponentTypes.SliderInput).toBe("input:slider");
    expect(ComponentTypes.RangeSliderInput).toBe("input:rangeslider");
    expect(ComponentTypes.FileInput).toBe("input:file");
    expect(ComponentTypes.AutoCompleteInput).toBe("input:autocomplete");
    expect(ComponentTypes.CheckBoxInput).toBe("input:checkbox");

    expect(ComponentTypes.SubmitButton).toBe("button:submit");
    expect(ComponentTypes.ActionButton).toBe("button:action");

    expect(ComponentTypes.Label).toBe("display:text");
    expect(ComponentTypes.Image).toBe("display:image");
    expect(ComponentTypes.HTMLView).toBe("display:html");
    expect(ComponentTypes.VideoPlayback).toBe("display:video_playback");
    expect(ComponentTypes.ChartScatter).toBe("display:chart_scatter");
    expect(ComponentTypes.ChartLine).toBe("display:chart_line");
    expect(ComponentTypes.ChartBar).toBe("display:chart_bar");
    expect(ComponentTypes.ChartPie).toBe("display:chart_pie");

    expect(ComponentTypes.FlightSummary).toBe("display:flight_summary");
    expect(ComponentTypes.FlightSegment).toBe("display:flight_segment");
    expect(ComponentTypes.FlightMultiSegment).toBe(
      "display:flight_multi_segment"
    );
    expect(ComponentTypes.FlightSummaryTravelList).toBe(
      "display:flight_summary_travel_list"
    );

    expect(ComponentTypes.HotelSummary).toBe("display:hotel_summary");
    expect(ComponentTypes.HotelRoom).toBe("display:hotel_room");
    expect(ComponentTypes.HotelSummaryTravelList).toBe(
      "display:hotel_summary_travel_list"
    );

    expect(ComponentTypes.YourCart).toBe("display:yourcart");
    expect(ComponentTypes.YourList).toBe("display:yourlist");

    expect(ComponentTypes.UserSettings).toBe("user:settings");

    expect(ComponentTypes.Row).toBe("wrapper:row");
    expect(ComponentTypes.Form).toBe("wrapper:form");
    expect(ComponentTypes.List).toBe("wrapper:list");
    expect(ComponentTypes.DropDown).toBe("wrapper:dropdown");
    expect(ComponentTypes.Tooltip).toBe("wrapper:tooltip");
    expect(ComponentTypes.InputWithAddons).toBe("wrapper:input_with_addons");
    expect(ComponentTypes.InputWithToastHint).toBe(
      "wrapper:input_with_toast_hint"
    );
  });
});

describe("ListOfStationaryComponents", () => {
  it("should contain only stationary component types", () => {
    const expectedStationaryComponents = [
      ComponentTypes.Label,
      ComponentTypes.Image,
      ComponentTypes.FlightSummary,
      ComponentTypes.FlightSegment,
      ComponentTypes.FlightMultiSegment,
      ComponentTypes.FlightSummaryTravelList,
      ComponentTypes.HotelSummary,
      ComponentTypes.HotelRoom,
      ComponentTypes.HotelSummaryTravelList,
      ComponentTypes.YourCart,
      ComponentTypes.YourList,
    ];

    expect(ListOfStationaryComponents).toEqual(expectedStationaryComponents);
  });

  it("should only contain components from ComponentTypes", () => {
    ListOfStationaryComponents.forEach((component) => {
      expect(Object.values(ComponentTypes)).toContain(component);
    });
  });
});
