import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { FlightSummary } from "../FlightSummary";

jest.mock("@twin-shared/lib/assets/flight.svg", () => ({
  ReactComponent: () => <svg data-testid="flight-icon" />,
}));

describe("FlightSegment", () => {
  const mockArgs = {
    arrival_airport: "JFK",
    arrival_time: "10:00 AM",
    departure_airport: "LAX",
    departure_time: "07:00 AM",
    duration: "5h 30m",
    next_day: "+1 day",
    number_of_stops: "Non-stop",
    price: "$300",
  };

  it("Should render all the flight summary details", () => {
    render(<FlightSummary args={mockArgs} />);

    expect(screen.getByText(mockArgs.departure_time)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.arrival_time)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.next_day)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.departure_airport)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.arrival_airport)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.duration)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.price)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.number_of_stops)).toBeInTheDocument();

    expect(screen.getAllByTestId("flight-icon")).toHaveLength(2);
  });

  it("Should render an empty fragment if args are not provided", () => {
    const { container } = render(<FlightSummary args={null as any} />);
    expect(container.firstChild).toBeNull();
  });
});
