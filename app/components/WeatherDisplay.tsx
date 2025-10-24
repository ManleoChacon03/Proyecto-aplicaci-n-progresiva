"use client";
import styles from './Weather.module.css';
import { WeatherData } from '../types'; 

interface WeatherDisplayProps {
  weatherData: WeatherData | null;
  error: string | null;
}

export default function WeatherDisplay({ weatherData, error }: WeatherDisplayProps) {
  if (error) {
    return <p className={styles.error}><strong>Error:</strong> {error}</p>;
  }

  if (!weatherData) {
    return null; // No mostrar nada si no hay datos (y no hay error)
  }

  return (
    <div className={styles.weatherCard}>
      <div className={styles.weatherHeader}>
        <h2>{weatherData.name}</h2>
        <img
          src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
          alt="Icono del clima"
          className={styles.weatherIcon}
        />
      </div>
      
      <p className={styles.temperature}>
        {weatherData.main.temp.toFixed(1)}°C
      </p>
      <p className={styles.description}>
        {weatherData.weather[0].description}
      </p>

      <div className={styles.details}>
        <p>
          Sensación: <br />
          <span>{weatherData.main.feels_like.toFixed(1)}°C</span>
        </p>
        <p>
          Humedad: <br />
          <span>{weatherData.main.humidity}%</span>
        </p>
      </div>
    </div>
  );
}