"use client";
import styles from './Weather.module.css';

interface WeatherFormProps {
  city: string;
  setCity: (city: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isPending: boolean;
}

export default function WeatherForm({
  city,
  setCity,
  onSubmit,
  isPending,
}: WeatherFormProps) {
  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Escribe una ciudad (ej: Guatemala)"
        className={styles.input}
        required
      />
      <button type="submit" disabled={isPending} className={styles.button}>
        {isPending ? "..." : "Buscar"}
      </button>
    </form>
  );
}