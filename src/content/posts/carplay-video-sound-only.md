---
title: "Why My CarPlay Video App Plays Only Sound While You Drive"
seoTitle: "Why CarPlay Video Plays Only Sound While Driving | DeeplyAi Blog"
description: "CarPlay video works only while parked, and only in cars whose maker allows it. Why I built Car.TV to follow that rule instead of working around it."
kind: blog
app: car-tv
published: 2026-12-04T04:00:00Z
hashtags: ["#CarPlay", "#CarPlayVideo", "#iOS26", "#IndieDev", "#RoadSafety", "#CarTV"]
hero: /assets/posts/carplay-video-sound-only/hero.svg
heroAlt: "A CarPlay screen plays a film while the car is in Park, then switches to sound only in Drive"
heroCaption: "In Park the picture plays. In Drive, CarPlay takes it away and the sound carries on."
readMinutes: 4
appPitch: "Car.TV plays your own IPTV playlists, Plex, Jellyfin and Emby servers and video files on iPhone, iPad, a TV and, where the car allows it, the CarPlay screen while parked. Free for one source, with Car check before you pay for anything. No account, no ads, no tracking."
---

The most common message I get about Car.TV is some version of "the picture disappears when I start driving, is it broken?" It isn't. That's how video in CarPlay is designed, and I decided early that my app would follow the rule instead of fighting it.

## What Apple actually allows

Since iOS 26.4, CarPlay can show video from an iPhone app, with two conditions. The car has to be parked, and the car maker has to have turned the feature on for that model and its software. When the car moves, CarPlay takes the picture away and the sound keeps playing, with Now Playing and the steering-wheel buttons still working. Park again and the picture comes back.

No app can change that, and in cars without video support Apple doesn't even show video apps on the car screen.

## Why I didn't build a workaround

For years, apps got video onto CarPlay screens another way: mirroring the phone, pretending to be an AirPlay or DLNA receiver, or drawing a web browser on the car display. They worked in any CarPlay car, which is exactly why people liked them.

iOS 27.2 shut most of those doors in late October. Since then, a lot of people report that their old car video app plays only sound or says the car isn't supported. I didn't want Car.TV to be the next app that stops working after an update, and I didn't want to build something that shows a film to a driver at 60 mph.

So Car.TV uses Apple's official CarPlay video and nothing else. That's less than other apps promised, but it keeps working, and it's the only version I'd want in my own car.

![Car.TV playing live TV on a car's CarPlay display while parked](/assets/apps/shots/6819389627-3.webp)

*Car.TV on a parked car's display. Car Mode on the left gives passengers big buttons.*

## What that means if you're buying a video app

- **Check your car before you pay.** Car.TV has a free Car check in Settings that tells you whether your car shows video, or whether iOS needs updating first.
- **Be careful with "works in any car" claims.** After iOS 27.2, most of those apps lost the picture.
- **Netflix, YouTube and Disney+ won't play on the car screen** through a third-party app. Their streams are protected, and an app that says otherwise is overpromising.
- **Passengers can still watch** on their own iPhone or iPad. The driver should only ever listen.

## Where things stand today

As of this month I don't know of a car maker that has publicly announced video in CarPlay, so I don't list any car as supported. When one does, I'll add it to the [guide to video in CarPlay](/cartv-carplay-video.html) with a link to the announcement. If your car shows video with Car.TV, I'd like to hear about it at info@deeplyai.app.
