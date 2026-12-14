import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import Text from './Text';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.md,
    paddingVertical: 14,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  dangerButton: {
    backgroundColor: theme.colors.error,
  },
  secondaryButton: {
    backgroundColor: theme.colors.cardBackground,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.6,
  },
});

const Button = ({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  testID,
}) => {
  const isSecondary = variant === 'secondary';
  const isDanger = variant === 'danger';

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        isDanger && styles.dangerButton,
        isSecondary && styles.secondaryButton,
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={isSecondary ? theme.colors.textPrimary : theme.colors.textOnDark}
        />
      ) : null}
      <Text
        fontWeight="bold"
        fontSize="subheading"
        color={isSecondary ? undefined : 'onDark'}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default Button;
