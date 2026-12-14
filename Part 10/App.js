import { ApolloProvider } from '@apollo/client';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainNavigator from './src/navigation/MainNavigator';
import AuthStorageContext from './src/context/AuthStorageContext';
import AuthStorage from './src/utils/authStorage';
import createApolloClient from './src/utils/apolloClient';

const authStorage = new AuthStorage();
const apolloClient = createApolloClient(authStorage);

const App = () => {
  return (
    <SafeAreaProvider>
      <ApolloProvider client={apolloClient}>
        <AuthStorageContext.Provider value={authStorage}>
          <MainNavigator />
        </AuthStorageContext.Provider>
      </ApolloProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
};

export default App;
