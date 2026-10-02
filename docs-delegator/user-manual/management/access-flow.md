---
sidebar_position: 4
title: Access Flow
description: Checking identities at the venue, handing out access cards and logging attendance
---

# Access Flow

The **Access Flow** is meant for the registration desk at the venue. For each arriving participant you scan their badge, check their identity, link a physical **access card** (e.g. an RFID card or a card with a barcode) to them and log their arrival — all in one go.

## Setting up the desk

![The Access Flow page with the occasion field, camera setting and code entry](/img/screenshots/delegator/management/access-page.jpg)

- **Occasion for this session** — a label for what you are logging, e.g. *Check-in Day 1* or *Opening Ceremony*. Each processed participant gets an attendance log entry with this label. Leave it empty if you only want to hand out access cards. The value is remembered in your browser, so you don't have to re-enter it for every participant.
- **Camera setting** — enable **Use camera for code scanning** to scan with the device camera instead of a handheld scanner.
- **Code entry (UserId)** — where the scanned code lands. Participant badges carry the user ID as a barcode; you can also type or paste a user ID and press <kbd>Enter</kbd>.

## Processing a participant

After scanning, the **Identity Check** panel opens:

![The Identity Check panel with name, date of birth, committee and nation, and the Access Card ID field](/img/screenshots/delegator/management/access-drawer.jpg)

1. Compare **given name**, **family name** and **date of birth** with the participant's ID document. If something is wrong, click the field to correct it right there.
2. The panel also shows the participant's role (committee and nation, NSA or custom role, or *Supervisor*).
3. The cursor is already in **Access Card ID** — scan or type the ID of the access card you hand out. If the participant already has a card, its ID is pre-filled.
4. Press **Save & Next** (<kbd>Alt</kbd>+<kbd>A</kbd>). DELEGATOR saves the access card ID, creates an attendance log entry for the occasion (if one is set), closes the panel and is ready for the next scan. <kbd>Esc</kbd> closes the panel without saving.

The card button at the top of the panel opens the participant's [user card](./participants#the-user-card), where the access card ID and the attendance log are shown in the status tab.

## Attendance log vs. attendance for certificates

DELEGATOR keeps two separate kinds of attendance information:

- The **attendance log** — individual check-ins with an occasion and a time, recorded here, by the *Attendance Scanner* on the team dashboard, or by hand in the user card. It tells you who was where and when, and serves as **evidence** of attendance.
- The **Attendance** switch in the participant's [status tab](./participants#status-tab) — a simple yes/no that decides whether the participant can download a **certificate** after the conference.

Logging a check-in deliberately does **not** set the Attendance switch: releasing certificates is a **manual decision** by the team. Use the attendance log as a basis for that decision, then set the switch for everyone who should get a certificate — in the [user card](./participants#status-tab), for everyone at once with [Helper](./helper), or from CHASE data with [Import](./import) — before you move the conference to *After the conference*.

:::tip
For quick check-ins without access cards (e.g. at the start of each session), team members can use the **Attendance Scanner** on their team dashboard. It only records attendance log entries.
:::
