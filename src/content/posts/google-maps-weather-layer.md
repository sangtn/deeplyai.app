---
title: "Does Google Maps Have a Weather Layer? What It Shows"
seoTitle: "Google Maps Weather Layer: Is There One? | DeeplyAi"
description: "Google Maps dropped its weather layer years ago. What the app shows now, where Google Earth's new forecast layer fits, and what to use for weather on a drive."
kind: guide
app: drive-weather
published: 2026-12-28T12:00:00Z
trend: "Winter driving season"
hashtags: ["#DriveWeather", "#GoogleMaps", "#RoadTrip", "#WinterDriving", "#WeatherRadar"]
hero: /assets/posts/google-maps-weather-layer/hero.svg
heroAlt: "A map on a phone where a rain layer slides across the screen and a small weather badge shows the temperature"
heroCaption: "A badge for now is not a layer for later."
readMinutes: 4
appPitch: "Drive Weather forecasts each point of your route for the time you'll reach it, with live radar you can scrub and hazard warnings that change with your vehicle type. It's free to download."
faq:
  - q: "Does Google Maps have a weather layer?"
    a: "Not anymore. The layer that showed temperatures and clouds on the map was dropped around 2015. The app now shows a small weather badge for the area you're looking at."
  - q: "Can I see rain radar in Google Maps?"
    a: "No. Google Maps doesn't show radar. Use a weather app with radar, or Google Earth's new forecast layer for rain and temperature over the next days."
  - q: "Does Google Earth show weather now?"
    a: "Yes. Since December 2026, Google Earth on web, Android and iOS has experimental temperature and precipitation forecasts, up to 15 days ahead, on all plans."
  - q: "What's the best way to see weather along a route?"
    a: "Match each town's hourly forecast to the time you'll pass it, or use a route weather app that does that matching for you."
---

**Short answer:** not the way most people mean. Google Maps once had a weather layer, but it was dropped around 2015. Today the app shows a small weather badge for the area on your screen. There's no radar and no layer you can switch on. For a map you can drag through time, Google Earth added a forecast layer in December 2026.

People search for "Google Maps weather overlay" because they remember the old one. In 2011 the desktop site added a weather layer with temperatures and conditions, and an [afi.io write-up](https://blog.afi.io/blog/google-maps-weather-add-a-weather-layer-to-google-maps/) says it was quietly retired around mid-2015 when Classic Maps went away.

## What Google Maps shows now

Search for a city or zoom out to an area, and a small box appears under the search bar. On Android, [Android Central reported](https://www.androidcentral.com/apps-software/google-maps-for-android-shows-weather-data) that it shows the temperature, conditions and air quality. Tap the weather icon for a six-hour forecast and the "feels like" temperature. Tap the air quality number and you get the only real layer in this area: the Air Quality map.

A few quirks:

- It works for a city or area, not a street address.
- It disappears when you tap a place or keep the info panel open.
- It's the weather where you are looking, now. It has no idea when you'll get there.

## Google Earth's new forecast layer

On December 10, 2026, Google [added weather to Google Earth](https://mapsplatform.google.com/resources/blog/introducing-weather-on-google-earth). It's experimental, on web, Android and iOS, and on all plans:

| Forecast | Steps | Map detail |
|---|---|---|
| Next 24 hours | 1 hour | 5 km temperature, 11 km rain |
| Next 15 days | 6 hours | Same |

That's the closest thing to the old overlay. It's built for looking at a region, though, not for driving. You still have to work out where you'll be at 2 PM and look there yourself.

## What drivers need

On a four-hour drive, the weather where you start matters less than the weather where you'll be in three hours. A snow band 150 miles (240 km) away at 9 AM can sit right on your route at noon. Neither the badge nor a regional layer joins those two timelines.

You can do it by hand in about ten minutes. I walked through the steps in [does Google Maps show weather along your route](/apps/drive-weather/guides/google-maps-weather-along-route/): list the towns, note when you'll pass each one, check each hourly forecast.

## Where Drive Weather fits

I build Drive Weather at DeeplyAI because I got tired of doing that matching on paper. It takes your route and shows the forecast for each point at the time you'll be there. You can drag the departure time to see if leaving two hours later misses the rain.

![Drive Weather's radar view over New York with a timeline to scrub recent frames](/assets/apps/shots/6796624138-5.webp)

*The radar view, with a timestamp on each frame so you know how old it is.*

Its limits: it's a young app with only a few ratings, and short-range rain nowcasts aren't available in every country. The app labels that clearly rather than guessing. A forecast is still a forecast. If road authorities close a pass, that beats any app, including mine.

If you're deciding when to set off, read [how far ahead you can trust a road trip forecast](/apps/drive-weather/guides/road-trip-forecast-how-far-ahead/) first.
