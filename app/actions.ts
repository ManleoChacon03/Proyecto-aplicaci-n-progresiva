"use server"; 

interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}

export interface WeatherResponse {
  data: WeatherData | null;
  error: string | null;
}

export async function getWeatherData(city: string): Promise<WeatherResponse> {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return { data: null, error: "API Key no configurada en el servidor." };
  }
  
  if (!city || city.trim() === "") {
    return { data: null, error: "Por favor, introduce el nombre de una ciudad." };
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`;

  try {
    const res = await fetch(url, { cache: 'no-store' });

    if (res.status === 404) {
      return { data: null, error: "Ciudad no encontrada. Intenta de nuevo." };
    }
    
    if (!res.ok) {
      const errorData = await res.json();
      return { data: null, error: errorData.message || "Error al obtener el clima." };
    }

    const data: WeatherData = await res.json();
    return { data: data, error: null };

  } catch (error) {
    console.error("Error en Server Action:", error);
    return { data: null, error: "Error de red o conexión. No se pudo contactar al servidor." };
  }
}