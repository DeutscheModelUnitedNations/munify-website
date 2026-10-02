---
sidebar_position: 4
title: Import
description: Importing attendance data from CHASE to decide who receives a certificate
---

# Import

**Import** brings data from other systems into DELEGATOR. Currently, this is the attendance recorded in [CHASE](/chase), the MUNify chairing software used during the committee sessions.

## Import attendance data from CHASE

CHASE records for every delegate whether they were present at each roll call. In CHASE's attendance dashboard, **Export Attendance Data** produces a JSON file meant for this import (see the [CHASE documentation](/chase/user-manual/chair/roll-call-attendance)).

![The attendance import with the threshold and the table of participants considered present](/img/screenshots/delegator/management/import.jpg)

1. Choose the exported file. DELEGATOR calculates an **attendance rate** for every delegate in the file: the share of roll calls at which they were present.
2. Set the **Threshold**. Everyone with an attendance rate at or above it is listed under **Present**, everyone below under **Absent**. The default is 20 %.
3. Check both tables — e-mail, role, committee and attendance rate. Click a row to see details.
4. Click **Save** under a table to set the [attendance](./participants#status-tab) of everyone in it to *present* or *absent*.

Only the people listed in the file are changed; the attendance of everyone else stays as it is. Delegates are matched by their **e-mail address**, so delegates in CHASE without a linked account are skipped. The import cannot be undone — but you can always correct individual participants in their user card.

:::tip
To start from a clean state — e.g. everyone absent — use [Helper](./helper) before the import.
:::
