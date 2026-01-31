import AsyncStorage from '@react-native-async-storage/async-storage';

export class AsyncStorageService {
  /**
   * Save a value to AsyncStorage
   */
  static async set(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Error saving ${key} to AsyncStorage:`, error);
      throw error;
    }
  }

  /**
   * Get a value from AsyncStorage
   */
  static async get<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error getting ${key} from AsyncStorage:`, error);
      return null;
    }
  }

  /**
   * Remove a value from AsyncStorage
   */
  static async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing ${key} from AsyncStorage:`, error);
      throw error;
    }
  }

  /**
   * Clear all AsyncStorage
   */
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
      throw error;
    }
  }

  /**
   * Get multiple values from AsyncStorage
   */
  static async getMultiple(keys: string[]): Promise<Record<string, any>> {
    try {
      const values = await AsyncStorage.multiGet(keys);
      const result: Record<string, any> = {};

      values.forEach(([key, value]) => {
        result[key] = value != null ? JSON.parse(value) : null;
      });

      return result;
    } catch (error) {
      console.error('Error getting multiple values from AsyncStorage:', error);
      return {};
    }
  }

  /**
   * Set multiple values in AsyncStorage
   */
  static async setMultiple(keyValuePairs: [string, any][]): Promise<void> {
    try {
      const jsonPairs: [string, string][] = keyValuePairs.map(([key, value]) => [
        key,
        JSON.stringify(value),
      ]);
      await AsyncStorage.multiSet(jsonPairs);
    } catch (error) {
      console.error('Error setting multiple values in AsyncStorage:', error);
      throw error;
    }
  }
}
