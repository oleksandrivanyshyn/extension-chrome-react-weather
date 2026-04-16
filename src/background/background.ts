import { setStoredCities, setStoredOptions } from '../utils/storage';

chrome.runtime.onInstalled.addListener(async () => {
  await setStoredCities([]);
  await setStoredOptions({
    tempScale: 'metric',
    homeCity: '',
    hasAutoOverlay: false,
  });
});
