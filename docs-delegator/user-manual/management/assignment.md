---
sidebar_position: 1
title: Assignment
description: Assigning nations, non-state actors and custom roles to the applicants with the Assignment Assistant
---

# Assignment

After the registration deadline, every submitted application has to be given a role: delegations get a nation or a non-state actor, individual applicants get a custom role (or are turned into a delegation). DELEGATOR does this with the **Assignment Assistant**, a separate tool that works on a snapshot of the registration data in your browser and then writes the result back in one step.

## The four steps

The **Assignment** page guides you through the process:

![The Assignment page with the four numbered steps](/img/screenshots/delegator/management/assignment-page.jpg)

1. **Download current registration data** — saves a JSON file with the conference, all delegations (members, applications, supervisors) and all individual applicants.
2. **Start Assignment** — opens the Assignment Assistant. Upload the file you just downloaded there and work through the assistant (see below). At the end, export the result as a JSON file.
3. **Choose File** — select the exported result file.
4. **Apply Assignment** — writes the result into DELEGATOR. A message confirms when it has been applied.

Applying the result:

- assigns the nations and non-state actors to the delegations and the custom roles to the individual participants,
- carries out the **splits** and **merges** of delegations you made in the assistant (the original delegations are replaced by the new ones; members and supervisors are carried over),
- turns individual applicants you converted into delegations into real delegations.

Applicants without a role remain in the conference, but without an assignment — they count as *rejected* in the [statistics](./statistics). The file must come from the same conference; otherwise it is refused.

:::warning
Participants see their assignment only once you switch the conference to the **Preparation Phase** (see [conference status](./settings#conference-status)). This gives you time to check the result — in [Seats](./seats), [Participants](./participants) and [Plausibility](./plausibility) — before announcing it.
:::

After the assignment, delegation members still have to be distributed to the committees of their nation. The head delegate (or a supervisor) can do this in the conference dashboard; the team can do it in the delegation's [Committee Assignment](./participants#delegations) dialog.

## The Assignment Assistant

The assistant (`/assignment-assistant`) is currently only available in German. It runs entirely in your browser: your work is stored as a **project** in the browser's local storage, so you can close it and continue later under *Gespeicherte Projekte* ("saved projects") on its start page. Projects are not shared with your team and are lost if you clear your browser data — use the download button at the top right to save the current state as a file at any time.

The assistant has five tabs, which you work through from left to right.

### 1. Sichtung (review)

All applications, filterable by school and searchable. For each application you see the members (with age and gender), school, motivation, experience and the roles applied for. You can:

- give a **rating** of 0.5 to 5 stars,
- add a **note** for yourself,
- **flag** (highlight) the application,
- **disqualify** it, so it is excluded from the automatic assignment.

Ratings and flags influence the automatic assignment, so take this step seriously.

![The review tab with school filter and an application card with rating, note, flag and disqualify buttons](/img/screenshots/delegator/management/assistant-sighting.jpg)

### 2. Gewichtung (weighting)

The automatic assignment uses the *Hungarian method*, an algorithm that finds the assignment with the lowest total "cost". Each application's cost for a role is the rank the applicants gave that role (1st choice, 2nd choice, …). Here you set how the review affects this:

- **Nullbewertung** (neutral rating, default 2.5) — the rating that counts as neutral. Applications without a rating are treated as neutral.
- **Multiplikator** (rating multiplier, default 1) — `(rating − neutral rating) × multiplier` is added as a bonus. Example: rating 3, neutral 2, multiplier 2 → bonus of 2. Set it to 0 to ignore ratings.
- **Markierungsbonus** (flag bonus) — bonus (or, if negative, penalty) for flagged applications.
- **Handicap für Nicht-Wünsche** (penalty for unwanted roles, default −50) — how bad it is to give an application a role it did not apply for.

Disqualified applications are never assigned automatically.

### 3. Singles (individual applicants)

Assign individual applicants to the custom roles by dragging them from the pool into a role. Applicants who should take part as a delegate instead can be dropped on **Zu Delegation** ("to delegation") — they are then treated as a one-person delegation in the next step. Do this step before the delegation assignment.

![The singles tab with the pool of individual applicants and the custom roles](/img/screenshots/delegator/management/assistant-singles.jpg)

### 4. Zuweisung (assignment)

On the left are the roles (nations and NSAs), grouped by the number of seats; on the right are the delegations, grouped by size. Assign them

- **automatically** with **Auto-Zuteilung** per size category — start with the **largest** size, otherwise small delegations fill up roles that bigger ones would need, or
- **manually** by dragging a delegation onto a role.

You can also **split** a delegation into smaller ones by dragging it onto the split symbol at the bottom of the screen, and **merge** delegations by dropping them onto the same role (if there are enough seats). Delegations that did not get one of their wishes are marked with a red shadow.

![The assignment tab with roles on the left and delegation size categories on the right](/img/screenshots/delegator/management/assistant-assignment.jpg)

### 5. Zusammenfassung (summary)

An overview of excluded applications, splits and merges. People who were not assigned should receive a personal rejection, and delegations that were split or merged a personal message. When you are happy with the result, export it with the download button at the top right and continue with step 3 on the Assignment page.
