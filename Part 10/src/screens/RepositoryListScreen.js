import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useDebounce } from 'use-debounce';
import { useNavigation } from '@react-navigation/native';
import RepositoryItem from '../components/RepositoryItem';
import RepositoryListHeader from '../components/RepositoryListHeader';
import ItemSeparator from '../components/ItemSeparator';
import { EmptyState, ErrorState, LoadingState } from '../components/StateView';
import useRepositories from '../hooks/useRepositories';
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
  footerLoader: {
    paddingVertical: theme.spacing.lg,
    alignItems: 'center',
  },
});

const ORDER_VARIABLES = {
  latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highestRated: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowestRated: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

export class RepositoryListContainer extends React.Component {
  renderHeader = () => {
    const {
      searchKeyword,
      onSearchChange,
      selectedOrder,
      onOrderChange,
      showHeader = true,
    } = this.props;

    if (!showHeader) {
      return null;
    }

    return (
      <RepositoryListHeader
        searchKeyword={searchKeyword}
        onSearchChange={onSearchChange}
        selectedOrder={selectedOrder}
        onOrderChange={onOrderChange}
      />
    );
  };

  render() {
    const {
      repositories,
      onEndReach,
      onSelectRepository,
      loading = false,
      error = null,
      onRetry,
    } = this.props;

    const repositoryNodes = repositories
      ? repositories.edges.map((edge) => edge.node)
      : [];

    const renderFooter = () => {
      if (loading && repositoryNodes.length > 0) {
        return (
          <View style={styles.footerLoader}>
            <ActivityIndicator size="small" color={theme.colors.primary} />
          </View>
        );
      }
      return null;
    };

    const renderEmpty = () => {
      if (loading) {
        return <LoadingState message="Loading repositories..." />;
      }
      if (error) {
        return (
          <ErrorState
            title="Could not load repositories"
            message={error.message}
            onRetry={onRetry}
          />
        );
      }
      return (
        <EmptyState
          title="No repositories found"
          message="Try adjusting your search keyword or sort selection."
        />
      );
    };

    return (
      <FlatList
        data={repositoryNodes}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={this.renderHeader()}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={renderFooter}
        onEndReached={onEndReach}
        onEndReachedThreshold={0.5}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => onSelectRepository && onSelectRepository(item.id)}
          >
            <RepositoryItem repository={item} />
          </Pressable>
        )}
      />
    );
  }
}

const RepositoryListScreen = () => {
  const navigation = useNavigation();
  const [selectedOrder, setSelectedOrder] = useState('latest');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedKeyword] = useDebounce(searchKeyword, 500);

  const queryVariables = useMemo(() => {
    const sort = ORDER_VARIABLES[selectedOrder] || ORDER_VARIABLES.latest;
    return {
      ...sort,
      searchKeyword: debouncedKeyword.trim() || undefined,
      first: 8,
    };
  }, [selectedOrder, debouncedKeyword]);

  const { repositories, loading, error, fetchMore, refetch } =
    useRepositories(queryVariables);

  const handleSelectRepository = (id) => {
    navigation.navigate('Repository', { id });
  };

  return (
    <View style={styles.container}>
      <RepositoryListContainer
        repositories={repositories}
        loading={loading}
        error={error}
        onRetry={refetch}
        onEndReach={fetchMore}
        onSelectRepository={handleSelectRepository}
        searchKeyword={searchKeyword}
        onSearchChange={setSearchKeyword}
        selectedOrder={selectedOrder}
        onOrderChange={setSelectedOrder}
      />
    </View>
  );
};

export default RepositoryListScreen;
