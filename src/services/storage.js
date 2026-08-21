/**
 * Local Storage Service
 * Handles namespaced localStorage with user isolation
 */

let journalId = '';
let syncMode = 'local'; // 'local' or 'firebase'

const setJournalId = (id) => {
  journalId = id;
};

const setSyncMode = (mode) => {
  syncMode = mode;
  if (typeof window !== 'undefined') {
    localStorage.setItem('tl_mode', mode);
  }
};

const getSyncMode = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('tl_mode') || 'local';
  }
  return 'local';
};

/**
 * Generate namespaced key for per-user isolation
 * In Firebase mode: 'tl_trades_userid123'
 * In Local mode: 'tl_trades'
 */
const dataKey = (name) => {
  if (syncMode === 'firebase' && journalId) {
    return `tl_${name}_${journalId}`;
  }
  return `tl_${name}`;
};

const save = (key, value) => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.setItem(dataKey(key), JSON.stringify(value));
      return true;
    }
  } catch (e) {
    console.error('Storage quota exceeded or not available:', e);
  }
  return false;
};

const load = (key, defaultValue = null) => {
  try {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(dataKey(key));
      return data ? JSON.parse(data) : defaultValue;
    }
  } catch (e) {
    console.error('Storage read error:', e);
  }
  return defaultValue;
};

const remove = (key) => {
  try {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(dataKey(key));
      return true;
    }
  } catch (e) {
    console.error('Storage remove error:', e);
  }
  return false;
};

const clear = () => {
  try {
    if (typeof window !== 'undefined') {
      const prefix = dataKey('');
      const keysToRemove = [];
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith(prefix)) {
          keysToRemove.push(key);
        }
      }
      
      keysToRemove.forEach(key => localStorage.removeItem(key));
      return true;
    }
  } catch (e) {
    console.error('Storage clear error:', e);
  }
  return false;
};

export {
  save,
  load,
  remove,
  clear,
  setJournalId,
  setSyncMode,
  getSyncMode,
  dataKey
};
