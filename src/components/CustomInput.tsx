import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import { THEME } from '../styles/Theme';

interface Props extends TextInputProps {
  iconName: keyof typeof Ionicons.glyphMap;
}

export const CustomInput = ({ iconName, ...rest }: Props) => (
  <View style={styles.container}>
    <Ionicons name={iconName} size={20} color={THEME.colors.primary} style={styles.icon} />
    <TextInput 
      placeholderTextColor={THEME.colors.placeholder}
      style={styles.input} 
      {...rest} 
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.white,
    height: 42,
    borderRadius: 80,
    marginBottom: 14,
    paddingHorizontal: 16,
    elevation: 2,
  },
  icon: { marginRight: 10 },
  input: {
    flex: 1,
    fontFamily: THEME.fonts.medium,
    fontSize: 15,
    color: THEME.colors.primary,
  },
});