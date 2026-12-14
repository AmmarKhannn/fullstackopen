import { useContext } from 'react';
import AuthStorageContext from '../context/AuthStorageContext';

const useAuthStorage = () => {
  const authStorage = useContext(AuthStorageContext);
  if (!authStorage) {
    throw new Error('useAuthStorage must be used within AuthStorageContext.Provider');
  }
  return authStorage;
};

export default useAuthStorage;
