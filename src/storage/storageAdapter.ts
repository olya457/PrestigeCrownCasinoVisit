import {NativeModules, Platform, Settings} from 'react-native';

type StorageLike = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
};

const memoryStorage: Record<string, string> = {};

const memoryAdapter: StorageLike = {
  async getItem(key) {
    return memoryStorage[key] ?? null;
  },
  async setItem(key, value) {
    memoryStorage[key] = value;
  },
};

const settingsAdapter: StorageLike = {
  async getItem(key) {
    const value = Settings.get(key);
    return typeof value === 'string' ? value : null;
  },
  async setItem(key, value) {
    Settings.set({[key]: value});
  },
};

function hasNativeAsyncStorage() {
  return Boolean(
    NativeModules.RNCAsyncStorage ||
      NativeModules.RCTAsyncStorage ||
      NativeModules.AsyncSQLiteDBStorage ||
      NativeModules.AsyncLocalStorage,
  );
}

function createStorage(): StorageLike {
  if (hasNativeAsyncStorage()) {
    try {
      const asyncStorageModule = require('@react-native-async-storage/async-storage');
      return asyncStorageModule.default ?? asyncStorageModule;
    } catch {
      return Platform.OS === 'ios' ? settingsAdapter : memoryAdapter;
    }
  }

  return Platform.OS === 'ios' ? settingsAdapter : memoryAdapter;
}

export const persistentStorage = createStorage();
