import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { HotelSummary } from "../HotelSummary";

describe("HotelSummary", () => {
  const component = {
    args: {
      photo: "photo-url",
      rating: 4.5,
      reviews: "200 reviews",
      price: "$150",
      price_base: "$180",
      location: "Downtown, City",
      hotel_name: "Grand Hotel",
      highlights: ["Free Wi-Fi", "Pool", "Gym"],
    },
    ui_args: {},
  };

  it("Should render Hotel Summary correctly", () => {
    const { getByText } = render(<HotelSummary component={component} />);

    const photo = document.querySelector("img");
    expect(photo).toHaveAttribute("src", "photo-url");

    expect(getByText("4.5")).toBeInTheDocument();
    expect(getByText("200 reviews")).toBeInTheDocument();
    expect(getByText("$150")).toBeInTheDocument();
    expect(getByText("$180")).toBeInTheDocument();

    expect(getByText("Downtown, City")).toBeInTheDocument();
    expect(getByText("Grand Hotel")).toBeInTheDocument();

    expect(getByText("Free Wi-Fi - Pool - Gym")).toBeInTheDocument();
  });
});
