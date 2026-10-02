---
sidebar_position: 2
title: Statistics
description: The conference dashboard with registration, role, progress and demographic statistics
---

# Statistics

**Statistics** is the start page of every conference in the management area. It summarizes the state of the conference on one page, from registration numbers to the age and diet of the participants. All numbers are calculated live from the current data.

![The top of the Statistics page with the filter, the countdowns, the total registrations and the role overview](/img/screenshots/delegator/management/statistics-overview.jpg)

## Filter and countdowns

The **Filter** at the top restricts most charts to a subset of participants:

| Filter          | Includes                                                                   |
| --------------- | -------------------------------------------------------------------------- |
| **All**         | Everyone who registered                                                    |
| **Applied**     | Only registrations that were submitted as an application                   |
| **Not Applied** | Registrations that were started but never submitted                        |
| **Accepted**    | Submitted applications that received a role during [assignment](./assignment) |
| **Rejected**    | Submitted applications that did not receive a role                         |

Next to the filter, two countdowns show the **days until the conference** and the **days until the registration deadline** (negative once the deadline has passed).

## Registrations and roles

- **Total Registrations** always shows all participants, regardless of the filter: total, applied, accepted, rejected and not applied, plus a bar with the share of each group. The small number below a value is the change compared to the selected [historical record](#historical-comparison).
- **Role Overview** shows how many applicants have a role, how many delegations have been assigned a nation or non-state actor, and how many delegation members, single participants and committee seats are filled.
- **Participant Distribution** splits the conference into delegation members, single participants and supervisors.
- **Single Participants** lists every custom conference role (e.g. press, judges) with the number of participants in it.

## Supervisors

**Supervisor Overview** counts the registered supervisors, how many of them are accepted (because participants they supervise received a role) and how many plan to attend the conference in person. The **Detailed Breakdown** combines both: accepted and present, accepted and absent, rejected and present, rejected and absent.

![The Supervisor Overview with acceptance and attendance charts and the detailed breakdown](/img/screenshots/delegator/management/stats-supervisors.jpg)

## Waiting list

If the conference has a [waiting list](./waiting-list), this card shows how many people are on it, how many of them have already been assigned, and how many entries are visible or hidden.

## Postal registration and payment progress

Once roles have been assigned, **Postal & Payment Progress** tracks every participant with a role:

- **Postal Registration** and **Fee Payment** show the share of participants whose status is *Done*, with the numbers for *Done*, *Pending* and *Problem* underneath. The statuses are set in [Postal Registration](./postal-registration) and [Fee Payment](./payments).
- **Completion Overview** shows how many participants have completed neither, only the postal registration, only the payment, or both.

## Committee fill rates

For every committee, **Committee Fill Rates** compares the number of delegation members assigned to it with the number of seats available. Use this during [assignment](./assignment) to spot committees that are empty or overbooked.

## Papers

As soon as participants have submitted papers (position papers, working papers, …), a papers card shows how many there are and in which review status they are.

## Registration timeline

The **Registration Timeline** plots the cumulative number of registrations over time, split into delegation members, single participants and supervisors. Like the total registrations, it always includes everyone, regardless of the filter.

![The Registration Timeline chart](/img/screenshots/delegator/management/stats-timeline.jpg)

## Demographics

The lower half of the page describes who is coming:

- **Age Distribution** — average age per group (nation delegates, NSA participants, each custom role) and a histogram of ages. Open **Committee Age Averages** to see the average age per committee.
- **Nationality Distribution** — the nationalities of the participants.
- **School Statistics** — schools with the number of delegations and members they send.
- **Diet** and **Gender** — tables per participant group (delegation members, single participants, supervisors, team members), useful for catering and accommodation planning.
- **Geographic Distribution** — a map of where participants live, based on their postal codes. The map currently only knows German postal codes.

## Historical comparison

Every time you open the Statistics page, DELEGATOR stores a snapshot of the numbers **locally in your browser**, at most one per day. Under **Historical Comparison** you choose which earlier snapshot the current numbers are compared with; the differences appear as small numbers below the values at the top of the page.

Because the snapshots live in your browser, they are not shared with your team and are lost when you clear your browser data or switch devices.

![The Historical Comparison card with the snapshot selection](/img/screenshots/delegator/management/stats-history.jpg)
