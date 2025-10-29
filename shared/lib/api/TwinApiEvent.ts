export enum TwinApiEvent {
    Connect = "connect",
    Disconnect = "disconnect",
    Error = 'error',
    AppSettings = "app_settings",
    UserSettings = "user_setings",

    MessageAck = "message_ack",
    VoiceAck = "voice_ack",
    StreamVoiceAck = "stream_voice_ack",
    VoiceDuration = "voice_duration",
    UiRequest = "ui_request",
    UiDisplay = "ui_display",
    UiResponse = "ui_response",
    UiResponseAck = "ui_response_ack",
    AnyOutgoingMessage = "any_outgoing_message",

    Notification = "notification"
}
