import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppBarTab from './AppBarTab';
import useCurrentUser from '../hooks/useCurrentUser';
import useSignOut from '../hooks/useSignOut';
import theme from '../theme/theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.appBarBackground,
    borderBottomWidth: 1,
    borderBottomColor: '#1B1F24',
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

const AppBar = ({ currentRouteName, onNavigate }) => {
  const insets = useSafeAreaInsets();
  const { currentUser } = useCurrentUser(false);
  const signOut = useSignOut();

  const handleSignOut = async () => {
    await signOut();
    onNavigate('Repositories');
  };

  return (
    <View style={[styles.container, { paddingTop: Math.max(insets.top, theme.spacing.sm) }]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <AppBarTab
          label="Repositories"
          active={currentRouteName === 'Repositories'}
          onPress={() => onNavigate('Repositories')}
        />
        {currentUser ? (
          <>
            <AppBarTab
              label="Create a review"
              active={currentRouteName === 'CreateReview'}
              onPress={() => onNavigate('CreateReview')}
            />
            <AppBarTab
              label="My reviews"
              active={currentRouteName === 'MyReviews'}
              onPress={() => onNavigate('MyReviews')}
            />
            <AppBarTab label="Sign out" onPress={handleSignOut} />
          </>
        ) : (
          <>
            <AppBarTab
              label="Sign in"
              active={currentRouteName === 'SignIn'}
              onPress={() => onNavigate('SignIn')}
            />
            <AppBarTab
              label="Sign up"
              active={currentRouteName === 'SignUp'}
              onPress={() => onNavigate('SignUp')}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
