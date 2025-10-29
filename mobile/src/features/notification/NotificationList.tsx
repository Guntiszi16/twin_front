import React from 'react';
import { Notification } from '../../components';
import { BellFilledSvg } from '../../assets/svg';
import { AppDispatch, useAppDispatch } from '../../app/store';
import { useSocketContext } from '../../providers';

export const NotificationList = () => {
  const { sendNotificationCallback } = useSocketContext();

  const actionClickHandler = (data: any) => {
    // TODO: ->
    // API Call https://dev.scheduler.twin4ever.com to schedule a task

    if (data.action.type === 'open_in_chat') {
      sendNotificationCallback(data.action.action_callback)
    }
  }

  const iconColor = 'rgb(209 213 219)';

  const icon = (
    <BellFilledSvg fill={iconColor} width="40px" height={'40px'} />
  );
  return (
    <Notification
      icon={icon}
      iconViewStyle={{}}
      onActionClick={(data) =>
        actionClickHandler(data)
      }
    />
  );
};
