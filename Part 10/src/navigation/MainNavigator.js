import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  NavigationContainer,
  useNavigationContainerRef,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppBar from '../components/AppBar';
import RepositoryListScreen from '../screens/RepositoryListScreen';
import SingleRepositoryScreen from '../screens/SingleRepositoryScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import CreateReviewScreen from '../screens/CreateReviewScreen';
import MyReviewsScreen from '../screens/MyReviewsScreen';
import theme from '../theme/theme';

const Stack = createNativeStackNavigator();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.mainBackground,
  },
});

const MainNavigator = () => {
  const navigationRef = useNavigationContainerRef();
  const routeNameRef = useRef('Repositories');
  const [currentRouteName, setCurrentRouteName] = useState('Repositories');

  const handleNavigate = (screenName, params) => {
    if (navigationRef.isReady()) {
      navigationRef.navigate(screenName, params);
    }
  };

  return (
    <View style={styles.container}>
      <AppBar
        currentRouteName={currentRouteName}
        onNavigate={handleNavigate}
      />
      <NavigationContainer
        ref={navigationRef}
        onReady={() => {
          const initialRoute = navigationRef.getCurrentRoute()?.name || 'Repositories';
          routeNameRef.current = initialRoute;
          setCurrentRouteName(initialRoute);
        }}
        onStateChange={() => {
          const nextRoute = navigationRef.getCurrentRoute()?.name;
          if (nextRoute && routeNameRef.current !== nextRoute) {
            routeNameRef.current = nextRoute;
            setCurrentRouteName(nextRoute);
          }
        }}
      >
        <Stack.Navigator
          initialRouteName="Repositories"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: theme.colors.mainBackground },
          }}
        >
          <Stack.Screen name="Repositories" component={RepositoryListScreen} />
          <Stack.Screen name="Repository" component={SingleRepositoryScreen} />
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="CreateReview" component={CreateReviewScreen} />
          <Stack.Screen name="MyReviews" component={MyReviewsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
};

export default MainNavigator;
