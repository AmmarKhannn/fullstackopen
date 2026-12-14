import { Text as NativeText, StyleSheet } from 'react-native';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  text: {
    color: theme.colors.textPrimary,
    fontSize: theme.fontSizes.body,
    fontFamily: theme.fonts.main,
    fontWeight: theme.fontWeights.normal,
  },
  colorTextSecondary: {
    color: theme.colors.textSecondary,
  },
  colorTextMuted: {
    color: theme.colors.textMuted,
  },
  colorPrimary: {
    color: theme.colors.primary,
  },
  colorError: {
    color: theme.colors.error,
  },
  colorOnDark: {
    color: theme.colors.textOnDark,
  },
  fontSizeSubheading: {
    fontSize: theme.fontSizes.subheading,
  },
  fontSizeHeading: {
    fontSize: theme.fontSizes.heading,
  },
  fontSizeCaption: {
    fontSize: theme.fontSizes.caption,
  },
  fontWeightMedium: {
    fontWeight: theme.fontWeights.medium,
  },
  fontWeightSemibold: {
    fontWeight: theme.fontWeights.semibold,
  },
  fontWeightBold: {
    fontWeight: theme.fontWeights.bold,
  },
});

const Text = ({ color, fontSize, fontWeight, style, ...props }) => {
  const textStyle = [
    styles.text,
    color === 'textSecondary' && styles.colorTextSecondary,
    color === 'textMuted' && styles.colorTextMuted,
    color === 'primary' && styles.colorPrimary,
    color === 'error' && styles.colorError,
    color === 'onDark' && styles.colorOnDark,
    fontSize === 'subheading' && styles.fontSizeSubheading,
    fontSize === 'heading' && styles.fontSizeHeading,
    fontSize === 'caption' && styles.fontSizeCaption,
    fontWeight === 'medium' && styles.fontWeightMedium,
    fontWeight === 'semibold' && styles.fontWeightSemibold,
    fontWeight === 'bold' && styles.fontWeightBold,
    style,
  ];

  return <NativeText style={textStyle} {...props} />;
};

export default Text;
