---
sidebar_position: 1
title: Getting Started
description: Who can access the management area, how to get there, and how it is organized
---

# Getting Started with Management

The management area (everything under `/management` in DELEGATOR) is where the conference team runs a conference: configuring it, looking after participants, assigning roles, tracking payments and postal documents, and communicating with everyone involved.

## Who has access

Access is granted per conference. You see a conference in the management area if one of the following applies:

| Access level                  | How you get it                                                                                                | What you can do                                                                                                                                                         |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **System admin**              | The `admin` role in your identity provider (set up by whoever runs your DELEGATOR instance)                   | Everything, in **every** conference. Only system admins can create new conferences.                                                                                    |
| **Project Management**        | Team role `Project Management` in a conference (see [Team Management](./team-management))                     | Everything in that conference, including conference settings, committees, non-state actors and custom roles, and managing the team.                                    |
| **Participant Care**          | Team role `Participant Care` in a conference                                                                  | Everything participant-related in that conference: participants, delegations, assignment, payments, postal registration, waiting list, surveys, calendar, announcements. |

The main difference between Project Management and Participant Care is the conference structure: only Project Management (and system admins) can change the conference settings, committees, non-state actors and custom conference roles. Other team roles (Reviewer, Team Coordinator, Member) do not have access to the management area.

:::tip
If you are on the team but cannot open the management area, ask your project management to check the role you were given in [Team Management](./team-management).
:::

## Getting there

Team members reach the management area from their conference dashboard: open the conference under **Dashboard** and click **Administration** in the team member dashboard.

![The team member dashboard of a conference with the Administration, Attendance Scanner, Team Coordination and Paper Hub tiles](/img/screenshots/delegator/management/team-dashboard.jpg)

You can also go directly to `/management`. There you see every conference you have access to, together with your authorization for it (`SYSTEM_ADMIN`, `PROJECT_MANAGEMENT` or `PARTICIPANT_CARE`). Click **Open** to enter a conference.

![The Administration page listing all conferences with the user's authorization and an Open button](/img/screenshots/delegator/management/conference-selection.jpg)

## Creating a conference

System admins create new conferences with the **Create Conference** link below the conference list. A conference is created from a JSON file that describes its basic data, committees, non-state actors and custom roles in one go:

```json
{
  "$schema": "https://<your-delegator-domain>/schemata/seed",
  "conference": {
    "title": "MUN Demo 2028",
    "longTitle": "Model United Nations Demo Conference 2028",
    "location": "Kiel, Germany",
    "website": "https://example.org",
    "language": "Deutsch",
    "startAssignment": "2027-12-01T00:00:00+01:00",
    "startConference": "2028-03-10T09:00:00+01:00",
    "endConference": "2028-03-13T17:00:00+01:00"
  },
  "committees": [
    {
      "name": "General Assembly",
      "abbreviation": "GA",
      "nations": ["DE", "FR", "US", "BR", "IN", "NG"],
      "numOfSeatsPerDelegation": 2
    },
    { "name": "Security Council", "abbreviation": "SC", "nations": ["US", "FR", "GB", "CN", "RU"] }
  ],
  "nsa": [
    {
      "name": "Amnesty International",
      "abbreviation": "AI",
      "seatAmount": 2,
      "description": "Human rights NGO",
      "fontAwesomeIcon": "fa-candle-holder"
    }
  ],
  "customConferenceRole": [
    { "name": "Press", "description": "Conference newspaper team", "fontAwesomeIcon": "fa-newspaper" }
  ]
}
```

A few rules the file has to follow:

- Dates are ISO 8601 timestamps with a time zone. `startAssignment` must be before `startConference`, which must be before `endConference`.
- Committee and NSA abbreviations must be unique and shorter than 6 characters.
- Nations are given as ISO alpha-2 codes (`DE`, `FR`, …). Only UN member states are accepted, and each committee needs at least one.
- `numOfSeatsPerDelegation` (committees) and `seatAmount` (NSAs) default to 1.

The JSON schema at `/schemata/seed` on your DELEGATOR instance describes the format exactly. If you reference it in `$schema`, editors like VS Code validate the file and suggest fields while you write it.

After you choose the file, DELEGATOR validates it immediately. Errors are listed in detail; if everything is fine you see **Validation Successful** and can click **Create Conference**. The new conference starts in the status *Before registration starts* and shows up in the conference list. Everything else (texts, registration deadlines, fees, documents, …) is then configured in [Settings](./settings).

![The Create Conference page after a valid file has been chosen](/img/screenshots/delegator/management/create-conference.jpg)

## Finding your way around

Inside a conference, the side navigation groups the management pages the same way this guide does:

- **Statistics** — the conference at a glance ([Statistics](./statistics))
- **Settings** — conference configuration ([Settings](./settings))
- **Seats** — all committees, nations, non-state actors and custom roles with who holds them ([Seats](./seats))
- **Participants** — every person registered for the conference ([Participants](./participants))
- **Waiting List** — people waiting for a free spot ([Waiting List](./waiting-list))
- **Workflows** — [Assignment](./assignment), [Postal Registration](./postal-registration), [Fee Payment](./payments), [Access Flow](./access-flow)
- **Communication** — [Announcements](./announcements), [Calendar](./calendar), [Surveys](./surveys)
- **Maintenance** — [Plausibility](./plausibility), [Cleanup](./cleanup), [Helper](./helper), [Import](./import), [Downloads](./downloads)
- **Team Management** — the conference team ([Team Management](./team-management))

The arrow at the top of the navigation collapses it to icons only. **Back** returns to the conference list.

![A conference's Statistics page with the side navigation on the left and the search button in the header](/img/screenshots/delegator/management/management-layout.jpg)

### Search (Ctrl+K)

Press <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> on macOS) or click **Search** in the header to open the search palette. It finds:

- **Pages** of the management area (also by German or English keywords, e.g. "pay" or "Zahlung"),
- **Configuration** sections, so you can jump straight to a specific setting,
- **Participants**, **delegations** (by school, entry code, nation …) and **payment transactions** of the conference,
- users who exist in DELEGATOR but are **not in this conference**.

Navigate the results with the arrow keys and open one with <kbd>Enter</kbd>. Selecting a person opens their user card (see [Participants](./participants#the-user-card)).

![The search palette with page and configuration results for the query "pay"](/img/screenshots/delegator/management/command-palette.jpg)
