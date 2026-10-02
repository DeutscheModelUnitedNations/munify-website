---
sidebar_position: 2
title: Calendar
description: Building the conference schedule with days, tracks, places and entries
---

# Calendar

The **Calendar** is the conference schedule shown on the dashboards. Participants see it once **Show calendar for participants** is enabled in the [settings](./settings#feature-toggles); team members always see it. A red line marks the current time, based on the [conference time zone](./settings#general).

The schedule is built from four building blocks, each with its own tab:

| Building block | Purpose                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Days**       | The days of the conference.                                                                                                    |
| **Tracks**     | Parallel columns within a day, e.g. one per committee. Tracks are defined per day.                                             |
| **Places**     | Venues with address, map location, directions and site plan.                                                                  |
| **Entries**    | The actual events: a name, start and end time, optionally a track, a place and a room.                                         |

## Preview

The **Preview** tab shows the calendar as participants see it: one tab per day, the tracks as columns and the entries as blocks. Entries without a track span all columns (e.g. the opening ceremony or lunch). Use the **Track** filter to look at a single track.

![The calendar preview of day 1 with three tracks, the opening ceremony and lunch spanning all tracks, and the red "now" line](/img/screenshots/delegator/management/calendar-preview.jpg)

## Days

**Add day** with a name (e.g. "Day 1" or "Friday"), the date and a sort order. Each day has three actions:

- **Export day** — downloads the day with its tracks and entries as a file,
- **Edit**,
- **Delete** (removes the day with all its entries).

When adding a day, you can use **Import from file** to load a previously exported day — the dialog shows how many tracks and entries will be imported. This is handy for reusing the schedule of a previous conference or a similar day.

![The Days tab](/img/screenshots/delegator/management/calendar-days.jpg)

## Tracks

Choose the day at the top, then **Add track** with a name, an optional description and a sort order (left to right). A typical setup is one track per committee or per room.

![The Tracks tab with three tracks for day 1](/img/screenshots/delegator/management/calendar-tracks.jpg)

## Places

**Add place** to describe a venue:

- **Name** and **Address**
- **Plus Code** — paste a Plus Code from Google Maps (e.g. `84W3+7X Kiel`) and click the locate button to fill in **Latitude** and **Longitude** automatically. Short codes need a city name. The map shows the result.
- **Directions** — how to get there, e.g. by public transport
- **Info / Warnings** — e.g. "bring your ID card"
- **Website** and a **Site plan (PDF)** participants can download

![The Edit place dialog with address, Plus Code, coordinates, map, directions and info](/img/screenshots/delegator/management/calendar-place-modal.jpg)

## Entries

Choose the day (and optionally a track) at the top. **Add entry** opens a dialog with:

- **Name** and **Description**
- **Start time** and **End time** — DELEGATOR warns if the end is before the start, or if the entry overlaps with another entry on the same track
- **Track** — a single track, or *All tracks* for events that concern everyone
- **Color** — the category, which also determines the color in the calendar: Session, Workshop, Logistics, Social Event, Ceremony, Break, Highlight or Info
- **Icon** — a [Font Awesome](https://fontawesome.com/icons) icon name, e.g. `flag` or `utensils`; a preview is shown next to the field
- **Place** and **Room**

![The Edit entry dialog](/img/screenshots/delegator/management/calendar-entry-modal.jpg)

Each entry in the list can be **duplicated**, **moved to another day**, edited or deleted. **Copy entries to day** copies all entries of the selected day to another day — tracks are matched by name, so create the same tracks on the target day first.

![The Entries tab with the entries of day 1](/img/screenshots/delegator/management/calendar-entries.jpg)
