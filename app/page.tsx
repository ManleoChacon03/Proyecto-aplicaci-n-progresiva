"use client";

import { useState, useTransition } from "react";
import { getWeatherData } from "./actions"; 
import { WeatherData, WeatherResponse } from "./types"; 

import WeatherForm from "./components/WeatherForm";
import WeatherDisplay from "./components/WeatherDisplay";
import LoadingSpinner from "./components/LoadingSpinner";
import styles from "./components/Weather.module.css"; 

export default function HomePage() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setWeatherData(null);
    setError(null);

    startTransition(async () => {
      const response: WeatherResponse = await getWeatherData(city);
      if (response.error) {
        setError(response.error);
      } else if (response.data) {
        setWeatherData(response.data);
      }
    });
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Clima Mánleo Chacón</h1>
      <h2 className={styles.title}>1190-22-7368</h2>

      
      <WeatherForm
        city={city}
        setCity={setCity}
        onSubmit={handleSubmit}
        isPending={isPending}
      />

      {isPending && <LoadingSpinner />}

      <WeatherDisplay 
        weatherData={weatherData} 
        error={error} 
      />
    </main>
  );
}