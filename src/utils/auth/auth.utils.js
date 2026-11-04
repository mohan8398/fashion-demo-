// Demo Authentication Utility for Client Presentations
// Eliminates Firebase dependency while preserving full interactive sign-in / sign-up behavior.

const CURRENT_USER_KEY = 'crwn_demo_current_user';
const USERS_KEY = 'crwn_demo_users';

const listeners = new Set();

const notifyListeners = (user) => {
  listeners.forEach((listener) => {
    try {
      listener(user);
    } catch (err) {
      console.error(err);
    }
  });
};

export const getStoredUser = () => {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

export const setStoredUser = (user) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
  notifyListeners(user);
  return user;
};

export const signInWithGooglePopup = async () => {
  const googleUser = {
    id: 'demo-google-user',
    displayName: 'Demo Google User',
    email: 'client.demo@gmail.com',
  };
  return setStoredUser(googleUser);
};

export const signInAuthUserWithEmailAndPassword = async (email, password) => {
  if (!email || !password) throw new Error('Email and password required');

  const registered = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const match = registered.find((u) => u.email.toLowerCase() === email.toLowerCase());

  const user = match || {
    id: 'demo-user-' + Date.now(),
    displayName: email.split('@')[0],
    email: email,
  };

  return setStoredUser(user);
};

export const createAuthUserWithEmailAndPassword = async (email, password) => {
  if (!email || !password) throw new Error('Email and password required');

  const registered = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const exists = registered.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (exists) {
    const error = new Error('Cannot create user, email already in use');
    error.code = 'auth/email-already-in-use';
    throw error;
  }

  const newUser = {
    id: 'demo-user-' + Date.now(),
    displayName: email.split('@')[0],
    email: email,
  };

  registered.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(registered));

  setStoredUser(newUser);
  return { user: newUser };
};

export const createUserDocumentFromAuth = async (userAuth, additionalInformation = {}) => {
  if (!userAuth) return null;
  const user = {
    ...userAuth,
    ...additionalInformation,
  };
  return setStoredUser(user);
};

export const signOutUser = async () => {
  return setStoredUser(null);
};

export const onAuthStateChangedListener = (callback) => {
  listeners.add(callback);
  callback(getStoredUser());
  return () => {
    listeners.delete(callback);
  };
};

