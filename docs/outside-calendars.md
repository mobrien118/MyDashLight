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
| **Arrive early** | Optional. For a calendar that lists the real start, like a game at 10:30: how many minutes early to be there. See [Getting there early](#getting-there-early). |
| **Its times already include** | Optional. For a calendar whose times are already when to be there, like a coach who puts a 10:30 game in as 10:15: how many minutes later the game itself starts. |
| **Show on the board** | Turn it off to hide the whole calendar for a while. Nothing added from it changes, and one set to add automatically stops adding. |
| **Add automatically** | Add its events to your calendar by itself, instead of waiting for a tap. Needs **Who it's for**. See [Adding automatically](#adding-automatically). |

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

## Getting there early

Teams often want the kids there before the game. Some calendars list the game time and leave
that to you; others, often a coach's, put in the time to be there instead. Set whichever fits on
the outside calendar, and its games look the same on the board either way: the game at its real
time, with a strip in front saying "Arrive by 10:15".

- **Arrive early** shows on the calendar's dashed events, and an event added from it gets an
  `Arrive: 20 min early` line, so the drive there is planned for then.
- **Its times already include** shows the game at its real time, and an added event gets an
  `Actual start: 15 min later` line. The drive is planned for the event's start, which is already
  when to be there.

Both start out as the calendar's setting when you add an event, and you can change them right
there for that one, or later in the event like any other time. Events added automatically get
the calendar's settings.

Practices and games often need different times. Add the calendar twice, once with **Only events
with** `practice` and once with words only the games have (such as `vs` and `@`), each with its
own times.

## Adding automatically

Some calendars you'd add every event from anyway, like a team's games. Turn on **Add
automatically** and MyDashLight adds its events (the ones the filter keeps) for the next two
weeks, a few more each day, named for who it's for: "Ben 1st/2nd Grade (Red) Practice". They're
ordinary events, kept in step the same way as ones you add by tap. On top of that:

- **An event it drops** that nobody touched (no driver or other ride settings, not moved by you)
  is removed from your calendar too. One you did change is asked about, as below.
- **An event you delete** in Google Calendar isn't added back. Google keeps deleted events for a
  while, hidden link and all, which is how MyDashLight knows.

In case a calendar goes wrong and fills up with junk, it never adds, removes or moves more than
10 events at once by itself. Over that, nothing changes, and Needs attention asks instead:

- "Westside Rec wants to add 40 events": **Add them** or **Not now**. Not now leaves those off
  until Home Assistant restarts; new ones after that are added as usual.
- Too many dropped at once: each one is asked about, as below.
- Too many moved at once: each one stays put, and is asked about as "Use theirs / Keep ours".

Turning **Add automatically** off stops adding; what's on your calendar stays.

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
- **It dropped the event**: nothing is deleted (unless it adds automatically and nobody touched the event). Its card says "Not on Westside Rec any more", and
  Needs attention asks: "Remove it from ours" or "Keep it".
- **It couldn't be read** (the site is down, say): nothing added from it is changed or flagged until
  it can be read again, and the board keeps showing what it showed last.

Only events from today on, up to four months ahead, are kept in step. Earlier copies you made by
hand, before MyDashLight read the calendar, are left alone.

## Taking them back off

Open any event added from an outside calendar and tap **Remove all N added from Westside Rec**,
then tap again to confirm. It deletes every one from today on; past ones stay. They show dashed
again, so you can add back the ones you want. Nothing is ever added back by itself, even from a
calendar set to add automatically.

Deleting an outside calendar in Configure leaves everything added from it on your calendar, as
ordinary events.
