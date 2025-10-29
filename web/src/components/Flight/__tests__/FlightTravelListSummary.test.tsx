import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { FlightTravelListSummary } from "../FlightTravelListSummary";
import { ReactComponent as FlightIcon } from "@twin-shared/lib/assets/flight.svg";

// Mocking the FlightIcon component
jest.mock("@twin-shared/lib/assets/flight.svg", () => ({
  ReactComponent: () => <svg data-testid="flight-icon" />,
}));

describe("FlightTravelListSummary", () => {
  const mockArgs = {
    departure_airport: "LAX",
    arrival_airport: "JFK",
    departure_date: "2024-08-22",
    price: "$450",
    departure_time: "08:00 AM",
    arrival_time: "04:00 PM",
    next_day: "+1 day",
    number_of_stops: "Non-stop",
  };

  it("should render all the flight details correctly", () => {
    render(<FlightTravelListSummary component={{ args: mockArgs }} />);

    expect(screen.getByText(mockArgs.departure_airport)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.arrival_airport)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.departure_date)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.departure_time)).toBeInTheDocument();

    expect(
      screen.getByText(new RegExp(`\\-\\s${mockArgs.arrival_time}`))
    ).toBeInTheDocument();

    expect(screen.getByText(mockArgs.next_day)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.price)).toBeInTheDocument();
    expect(screen.getByText(mockArgs.number_of_stops)).toBeInTheDocument();

    expect(screen.getByTestId("flight-icon")).toBeInTheDocument();
  });

  it("Should render an empty fragment if args are not provided", () => {
    const { container } = render(
      <FlightTravelListSummary component={{ args: null as any }} />
    );
    expect(container.firstChild).toBeNull();
  });
});
