---
title: "How to Design Your Own CarPlay Widget (Photo, Clock, Text)"
seoTitle: "How to Design Your Own CarPlay Widget | DeeplyAi"
description: "Make a CarPlay widget with your own photo, a clock, the date or a short line of text, then add it to the car screen in iOS 26. What reads well at a glance."
kind: guide
app: carwidget
published: 2027-01-04T12:00:00Z
trend: "New car setups"
hashtags: ["#CarWidget", "#CarPlay", "#CarPlayWidgets", "#iOS26", "#CarSetup"]
hero: /assets/posts/design-your-own-carplay-widget/hero.svg
heroAlt: "A blank widget on a car screen filling in piece by piece: a photo, then a clock, then a short line of text"
heroCaption: "Three pieces are usually enough: a picture, the time and one line you'll actually read."
readMinutes: 4
appPitch: "CarWidget lets you design CarPlay and Home Screen widgets with your own photos, text, a live clock, the date, weather and calendar events, or start from hundreds of templates. The free version includes 3 custom widgets and 1 rotation and shows ads; Pro unlocks the rest."
faq:
  - q: "Can I make my own CarPlay widget?"
    a: "Not with Apple's tools alone. Apple's widgets have fixed designs. A widget app such as CarWidget lets you build one, save it, then add it in Settings > General > CarPlay > your car > Widgets."
  - q: "Can I put my own photo on a CarPlay widget?"
    a: "Yes, with an app that supports photos. In CarWidget you can add a photo, crop it, apply a filter or remove its background, then layer a clock or text on top."
  - q: "Can a CarPlay widget show a moving clock with seconds?"
    a: "No. CarPlay widgets are still images that iOS refreshes on its own schedule, so the minutes keep up but seconds and animations don't play in the car."
  - q: "Do I need iOS 26 for custom CarPlay widgets?"
    a: "Yes. Widgets on the CarPlay screen arrived with iOS 26, and any widget you design has to exist on the iPhone before Settings can offer it."
---

**Short answer:** Apple doesn't give you a widget editor, so you design the widget in an app, save it, then add it from your iPhone in **Settings > General > CarPlay > your car > Widgets > Add Widgets**. You need iOS 26 or later. Keep it to one picture, the time and maybe one short line of text, because you'll see it for a second at a time.

People search for "create CarPlay widget" and land on lists of Apple's built-in ones: Clock, Weather, Calendar, Photos. Those are fine, but you can't change how they look. If you want your dog on the dashboard, or the date in a font you can read in sunlight, you need to build it yourself.

## What a CarPlay widget can show

A CarPlay widget is a small still image. iOS redraws it every so often, so the time and weather move along, but nothing plays or scrolls. Plan around that:

| Works well | Doesn't work |
|---|---|
| A photo or a car badge | Video or GIF playback |
| Time and date in big digits | A seconds counter |
| Today's weather or next event | Long text or lists |
| One short line of your own text | Buttons that do something in the car |

## Design it in five steps

I build CarWidget at DeeplyAI, so these are the steps in my app. Other widget apps work in a similar way.

1. Open CarWidget, tap **+** and start from a blank design or a template.
2. Add a photo. You can crop it, add a filter or remove the background with one tap, which helps if you want your car cut out on a plain color.
3. Add components on top: a live clock, the date, weather, a calendar event, a countdown or your own text.
4. Tap each component to change its size, font and color, then **Save**.
5. On your iPhone, go to **Settings > General > CarPlay**, tap your car, **Widgets > Add Widgets > CarWidget**, and pick the design.

![The CarWidget editor with clock, car logo and weather components on a blue widget](/assets/apps/shots/6757487560-5.webp)

*The editor in CarWidget: a clock, a car logo and the weather stacked as components, with more in the bar at the bottom.*

If Settings doesn't list your design, open the app once more and check again. The full adding process, including how to reorder widgets, is in [how to add widgets to CarPlay, step by step](/apps/carwidget/guides/add-widgets-to-carplay/).

## Make it readable at a glance

Your eyes should be on the road, so test the design from arm's length on your phone first.

- Use big digits for the time. Thin fonts vanish in sunlight.
- Put light text on a dark photo, or the other way round. Busy photos swallow text.
- Pick one job per widget. A clock widget next to a photo widget reads better than both crammed into one.
- Skip text you have to read twice. A name or a two-word reminder works. A quote doesn't.

## What it costs, honestly

Apple's widgets are free, and so are the widgets inside many apps you already have. Here's [what you can put on CarPlay without paying](/apps/carwidget/guides/free-carplay-widgets/).

CarWidget is free to download. The free version gives you 3 custom widgets and 1 rotation, and it shows ads. Pro unlocks every template, unlimited widgets and rotations and Motion Slideshows, and removes the ads. On the [App Store listing](https://apps.apple.com/app/id6757487560) it's a weekly, monthly or yearly subscription, or a one-time lifetime purchase, with prices that depend on your country.

One limit to know before you spend an evening on a design: CarPlay widgets come in one small size, and how many fit side by side depends on your car's screen. Make one, try it in the car, then make the rest.
