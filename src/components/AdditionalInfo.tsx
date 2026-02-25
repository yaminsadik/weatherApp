import {useSuspenseQuery} from "@tanstack/react-query"
import {getWeather} from "../api"
import Card from "./Card";


type Props = {}

export default function AdditionalInfo({}: Props) {
    const { data } = useSuspenseQuery({
    queryKey: ["weather"],
    queryFn: () => getWeather({ lat: 30, lon: 50 }),
  });

  return (
    <Card title="Additional Info" childrenClassName="flex flex-col gap-4">
        {additionalInfoRows.map(({label, value}) => (
            <div className = "flex justify-between" key={value}>
                <span> {label} </span>
                <FormatTime value={value} number={data.current[value]} data={data}/>
            </div>
        ))} 
    </Card>
  )
}

function FormatTime({value, number, data}: {value: string; number: number | undefined; data?: any}) {
if (number == null) return null

    if (value === "sunrise" || value === "sunset") {
        return new Date(number * 1000).toLocaleTimeString(undefined, {
            hour: "numeric",
            minute: "numeric",
            hour12: true,
            timeZone: data?.timezone,
        });
    }
    return number  
}

export const additionalInfoRows = [
  { label: "Sunrise", value: "sunrise" },
  { label: "Sunset", value: "sunset" },
  { label: "Pressure", value: "pressure" },
  { label: "Visibility", value: "visibility" },
  { label: "UV Index", value: "uvi" },
  { label: "Cloud Cover", value: "clouds" },
  { label: "Dew Point", value: "dew_point" },
  { label: "Wind Direction", value: "wind_deg" },
  { label: "Wind Gust", value: "wind_gust" },
] as const;



