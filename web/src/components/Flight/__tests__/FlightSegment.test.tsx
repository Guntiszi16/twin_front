import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { FlightSegment } from "../FlightSegment";

describe("FlightSegment", () => {
  const mockArgs = {
    departure_time: "10:00 AM",
    departure_next_day: "",
    departure_airport: "JFK",
    departure_city: "New York",
    duration: "5h 30m",
    arrival_time: "3:30 PM",
    arrival_next_day: "(+1)",
    arrival_airport: "LAX",
    arrival_city: "Los Angeles",
    carrier: "Delta",
    flight_number: "DL123",
  };

  it("Should render all the flight segment details", () => {
    render(<FlightSegment args={mockArgs} />);

    expect(screen.getByText(mockArgs.departure_time)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.departure_airport)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.departure_city)).toBeInTheDocument();

    expect(screen.getByText(mockArgs.duration)).toBeInTheDocument();

    expect(screen.getByText(mockArgs.arrival_time)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.arrival_next_day)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.arrival_airport)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.arrival_city)).toBeInTheDocument();

    expect(
      screen.getByText(`${mockArgs.carrier} ${mockArgs.flight_number}`)
    ).toBeInTheDocument();
  });

  it("Should render an empty fragment if args are not provided", () => {
    const { container } = render(<FlightSegment args={null as any} />);
    expect(container.firstChild).toBeNull();
  });
});
