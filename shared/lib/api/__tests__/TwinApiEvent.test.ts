import { TwinApiEvent } from "../TwinApiEvent"; // Adjust the import path as needed

describe("TwinApiEvent Enum", () => {
  test("should have correct values", () => {
    expect(TwinApiEvent.Connect).toBe("connect");
    expect(TwinApiEvent.Disconnect).toBe("disconnect");
    expect(TwinApiEvent.Error).toBe("error");
    expect(TwinApiEvent.AppSetting).toBe("app_setting");

    expect(TwinApiEvent.MessageAck).toBe("message_ack");
    expect(TwinApiEvent.VoiceAck).toBe("voice_ack");
    expect(TwinApiEvent.VoiceDuration).toBe("voice_duration");
    expect(TwinApiEvent.UiRequest).toBe("ui_request");
    expect(TwinApiEvent.UiDisplay).toBe("ui_display");
    expect(TwinApiEvent.UiResponse).toBe("ui_response");
    expect(TwinApiEvent.UiResponseAck).toBe("ui_response_ack");
    expect(TwinApiEvent.AnyOutgoingMessage).toBe("any_outgoing_message");
  });

  test("should have correct keys", () => {
    const eventKeys = Object.keys(TwinApiEvent);
    const expectedKeys = [
      "Connect",
      "Disconnect",
      "Error",
      "AppSetting",
      "MessageAck",
      "VoiceAck",
      "VoiceDuration",
      "UiRequest",
      "UiDisplay",
      "UiResponse",
      "UiResponseAck",
      "AnyOutgoingMessage",
    ];

    expect(eventKeys).toEqual(expectedKeys);
  });
});
