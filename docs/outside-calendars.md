# Outside calendars

A school, a team or a club often publishes its own calendar: dress-up days, early dismissals, a
gym's classes, a league's games. MyDashLight can show those on the board without copying them
into your family calendar. They show dashed and grey until someone taps one and adds it.

![Adding a class from an outside calendar](images/outside-add.png)

## Setting one up

Press **Configure** on the MyDashLight integration and pick **Outside calendars**. For each one:

| Field | What it does |
| --- | --- |
| **Name** | What the board calls it, such as "Westside Rec". |
| **Link** | Its iCal link (`https://…` or `webcal://…`, often called "subscribe" or "add to calendar" on the school's or club's site). |
| **Or one of your Google calendars** | Instead of a link, a calendar already in your Google account, such as one you subscribed to there. Use one or the other. |
| **Who it's for** | The kids (or parents) whose columns its events go in. Leave it empty for everyone: then its events go in the row across the top of each day. |
| **Only events with** | Optional. One word or phrase per line; only events whose title has one of them show. A gym that lists every class in the building needs this, such as `(Red)` for one kid's level. |
| **Show on the board** | Turn it off to hide the whole calendar for a while. Nothing added from it changes. |

Setting a calendar up is configuration, so it lives in Home Assistant. Everything that changes
your family calendar, adding events or removing them, is done on the board.

## On the board

An outside event for one of the kids is a dashed card in their column, with the calendar's name
under it. It has no rides, doesn't count as an activity, and never clashes with anything. An all-day
event, or one for nobody's column, is a dashed chip in the row across the top of its day.

Tap one to add it to your family calendar. Pick who it's for (the calendar's people are picked to
start with) and check the name it gets, "Ben Youth Climbing (Red)" by default. When the calendar has
more events with the same title from today on, **All N like it** adds those too (up to four months
ahead). Once added, it's an ordinary event: it gets rides, reminders and everything else, and its
dashed card goes away.

## Keeping added events in step

Each event added from an outside calendar keeps a hidden link to where it came from, and its notes
say so in the Rides block:

```
--- Rides ---
From: Westside Rec
```

Every half hour MyDashLight reads each outside calendar again:

- **It moved the event** (a new day, time or place): yours moves with it, and its card says "Moved
  by Westside Rec · was 4:30" until the event is over. The name, rides and notes you set stay.
- **You changed it too**: yours is left as you had it, and **Needs attention** asks: "Use theirs"
  or "Keep ours". Keeping yours stops asking until they change it again.
- **It dropped the event**: nothing is deleted. Its card says "Not on Westside Rec any more", and
  Needs attention asks: "Remove it from ours" or "Keep it".
- **It couldn't be read** (the site is down, say): nothing added from it is changed or flagged until
  it can be read again, and the board keeps showing what it showed last.

Only events from today on, up to four months ahead, are kept in step. Earlier copies you made by
hand, before MyDashLight read the calendar, are left alone.

## Taking them back off

Open any event added from an outside calendar and tap **Remove all N added from Westside Rec**,
then tap again to confirm. It deletes every one from today on; past ones stay. They show dashed
again, so you can add back the ones you want. Nothing is ever added back by itself.

Deleting an outside calendar in Configure leaves everything added from it on your calendar, as
ordinary events.
