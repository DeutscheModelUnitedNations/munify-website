---
sidebar_position: 6
title: Running Votes
description: Setting up and conducting show-of-hands, roll-call, and device-based votes
---

# Running Votes

The **Voting** page (Alt+4) is where you set up and run any vote. If a vote is already active — maybe started from another device — you'll see a "Vote in progress" warning with a **"Resume Vote"** button that reopens it with its original settings.

## Setting up a vote

1. **Type of Voting** — choose **Vote by Show of Hands**, **Roll Call Vote**, or **Device-Based Vote** (hidden if your conference doesn't support multi-device voting, e.g. the offline demo).
2. **Majority** — Simple, Absolute, or Two-Thirds, plus whether abstentions are allowed.
3. For a device-based vote only: set the **Voting Window** in seconds (5–300, default 20) — how long delegates get to cast their vote from their own device.
4. **Vote Title** — pick a preset or type your own; shown to everyone, defaults to "Vote" if left blank.
5. Click **Start Vote**.

![The voting setup form, showing vote type, majority settings, and vote title](/img/screenshots/chair/voting-setup.jpg)

## Show of hands

Steps through **In Favor → Against → (Abstain, if enabled) → Evaluation**. At each stage, click (or press Space/↑) to tally votes as you count raised placards; a progress bar compares your count to the number of delegates present, warning you if you've counted more votes than there are people, or confirming a match. **Forward** advances a stage, becoming **Publish** on the last tally and then **Close** once you're done.

![A show-of-hands vote in progress, tallying votes In Favor and Against](/img/screenshots/chair/voting-show-of-hands.jpg)

## Roll call vote

The same one-at-a-time delegation walkthrough as attendance roll call, but recording a vote instead: **Con** (`J`), **Abstain** (`K`, if allowed), **Pro** (`L`) — each choice auto-advances to the next delegation. A live result chart updates as you go; after the last delegation you land on an Evaluation screen with **Close**.

## Device-based vote

You don't cast anything here — delegates vote from their own device, which pops up automatically for them. Your screen shows a live countdown, a list of who hasn't voted yet, and (once the countdown ends) the revealed result with a **Close** button. There's no way to end it early — the countdown is the only path to results, which stay hidden while voting is in progress.

## Reading results

Whichever method you use, the outcome (**Adopted** / **Rejected**) is determined automatically against the majority threshold you set, calculated from delegates currently marked present.
