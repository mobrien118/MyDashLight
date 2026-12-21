# The kitchen app

![The rides board in Compact view](images/rides-compact.png)

The kitchen app's first screen is everyone's rides for the next two weeks: a column for each kid, then one for
each parent. A kid's column holds their activities and their time in a car; a parent's column
holds their trips out of the house, with dots for who's in the car, and their busy times. A tinted band links a kid's car time to whoever is driving.

Along the top are the clock, the next trip (who leaves when, and where to), and each person's
heading: a kid's points this week and today's Buy or Bring lunch, a parent's trips and driving time
for the week. The board has two views, switched by the button in its top-left corner. The button shows what a tap does: in Compact it says **Expand**, with arrows pointing apart,
and opens Timeline; in Timeline it says **Condense**, with arrows pointing together, and goes back.

- **Compact**, the default, drops the time scale: everything sits in start order, so anything that
  starts later sits lower, in any column, and every card and trip says its own time. Each start
  time is down the left side, beside the cards that start then; where several start close
  together, their times stack in order, centered on those cards. Where there's room it sits well down the card before it (halfway, or thirds for two), so it never looks
  level with something earlier, but never so far that the day gets longer. A
  kid's activity sits level with the trip that takes them, and so does a kid riding along. Nothing
  is cut off: long titles wrap onto a second line, and each card and trip is just as tall as what's
  on it. Something that lasts the rest of the day, like a conference or a trip away, fills its
  column to the bottom of the day. To save room, a note that isn't about a ride goes on the end of
  the time line ("6:30–9:30 · No ride needed"), a trip's home time sits beside its leave time (so a
  trip going straight home doesn't also list leaving its last stop), and trip stops use the cards'
  arrows: "Soccer fields ↓ Cleo" for a drop-off, "↑ Cleo" for a pick-up, "Home ↑ Ben" to collect
  someone at home. Tapping a trip opens its first stop's details; tapping any other stop on it
  opens that stop's own event, so each errand on a trip can be seen and changed.
- **Timeline** spaces everything by the clock, so overlaps and tight handoffs are easy to see.

![The same day in Timeline view](images/rides-timeline.png)

A **Rides | Chores | Lunch** switch at the top flips between this board, the [chores board](chores.md#chores-on-the-board) and the [Lunch tab](lunch.md).

The button just right of it picks the colors, and shows which it's on: a **sun** for light, a
**moon** for dark, or a **circle half filled** to follow the device. Each tap moves to the next one.
Each screen keeps its own choice, so the kitchen can be dark while a phone stays light. Following
the device means Home Assistant's own light or dark setting in its sidebar, and the phone's or
computer's setting anywhere else. A kitchen Raspberry Pi has no dark setting of its own, so pick
the moon there to have it dark.

![The board in dark](images/rides-compact-dark.png)

The next trip at the top keeps its dark banner in both. Its left edge is grey while the trip is
more than half an hour off, then the whole banner warms to orange. Once it's time to leave it turns
green, or red ("Should have left at 3:30 PM") when the driver's phone still shows them at the start
after the arrive-early margin (see [where the driver is](reminders.md)). It goes back as soon as
their phone leaves.

## Moving through the days

The board shows today and the 13 days after it. Under the last day it says where it ends ("That's
everything through Sunday, December 13") with a **Show next week** button that adds the week after,
up to four weeks; it takes a moment while Home Assistant plans those days. The kitchen screen goes
back to two weeks when nobody has touched it for a few minutes, and so does a reload. The column
headings ("7 this week", a parent's trips and driving time) and Needs attention still count just
this week, the first seven days. A day a week or more away is named with its date ("Next trip · Tue
Dec 15") so it isn't mistaken for this week's. The first week is drawn first and the rest a moment
later, so opening the board stays quick on a small computer like a Raspberry Pi.

What's over drops off, so more fits on screen. An activity stays until it has ended
and the drive home is done; a trip, a car ride or a busy time goes once it ends. In Timeline, today
starts just before now, and anything already under way runs in from the top with an open (dashed)
top edge. Today's heading counts what's left ("2 activities left", or "All done for today"), days
before today go altogether, and all-day events stay until their day is over. Nothing that's over
asks for attention any more. Add `?past=show` to the address to keep everything on the board.

There's no row of day buttons taking up the top of the screen: the board is one long scroll
through the days, with each day's heading pinned at the top as you go. Swipe (or drag, or use the
mouse wheel) to move through the days. While the board is moving, the days slide out at its
right edge (a column for each week, so each row is one weekday), each with dots for what's on and a red count for what needs sorting out; tap one to go
straight there. They tuck away a moment later, leaving a small tab beside the board to pull them
out again. Tapping a day's date also goes to that day and brings out the others. Once you've moved
off today (or, in Timeline, well away from now), a **Today** button appears at the bottom to jump
back. Add `?daypicker=off` to the address to leave out the days at the edge.

## Needs attention and changing a ride

The **Needs attention** list shows chores that are overdue or due today (each with a quiet `+2`: what doing it now would earn), then ride problems in the next 48 hours (no driver, late, a kid
waiting, a parent still at work, a kid double-booked) with the suggested fixes, plus heads-ups
for today and tomorrow. Late means getting there after the arrive-by time (or the start); getting
there right on time, with no margin left for traffic, is only a heads-up ("No time to spare"). Problems later on show in red on their day's heading ("1 to sort
out") and as a red count on that day at the board's edge. Tap any activity, car or trip to change who drives each way, whether the driver
stays, who's taken along, and the arrive-by time. **Really starts later** is for a game put in
as the time to be there: set when the game itself starts, and the board shows it then, with
"Arrive by" in front. A repeating activity asks whether to change just
that day or every time. If a kid is skipping one, tap **Not attending**: it stays on the board,
crossed out, with no rides planned, and it no longer counts as a clash. When a kid is
double-booked, each event's name in the Needs attention card opens that event, so the one being
skipped is a tap away. Each change is saved in the event's notes on Google straight away.

![Changing a ride: who drives each way, who stays, who rides along](images/ride-editor.png)

Anything with notes people wrote in Google Calendar (an activity, a parent's own event, an
all-day event or an event for nobody) has a small note mark. Rest the mouse on it, or hold a
finger on it for half a second, to read the notes in a bubble. Only what people wrote shows, not
the `--- Rides ---` or `--- Lunch ---` block (or loose ride lines) MyDashLight keeps there. Lifting
the finger after a hold doesn't open the event, so a quick tap still opens it as always. A tap
anywhere, scrolling or Escape puts the bubble away; tabbing to it with the keyboard shows it too.

## Where to open it

Both are signed in to Home Assistant:

- **Rides** in Home Assistant's sidebar. This works in the Home Assistant app on a phone too, laid out
  for the small screen.
- `<your Home Assistant URL>/mydashlight-kitchen`, a full-screen page for the kitchen screen. After
  three minutes without a touch it closes anything open and scrolls back to now. To set up a
  Raspberry Pi as the kitchen screen, see [kiosk/README.md](../kiosk/README.md).

<p>
  <img src="images/phone-rides.png" alt="Rides on a phone" width="300" />
  <img src="images/phone-chores.png" alt="Chores on a phone" width="300" />
</p>

## Pairing the kitchen screen

![The kitchen page waiting to be paired](images/pairing.png)

A kitchen screen has no keyboard, so instead of a password it pairs:

1. The kitchen page shows a code, like `KQ7M-4TXP`, and a QR code.
2. On your phone, scan the QR code (or open `<your Home Assistant URL>/mydashlight?pair` and type
   the code), check the code matches, and press **Allow**. You need to be a Home Assistant admin.
3. The screen is signed in to Home Assistant as you, and opens the board.

Home Assistant keeps the screen signed in as long as it's used, and drops the sign-in after 90 days
unused. To sign the screen out, open your Home Assistant profile, go to **Security**, and delete
the refresh token for `<your Home Assistant URL>/mydashlight-kitchen`; the screen shows a new code.
Only the screen that showed the code can collect the sign-in, so seeing the code isn't enough. A
browser already signed in to Home Assistant at the same address skips pairing, and the pairing page
also offers **Sign in with a password instead**.

## On-screen keyboard and pointer

The kitchen page brings its own keyboard: it slides up when a text box is clicked or tapped, the
same with a mouse or a touchscreen. For a screen with a real keyboard, add `?keyboard=off` to the
address.

The mouse pointer hides after 3 seconds without movement and comes back when the mouse moves.
Add `?cursor=show` to keep it on screen.

## Screen settings

Either address can pick how it opens, so each screen can have its own:

| Add to the address | Does |
| --- | --- |
| `?view=compact` | Opens rides in Compact view |
| `?view=timeline` (or `?view=full`) | Opens rides in Timeline view |
| `?page=chores` | Opens on the chores board instead of rides |
| `?page=lunch` | Opens on the Lunch tab instead of rides |
| `?past=show` | Keeps activities and trips that are over on the board, for checking what happened |
| `?daypicker=off` | Leaves out the days that slide out at the board's edge while scrolling |
| `?keyboard=off` | Hides the on-screen keyboard, for a screen with a real keyboard |
| `?cursor=show` | Keeps the mouse pointer on screen |

Combine them with `&`, for example `<your Home Assistant URL>/mydashlight-kitchen?page=chores&view=compact`.
You can still switch by tapping; the kitchen screen goes back to its page and view after three
minutes without a touch. Without a `view`, the board opens in whichever view was last picked in that
browser, or Compact if none was; without a `page`, it opens on rides.

The app is built from `frontend/` into `custom_components/mydashlight/frontend`, so a HACS update
brings it along.
