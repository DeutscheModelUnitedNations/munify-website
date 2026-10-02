---
sidebar_position: 5
title: Participants
description: Finding, filtering and exporting participants, the participant file (user card), and the delegation, individual and supervisor views
---

# Participants

**Participants** lists every person connected to the conference: delegation members, individual participants (custom roles), supervisors and team members. From here you open a person's **participant file** to see and change everything about them.

## The participant table

![The participant table with search, the "Accepted" filter chip and the Filters, Columns and Export CSV buttons](/img/screenshots/delegator/management/participants-table.jpg)

- **Search** searches across all visible columns.
- The table opens with the filter **Accepted = Yes**, i.e. only people who have a role (or are team members/supervisors). Active filters are shown as chips next to the search; click the **×** on a chip to remove it. The number next to the search shows how many of all entries match.
- Click a column header to sort by it.
- **Export CSV** downloads exactly what you see: the currently filtered rows with the currently visible columns.
- Click a row to open the person's [participant file](#the-user-card).

### Filters

**Filters** opens a side panel with a filter for nearly every column: text filters (contains / equals …) for names, email or nation, checkboxes for the type of participation, committee and the payment and postal status (each with the number of matching people), and *All / Yes / No* switches for attendance and acceptance. **Clear all filters** resets everything.

![The Filters panel](/img/screenshots/delegator/management/participants-filters.jpg)

### Columns

**Columns** chooses which columns are shown, grouped into personal data (ID, name, email, phone, date of birth, gender, pronouns, food preference, city, country), participation (type, nation, committee, school, head delegate, assigned role, team member, attendance plan), status (fee payment, postal registration, guardian consent, media consent, attendance …) and computed values (age at conference, birthday during conference …). **Show all** and **Reset to defaults** are at the top. Your choice is stored in your browser.

![The Column Configuration panel](/img/screenshots/delegator/management/participants-columns.jpg)

## The user card

Clicking a person — in this table, in the [seat plan](./seats), in the [search](./getting-started#search-ctrlk) or in any of the views below — opens their **participant file** (user card) on top of the current page. The URL contains `?userCard=<id>`, so you can share a link to it with a colleague.

![The participant file of a delegation member, showing the header and the Details tab](/img/screenshots/delegator/management/participants-usercard.jpg)

### Header

The header shows the name, pronouns, user ID (click to copy) and badges for the current role (nation flag, committee, head delegate, …) or warnings like *No assignment* or *Not applied*. On the right are the actions:

- **Generate Badge** — only if your instance has a badge generator configured; opens the name badge for this person.
- **Impersonation** — see DELEGATOR exactly as this person sees it (see [Impersonation](#impersonation)).
- **Delete Participant** — removes the person **from this conference** with all associated data (delegation membership, status, attendance …). You have to confirm by typing. The account itself is not deleted.
- **Open full page** — opens the same file as a standalone page (`/management/<conference>/user/<id>`).

### Tabs

Which tabs are shown depends on the person's role:

| Tab                | Content                                                                                                                                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Details**        | Legal name, personal info (birth date, gender, pronouns, diet), contact info (email and phone with copy/mail/call buttons, address, emergency contacts). If enabled on your instance, **Global Notes** — internal notes about the person that are visible to the team in every conference. |
| **Status**         | The administrative status of the participant, see [below](#status-tab).                                                                                                                                                                                                       |
| **Surveys / Polls** | The person's answers to the conference's [surveys](./surveys).                                                                                                                                                                                                                |
| **Role** / **Delegation** | For individual participants: their application and assigned role. For delegation members: the delegation with school, entry code, committee, members, motivation and experience, plus actions (see [Delegations](#delegations)).                                       |
| **Papers**         | Papers the person submitted, with versions and reviews, and a link to the Paper Hub.                                                                                                                                                                                         |
| **Supervisors** / **Supervisor** | The supervisors connected to this participant, or — for a supervisor — the delegations and participants they supervise, their connection code and attendance plan.                                                                                     |
| **Conferences**    | The person's history: in which earlier conferences they took part and in which role.                                                                                                                                                                                         |

### Status tab

The status tab holds everything the team tracks per participant. Most fields have three states — *pending* (hourglass), *problem* (warning sign) and *done* (check mark) — and are changed with one click:

- **Fee Payment** — usually set automatically from [Fee Payment](./payments).
- **Binding Registration**, **Parental Agreement** (only for participants who are minors at the time of the conference) and **Media Usage Agreement** — the signed postal documents, usually set in [Postal Registration](./postal-registration).
- **Document number** — the number written on the person's postal documents. Enter one and save, or use the arrow button to assign the next free number.
- **Media Status** — what the person agreed to regarding photos: not set, not allowed, partially allowed, or allowed.
- **Attendance** — whether the person was present at the conference; this decides whether they get a certificate.

![The Status tab with fee payment, binding registration, media agreement, document number, media status and attendance](/img/screenshots/delegator/management/usercard-status.jpg)

Further down, **Access & Attendance** shows the person's **Access Card ID** (the physical card or badge used at the venue, see [Access Flow](./access-flow)) and an **Attendance Log** where you can record a check-in for a specific occasion by hand. Below that, admin actions let you, for example, download the person's certificate.

![The Access & Attendance section with access card ID and attendance log](/img/screenshots/delegator/management/usercard-status-bottom.jpg)

:::note
If a person has never had a status, the tab says so. This is normal — the status entry is created with the first change.
:::

## Impersonation

Impersonation lets you use DELEGATOR as the selected person, for example to understand a support request or to see exactly what a participant sees on their dashboard. While impersonating, the header turns yellow and shows a **Stop** button to end it. Everything you do happens in the name of that person, so be careful with changes. Impersonation requires the identity provider of your instance to support it.

## Delegations

The **Delegations** view (`/management/<conference>/delegations`, reachable via the [search](./getting-started#search-ctrlk) or from a participant file) lists all delegations with their codename, entry code, whether they have applied, their assigned role, school, number of members and number of role applications. Click a delegation to open its details:

- the assigned nation or NSA, entry code, school (editable with the pencil), motivation, experience and the roles the delegation applied for,
- the **delegation members** with their committees (the card icon opens a member's participant file),
- the **supervisors** of the delegation,
- **Actions**: **Rotate Code** generates a new entry code (the old one stops working — use this if a code was shared with the wrong people); **Committee Assignment** distributes the members to the committees of the assigned nation; **Head Delegate** chooses a different head delegate,
- **Danger Zone**: **Revoke Application** sets the delegation back to "not submitted", so the members can change their application again.

![The delegation details with members, supervisors, actions and danger zone](/img/screenshots/delegator/management/delegations-drawer-actions.jpg)

In the **Committee Assignment** dialog, each member is a row and each committee of the delegation's nation is a column; click **+** to put a member into a committee. **Reset** removes all committee assignments of the delegation.

![The Committee Assignment dialog](/img/screenshots/delegator/management/delegations-committee-modal.jpg)

## Individuals

The **Individuals** view (`/management/<conference>/individuals`) does the same for individual applicants (single participants): name, whether they applied, the roles they applied for, their assigned role, school, motivation and experience. The detail panel shows their supervisors and offers **Revoke Application**.

## Supervisors

The **Supervisors** view (`/management/<conference>/supervisors`) lists all supervisors with whether they plan to be present and how many delegation members and individual participants they supervise. The detail panel shows their attendance plan (which you can change), the delegations and participants they supervise, and a link to their participant file.

![The supervisor details with attendance plan and supervised delegations](/img/screenshots/delegator/management/supervisors-drawer.jpg)
