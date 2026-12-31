---
title: "Why Your EV Loses Range in the Cold, and How to See It"
seoTitle: "Why Your EV Loses Range in the Cold | DeeplyAi"
description: "AAA measured a 39% range drop at 20°F (−7°C) with the heat on. Here's why cold hurts an EV battery, what helps, and how to watch charge and pack temperature."
kind: guide
app: evpeek
published: 2027-01-07T12:00:00Z
trend: "Cold snaps"
hashtags: ["#EVPeek", "#ElectricVehicle", "#EVRange", "#WinterDriving", "#EVBattery"]
hero: /assets/posts/ev-range-cold-weather/hero.svg
heroAlt: "An electric car in falling snow with a range gauge shrinking as a thermometer drops, then recovering when a plug connects"
heroCaption: "Cold doesn't drain the battery. It makes each mile cost more."
readMinutes: 4
appPitch: "EVPeek is a second instrument cluster for electric cars. Tesla connects over Bluetooth with your own phone key; Hyundai, Kia and Genesis connect through a Bluetooth OBD-II adapter that reads pack temperature, state of health and cell data. Every number shows where it came from and how old it is."
faq:
  - q: "How much range does an EV lose in winter?"
    a: "In AAA's 2026 lab test at 20°F (−7°C) with the cabin heated to 72°F (22°C), calculated range dropped 39% on average compared with 75°F (24°C). Real losses vary with car, speed and how long each trip is."
  - q: "Does the range come back when it warms up?"
    a: "Yes. The loss comes from a cold battery and from heating the cabin. When temperatures rise, range returns to normal."
  - q: "What's the best way to keep winter range?"
    a: "Precondition the cabin while the car is still plugged in, use seat and steering wheel heaters, keep tires inflated and avoid long stretches at high speed. Those are AAA's recommendations."
  - q: "Can I see my EV's battery temperature on my iPhone?"
    a: "On some cars. EVPeek reads pack temperature on Hyundai, Kia and Genesis models through a Bluetooth OBD-II adapter. On other cars you're limited to what the automaker's app shows."
---

**Short answer:** a cold battery delivers its energy less efficiently, and heating the cabin uses electricity a gas car gets for free from engine heat. In [AAA's 2026 test](https://newsroom.aaa.com/2026/05/aaa-study-reveals-temperature-impacts-on-ev-and-hybrid-performance-efficiency-and-costs), EVs at 20°F (−7°C) with the heater set to 72°F (22°C) lost 39% of their calculated range on average. The range comes back when it warms up. Until then, warm the car while it's plugged in and plan stops with a margin.

## What AAA measured

AAA tested three EVs on a dynamometer, a treadmill for cars, in a room held at different temperatures. Compared with 75°F (24°C):

| Outside temperature | EV efficiency | EV range |
|---|---|---|
| 20°F (−7°C), heat on | down 35.6% | down 39.0% |
| 95°F (35°C), A/C on | down 10.4% | down 8.5% |

Cost moves too. At 20°F, AAA worked out an extra $32.11 per 1,000 miles (1,609 km) charging at home, and $76.93 at public chargers, using US prices from March 2026. Fast charging in the cold is where winter really costs you.

The hot row matters if you're reading this in a Perth or Brisbane summer. Heat costs much less range than cold, but it isn't free.

## What helps

These are AAA's tips, in the order I'd do them:

1. Precondition while plugged in. The heat then comes from the grid, not the battery.
2. Use seat and steering wheel heaters. They warm you with less energy than heating all the air in the cabin.
3. Keep tires inflated. Pressure drops as air gets colder.
4. Ease off on the highway. Sustained high speed costs more range in extreme temperatures.
5. Charge at home when you can, and avoid fast charging you don't need.

## Watching it happen

Here's the frustrating part. Most cars show a range estimate, and many owners check it through the automaker's app. A [J.D. Power study covered by Green Car Reports](https://www.greencarreports.com/news/1135783_study-ev-owners-smartphone-apps-not-happy-with-them) found 70% of EV owners opened the app at least every other drive to check charging and range, and app speed was one of the complaints. And the estimate rarely tells you why it just dropped 20 miles.

I build EVPeek at DeeplyAI to show that "why." On a Hyundai, Kia or Genesis with a Bluetooth OBD-II adapter, it reads the battery management system directly: charge, pack temperature, cell voltages and state of health. On a Tesla it connects over Bluetooth with your own phone key, without your Tesla account or password. Each number carries its source and its age, so a stale value never looks current.

![EVPeek Drive Mode on an IONIQ 5 showing charge, power, energy delivered and pack temperature](/assets/apps/shots/6813466991-2.webp)

*Drive Mode on demo data from an IONIQ 5. Pack temperature comes from the OBD adapter.*

A cold pack temperature at the start of a trip explains a low range estimate better than any guess. Watch it climb as you drive or precondition and you'll see the range settle.

Limits: other EV brands get speed and trip logging from your iPhone's own sensors, not battery data, and the app tells you that's the source. The OBD-II adapter is a separate purchase.

If a cold snap catches you mid-trip, check the forecast at each stop before you leave. [How far ahead you can trust a road trip forecast](/apps/drive-weather/guides/road-trip-forecast-how-far-ahead/) covers what to expect from it.
