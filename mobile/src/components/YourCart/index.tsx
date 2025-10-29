import {ShoppingCartSvg} from '../../assets/svg';
import React, {useContext} from 'react';
import {Stationary} from '../Stationary';
import {StationaryType} from '@twin-shared';
import {ThemeContext} from '../../providers';

export const YourCart = ({
  component,
  type,
}: {
  component: any;
  type: StationaryType;
}) => {
  const iconColor = 'white';
  const {theme} = useContext(ThemeContext);
  if (!component || Object.keys(component).length == 0) return <></>;

  const icon = (
    <ShoppingCartSvg fill={iconColor} width="40px" height={'40px'} />
  );
  return (
    <Stationary
      component={component}
      icon={icon}
      iconViewStyle={{backgroundColor: theme.colors.primary}}
      type={type}
    />
  );
};
