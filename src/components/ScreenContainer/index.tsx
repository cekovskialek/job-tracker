import React from 'react';
import { View, ViewProps } from 'react-native';
import { styles } from './styles';

type Props = ViewProps & {
  children: React.ReactNode;
};

export default function ScreenContainer({ children, style, ...props }: Props) {
  return (
    <View {...props} style={[styles.container, style]}>
      <View style={styles.content}>{children}</View>
    </View>
  );
}
