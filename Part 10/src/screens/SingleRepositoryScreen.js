import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import RepositoryItem from '../components/RepositoryItem';
import ReviewItem from '../components/ReviewItem';
import ItemSeparator from '../components/ItemSeparator';
import Text from '../components/Text';
import { EmptyState, ErrorState, LoadingState } from '../components/StateView';
import useRepository from '../hooks/useRepository';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.mainBackground,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  sectionHeader: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.sm,
  },
  footerLoader: {
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
  },
});

const SingleRepositoryScreen = () => {
  const route = useRoute();
  const repositoryId = route.params?.id;

  const { repository, loading, error, fetchMore, refetch } = useRepository({
    id: repositoryId,
    first: 5,
  });

  if (loading && !repository) {
    return <LoadingState message="Loading repository details..." />;
  }

  if (error && !repository) {
    return (
      <ErrorState
        title="Could not load repository"
        message={error.message}
        onRetry={refetch}
      />
    );
  }

  if (!repository) {
    return (
      <EmptyState
        title="Repository not found"
        message="The requested repository could not be located."
      />
    );
  }

  const reviews = repository.reviews
    ? repository.reviews.edges.map((edge) => edge.node)
    : [];

  return (
    <View style={styles.container}>
      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        contentContainerStyle={styles.listContent}
        onEndReached={fetchMore}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={
          <View>
            <RepositoryItem repository={repository} showGitHubButton />
            <View style={styles.sectionHeader}>
              <Text fontWeight="bold" fontSize="subheading">
                Reviews ({repository.reviews?.totalCount ?? reviews.length})
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="No reviews yet"
            message="Be the first developer to submit a review for this repository."
          />
        }
        ListFooterComponent={
          loading && reviews.length > 0 ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator size="small" color={theme.colors.primary} />
            </View>
          ) : null
        }
        renderItem={({ item }) => <ReviewItem review={item} />}
      />
    </View>
  );
};

export default SingleRepositoryScreen;
