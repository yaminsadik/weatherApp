import Card from "./Card";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getWeather } from "../api";
import WeatherIcon from "./WeatherIcon";

type Props = {};

export default function CurrentWeather({}: Props) {
  const { data } = useSuspenseQuery({
    queryKey: ["weather"],
    queryFn: () => getWeather({ lat: 30, lon: 50 }),
  });
  return (
    <div>
      <Card
        title="Current Weather"
        childrenClassName="flex flex-col items-center gap-6 text-center"
      >
        <div>
          <h2 className="text-2xl font-normal">
            {" "}
            {new Date(data.current.dt * 1000).toLocaleTimeString(undefined, {
              hour: "numeric",
              minute: "numeric",
              hour12: true,
              timeZone: data?.timezone,
            })}
          </h2>
          <h2 className="text-6xl font-semibold"> {data.current.temp} °F</h2>
          <WeatherIcon src={data.current.weather[0].icon} className="size-14 mx-auto" />
          <p className="capitalize"> {data.current.weather[0].description}</p>
        </div>

        <div className="flex justify-between w-full">
          <div className="flex flex-col items-center gap-2">
            <p> Feels like </p>
            <p>{data.current.feels_like} °F</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p> Humidity </p>
            <p>{data.current.humidity} %</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p> Wind Speed </p>
            <p>{data.current.wind_speed} mph</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
