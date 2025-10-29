import {ComponentTypes} from '@twin-shared';
import {Button, View} from '@ant-design/react-native';
import React, {useContext, useState} from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';
import { AppText } from '../AppText';

export const ListView = ({
  component,
  render,
  ...props
}: {
  component: any;
  render: (c: any) => any;
}) => {
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const children = component?.children;
  const swapcolor = component?.swapcolor;

  if (!children) return <></>;
  if (component.comp_type !== ComponentTypes.List) return <></>;

  const { batch_size: batchSize } = component;
  const data = children || [];
  const [visibleCount, setVisibleCount] = useState(batchSize);

  const visibleData =  batchSize && batchSize>1 ?  data.slice(0, visibleCount) : data

  const canShowMore = visibleCount < data.length;
  const canShowLess = visibleCount > batchSize;

  const handleShowMore = () => {
    setVisibleCount(prevCount => Math.min(prevCount + batchSize, data.length));
  };

  const handleShowLess = () => {
    setVisibleCount(prevCount => Math.max(prevCount - batchSize, batchSize));
  };

  const renderButtons = () => (
    <View style={{flexDirection: 'row', marginVertical: 5}}>
      <Button
        disabled={!canShowMore}
        onPress={handleShowMore}
        testID="Show More"
        style={{...styles.btnShowMore, opacity: canShowMore ? 1 : 0.5}}>
        <AppText style={{fontSize: 14, color: canShowMore ? 'black' : 'gray'}}>
          Show More
        </AppText>
      </Button>
      <Button
        disabled={!canShowLess}
        onPress={handleShowLess}
        testID="Show Less"
        style={{...styles.btnShowLess, opacity: canShowLess ? 1 : 0.5}}>
        <AppText style={{fontSize: 14, color: canShowLess ? 'black' : 'gray'}}>
          Show Less
        </AppText>
      </Button>
    </View>
  );

  return (<View>
    <View>
        {visibleData.map((child: any, index: number) => {
        let background = styles.transparent;
        if (swapcolor) background = index % 2 == 0 ? styles.odd : styles.even;
        return (
          <View key={index} style={[background, {paddingVertical: 4}]}>
            {render(child)}
          </View>
        );
      })} 
    </View>
     {batchSize && batchSize > 1 && data.length > batchSize  ?  renderButtons() : <View />} 
    </View>
  );
};
