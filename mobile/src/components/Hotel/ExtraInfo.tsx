import {SafeAreaView, View, FlatList} from 'react-native';
import {TruncateText} from '../../components/TruncateText';
import {useContext, useState} from 'react';
import React from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';
import {ThemeName} from '@twin-shared';

const Item = ({
  title,
  data,
  styles,
}: {
  title: string;
  data: any;
  styles: any;
}) => {
  const {fontScale} = useContext(ThemeContext);
  return (
    <View style={{width: 120 + (120 * (fontScale - 1))}}>
      <TruncateText style={styles.subject} text={title} />
      <View style={{padding: 3}}>
        {data.map((feature: string, index: number) => {
          return (
            <TruncateText
              key={index}
              style={{...styles.info}}
              text={`✓ ${feature}`}
            />
          );
        })}
      </View>
    </View>
  );
};

export const ExtraInfo = ({info}: {info: any}) => {
  if (!info) return <></>;
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  const cntColumns = 2;
  const keys = Object.keys(info);
  const formatKeys = (data: string[], numColumns: number) => {
    const numberOfFullRows = Math.floor(data.length / numColumns);
    let numberOfElementsLastRow = data.length - numberOfFullRows * numColumns;
    while (
      numberOfElementsLastRow !== numColumns &&
      numberOfElementsLastRow !== 0
    ) {
      data.push(keys[numberOfElementsLastRow]);
      numberOfElementsLastRow++;
    }
    return data;
  };
  const [listHeight, setListHeight] = useState(0);

  return (
    <SafeAreaView
      style={styles.safeView}>
      <FlatList
        data={formatKeys(keys, cntColumns)}
        renderItem={({item}) => (
          <Item title={item} data={info[item]} styles={styles} />
        )}
        keyExtractor={item => item}
        numColumns={cntColumns}
        style={{flexGrow: 0}}
      />
    </SafeAreaView>
  );
};
