import React, { useEffect } from 'react';
import { fetchOpenWeatherData } from '../../utils/api';
import './WeatherCard.css';
interface WeatherCardProps {
  city: string;
}

const WeatherCard = ({ city }: WeatherCardProps) => {
  useEffect(() => {
    fetchOpenWeatherData(city)
      .then((data) => console.log(data))
      .catch((err) => console.log(err));
  }, [city]);
  return <div>{city}</div>;
};

export default WeatherCard;
