import { Card } from "@/components/ui/card";
import { Cloud, Droplets, Wind, Eye, Gauge } from "lucide-react";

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

interface WeatherCardProps {
  data: WeatherData;
}

const WeatherCard = ({ data }: WeatherCardProps) => {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

  return (
    <div className="animate-fade-in">
      <Card className="overflow-hidden border-0 shadow-[var(--shadow-card)] bg-card/80 backdrop-blur-sm">
        <div className="p-8">
          {/* Location */}
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-foreground">
              {data.name}, {data.sys.country}
            </h2>
            <p className="text-muted-foreground capitalize mt-1">
              {data.weather[0].description}
            </p>
          </div>

          {/* Main Weather Display */}
          <div className="flex items-center justify-center mb-8">
            <img 
              src={iconUrl} 
              alt={data.weather[0].description}
              className="w-32 h-32 drop-shadow-lg"
            />
            <div className="text-center">
              <div className="text-7xl font-bold text-foreground">
                {Math.round(data.main.temp)}°
              </div>
              <div className="text-xl text-muted-foreground">
                Feels like {Math.round(data.main.feels_like)}°
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
            <div className="flex flex-col items-center p-4 rounded-lg bg-secondary/50 transition-transform hover:scale-105">
              <Droplets className="w-6 h-6 text-primary mb-2" />
              <div className="text-sm text-muted-foreground">Humidity</div>
              <div className="text-xl font-semibold text-foreground">{data.main.humidity}%</div>
            </div>
            
            <div className="flex flex-col items-center p-4 rounded-lg bg-secondary/50 transition-transform hover:scale-105">
              <Wind className="w-6 h-6 text-primary mb-2" />
              <div className="text-sm text-muted-foreground">Wind Speed</div>
              <div className="text-xl font-semibold text-foreground">{data.wind.speed} m/s</div>
            </div>
            
            <div className="flex flex-col items-center p-4 rounded-lg bg-secondary/50 transition-transform hover:scale-105">
              <Gauge className="w-6 h-6 text-primary mb-2" />
              <div className="text-sm text-muted-foreground">Pressure</div>
              <div className="text-xl font-semibold text-foreground">{data.main.pressure} hPa</div>
            </div>
            
            <div className="flex flex-col items-center p-4 rounded-lg bg-secondary/50 transition-transform hover:scale-105">
              <Eye className="w-6 h-6 text-primary mb-2" />
              <div className="text-sm text-muted-foreground">Visibility</div>
              <div className="text-xl font-semibold text-foreground">{(data.visibility / 1000).toFixed(1)} km</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default WeatherCard;
