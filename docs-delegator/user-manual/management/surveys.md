---
sidebar_position: 3
title: Surveys
description: Asking participants to choose between options, with capacity limits, live results and CSV exports
---

# Surveys

**Surveys / Polls** let participants choose one option out of several — for example a workshop, an excursion or a T-shirt size. Each option can have a capacity limit, and you can follow the answers live and export the lists.

Surveys are shown on the dashboard of participants who have a role, once the conference is past the registration phase. Each participant picks exactly one option and can change their choice until the deadline.

:::caution Known issue
Surveys can be managed by **Project Management**, **Participant Care** and system admins. Currently, however, a system admin who is not also a team member of the conference gets an *Access denied* error when creating a survey. Until this is fixed, add yourself to the team in [Team Management](./team-management) first.
:::

## The survey list

![The survey list with one live survey, its actions and a summary of answers per option](/img/screenshots/delegator/management/survey-list.jpg)

**Create Survey** asks for a **title**, a **description** and a **deadline** (in the [conference time zone](./settings#general)). New surveys start as drafts, *Not visible for participants*.

Each survey in the list shows its status, description and a summary (deadline, total answers, answers per option compared to the limit) together with its actions:

- **Show for participants** / **Hide from participants** — publish or unpublish the survey.
- **Archive** / **Unarchive** — archived surveys are hidden from participants' dashboards and collected under *Archived surveys*; use this for surveys that are over.
- **Edit** and **Delete** — deleting also deletes all answers.
- **Show selection on dashboard** — shows the participant's choice on their dashboard even when the survey section is collapsed. Useful once the choice matters, e.g. "Your workshop: Rhetoric Training".

Click a survey's title to open its detail page.

## Options

On the detail page, open the **Settings** tab. Under **Survey Details** you can edit the title, description and deadline. Under **Options**, **Create Option** adds a choice with a **title**, a **description** and a **Capacity Limit** — the maximum number of participants who can pick it (`0` for unlimited). Once an option is full, nobody else can choose it. Options can be edited or deleted; each shows how many answers it has.

![The Settings tab of a survey with its details and options](/img/screenshots/delegator/management/survey-settings.jpg)

:::tip
Create all options before you publish the survey, so early participants see the full choice.
:::

## Results

The **Results** tab shows

- **Participation** — how many of the eligible participants have answered,
- **Distribution** and **Option Comparison** — answers per option,
- **Answers Over Time** — how the answers developed until now.

![The Results tab with participation gauge, distribution, option comparison and answers over time](/img/screenshots/delegator/management/survey-results.jpg)

Below, **Answers** lists, per option, the participants who chose it (click to expand; click a person to open their [user card](./participants#the-user-card)), and **Not Yet Assigned Participants** lists everyone who has not answered yet.

**Export Data** downloads CSV files: all results, the participants who have not answered, and one list per option (with name, email, birth date, pronouns, role and committee) — e.g. to hand over to the workshop leaders.

![The answers per option, the list of participants without an answer and the export buttons](/img/screenshots/delegator/management/survey-results-bottom.jpg)

A participant's answers are also shown in the *Surveys / Polls* tab of their [user card](./participants#tabs).
