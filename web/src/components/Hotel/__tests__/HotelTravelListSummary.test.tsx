import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { HotelTravelListSummary } from "../HotelTravelListSummary";

jest.mock("@twin-shared/lib/assets/home.svg", () => ({
  ReactComponent: () => <svg data-testid="home-svg" />,
}));

describe("HotelTravelListSummary", () => {
  const component = {
    args: {
      location: "City Center",
      checkin_date: "2024-09-01",
      checkin_time: "14:00",
      price: "$200",
      checkout_date: "2024-09-05",
      checkout_time: "11:00",
      price_base: "$250",
      rating: "4.5",
      hotel_name: "Luxury Hotel",
    },
    ui_args: {},
  };

  it("Should render HotelTravelListSummary correctly", () => {
    const { getByText, getByTestId } = render(
      <HotelTravelListSummary component={component} />
    );

    expect(getByTestId("home-svg")).toBeInTheDocument();

    expect(getByText("City Center")).toBeInTheDocument();

    expect(getByText("2024-09-01")).toBeInTheDocument();
    expect(getByText("14:00")).toBeInTheDocument();
    expect(getByText("2024-09-05")).toBeInTheDocument();
    expect(getByText("11:00")).toBeInTheDocument();

    expect(getByText("$200")).toBeInTheDocument();
    expect(getByText("$250")).toBeInTheDocument();

    expect(getByText("4.5")).toBeInTheDocument();
    expect(getByText("Luxury Hotel")).toBeInTheDocument();
  });
});
