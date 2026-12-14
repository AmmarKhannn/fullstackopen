import { Alert, Platform, StyleSheet, View } from 'react-native';
import Text from './Text';
import Button from './Button';
import { formatDate } from '../utils/formatters';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.cardBackground,
    padding: theme.spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  ratingCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.lg,
  },
  body: {
    flex: 1,
  },
  author: {
    marginBottom: 2,
  },
  date: {
    marginBottom: theme.spacing.sm,
  },
  reviewText: {
    lineHeight: 20,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
  },
});

const ReviewItem = ({
  review,
  showRepositoryName = false,
  onViewRepository,
  onDeleteReview,
  deleting = false,
}) => {
  if (!review) {
    return null;
  }

  const title = showRepositoryName
    ? review.repository?.fullName || review.repositoryId
    : review.user?.username || 'Anonymous';

  const confirmDelete = () => {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.confirm) {
      if (window.confirm('Are you sure you want to delete this review?')) {
        onDeleteReview(review.id);
      }
      return;
    }

    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDeleteReview(review.id),
        },
      ]
    );
  };

  return (
    <View testID="reviewItem" style={styles.card}>
      <View style={styles.contentRow}>
        <View style={styles.ratingCircle}>
          <Text color="primary" fontWeight="bold" fontSize="subheading">
            {review.rating}
          </Text>
        </View>
        <View style={styles.body}>
          <Text fontWeight="bold" fontSize="subheading" style={styles.author}>
            {title}
          </Text>
          <Text color="textSecondary" fontSize="caption" style={styles.date}>
            {formatDate(review.createdAt)}
          </Text>
          {review.text ? (
            <Text style={styles.reviewText}>{review.text}</Text>
          ) : null}
        </View>
      </View>

      {onViewRepository || onDeleteReview ? (
        <View style={styles.actionsRow}>
          {onViewRepository ? (
            <Button
              label="View repository"
              onPress={() =>
                onViewRepository(review.repository?.id || review.repositoryId)
              }
              style={styles.actionButton}
            />
          ) : null}
          {onDeleteReview ? (
            <Button
              label="Delete review"
              variant="danger"
              loading={deleting}
              onPress={confirmDelete}
              style={styles.actionButton}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
};

export default ReviewItem;
