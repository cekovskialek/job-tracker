import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { styles } from './styles';

type Props = TextInputProps & {
  label?: string;
  error?: string;
};

export default function AppInput({ label, error, style, ...props }: Props) {
  return (
    <View style={styles.wrapper}>
      {!!label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        {...props}
        style={[styles.input, style]}
        placeholderTextColor="#667085"
      />

      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}
