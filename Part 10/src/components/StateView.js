import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Text from './Text';
import Button from './Button';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.mainBackground,
  },
  title: {
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  message: {
    marginTop: theme.spacing.sm,
    textAlign: 'center',
    lineHeight: 20,
  },
  action: {
    marginTop: theme.spacing.lg,
    minWidth: 160,
  },
});

export const LoadingState = ({ message = 'Loading...' }) => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color={theme.colors.primary} />
    <Text color="textSecondary" style={styles.title}>
      {message}
    </Text>
  </View>
);

export const ErrorState = ({
  title = 'Something went wrong',
  message = 'Unable to load data from the server.',
  onRetry,
}) => (
  <View style={styles.container}>
    <Text fontSize="subheading" fontWeight="bold" color="error" style={styles.title}>
      {title}
    </Text>
    <Text color="textSecondary" style={styles.message}>
      {message}
    </Text>
    {onRetry ? (
      <Button
        label="Try again"
        onPress={onRetry}
        variant="secondary"
        style={styles.action}
      />
    ) : null}
  </View>
);

export const EmptyState = ({ title, message, actionLabel, onAction }) => (
  <View style={styles.container}>
    <Text fontSize="subheading" fontWeight="bold" style={styles.title}>
      {title}
    </Text>
    {message ? (
      <Text color="textSecondary" style={styles.message}>
        {message}
      </Text>
    ) : null}
    {actionLabel && onAction ? (
      <Button label={actionLabel} onPress={onAction} style={styles.action} />
    ) : null}
  </View>
);
