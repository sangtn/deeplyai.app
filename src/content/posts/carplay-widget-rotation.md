---
title: "Can CarPlay Widgets Change on Their Own? How Rotation Works"
seoTitle: "Can CarPlay Widgets Change Automatically? Widget Rotation Explained | DeeplyAi"
description: "CarPlay widgets are still images iOS refreshes every few minutes, so they can't animate, but they can rotate. How it works, timing, and limits."
kind: guide
app: carwidget
published: 2026-12-04T04:04:00Z
hashtags: ["#CarPlay", "#CarPlayWidgets", "#iOS26", "#CarCustomization", "#iPhoneTips", "#CarWidget"]
hero: /assets/apps/carwidget/rotation-poster.jpg
heroVideo: /assets/apps/carwidget/rotation.mp4
heroAlt: "Setting up a widget rotation of five designs in CarWidget on iPhone"
heroCaption: "A real screen recording of setting up a rotation. On CarPlay each design stays up for a few minutes."
readMinutes: 3
appPitch: "CarWidget's Widget Rotation puts 2 to 10 of your designs on a playlist for the car screen, in order or shuffled, and keeps going while your iPhone is locked. Free for 1 rotation and 3 custom widgets; Pro removes ads and unlocks unlimited rotations."
---

**Short answer:** yes, but slowly. CarPlay widgets can't animate or play video. They're still images that iOS refreshes on its own schedule, so a widget can switch to a new design every few minutes, not every second. That's enough for a "rotation": a set of designs that takes turns on the car screen during a drive.

## Why widgets can't move in the car

iPhone widgets have never been mini apps. The system asks each widget for a timeline of snapshots and shows them at the times it decides, saving battery and keeping the screen calm. CarPlay uses the same system, with an extra rule: nothing that looks like video while you drive.

So when you see an animated widget in an app's preview, that animation lives inside the app. On the car screen, you'll see one frame of it.

## How a rotation works

A rotation is a playlist for your dashboard. In CarWidget:

- Pick **2 to 10 designs** and play them **in order or on shuffle**.
- Choose **Auto timing**, which spreads the designs over a typical drive, or a fixed interval from **5 minutes to 1 hour**.
- **Pin** a design you want to keep up, or **skip** to the next one with a tap.
- It keeps working **while your iPhone is locked**, so you set it up once.

![Three CarPlay widgets made in CarWidget: a calendar, a photo with a clock, and a cute clock](/assets/apps/carwidget/screens-720.jpg)

*Widgets on the iPhone Home Screen and on the car screen.*

## Setting it up on CarPlay

1. Build the rotation in the app.
2. On your iPhone, open **Settings › General › CarPlay**, choose your car, open **Widgets** and tap **+**.
3. Add the **Rotation** widget from Car Widget Studio.

You'll need iOS 26 or later and a car with CarPlay. On older iOS versions, the same widgets still work on the iPhone Home Screen.

## What to expect

| You might expect | What actually happens |
| --- | --- |
| Smooth animation | A new still image every few minutes |
| A switch at exactly 5:00 | Close to it; iOS has the last word on refresh times |
| Video or GIFs playing | A single frame you choose from the GIF or video |
| Live data | Weather from Apple WeatherKit, events from your calendar, countdowns from the date |
