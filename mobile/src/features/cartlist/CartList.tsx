import React, { useEffect } from 'react';
import {Alert, View} from 'react-native';
import {YourCart} from '../../components';
import {YourList} from '../../components/YourList';
import {useSelector} from 'react-redux';
import {RootState} from '../../app/store';
import {StationaryType} from '@twin-shared';
import { useAppContext } from '../../providers';

export const CartList = () => {
  const {cart, list} = useSelector((state: RootState) => state.cartList);
  const { setStationaryIsOpen} = useAppContext();  

    useEffect(() => {
     if(cart.action !== 'show' || list.action !== 'show'){
      setStationaryIsOpen(null);
     }
  },[cart,list]);
  return (
    <View style={{zIndex: 1}}>
      {cart.action === 'show' && (
        <YourCart component={cart} type={StationaryType.CART} />
      )}
      {list.action === 'show' && (
        <YourList component={list} type={StationaryType.LIST} />
      )}
    </View>
  );
};
