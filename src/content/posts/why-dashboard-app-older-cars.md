---
title: "Why I Built a Dashboard App for Older Cars"
seoTitle: "Why I Built a Dashboard App for Older Cars | DeeplyAi Blog"
description: "Plenty of good cars will never get CarPlay. Why I built Car Connect for them, what I left out on purpose, and where it falls short."
kind: blog
app: car-play-connect
published: 2026-12-17T12:00:00Z
trend: "Keeping older cars longer"
hashtags: ["#IndieDev", "#CarPlay", "#OldCars", "#BuildInPublic", "#iOSDev", "#CarConnect"]
hero: /assets/posts/why-dashboard-app-older-cars/hero.svg
heroAlt: "An older car dashboard with a plain radio, and an iPhone on a mount lighting up with speed, map and music tiles"
heroCaption: "The car stays the same. The phone does the modern part."
readMinutes: 4
appPitch: "Car Connect turns an iPhone into a driving dashboard: speedometer and windshield HUD, maps and directions, radio, dash cam, trip and mileage log, nearby fuel and a Garage for your car's details. It isn't Apple CarPlay and doesn't change the car's own screen. Requires iOS 16.6 or later."
faq:
  - q: "Is Car Connect a CarPlay adapter?"
    a: "No. It's an iPhone app. Everything runs and shows on the phone, so it works in any car, including ones with no screen at all."
  - q: "Who is Car Connect for?"
    a: "Drivers of cars without CarPlay who want speed, directions, music and a trip log on a mounted phone without buying new hardware."
  - q: "What can't it do?"
    a: "It can't put anything on the car's display, use steering-wheel buttons, or read data from the engine."
---

Some of the most useful threads I read on r/CarPlay are short and a bit sad: a 2013 Corolla, a 2012 Accord, a parent buying a first car for a kid, all asking the same thing. *Is there any way to get CarPlay in this?* The honest answers below are always some version of "replace the stereo" or "buy a screen", with a price attached.

Those cars aren't going anywhere. They run fine, they're paid off, and a lot of people plan to keep driving them. I wanted something for those drivers that costs nothing to try and needs no tools. That's why I build Car Connect at DeeplyAI.

## What I decided it should be

A phone on a mount is already a better screen than many car radios. What it lacks is a layout made for driving: big targets, the things you need at a glance, nothing you have to read twice. So Car Connect is a dashboard first. Speed is big. Directions and music are one tap. The trip log runs on its own.

![Car Connect as an iPhone dashboard in a car without CarPlay](/assets/apps/shots/6755303976-1.webp)

*The dashboard view: speed, map and music, sized for a glance.*

## What I left out on purpose

I didn't want to pretend it's CarPlay. The App Store name says "Driving Dashboard" for that reason, and every page I write about it says the same thing. People who are told an app "adds CarPlay" find out the truth in the first five minutes, and then they're angry, with good reason.

I also didn't build anything that needs reading while driving. If a feature only made sense with eyes on the phone, it went into the parked part of the app, like the Garage.

## Where it falls short

It can't light up the car's own display or use the steering-wheel buttons. It doesn't read engine data. Sound goes through whatever the car already has: Bluetooth, AUX or an FM transmitter. If you want real CarPlay, a new head unit or a portable CarPlay screen is still the answer, and I'd say so in a thread too. My comparison of all three is in [Is there an adapter that adds CarPlay to any stereo?](/apps/car-play-connect/guides/carplay-adapter-any-stereo/)

## What I'm working on next

The questions I keep seeing are about older cars with no screen at all and about classic cars where people want to keep the original radio. Those are the next two guides, and they'll shape the next updates too. If you drive one of those cars, I'd like to hear what you'd want on the screen.
