import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import './popup.css';
import WeatherCard from './WeatherCard';
import { InputBase, IconButton, Paper, Box } from '@material-ui/core';
import { Add as AddIcon } from '@material-ui/icons';
import { Grid } from '@mui/material';
import { setStoredCities, getStoredCities } from '../utils/storage';

const App: React.FC<{}> = () => {
  const [cities, setCities] = React.useState<string[]>([]);
  const [cityInput, setCityInput] = React.useState<string>('');

  useEffect(() => {
    getStoredCities().then((cities) => setCities(cities));
  }, [cities]);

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
  return (
    <Box mx="8px" my="16px">
      <Grid container>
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
      </Grid>

      {cities.map((city, index) => (
        <WeatherCard
          key={index}
          city={city}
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
