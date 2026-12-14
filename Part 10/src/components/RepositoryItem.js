import { Image, StyleSheet, View } from 'react-native';
import * as Linking from 'expo-linking';
import Text from './Text';
import Button from './Button';
import { formatCount } from '../utils/formatters';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.cardBackground,
    padding: theme.spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.borderLight,
    marginRight: theme.spacing.lg,
  },
  headerInfo: {
    flex: 1,
    alignItems: 'flex-start',
  },
  fullName: {
    marginBottom: theme.spacing.xs,
  },
  description: {
    marginBottom: theme.spacing.sm,
    lineHeight: 20,
  },
  languageBadge: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.sm,
    alignSelf: 'flex-start',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  statItem: {
    alignItems: 'center',
    minWidth: 64,
  },
  statValue: {
    marginBottom: 2,
  },
  githubButton: {
    marginTop: theme.spacing.lg,
  },
});

const StatItem = ({ label, value }) => (
  <View style={styles.statItem}>
    <Text fontWeight="bold" fontSize="subheading" style={styles.statValue}>
      {value}
    </Text>
    <Text color="textSecondary" fontSize="caption">
      {label}
    </Text>
  </View>
);

const RepositoryItem = ({ repository, showGitHubButton = false }) => {
  if (!repository) {
    return null;
  }

  const handleOpenGitHub = () => {
    if (repository.url) {
      Linking.openURL(repository.url);
    }
  };

  return (
    <View testID="repositoryItem" style={styles.card}>
      <View style={styles.headerRow}>
        <Image
          style={styles.avatar}
          source={{ uri: repository.ownerAvatarUrl }}
          accessibilityLabel={`${repository.fullName} owner avatar`}
        />
        <View style={styles.headerInfo}>
          <Text fontWeight="bold" fontSize="subheading" style={styles.fullName}>
            {repository.fullName}
          </Text>
          {repository.description ? (
            <Text color="textSecondary" style={styles.description}>
              {repository.description}
            </Text>
          ) : null}
          {repository.language ? (
            <View style={styles.languageBadge}>
              <Text color="onDark" fontSize="caption" fontWeight="semibold">
                {repository.language}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      <View style={styles.statsRow}>
        <StatItem label="Stars" value={formatCount(repository.stargazersCount)} />
        <StatItem label="Forks" value={formatCount(repository.forksCount)} />
        <StatItem label="Reviews" value={formatCount(repository.reviewCount)} />
        <StatItem label="Rating" value={String(repository.ratingAverage ?? 0)} />
      </View>

      {showGitHubButton && repository.url ? (
        <Button
          label="Open in GitHub"
          onPress={handleOpenGitHub}
          style={styles.githubButton}
        />
      ) : null}
    </View>
  );
};

export default RepositoryItem;
