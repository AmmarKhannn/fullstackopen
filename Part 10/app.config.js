require('dotenv/config');

const DEFAULT_APOLLO_URI =
  'https://rate-repository-api-2.ext.ocp-prod-0.k8s.it.helsinki.fi/graphql';

module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    env: process.env.ENV || 'development',
    apolloUri:
      process.env.EXPO_PUBLIC_APOLLO_URI ||
      process.env.APOLLO_URI ||
      DEFAULT_APOLLO_URI,
  },
});
