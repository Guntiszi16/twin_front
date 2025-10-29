import React, { useContext, useState } from 'react';
import { Image, ImageSourcePropType, View } from 'react-native';
import { ThemeContext } from '../../providers';
import useStyles from './styleSheet';
 
interface SafeImageProps {
  uri: string;
  fallbackSource?: ImageSourcePropType;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  uri,
  fallbackSource = require('../../assets/images/default_file.png'), // default fallback
}) => {
  const [loadFailed, setLoadFailed] = useState(false);
  const { theme } = useContext(ThemeContext);

  const styles = useStyles(theme);

  const renderFailView = () => {
    return (<View
      style={styles.failFileContainer}
    >
      <Image
        source={fallbackSource}
        style={styles.fileImgFail}
        resizeMode="contain"
      />
    </View>)
  }

  return (<View>
    {loadFailed ? renderFailView() : <Image
      source={loadFailed ? fallbackSource : { uri }}
      style={loadFailed ? styles.fileImgFail : styles.fileImg}
      onError={() => {
        setLoadFailed(true)
      }
      }
      resizeMode="cover"
    />}
  </View>

  );
};
