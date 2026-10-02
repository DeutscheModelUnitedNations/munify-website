---
sidebar_position: 10
title: Team Management
description: Inviting people to the conference team and assigning team roles
---

# Team Management

**Team Management** (also called *Team Coordination* on the team dashboard) is where the conference team is put together. It is available to **Project Management** and **Team Coordinators** of the conference, and to system admins. You reach it from the management navigation or from the team member dashboard.

## Team roles

Every team member has exactly one role in the conference:

| Role                    | Access                                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Project Management**  | The full management area including conference settings, and Team Management.                                          |
| **Participant Care**    | The management area except conference settings, committees, NSAs and custom roles (see [Getting Started](./getting-started#who-has-access)). |
| **Team Coordinator**    | Team Management, to organize the team without access to participant data.                                              |
| **Reviewer**            | The Paper Hub, to review papers submitted by participants.                                                             |
| **Member**              | The team dashboard (calendar, attendance scanner, links), without access to management or participant data.            |

## Team members

The **Team Members** list shows everyone on the team with name, e-mail, role and whether their profile is complete. Search, sort, choose columns and export the list with the buttons above the table.

![The Team Members list with roles and profile status](/img/screenshots/delegator/management/team-members.jpg)

For each member you can open their [user card](./participants#the-user-card) or **remove** them from the team (after a confirmation). To change someone's role, remove them and invite them again with the new role.

## Inviting people

1. Click **Invite Members** and enter one or more e-mail addresses, separated by commas, semicolons or new lines. Click **Check Emails**.
2. DELEGATOR checks each address and shows its status: *New user*, *Account exists*, *Already member* or *Pending invitation*. Addresses that are already on the team cannot be selected again. If your instance has an organization domain configured, addresses from other domains are marked with a warning.
3. Choose the **role** for each selected address and click **Send Invitations**.

![The invite dialog with the status of each address and the role selection](/img/screenshots/delegator/management/team-invite-roles.jpg)

People who already have a DELEGATOR account are added to the team directly. Everyone else receives an e-mail with an invitation link; they join the team with the chosen role as soon as they log in through the link.

## Pending invitations

**Pending Invitations** lists all invitations that have not been accepted yet, with role, status, expiry date (invitations are valid for 7 days) and who sent them. For each invitation you can

- **copy the invitation link**, e.g. to send it through another channel,
- **resend** the invitation e-mail,
- **revoke** the invitation.

![The Pending Invitations list](/img/screenshots/delegator/management/team-invitations.jpg)
