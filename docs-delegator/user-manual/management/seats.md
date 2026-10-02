---
sidebar_position: 4
title: Seats
description: The seat plan of the conference — who holds which nation, non-state actor or custom role, and adding people to seats directly
---

# Seats

**Seats** shows every seat of the conference and who currently holds it. It is the place to check how full the conference is and to put a person on a specific seat by hand — for example to fill a gap after the [assignment](./assignment), or to place someone from the [waiting list](./waiting-list).

The page has four sections: nation seats, non-state actor seats, single participants and supervisors.

## Nation seats

The first table is a matrix of all nations (rows) and committees (columns). The header shows, per committee, the number of filled seats compared to the available seats, and the last column does the same per nation.

![The top of the seat matrix with committee abbreviations, fill counts and download buttons](/img/screenshots/delegator/management/seats-header.jpg)

Each cell shows what is going on with that nation's seats in that committee:

| Cell                         | Meaning                                                                                                                                                                                      |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Grey dot(s)                  | The nation is not represented in this committee.                                                                                                                                             |
| Initials                     | The seat is taken. Click the initials to open the person's [user card](./participants#the-user-card).                                                                                        |
| Green **+**                  | The seat is free. Click it to add a person (see below).                                                                                                                                      |
| Orange **⚠**                 | The seat is free, but the delegation holding this nation still has members who are not assigned to a committee. Assign them first (see [Assignment](./assignment)) before adding someone new. |
| Blue hourglass               | The delegation holding this nation has enough members, but they have not been distributed to the committees yet.                                                                           |

![Part of the seat matrix, showing one taken seat (CB) for Iran in the HRC and free seats for other nations](/img/screenshots/delegator/management/seats-after-add.jpg)

The download button above each committee column exports a CSV file of that committee's delegation members (alpha-3 code, nation, first name, last name, email) — handy for chairs.

## Adding a person to a seat

1. Click a green **+** on the seat you want to fill.
2. Enter the person's **email address or user ID**. The person must already have a DELEGATOR account. As soon as the account is found, the dialog shows the person and the target seat.
3. Click **Add Participant**.

![The Add Participant dialog with a found user and the target seat "Iran / HRC"](/img/screenshots/delegator/management/seats-add-modal.jpg)

If no delegation holds the nation yet, DELEGATOR creates one and adds the person to it, already assigned to the chosen committee. If a delegation exists, the person joins it.

:::tip
From the [waiting list](./waiting-list) you can jump to this page with a person preselected. A yellow banner at the top then shows **who you are assigning**, and all **+** buttons are highlighted — just click the seat and confirm.
:::

## Non-state actor seats

The second table lists all non-state actors (NSAs) with the people representing them and the number of filled vs. available seats. Adding a person works the same way as for nations. The download button next to the heading exports all NSA representatives as CSV.

![The Non State Actor Seats table](/img/screenshots/delegator/management/seats-nsa.jpg)

## Single participants

Custom conference roles (e.g. press, judges, secretary-general) are filled by single participants. The table shows each role with its current holders. Add people with **+**; the download button exports all single participants as CSV.

![The Single Participants table with custom roles and their holders](/img/screenshots/delegator/management/seats-single.jpg)

## Supervisors

The last section lists all supervisors (teachers, group leaders) registered for the conference. You can add a supervisor in the same way; the dialog additionally asks whether the supervisor **plans to attend the conference** in person. The download button exports all supervisors as CSV.

![The Supervisors section](/img/screenshots/delegator/management/seats-supervisors.jpg)
