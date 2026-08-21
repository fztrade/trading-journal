/**
 * Configuration management
 * Handles environment-specific settings and Firebase config
 */

const getFirebaseConfig = () => {
  // Use environment variables or localStorage for config
  // DO NOT hardcode credentials in source
  
  if (typeof window !== 'undefined' && window.localStorage) {
    const stored = localStorage.getItem('fb_config');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.warn('Invalid Firebase config in storage');
      }
    }
  }

  // Return empty config if not configured
  return {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  };
};

const setFirebaseConfig = (config) => {
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('fb_config', JSON.stringify(config));
  }
};

const isFirebaseConfigured = () => {
  const config = getFirebaseConfig();
  return !!(config.apiKey && config.projectId);
};

export { getFirebaseConfig, setFirebaseConfig, isFirebaseConfigured };
