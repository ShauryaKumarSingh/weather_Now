import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import { useToast } from "@/hooks/use-toast";
import { Cloud } from "lucide-react";

// You'll need to add your OpenWeather API key here
// Recommended: use a Vite env var named VITE_OPENWEATHER_API_KEY and access it via
// `const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string;`
// For quick local testing you can set the value below (but don't commit real keys).
// const API_KEY: string = "1e86daa6f0788fdb77f2a9732dc6ff3a";
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

interface WeatherData {
  name: string;
  sys: {
    country: string;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  visibility: number;
}

const Index = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchWeather = async (city: string) => {
    // Consider empty or placeholder values invalid. If you switch to an env var,
    // set the placeholder below to the literal you expect (e.g. "YOUR_OPENWEATHER_API_KEY").
    const PLACEHOLDER = "YOUR_OPENWEATHER_API_KEY";
    if (!API_KEY || API_KEY === PLACEHOLDER) {
      toast({
        title: "API Key Required",
        description: "Please add your OpenWeather API key in src/pages/Index.tsx",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `${API_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found. Please check the spelling and try again.");
        }
        throw new Error("Failed to fetch weather data. Please try again.");
      }

      const data = await response.json();
      setWeatherData(data);
      toast({
        title: "Success!",
        description: `Weather data loaded for ${data.name}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-sky relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Cloud className="w-12 h-12 text-white drop-shadow-lg" />
            <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
              WeatherNow
            </h1>
          </div>
          <p className="text-xl text-white/90 drop-shadow">
            Real-time weather information at your fingertips
          </p>
        </div>

        {/* Search Bar */}
        <SearchBar onSearch={fetchWeather} isLoading={isLoading} />

        {/* Weather Display */}
        {weatherData && (
          <div className="max-w-4xl mx-auto">
            <WeatherCard data={weatherData} />
          </div>
        )}

        {/* Initial State */}
        {!weatherData && !isLoading && (
          <div className="text-center text-white/80 animate-fade-in mt-16">
            <p className="text-lg">
              Enter a city name to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
