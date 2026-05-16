import {
  Sun, Cloud, CloudRain, CloudSnow, CloudLightning,
  Wind, Droplets, CloudDrizzle, CloudFog
} from "lucide-react";

function getWeatherIcon(description) {
  const d = description.toLowerCase();
  if (d.includes("clear")) return <Sun size={64} className="text-yellow-300" />;
  if (d.includes("rain") || d.includes("shower")) return <CloudRain size={64} className="text-blue-200" />;
  if (d.includes("drizzle")) return <CloudDrizzle size={64} className="text-blue-200" />;
  if (d.includes("snow")) return <CloudSnow size={64} className="text-white" />;
  if (d.includes("thunder")) return <CloudLightning size={64} className="text-yellow-300" />;
  if (d.includes("fog")) return <CloudFog size={64} className="text-gray-200" />;
  if (d.includes("cloud") || d.includes("overcast")) return <Cloud size={64} className="text-white" />;
  return <Sun size={64} className="text-yellow-300" />;
}

function WeatherCard({ data }) {
  if (!data) return null;

  return (
    <div className="mt-8 w-full max-w-md">
      {/* Main card */}
      <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 text-white shadow-xl">

        {/* City name */}
        <h2 className="text-2xl font-semibold tracking-wide">{data.city}</h2>

        {/* Icon + Temperature */}
        <div className="flex items-center justify-between mt-6">
          {getWeatherIcon(data.description)}
          <p className="text-8xl font-thin">{data.temperature}°</p>
        </div>

        {/* Description */}
        <p className="text-lg mt-4 text-white/80 capitalize">{data.description}</p>

        {/* Divider */}
        <div className="border-t border-white/20 my-6" />

        {/* Stats row */}
        <div className="flex justify-around text-center">
          <div className="flex flex-col items-center gap-1">
            <Wind size={20} className="text-white/60" />
            <p className="text-lg font-semibold">{data.windspeed}</p>
            <p className="text-xs text-white/60">km/h Wind</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Droplets size={20} className="text-white/60" />
            <p className="text-lg font-semibold">{data.humidity}%</p>
            <p className="text-xs text-white/60">Humidity</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;