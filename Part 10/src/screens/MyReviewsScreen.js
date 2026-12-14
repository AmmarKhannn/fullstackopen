import { FlatList, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ReviewItem from '../components/ReviewItem';
import ItemSeparator from '../components/ItemSeparator';
import { EmptyState, ErrorState, LoadingState } from '../components/StateView';
import useCurrentUser from '../hooks/useCurrentUser';
import useDeleteReview from '../hooks/useDeleteReview';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.mainBackground,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
    flexGrow: 1,
  },
});

const MyReviewsScreen = () => {
  const navigation = useNavigation();
  const { currentUser, loading, error, refetch } = useCurrentUser(true);
  const [deleteReview, { loading: deleting }] = useDeleteReview();

  if (loading && !currentUser) {
    return <LoadingState message="Loading your reviews..." />;
  }

  if (error && !currentUser) {
    return (
      <ErrorState
        title="Could not load reviews"
        message={error.message}
        onRetry={refetch}
      />
    );
  }

  if (!currentUser) {
    return (
      <EmptyState
        title="You are signed out"
        message="Sign in to view, visit, or delete your submitted repository reviews."
        actionLabel="Sign in"
        onAction={() => navigation.navigate('SignIn')}
      />
    );
  }

  const reviews = currentUser.reviews
    ? currentUser.reviews.edges.map((edge) => edge.node)
    : [];

  const handleViewRepository = (repositoryId) => {
    if (repositoryId) {
      navigation.navigate('Repository', { id: repositoryId });
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await deleteReview(reviewId);
      await refetch();
    } catch {
      // Handled gracefully by Apollo error state or retry
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            title="No reviews submitted yet"
            message="Create a review for a repository and it will appear here."
            actionLabel="Create a review"
            onAction={() => navigation.navigate('CreateReview')}
          />
        }
        renderItem={({ item }) => (
          <ReviewItem
            review={item}
            showRepositoryName
            deleting={deleting}
            onViewRepository={handleViewRepository}
            onDeleteReview={handleDeleteReview}
          />
        )}
      />
    </View>
  );
};

export default MyReviewsScreen;
