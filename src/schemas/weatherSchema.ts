import { z } from "zod";

export const WeatherSchema = z.object({
  lat: z.number(),
  lon: z.number(),
  timezone: z.string(),
  timezone_offset: z.number(),

  current: z.object({
    dt: z.number().int(),
    sunrise: z.number().int(),
    sunset: z.number().int(),
    temp: z.number(),
    feels_like: z.number(),
    pressure: z.number().int(),
    humidity: z.number().int(),
    dew_point: z.number(),
    uvi: z.number(),
    clouds: z.number().int(),
    visibility: z.number().int(),
    wind_speed: z.number(),
    wind_deg: z.number().int(),
    wind_gust: z.number().optional(),
    weather: z
      .array(
        z.object({
          id: z.number().int(),
          main: z.string(),
          description: z.string(),
          icon: z.string(),
        })
      )
      .min(1),
  }),

  minutely: z
    .array(
      z.object({
        dt: z.number().int(),
        precipitation: z.number(),
      })
    )
    .optional(),

  hourly: z.array(
    z.object({
      dt: z.number().int(),
      temp: z.number(),
      feels_like: z.number(),
      pressure: z.number().int(),
      humidity: z.number().int(),
      dew_point: z.number(),
      uvi: z.number(),
      clouds: z.number().int(),
      visibility: z.number().int(),
      wind_speed: z.number(),
      wind_deg: z.number().int(),
      wind_gust: z.number().optional(),
      weather: z
        .array(
          z.object({
            id: z.number().int(),
            main: z.string(),
            description: z.string(),
            icon: z.string(),
          })
        )
        .min(1),
      pop: z.number(),
    })
  ),

  daily: z.array(
    z.object({
      dt: z.number().int(),
      sunrise: z.number().int(),
      sunset: z.number().int(),
      moonrise: z.number().int(),
      moonset: z.number().int(),
      moon_phase: z.number(),
      summary: z.string().optional(),

      temp: z.object({
        day: z.number(),
        min: z.number(),
        max: z.number(),
        night: z.number(),
        eve: z.number(),
        morn: z.number(),
      }),

      feels_like: z.object({
        day: z.number(),
        night: z.number(),
        eve: z.number(),
        morn: z.number(),
      }),

      pressure: z.number().int(),
      humidity: z.number().int(),
      dew_point: z.number(),
      wind_speed: z.number(),
      wind_deg: z.number().int(),
      wind_gust: z.number().optional(),

      weather: z
        .array(
          z.object({
            id: z.number().int(),
            main: z.string(),
            description: z.string(),
            icon: z.string(),
          })
        )
        .min(1),

      clouds: z.number().int(),
      pop: z.number(),
      rain: z.number().optional(),
      snow: z.number().optional(),
      uvi: z.number(),
    })
  ),
});

export type Weather = z.infer<typeof WeatherSchema>;
