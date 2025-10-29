import {Flex} from '@ant-design/react-native';
import React, {ReactNode, useContext} from 'react';
import useStyles from './styleSheet';
import {ThemeContext} from '../../providers';

interface WithExtraProps {
  extra: any;
  children: ReactNode;
  onClick: () => void;
}

export const WithExtra = (props: WithExtraProps) => {
  const {extra, children, onClick} = props;
  const {theme} = useContext(ThemeContext);
  const styles = useStyles(theme);
  return (
    <Flex>
      <Flex.Item style={styles.flex}>{children}</Flex.Item>
      {extra && (
        <Flex.Item style={styles.flexItem} onPress={onClick}>
          {extra}
        </Flex.Item>
      )}
    </Flex>
  );
};
