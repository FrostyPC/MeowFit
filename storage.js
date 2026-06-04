import AsyncStorage from "@react-native-async-storage/async-storage";

const isWeb = typeof window !== "undefined";

export const storage = {
  async getItem(key) {
    if (isWeb) {
      return localStorage.getItem(key);
    }
    return AsyncStorage.getItem(key);
  },

  async setItem(key, value) {
    if (isWeb) {
      return localStorage.setItem(key, value);
    }
    return AsyncStorage.setItem(key, value);
  },

  async removeItem(key) {
    if (isWeb) {
      return localStorage.removeItem(key);
    }
    return AsyncStorage.removeItem(key);
  },
};