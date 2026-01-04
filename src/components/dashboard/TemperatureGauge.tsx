import { useEffect, useState } from "react";
import { Thermometer, Snowflake } from "lucide-react";

interface TemperatureGaugeProps {
  zone: string;
  temperature: number;
  minTemp: number;
  maxTemp: number;
  optimalMin: number;
  optimalMax: number;
  icon?: "fridge" | "freezer";
}

const TemperatureGauge = ({
  zone,
  temperature,
  minTemp,
  maxTemp,
  optimalMin,
  optimalMax,
  icon = "fridge",
}: TemperatureGaugeProps) => {
  const [animatedTemp, setAnimatedTemp] = useState(0);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedTemp(temperature), 100);
    return () => clearTimeout(timer);
  }, [temperature]);

  const range = maxTemp - minTemp;
  const percentage = ((animatedTemp - minTemp) / range) * 100;
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference * 0.75;

  const isOptimal = temperature >= optimalMin && temperature <= optimalMax;
  const isCritical = temperature > optimalMax + 5 || temperature < optimalMin - 5;

  const getStatusColor = () => {
    if (isCritical) return "stroke-destructive";
    if (!isOptimal) return "stroke-warning";
    return "stroke-primary";
  };

  const getTextColor = () => {
    if (isCritical) return "text-destructive";
    if (!isOptimal) return "text-warning";
    return icon === "freezer" ? "temperature-freezing" : "temperature-cold";
  };

  return (
    <div className="glass-card p-6 flex flex-col items-center slide-up">
      <div className="flex items-center gap-2 mb-4">
        {icon === "freezer" ? (
          <Snowflake className="w-5 h-5 text-blue-400" />
        ) : (
          <Thermometer className="w-5 h-5 text-primary" />
        )}
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {zone}
        </span>
      </div>
      
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-135" viewBox="0 0 100 100">
          {/* Background arc */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
            strokeDasharray={circumference * 0.75}
            strokeLinecap="round"
          />
          {/* Value arc */}
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            className={`gauge-ring ${getStatusColor()}`}
            strokeWidth="8"
            strokeDasharray={circumference * 0.75}
            strokeDashoffset={strokeDashoffset}
            style={{ filter: isOptimal ? "drop-shadow(0 0 8px hsl(var(--primary) / 0.5))" : undefined }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-display font-bold ${getTextColor()}`}>
            {animatedTemp.toFixed(1)}°
          </span>
          <span className="text-xs text-muted-foreground mt-1">Celsius</span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${isOptimal ? "bg-success" : isCritical ? "bg-destructive" : "bg-warning"} pulse-glow`} />
        <span className={`text-xs ${isOptimal ? "text-success" : isCritical ? "text-destructive" : "text-warning"}`}>
          {isOptimal ? "Optimal" : isCritical ? "Critical" : "Warning"}
        </span>
      </div>

      <p className="text-xs text-muted-foreground mt-2">
        Target: {optimalMin}° - {optimalMax}°C
      </p>
    </div>
  );
};

export default TemperatureGauge;
