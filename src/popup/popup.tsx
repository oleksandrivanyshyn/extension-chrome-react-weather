import React from 'react';
import ReactDOM from 'react-dom';
import './popup.css';
import WeatherCard from './WeatherCard';
import { InputBase, IconButton, Paper, Box } from '@material-ui/core';
import { Add as AddIcon } from '@material-ui/icons';
import { Grid } from '@mui/material';

const App: React.FC<{}> = () => {
  const [cities, setCities] = React.useState<string[]>([
    'Toronto',
    'New York',
    'Error',
  ]);
  const [cityInput, setCityInput] = React.useState<string>('');
  const handleCityButtonClick = () => {
    if (cityInput.trim() !== '') setCities([...cities, cityInput]);
  };
  const handleCityDeleteButtonClick = (index: number) => {
    setCities(cities.filter((_, i) => i !== index));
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
