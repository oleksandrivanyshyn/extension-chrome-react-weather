import { setStoredCities } from '../utils/storage';

chrome.runtime.onInstalled.addListener(async () => {
  await setStoredCities([]);
});
