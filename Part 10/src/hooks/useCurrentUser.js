import { useQuery } from '@apollo/client';
import { ME } from '../graphql/queries';

const useCurrentUser = (includeReviews = false) => {
  const { data, loading, error, refetch } = useQuery(ME, {
    variables: { includeReviews },
    fetchPolicy: 'cache-and-network',
  });

  return {
    currentUser: data?.me || null,
    loading,
    error,
    refetch,
  };
};

export default useCurrentUser;
