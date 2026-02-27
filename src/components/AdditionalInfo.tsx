import { useSuspenseQuery } from "@tanstack/react-query";
import { getWeather } from "../api";
import Card from "./Card";
import SunriseIcon from "../assets/sunrise-over-mountains-svgrepo-com.svg?react";
import SunsetIcon from "../assets/sunset-sun-svgrepo-com.svg?react";
import PressureIcon from "../assets/pressure-meter-svgrepo-com.svg?react";
import VisibilityIcon from "../assets/visibility-eye-svgrepo-com.svg?react";
import UvIndexIcon from "../assets/uv-index-alt-svgrepo-com.svg?react";
import CloudCoverIcon from "../assets/cloud-snowfall-svgrepo-com.svg?react";
import DewPointIcon from "../assets/dew-point-filled-svgrepo-com.svg?react";
import WindDirectionIcon from "../assets/anemometer-svgrepo-com.svg?react";
import UpArrow from "../assets/up-arrow-svgrepo-com.svg?react";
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
    <Card title="Additional Info" childrenClassName="flex flex-col gap-4">
      {additionalInfoRows.map(({ label, value, Icon }) => (
        <div className="flex justify-between" key={value}>
          <div className="flex gap-4">
            <span> {label} </span>
            <Icon className="size-8" />
          </div>
          <FormatComponent
            value={value}
            number={data.current[value]}
            data={data}
          />
        </div>
      ))}
    </Card>
  );
}

function FormatComponent({
  value,
  number,
  data,
}: {
  value: string;
  number: number | undefined;
  data?: any;
}) {
  if (number == null) return null;

  if (value === "sunrise" || value === "sunset") {
    return new Date(number * 1000).toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
      timeZone: data?.timezone,
    });
  }

  if (value === "wind_deg") {
    return (
      <UpArrow
        className="size-8"
        style={{ transform: `rotate(${number}deg)` }}
      />
    );
  }
  return number;
}

export const additionalInfoRows = [
  { label: "Sunrise", value: "sunrise", Icon: SunriseIcon },
  { label: "Sunset", value: "sunset", Icon: SunsetIcon },
  { label: "Pressure", value: "pressure", Icon: PressureIcon },
  { label: "Visibility", value: "visibility", Icon: VisibilityIcon },
  { label: "UV Index", value: "uvi", Icon: UvIndexIcon },
  { label: "Cloud Cover", value: "clouds", Icon: CloudCoverIcon },
  { label: "Dew Point", value: "dew_point", Icon: DewPointIcon },
  { label: "Wind Direction", value: "wind_deg", Icon: WindDirectionIcon },
] as const;
