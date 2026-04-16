import React, { useEffect, useState } from 'react';
import { Box, Card, CardContent, Typography } from '@material-ui/core';
import { fetchOpenWeatherData, OpenWeatherData } from '../../utils/api';
import './WeatherCard.css';

const WeatherCardContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <Box mx={'4px'} my={'16px'}>
      <Card>
        <CardContent>{children}</CardContent>
      </Card>
    </Box>
  );
};

const WeatherCard: React.FC<{ city: string }> = ({ city }) => {
  const [weatherData, setWeatherData] = useState<OpenWeatherData | null>(null);
  const [cardState, setCardState] = useState<'loading' | 'error' | 'ready'>(
    'loading',
  );

  useEffect(() => {
    fetchOpenWeatherData(city)
      .then((data) => {
        setWeatherData(data);
        setCardState('ready');
      })
      .catch(() => setCardState('error'));
  }, [city]);

  if (cardState === 'loading' || cardState === 'error') {
    return (
      <WeatherCardContainer>
        <Typography className="weatherCard-title">{city}</Typography>
        <Typography className="weatherCard-body">
          {cardState === 'loading'
            ? 'Loading...'
            : 'Error: could not retrieve weather data for this city.'}
        </Typography>
      </WeatherCardContainer>
    );
  }

  return (
    <WeatherCardContainer>
      <Typography className="weatherCard-title">{weatherData.name}</Typography>
      <Typography className="weatherCard-temp">
        {Math.round(weatherData.main.temp)}
      </Typography>
      <Typography className="weatherCard-body">
        Feels like: {Math.round(weatherData.main.feels_like)}
      </Typography>
    </WeatherCardContainer>
  );
};

export default WeatherCard;
