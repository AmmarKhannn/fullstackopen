import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { relayStylePagination } from '@apollo/client/utilities';
import Constants from 'expo-constants';

const DEFAULT_APOLLO_URI =
  'https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql';

export const getApolloUri = () => {
  return (
    process.env.EXPO_PUBLIC_APOLLO_URI ||
    Constants.expoConfig?.extra?.apolloUri ||
    DEFAULT_APOLLO_URI
  );
};

const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        repositories: relayStylePagination(),
      },
    },
    Repository: {
      fields: {
        reviews: relayStylePagination(),
      },
    },
  },
});

const createApolloClient = (authStorage) => {
  const httpLink = createHttpLink({
    uri: getApolloUri(),
  });

  const authLink = setContext(async (_, { headers }) => {
    try {
      const accessToken = authStorage ? await authStorage.getAccessToken() : null;
      return {
        headers: {
          ...headers,
          authorization: accessToken ? `Bearer ${accessToken}` : '',
        },
      };
    } catch {
      return { headers };
    }
  });

  return new ApolloClient({
    link: authLink.concat(httpLink),
    cache,
  });
};

export default createApolloClient;
