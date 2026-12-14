import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthStorage {
  constructor(namespace = 'auth') {
    this.namespace = namespace;
  }

  getKey() {
    return `${this.namespace}:accessToken`;
  }

  async getAccessToken() {
    const rawToken = await AsyncStorage.getItem(this.getKey());
    return rawToken ? JSON.parse(rawToken) : null;
  }

  async setAccessToken(accessToken) {
    await AsyncStorage.setItem(this.getKey(), JSON.stringify(accessToken));
  }

  async removeAccessToken() {
    await AsyncStorage.removeItem(this.getKey());
  }
}

export default AuthStorage;
