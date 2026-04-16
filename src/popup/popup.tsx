import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import './popup.css';
import WeatherCard from '../components/WeatherCard';
import { InputBase, IconButton, Paper, Box, Grid } from '@material-ui/core';
import {
  Add as AddIcon,
  PictureInPicture as PictureInPictureIcon,
} from '@material-ui/icons';
import { Messages } from '../utils/messages';

import {
  setStoredCities,
  getStoredCities,
  LocalStorageOptions,
  getStoredOptions,
  setStoredOptions,
} from '../utils/storage';

const App: React.FC<{}> = () => {
  const [cities, setCities] = React.useState<string[]>([]);
  const [cityInput, setCityInput] = React.useState<string>('');
  const [options, setOptions] = React.useState<LocalStorageOptions | null>(
    null,
  );
  useEffect(() => {
    getStoredCities().then((cities) => setCities(cities));
    getStoredOptions().then((options) => setOptions(options));
  }, []);

  const handleCityButtonClick = () => {
    if (cityInput === '') {
      return;
    }
    const updatedCities = [...cities, cityInput];
    setStoredCities(updatedCities).then(() => {
      setCities(updatedCities);
      setCityInput('');
    });
  };
  const handleCityDeleteButtonClick = (index: number) => {
    const updatedCities = cities.filter((_, i) => i !== index);
    setStoredCities(updatedCities).then(() => setCities(updatedCities));
  };

  const handleTempScaleButtonClick = () => {
    const updatedOptions: LocalStorageOptions = {
      ...options,
      tempScale: options.tempScale === 'metric' ? 'imperial' : 'metric',
    };
    setStoredOptions(updatedOptions).then(() => setOptions(updatedOptions));
  };
  const handleOverlayButtonClick = () => {
    chrome.tabs.query({ active: true }, (tabs) => {
      if (tabs.length > 0)
        chrome.tabs.sendMessage(tabs[0].id, Messages.TOGGLE_OVERLAY);
    });
  };
  if (!options) {
    return null;
  }
  return (
    <Box mx="8px" my="16px">
      <Grid container justify="space-evenly">
        <Grid>
          <Paper>
            <Box px="15px" py="5px">
              <InputBase
                placeholder="Add a city name"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
              />
              <IconButton onClick={handleCityButtonClick}>
                <AddIcon />
              </IconButton>
            </Box>
          </Paper>
        </Grid>
        <Grid>
          <Paper>
            <Box py="4px">
              <IconButton onClick={handleTempScaleButtonClick}>
                {options.tempScale === 'metric' ? '\u2103' : '\u2109'}
              </IconButton>
            </Box>
          </Paper>
        </Grid>
        <Grid item>
          <Paper>
            <Box py="4px">
              <IconButton onClick={handleOverlayButtonClick}>
                <PictureInPictureIcon />
              </IconButton>
            </Box>
          </Paper>
        </Grid>
      </Grid>
      {options.homeCity && (
        <WeatherCard city={options.homeCity} tempScale={options.tempScale} />
      )}
      {cities.map((city, index) => (
        <WeatherCard
          key={index}
          city={city}
          tempScale={options.tempScale}
          onDelete={() => handleCityDeleteButtonClick(index)}
        />
      ))}
      <Box height="16px" />
    </Box>
  );
};

const root = document.createElement('div');
document.body.appendChild(root);
ReactDOM.render(<App />, root);
