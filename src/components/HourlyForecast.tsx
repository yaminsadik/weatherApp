import Card from "./Card";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getWeather } from "../api";
import WeatherIcon from "./WeatherIcon";
import type { Coords } from "../types";

type Props = {
  coords: Coords;
};

export default function CurrentWeather({ coords }: Props) {
  const { data } = useSuspenseQuery({
    queryKey: ["weather", coords],
    queryFn: () => getWeather({ lat: coords.lat, lon: coords.lon }),
  });

  return (
    <div>
      <Card
        title="Hourly Forecast"
        childrenClassName="flex flex-row gap-6 overflow-x-scroll"
      >
        {data?.hourly.map((hour) => (
          <div
            key={hour.dt}
            className="flex flex-justify-between flex-col gap-2 items-center p-2"
          >
            <p className="whitespace-nowrap">
              {new Date(hour.dt * 1000).toLocaleTimeString(undefined, {
                hour: "numeric",
                hour12: true,
                timeZone: data?.timezone,
              })}
            </p>
            <WeatherIcon src={hour.weather[0].icon} />
            <p> {Math.round(hour.temp)}°F</p>
          </div>
        ))}
      </Card>
    </div>
  );
}
