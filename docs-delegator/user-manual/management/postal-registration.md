---
sidebar_position: 2
title: Postal Registration
description: Processing the signed documents participants send by post, using a barcode scanner or the camera
---

# Postal Registration

Participants have to send signed documents by post: the binding registration (contract), the media usage agreement and — for participants who are minors at the time of the conference — the parental agreement. They download these documents from their dashboard once **Allow Postal Registration** is enabled in the [settings](./settings#feature-toggles). DELEGATOR generates them from your [templates](./settings#documents--templates) and prints a square **Data Matrix code** in the top right corner that identifies the participant.

The **Postal Registration** page is built for processing the incoming letters quickly, ideally with a handheld barcode scanner.

## Scanning a letter

![The Postal Registration page with the hotkey hints, the camera setting and the code entry field](/img/screenshots/delegator/management/postal-scanner.jpg)

1. Scan the Data Matrix code on the letter. A handheld scanner simply "types" the code into the **Code entry** field. Alternatively, enable **Use camera for code scanning** to scan with your device's camera, or type the user ID by hand and press <kbd>Enter</kbd>.
2. A panel opens with the participant's name and date of birth and the status of each document.
3. Check the documents and record the result (see below).
4. Close the panel with <kbd>Esc</kbd> and scan the next letter.

![The postal registration panel for one participant after "Confirm all"](/img/screenshots/delegator/management/postal-drawer.jpg)

## Recording the result

Each document — **Binding Registration**, **Parental Agreement** (only shown for minors; otherwise the panel says *No parental consent required*) and **Media Usage Agreement** — can be set to *pending* (hourglass), *problem* (warning sign) or *done* (check mark). Use *problem* for documents that are incomplete, unsigned or otherwise need follow-up.

**Media Status** records what the participant agreed to regarding photos: *not allowed*, *partially allowed* or *allowed*.

**Document number** — write a running number on each letter so you can find it again later. Press <kbd>Alt</kbd>+<kbd>N</kbd> (or the arrow button) to give the participant the next free number, or enter one by hand and save.

The keyboard shortcuts make the usual case a matter of seconds:

| Shortcut                                        | Effect                                                                                          |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| <kbd>Alt</kbd>+<kbd>A</kbd> / **Confirm all**    | Sets all required documents to *done* and the media status to *allowed*.                        |
| <kbd>Alt</kbd>+<kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> | Sets the media status to *not allowed* / *partially allowed* / *allowed*.               |
| <kbd>Alt</kbd>+<kbd>N</kbd>                      | Assigns the next document number.                                                               |
| <kbd>Esc</kbd>                                   | Closes the panel.                                                                               |

The button with the card icon at the top of the panel opens the participant's full [user card](./participants#the-user-card).

:::caution Known issue
For a participant who has no status entry yet, **Confirm all** currently fails with the message *User not found*. Assign the document number (<kbd>Alt</kbd>+<kbd>N</kbd>) or set any single status first — this creates the entry — and then use **Confirm all**.
:::

## Where the results show up

The statuses set here appear in the participant's [status tab](./participants#status-tab), in the *Postal Registration* column of the [participant table](./participants#the-participant-table) and in the *Postal & Payment Progress* of the [statistics](./statistics#postal-registration-and-payment-progress). Participants see the status of their documents on their own dashboard.
