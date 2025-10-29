import { render } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import { StoreProvider } from "../StoreProvider";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";

const CustomTestComponent = () => {
  const textChat = useSelector((state: RootState) => state.chat.textChat);

  return (
    <div>
      <div data-testid="token">Test Component</div>
    </div>
  );
};

describe("StoreProvider", () => {
  it("Should render child component", () => {
    const { getByText } = render(
      <StoreProvider>
        <CustomTestComponent />
      </StoreProvider>
    );

    expect(getByText("Test Component")).toBeDefined();
  });
});
