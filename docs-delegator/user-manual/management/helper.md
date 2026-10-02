---
sidebar_position: 3
title: Helper
description: Powerful bulk actions, currently setting the attendance of all participants
---

# Helper

**Helper** contains small but far-reaching scripts. They can overwrite data for the whole conference and cannot be undone, so use them with care. They are only available to **system admins**.

![The Helper page with the "Toggle attendance of all participants" section](/img/screenshots/delegator/management/helper.jpg)

## Toggle attendance of all participants

**Set everyone to "Absent"** or **Set everyone to "Present"** sets the [attendance](./participants#status-tab) of **every** participant of the conference — regardless of their previous status. After a confirmation, the change is applied immediately.

The attendance decides who can download a certificate after the conference (see [Access Flow](./access-flow#attendance-log-vs-attendance-for-certificates)). A typical use is to set everyone to *Present* and then mark the few people who did not come as absent, or to reset everyone to *Absent* before [importing attendance data from CHASE](./import).
