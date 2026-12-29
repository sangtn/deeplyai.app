---
title: "iPhone Weather Widget Shows the Wrong Location? 6 Fixes"
seoTitle: "iPhone Weather Widget Not Showing Current Location? 6 Fixes | DeeplyAi"
description: "Weather widget stuck on Cupertino, an old city, or dashes? Six fixes for iPhone Home Screen and Lock Screen weather widgets."
kind: guide
app: weather-widgets
published: 2026-12-20T12:00:00Z
trend: "Holiday travel to another city"
hashtags: ["#iPhoneTips", "#WeatherWidget", "#LockScreen", "#iOS26", "#iPhoneHelp", "#WeatherWidgets"]
hero: /assets/posts/weather-widget-wrong-location/hero.svg
heroAlt: "An iPhone Lock Screen weather widget showing dashes and the wrong city, then a location pin drops and it updates to the right city and temperature"
heroCaption: "Most of the time it's a location setting, not the forecast."
readMinutes: 4
appPitch: "Weather Widgets puts live forecasts on the iPhone Home Screen, Lock Screen and CarPlay, with more than 50 styles powered by Apple WeatherKit. It follows your location automatically, or you can pin any city. Requires iOS 17.6 or later."
faq:
  - q: "Why does my iPhone weather widget say Cupertino?"
    a: "The widget can't get your location, so it falls back to a default or the last place it knew. Set the widget to My Location and allow location for widgets."
  - q: "Why does my Lock Screen weather widget show dashes?"
    a: "It usually has no location or no fresh data. Set the Weather app's location access to While Using the App or Widgets, or Always, and check that Precise Location is on."
  - q: "How often do iPhone weather widgets update?"
    a: "iOS decides when widgets refresh, based on battery and how often you look at them. Low Power Mode makes refreshes less frequent."
  - q: "My widget shows the right city but old weather. Why?"
    a: "Background App Refresh may be off, Low Power Mode may be on, or the phone has been offline. Open the app once to force an update."
---

**Short answer:** the widget almost always has a location problem, not a forecast problem. Edit the widget and set its location to **My Location**, then make sure the weather app is allowed to use your location **While Using the App or Widgets** (or Always) with Precise Location on. That fixes the Cupertino city, the old city from last week's trip, and the row of dashes.

These come up constantly in Apple's community forums, and a lot of people reach them right after travelling, which is why holidays bring a wave of them.

## 1. Point the widget at My Location

Touch and hold the widget, choose **Edit Widget**, and set **Location** to **My Location**. If it names a fixed city, it will show that city forever, even when you're 3,000 miles away.

## 2. Allow location for widgets

Go to **Settings › Privacy & Security › Location Services**, pick your weather app, and choose **While Using the App or Widgets** or **Always**. "Never" or "Ask Next Time" leaves Lock Screen widgets with nothing to show, which is where the dashes come from. While you're there, turn **Precise Location** on.

## 3. Check Location Services itself

At the top of the same screen, Location Services must be on. A Focus mode or a profile from work or school can switch it off without you noticing.

![Weather Widgets showing Lock Screen weather widgets on iPhone](/assets/apps/shots/6759792594-3.webp)

*Lock Screen weather widgets need location access to show your city.*

## 4. Let it refresh

Turn off Low Power Mode and make sure **Background App Refresh** is on for the app in **Settings › General**. Then open the app once. Widgets update on a schedule that iOS controls, and opening the app nudges it.

## 5. Remove and add the widget again

If it's still stuck, delete the widget and add it back. It sounds too simple, but a widget sometimes keeps old settings after an iOS update.

## 6. Restart after an iOS update

People reported blank weather widgets right after iOS 26 updates. A restart fixes many of those. If it doesn't, the next point release usually does.

## Where Weather Widgets fits

I build Weather Widgets at DeeplyAI. It uses the same location permission rules as every other weather app, so these fixes apply to it too. What it adds is more widget styles for the Home Screen, Lock Screen and CarPlay, with automatic location or any city you pin.
