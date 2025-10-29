import { render, screen } from "@testing-library/react";
import { ChatBubble } from "../ChatBubble";
import { IMessage } from "@twin-shared";

describe("ChatBubble", () => {
  it("Should render ChatBubble correctly", () => {
    const message: IMessage = {
      messageId: "1",
      payload: "Hello",
      createdAt: new Date(),
      type: "text",
      sender: "user",
    };

    render(
      <ChatBubble message={message} id={"123"} setRef={jest.fn()}>
        {" "}
        Hello{" "}
      </ChatBubble>
    );
    expect(screen.getByTestId("chat-bubble-card")).toBeInTheDocument();
  });

  it("Should apply correct class when sender is user", () => {
    const message: IMessage = {
      messageId: "1",
      payload: "Hello",
      createdAt: new Date(),
      type: "text",
      sender: "user",
    };

    const { getByTestId } = render(
      <ChatBubble message={message} id={"123"} setRef={jest.fn()}>
        Hello
      </ChatBubble>
    );

    const card = getByTestId("chat-bubble-card");
    expect(card.className).toContain("wrapper-with-end");
  });
});
