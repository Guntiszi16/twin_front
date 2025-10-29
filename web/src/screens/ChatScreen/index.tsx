import React, { useContext, useEffect } from "react";
import { ImageBackground, ServerState } from "../../components";
import { ChatBox, MessageList, CartList } from "../../features";
import { SocketContext, ThemeContext } from "../../providers";
import { NotificationList } from "../../features/notification";
import { useSelector } from "react-redux";
import { RootState } from "../../app/store";
import { Animation } from "../../components/Animation";

export const ChatScreen = () => {
  const { theme } = useContext(ThemeContext);
  const { isOnline } = useContext(SocketContext);
  const animation = useSelector((state: RootState) => state.message.animation);

  const renderAnimationView = () => {
    if(!animation){
      return null;
    }
    return ( <Animation component={animation} />) 
  }
  return (
    <React.Fragment>
      <ImageBackground
        Children={
          <>
            <CartList />
            <NotificationList />
            <MessageList theme={theme} isOnline={isOnline} />
            <ServerState />
            <ChatBox />
            {renderAnimationView()} 
          </>
        }
      />
    </React.Fragment>
  );
};
