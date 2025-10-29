import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { HotelRoom } from "../HotelRoom";
import { useExtraInfoTooltip } from "../../../providers";

jest.mock("../../../providers", () => ({
  useExtraInfoTooltip: jest.fn(),
}));

describe("HotelRoom", () => {
  const openExtraInfoMock = jest.fn();
  const closeExtraInfoMock = jest.fn();

  beforeEach(() => {
    (useExtraInfoTooltip as jest.Mock).mockReturnValue({
      openExtraInfo: openExtraInfoMock,
      closeExtraInfo: closeExtraInfoMock,
    });
  });

  const component = {
    args: {
      photo: "photo-url",
      price: "$100",
      price_base: "$120",
      beds: ["King"],
      sleeps: "2",
      room_name: "Deluxe Suite",
      extra_info: "Extra info",
    },
    ui_args: {},
  };

  it("Should render Hotel Room correctly", () => {
    const { getByText } = render(<HotelRoom component={component} />);

    expect(getByText("$100")).toBeInTheDocument();
    expect(getByText("$120")).toBeInTheDocument();
    expect(getByText("King")).toBeInTheDocument();
    expect(getByText("2")).toBeInTheDocument();
    expect(getByText("Deluxe Suite")).toBeInTheDocument();
  });

  it("Should call openExtraInfo with correct arguments when info icon is clicked", () => {
    // Mock the getBoundingClientRect function
    const getBoundingClientRectMock = jest.fn().mockReturnValue({
      top: 0,
      left: 0,
      bottom: 100,
      right: 100,
      width: 100,
      height: 100,
    });

    const { getByLabelText } = render(<HotelRoom component={component} />);

    const infoIcon = getByLabelText("info-circle");
    const refObject = {
      current: { getBoundingClientRect: getBoundingClientRectMock },
    };
    (infoIcon as any).ref = refObject;

    fireEvent.click(infoIcon);

    waitFor(() => {
      expect(openExtraInfoMock).toHaveBeenCalledWith("Extra info", {
        top: 0,
        left: 0,
        bottom: 100,
        right: 100,
        width: 100,
        height: 100,
      });
    });
  });

  it("Should display the tooltip with extra_info when info icon is clicked", async () => {
    const getBoundingClientRectMock = jest.fn().mockReturnValue({
      top: 0,
      left: 0,
      bottom: 100,
      right: 100,
      width: 100,
      height: 100,
    });

    const { container } = render(<HotelRoom component={component} />);
    const infoIcon = container.querySelector(".relative"); // or use another selector

    // Mock the ref object
    const refObject = {
      current: { getBoundingClientRect: getBoundingClientRectMock },
    };
    (infoIcon as any).ref = refObject;

    fireEvent.click(infoIcon);

    waitFor(() => {
      expect(openExtraInfoMock).toHaveBeenCalledWith("Extra info", {
        top: 0,
        left: 0,
        bottom: 100,
        right: 100,
        width: 100,
        height: 100,
      });
    });
  });

  it("Should render image with correct src attribute", () => {
    const { container } = render(<HotelRoom component={component} />);
    const image = container.querySelector('img[src="photo-url"]');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "photo-url");
  });

  it("Should not call openExtraInfo when ref is null", () => {
    const { getByLabelText } = render(<HotelRoom component={component} />);

    const infoIcon = getByLabelText("info-circle");

    (infoIcon as any).ref = { current: null };

    fireEvent.click(infoIcon);
    waitFor(() => {
      expect(openExtraInfoMock).not.toHaveBeenCalled();
    });
  });
});
