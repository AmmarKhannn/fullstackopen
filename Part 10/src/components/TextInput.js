import { TextInput as NativeTextInput, StyleSheet } from 'react-native';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.inputBackground,
    fontSize: theme.fontSizes.subheading,
    fontFamily: theme.fonts.main,
    color: theme.colors.textPrimary,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  errorInput: {
    borderColor: theme.colors.error,
  },
});

const TextInput = ({ style, error, multiline, ...props }) => {
  const inputStyle = [
    styles.input,
    multiline && styles.multiline,
    error && styles.errorInput,
    style,
  ];

  return (
    <NativeTextInput
      style={inputStyle}
      placeholderTextColor={theme.colors.textMuted}
      multiline={multiline}
      {...props}
    />
  );
};

export default TextInput;
