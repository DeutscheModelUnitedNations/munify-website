---
sidebar_position: 1
title: Plausibility
description: Automatic checks for participants whose age or data does not fit their role
---

# Plausibility

The **Plausibility Report** checks all participants of the conference for common problems and lists everyone who should be looked at. Run it after the registration and again before the conference.

![The Plausibility Report with the overview table and the list of participants who are too old](/img/screenshots/delegator/management/plausibility.jpg)

The overview table shows each check with a green tick (no findings) or a red cross and the number of findings. Below, every check with findings lists the affected people; the card button opens their [user card](./participants#the-user-card).

| Check                          | Who is listed                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Participant too young**      | Delegates and individual participants younger than about 13.                                               |
| **Participant too old**        | Delegates and individual participants between about 21 and 25 — usually too old for a school conference.  |
| **Should be a supervisor**     | Delegates and individual participants aged about 26 or older, who most likely registered in the wrong role. |
| **Should not be a supervisor** | Supervisors younger than about 21.                                                                         |
| **Incomplete or invalid data** | Participants and supervisors whose profile is missing required information (e.g. address or birth date).  |

:::note
The age limits are built into DELEGATOR and are calculated from 1 January of the **current year**, not from the conference date. Treat the results as hints, not as decisions — there are good reasons for exceptions.
:::

What to do with a finding depends on the case: contact the person, correct their data, move them to a different role (e.g. remove them and add them as a supervisor in [Seats](./seats)), or simply accept the exception.
