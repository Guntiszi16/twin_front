import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { FlightMultiSegment } from "../FlightMultiSegment";
import { FlightSegment } from "../FlightSegment";

jest.mock("../FlightSegment", () => ({
  FlightSegment: jest.fn(() => <div>Flight Segment</div>),
}));

describe("FlightMultiSegment", () => {
  const mockArgs = {
    departure_date: "2024-08-22",
    price: "$500",
    layovers: ["1h 30m", "2h 15m"],
  };

  const mockChildren = [
    {
      args: {
        departure_time: "08:00 AM",
        arrival_time: "11:30 AM",
        carrier: "Airline1",
        flight_number: "A123",
      },
    },
    {
      args: {
        departure_time: "01:00 PM",
        arrival_time: "03:15 PM",
        carrier: "Airline2",
        flight_number: "B456",
      },
    },
  ];

  it("Should render the departure date correctly", () => {
    render(
      <FlightMultiSegment
        args={mockArgs}
        children={mockChildren}
        render={() => {}}
      />
    );

    expect(
      screen.getByText(`Depart ${mockArgs.departure_date}`)
    ).toBeInTheDocument();
  });

  it("Should render the correct number of FlightSegments and layovers", () => {
    render(
      <FlightMultiSegment
        args={mockArgs}
        children={mockChildren}
        render={() => {}}
      />
    );

    expect(FlightSegment).toHaveBeenCalledTimes(mockChildren.length);

    mockArgs.layovers.forEach((layover, index) => {
      expect(screen.getByText(`${layover} layover`)).toBeInTheDocument();
    });
  });
});
