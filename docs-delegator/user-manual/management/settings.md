---
sidebar_position: 3
title: Settings
description: Configuring a conference — general data, committees and agenda items, status and features, links, banking information and document templates
---

# Settings

**Settings** holds the configuration of the conference. Only **Project Management** and system admins can change it.

The page is split into six tabs. Each tab starts with a short explanation of what it contains. You can switch tabs without losing changes: tabs with unsaved changes show a small counter, and the **Save Settings** button at the bottom shows how many changes are pending in total.

## Saving changes

Changes on the tabs *General*, *Status & Features*, *Links & Content*, *Banking Information* and *Documents & Templates* are saved together with **Save settings (n changes)**. Before anything is written, a confirmation dialog lists every changed field with its old and new value, grouped by tab. Check it and confirm with **Save** — the new configuration takes effect for all users immediately.

![The Confirm Save dialog listing two changed fields with their old and new values](/img/screenshots/delegator/management/settings-save-preview.jpg)

Committees and agenda items (second tab) are saved separately, directly in their dialogs.

## General

Basic information shown on the conference's public pages and dashboards:

- **Conference Name** (short title, e.g. "MUN-SH 2027") and **Full Name**
- **Location**, **Conference Language** and **Website**
- **Conference Image** — the picture shown on the conference card
- **Conference Emblem** — an SVG used as the emblem on resolutions. Without one, the UN emblem is used.
- **Conference Logo** — shown in the dashboard header. Without one, the emblem is used.
- **Start of assignment** — this is the **registration deadline**: after this point no new applications can be submitted and the assignment can begin.
- **Grace Period (in minutes)** — how long after the deadline applications are still accepted, to catch last-minute submissions. The resulting technical deadline is shown below the field in your time zone.
- **Conference start date** and **Conference end date**
- **Conference Timezone** — the time zone of the conference location; it controls the "now" marker in the [calendar](./calendar).

![The General tab](/img/screenshots/delegator/management/settings-general.jpg)

## Committees and agenda items

This tab lists all committees of the conference. Committees themselves are defined when the conference is [created](./getting-started#creating-a-conference); here you can:

- **Edit** a committee: change its name and abbreviation, and set a **resolution headline**. The headline is used at the top of resolutions in this committee — useful in languages where the article depends on the committee's grammatical gender (e.g. "Die Generalversammlung" vs. "Der Sicherheitsrat").
- **Add agenda items** with the form at the bottom: choose the committee, enter a title and an optional teaser text, and **Save**. Agenda items are the topics participants write papers on in the Paper Hub, and they are passed on to CHASE.
- **Edit** or **delete** an agenda item with the buttons next to it. If papers have already been submitted for an item, the delete dialog says how many, and you have to type the item's title to confirm.

![The Committees and Agenda Items tab with one agenda item in the General Assembly](/img/screenshots/delegator/management/settings-committees.jpg)

## Status & features

### Conference status

The conference status controls what participants see and can do. It follows the phases of a conference:

| Status                        | What participants experience                                                                                                                                                  |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Before registration starts** | The conference exists but is not open yet. Use this phase to prepare everything.                                                                                             |
| **Registration Phase**        | Participants can register and form delegations until the registration deadline (*Start of assignment* plus grace period). Assignments can already be made, but are not visible to participants yet. |
| **Preparation Phase**         | Set this when the assignment is complete and you want to announce the results. Participants see their roles and the information on postal registration and payment, and can access materials. |
| **Active Conference**         | Set this shortly before the conference starts. Attendance is tracked.                                                                                                         |
| **After the conference**      | Participants can download their certificates. Before switching to this status, set the **Attendance** switch for everyone who was present — certificates are only issued to them (see [Access Flow](./access-flow#attendance-log-vs-attendance-for-certificates)). |

The status does **not** change automatically. Always move it forward only: going back loses no data, but it confuses participants and can lead to unexpected behavior.

### Feature toggles

Independently of the status, four switches turn individual features on or off:

- **Allow Payments** — participants see the payment information (see [Banking information](#banking-information) and [Fee Payment](./payments)).
- **Allow Postal Registration** — participants can download their postal documents (see [Documents & Templates](#documents--templates) and [Postal Registration](./postal-registration)).
- **Paper Submission Open** — participants can submit papers in the Paper Hub.
- **Show calendar for participants** — participants see the [calendar](./calendar).

![The Status & Features tab with the feature toggles and the conference status](/img/screenshots/delegator/management/settings-status.jpg)

## Links & content

External links shown on the dashboards. A link only appears when it is set:

- **Link to the preparation guide** — shown to participants and to the team.
- **Team Wiki Link** and **Services Page Link** — shown only on the team member dashboard.

![The Links & Content tab](/img/screenshots/delegator/management/settings-links.jpg)

## Banking information

The participation **Fee** and the bank account participants transfer it to: **Bank Name**, **IBAN**, **BIC**, **Account Holder** and **Currency**. Participants see these details (together with a personal payment reference) once *Allow Payments* is enabled.

![The Banking Information tab](/img/screenshots/delegator/management/settings-payments.jpg)

## Documents & templates

### Postal registration

The **address** participants send their signed documents to (name, street, address line 2, ZIP, city, country), and up to four PDF templates:

- **Base PDF for the contract**
- **Base PDF for the consent form of the parent or guardian**
- **Base PDF for image usage consent**
- **PDF for the terms and conditions**

When a participant downloads their postal documents, DELEGATOR combines the templates into one PDF and prints the recipient address, the participant's name and date of birth and a barcode onto it. The barcode identifies the participant when the letter arrives (see [Postal Registration](./postal-registration)). Leave room for these fields in your templates and use **Generate test document** to check the layout with sample data before enabling postal registration.

### Certificate of participation

The **Base-PDF for the certificate**. DELEGATOR adds the participant's name and a signed QR code, which anyone can use to verify that the certificate is genuine. **Generate test document** shows a sample certificate.

![The Documents & Templates tab](/img/screenshots/delegator/management/settings-documents.jpg)
