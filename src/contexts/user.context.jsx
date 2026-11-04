import { createContext, useState, useEffect } from 'react';
import {
  onAuthStateChangedListener,
  signOutUser,
} from '../utils/auth/auth.utils';

export const UserContext = createContext({
  currentUser: null,
  setCurrentUser: () => null,
  signOutUser: () => null,
});

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((user) => {
      setCurrentUser(user);
    });

    return unsubscribe;
  }, []);

  const value = { currentUser, setCurrentUser, signOutUser };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

