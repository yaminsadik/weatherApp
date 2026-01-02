import { useQuery } from "@tanstack/react-query";
import { getWeather } from "./api";

function App(){
  const { data } = useQuery({
    queryKey: ["weather"],
    queryFn: () => getWeather({lat: 30, lon: 50}),
  });
  return <> {JSON.stringify(data)}</>
}


export default App;