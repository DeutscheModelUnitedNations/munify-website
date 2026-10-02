---
sidebar_position: 3
title: Fee Payment
description: Matching incoming bank transfers to participants with payment references
---

# Fee Payment

Participation fees are paid by bank transfer. To match a transfer on your bank statement to the right people, DELEGATOR works with **payment references**.

## How participants pay

Once **Allow Payments** is enabled in the [settings](./settings#feature-toggles), participants find a payment page in their dashboard. There they choose for whom they want to pay — themselves, their whole delegation, or (as a supervisor) a group of participants — and click **Generate Transaction Reference**. DELEGATOR creates a **transaction** with a unique ID, calculates the amount from the [fee](./settings#banking-information) and shows the bank details with the ID as the transfer reference (also as a GiroCode QR code for banking apps).

This means one bank transfer can cover several participants, and each transfer carries an ID you can look up.

## Booking an incoming transfer

![The Fee Payment page with the latest confirmed transaction and the reference search](/img/screenshots/delegator/management/payments-page.jpg)

1. Take the reference from the bank statement and enter it in **Reference Search** (or paste it and press <kbd>Enter</kbd>).
2. A panel shows the transaction: ID, creation date, **amount** and all **referenced users** with their current payment status. The card icon next to a person opens their [user card](./participants#the-user-card).
3. Compare the amount with the transfer, then:
   - **Mark as Recieved** (<kbd>Alt</kbd>+<kbd>A</kbd>) — the transaction is marked as received and the fee payment of **all referenced users** is set to *done*.
   - **Mark as Problem** — sets the payment of all referenced users to *problem*, e.g. if the wrong amount was transferred. Clear it up with the payer and update the status later.
4. The panel closes and you can search for the next reference.

![The transaction panel with the amount, three referenced users and the Mark as Problem / Mark as Recieved buttons](/img/screenshots/delegator/management/payments-drawer.jpg)

If a transaction has already been marked as received, the panel says so and shows the date — so you notice duplicate transfers.

At the top of the page, DELEGATOR shows the **latest confirmed transaction** with its date. When you process statements in chronological order, this tells you where you left off.

:::tip
You can also find a transaction with the [search](./getting-started#search-ctrlk) (<kbd>Ctrl</kbd>+<kbd>K</kbd>). The payment status of a single person can always be changed by hand in their [status tab](./participants#status-tab), e.g. for cash payments.
:::
