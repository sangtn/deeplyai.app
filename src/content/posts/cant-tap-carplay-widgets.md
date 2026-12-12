---
title: "Why Can't I Tap My CarPlay Widgets?"
seoTitle: "Why Can't I Tap My CarPlay Widgets? What Works on iOS 26 | DeeplyAi"
description: "Some CarPlay widget buttons work, like Home and Music. Most widgets that open an app do nothing when tapped. Here's why and what to use."
kind: guide
app: carwidget
published: 2026-12-19T12:00:00Z
trend: "New iPhones and new cars after the holidays"
hashtags: ["#CarPlay", "#CarPlayWidgets", "#iOS26", "#iPhoneTips", "#CarTech", "#CarWidget"]
hero: /assets/posts/cant-tap-carplay-widgets/hero.svg
heroAlt: "A CarPlay widget page: tapping a garage button gives a green tick, tapping a clock widget does nothing"
heroCaption: "Buttons inside a widget can work. Opening the app from a widget can't."
readMinutes: 3
appPitch: "CarWidget makes widgets for CarPlay and the iPhone Home Screen from hundreds of templates or your own design, with a rotation that switches between 2 and 10 widgets as you drive. The widgets are for looking at, not tapping. Requires iOS 18.6 or later; CarPlay widgets need iOS 26."
faq:
  - q: "Are CarPlay widgets interactive?"
    a: "Partly. Widgets with built-in buttons, like the Home app's garage or light controls or the Music play button, can work from the car screen. Tapping a widget to open its app usually does nothing."
  - q: "Why does tapping a widget open the app later on my iPhone?"
    a: "Tapping a widget normally means opening its app. Most apps have no CarPlay version, so there's nothing to open on the car screen and iOS waits until you unlock the phone."
  - q: "Which widgets are worth adding to CarPlay?"
    a: "Ones you only need to read: clock, weather, calendar, battery or a countdown. Add Home or Music if you want working buttons."
  - q: "Can I make a widget open an app on CarPlay?"
    a: "Only if that app has its own CarPlay app, such as a music, navigation or messaging app. Other apps can't open on the car screen."
---

**Short answer:** a CarPlay widget can do two kinds of taps. Buttons built into the widget, like a garage door in the Home widget or play in Music, can work right from the car screen. A tap meant to open the widget's app usually does nothing, because most iPhone apps have no CarPlay version to open. So most widgets in your car are for looking at.

This catches nearly everyone after iOS 26 puts widgets on the car screen. Owners on r/CarPlay asked whether their widgets were broken, and in testing for its review MacStories found that a tap on a ChatGPT widget did nothing in the car and opened the app later, once the iPhone was unlocked.

## Taps that work

- **Buttons inside a widget**, when the app built them as buttons: Home scenes, garage doors, lights, Music play/pause.
- **Widgets from apps that also have a CarPlay app**, which can open on the car screen.

## Taps that don't

- **Tapping anywhere on a widget to "open it"** when the app has no CarPlay version. iOS can't show a phone app on the car screen.
- **Links inside a widget** that jump to a page in the app. Same reason.

![Designing a CarPlay widget in CarWidget with a live CarPlay preview](/assets/apps/carwidget/editor-720.jpg)

*CarWidget designs are built to be read at a glance, not tapped.*

## How to set up a widget page that's actually useful

1. Put the things you glance at in the main stack: time, weather, next calendar event.
2. Add Home or Music only if you'll use their buttons.
3. Remove widgets whose only feature is opening their app.
4. Change widgets in **Settings › General › CarPlay › your car › Widgets** on the iPhone, not while driving.

If your widgets don't show up at all, that's a different problem. Start with [CarPlay widgets not showing? Fixes](/apps/carwidget/guides/carplay-widgets-not-showing/).

## Where CarWidget fits

I build CarWidget at DeeplyAI. Its widgets are designs: clocks, weather, countdowns and styles you can rotate on the car screen. They don't have buttons, and tapping them won't open anything in the car. If you need controls, pair them with Apple's Home or Music widget on the same page.
