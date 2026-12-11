"""Constants for MyDashLight."""

from __future__ import annotations

from typing import Final

DOMAIN: Final = "mydashlight"
TITLE: Final = "MyDashLight"

# The two parents the planner routes. These ids are part of the plan the app reads,
# so they stay fixed; the names people see come from the options.
DRIVERS: Final = ("mom", "dad")

CONF_MOM_NAME: Final = "mom_name"
CONF_MOM_ALIASES: Final = "mom_aliases"
CONF_DAD_NAME: Final = "dad_name"
CONF_DAD_ALIASES: Final = "dad_aliases"
CONF_CARPOOLS: Final = "carpools"
CONF_HOME_ADDRESS: Final = "home_address"
"""The street address of home, so events there need no ride."""
CONF_PLANNER: Final = "planner"

CONF_GO_HOME_MARGIN: Final = "go_home_margin"
CONF_TAKE_ALONG_WINDOW: Final = "take_along_window"
CONF_WAITING_AFTER: Final = "waiting_after"
CONF_TOO_EARLY: Final = "too_early"
CONF_TIGHT_SLACK: Final = "tight_slack"
CONF_NO_ADDRESS_TRAVEL: Final = "no_address_travel"

DEFAULT_PLANNER: Final = {
    CONF_GO_HOME_MARGIN: 15,
    CONF_TAKE_ALONG_WINDOW: 45,
    CONF_WAITING_AFTER: 5,
    CONF_TOO_EARLY: 15,
    CONF_TIGHT_SLACK: 3,
    CONF_NO_ADDRESS_TRAVEL: 15,
}

# Google sign-in. calendarlist.readonly lists the calendars to pick from; events reads the
# events and writes who drives into their notes; tasks keeps the chores in Google Tasks.
OAUTH_AUTHORIZE: Final = "https://accounts.google.com/o/oauth2/v2/auth"
OAUTH_TOKEN: Final = "https://oauth2.googleapis.com/token"
SCOPES: Final = (
    "https://www.googleapis.com/auth/calendar.calendarlist.readonly",
    "https://www.googleapis.com/auth/calendar.events",
    "https://www.googleapis.com/auth/tasks",
)
TASKS_SCOPE: Final = SCOPES[-1]

# The kids: a list of {"id", "name", "aliases"}, in the order their lanes are shown. A kid's id
# never changes. (Before 0.19 each kid had their own calendar, and its id is still that kid's id.)
CONF_KIDS: Final = "kids"
CONF_KID_ID: Final = "id"
CONF_NAME: Final = "name"
CONF_ALIASES: Final = "aliases"
CONF_ALL_KIDS: Final = "all_kids"
"""More shortcuts that mean all the kids at the start of a title, besides their initials."""
# The one shared calendar where every family event lives, each title starting with who it's for.
CONF_EVENTS_CALENDAR: Final = "events_calendar"
# Where MyDashLight keeps the kids' lunches: one calendar, each title starting with the kid's name.
CONF_LUNCH_CALENDAR: Final = "lunch_calendar"

UPDATE_SECONDS: Final = 60
PLAN_DAYS: Final = 14
"""What the board shows to start: today and the 13 days after it."""
MAX_PLAN_DAYS: Final = 28
"""How far the board's "Show next week" goes: four weeks, today included."""
DAYS_WANTED: Final = f"{DOMAIN}_days_wanted"
"""Where each open board says how many days it shows, in ``hass.data``, so the plan covers them."""

SIGNAL_PLAN_UPDATED: Final = f"{DOMAIN}_plan_updated"
"""Sent with the config entry when its plan changes, and with None when it stops."""
WS_SUBSCRIBE: Final = f"{DOMAIN}/rides/subscribe"

SERVICE_GET_PLAN: Final = "get_plan"
SERVICE_SET_RIDE: Final = "set_ride"
SERVICE_SET_STAY: Final = "set_stay"
SERVICE_SET_ATTENDING: Final = "set_attending"
SERVICE_SET_ARRIVE_BY: Final = "set_arrive_by"
SERVICE_SET_LEAVE_BY: Final = "set_leave_by"
SERVICE_SET_ACTUAL_START: Final = "set_actual_start"
SERVICE_SET_ACTUAL_END: Final = "set_actual_end"
SERVICE_SET_TAKE_ALONG: Final = "set_take_along"
SERVICE_SET_TAKES: Final = "set_takes"
SERVICE_APPLY_SUGGESTION: Final = "apply_suggestion"
SERVICE_SET_PEOPLE: Final = "set_people"
ATTR_DATE: Final = "date"
ATTR_DAYS: Final = "days"
ATTR_EVENT: Final = "event"
"""An event's ``id`` in the plan."""
ATTR_SIDE: Final = "side"
ATTR_DRIVER: Final = "driver"
ATTR_RIDERS: Final = "riders"
ATTR_BACK_RIDERS: Final = "back_riders"
ATTR_OVERNIGHT: Final = "overnight"
ATTR_SCOPE: Final = "scope"
ATTR_STAY: Final = "stay"
ATTR_ATTENDING: Final = "attending"
ATTR_TIME: Final = "time"
ATTR_KIDS: Final = "kids"
ATTR_MINUTES: Final = "minutes"
ATTR_SUGGESTION: Final = "suggestion"
ATTR_PEOPLE: Final = "people"
SCOPE_THIS: Final = "this"
SCOPE_SERIES: Final = "series"

# Reminders, set on the options' Reminders page. Each person's notifier is a service name in
# the notify domain, such as "mobile_app_robins_phone".
CONF_MOM_NOTIFY: Final = "mom_notify"
CONF_DAD_NOTIFY: Final = "dad_notify"
CONF_KID_NOTIFY: Final = "kid_notify"
"""Each kid's notify service, by kid id."""
CONF_MOM_PERSON: Final = "mom_person"
CONF_DAD_PERSON: Final = "dad_person"
"""Each parent's person in Home Assistant, whose phone says where they are."""
CONF_REMIND_BEFORE: Final = "remind_before"
CONF_CALENDAR_REMINDERS: Final = "calendar_reminders"
"""Save each drive's reminder on its first drop-off event in Google Calendar too."""
CONF_COLOR_NOT_GOING: Final = "color_not_going"
"""Color events nobody is going to red in Google Calendar."""
CONF_NO_DRIVER_ALERTS: Final = "no_driver_alerts"
CONF_NO_DRIVER_HOURS: Final = "no_driver_hours"
"""How many hours ahead a ride with no driver is worth an alert."""
DEFAULT_NO_DRIVER_HOURS: Final = 6
DEFAULT_REMIND_BEFORE: Final = 15
"""Minutes before leaving."""
NOTIFY_OFF: Final = "off"

# Drive times from Google Routes, set on the options' Drive times page.
CONF_ROUTES_KEY: Final = "routes_api_key"
CONF_ROUTES_DAILY_LIMIT: Final = "routes_daily_limit"
CONF_REMOVE_ROUTES_KEY: Final = "remove_routes_key"
DEFAULT_ROUTES_DAILY_LIMIT: Final = 150
"""Lookups a day. 150 a day stays under 5,000 a month."""
ROUTES_PER_UPDATE: Final = 25
ROUTES_AT_ONCE: Final = 4

# Chores, kept in Google Tasks. Templates ("seeds") are tasks on the one seed list; each kid's
# chores are tasks on that kid's list, made from the seeds this many days ahead.
CONF_CHORE_DAYS: Final = "chore_days_ahead"
DEFAULT_CHORE_DAYS: Final = 7
MAX_CHORE_DAYS: Final = 28
CONF_POINTS: Final = "points"
"""Points for chores: the default a chore is worth, the share for doing one late, and how long
after a chore turns late before someone else earns points for it (``open_after``, hours)."""
CONF_POINTS_DEFAULT: Final = "default"
CONF_POINTS_LATE_SHARE: Final = "late_share"
CONF_POINTS_OPEN_AFTER: Final = "open_after"
SEED_LIST_TITLE: Final = "Chore seeds"
KID_LIST_TITLE: Final = "Chores: {name}"
CHORE_UPDATE_SECONDS: Final = 60
SIGNAL_CHORES_UPDATED: Final = f"{DOMAIN}_chores_updated"
"""Sent with the config entry when its chores change, and with None when it stops."""
WS_CHORES_SUBSCRIBE: Final = f"{DOMAIN}/chores/subscribe"
SERVICE_GET_CHORES: Final = "get_chores"
SERVICE_SET_CHORE_DONE: Final = "set_chore_done"
SERVICE_SAVE_CHORE_TEMPLATE: Final = "save_chore_template"
SERVICE_REMOVE_CHORE_TEMPLATE: Final = "remove_chore_template"
ATTR_CHORE: Final = "chore"
ATTR_BY: Final = "by"
ATTR_SKIP: Final = "skip"
ATTR_DONE: Final = "done"
ATTR_TEMPLATE: Final = "template"

# Lunch: a "<Kid> Lunch" all-day event a day for each kid on the lunch calendar, with the Bring or
# Buy pick at the end of its notes. "No School" all-day events on the shared calendar are days off.
CONF_LUNCH_DEFAULTS: Final = "lunch_defaults"
"""Each kid's default lunch, "buy" or "bring", by kid id."""
CONF_LUNCH_FEEDS: Final = "lunch_feeds"
"""Each kid's school menu feed (an iCal address), by kid id."""
CONF_LUNCH_MARKERS: Final = "lunch_markers"
"""What the lunches in each kid's feed start with ("L:"), by kid id, when set."""
MENU_FEED_HOURS: Final = 6
"""How often the menu feeds are read."""
LUNCH_UPDATE_SECONDS: Final = 120
SIGNAL_LUNCH_UPDATED: Final = f"{DOMAIN}_lunch_updated"
"""Sent with the config entry when the lunches change, and with None when they stop."""
WS_LUNCH_SUBSCRIBE: Final = f"{DOMAIN}/lunch/subscribe"
SERVICE_GET_LUNCHES: Final = "get_lunches"
SERVICE_SET_LUNCH: Final = "set_lunch"
ATTR_KID: Final = "kid"
ATTR_DATES: Final = "dates"
ATTR_LUNCH: Final = "lunch"
ATTR_MENU: Final = "menu"
ATTR_DETAILS: Final = "details"
SERVICE_SET_LUNCH_MENU: Final = "set_lunch_menu"

# Outside calendars: what a school, team or club publishes, shown on the board (see outside.py).
# A list of {"id", "name", "url", "calendar_id", "people", "match", "show"}.
CONF_OUTSIDE: Final = "outside_calendars"
OUTSIDE_UPDATE_MINUTES: Final = 30
"""How often the outside calendars are read."""
SERVICE_ADD_OUTSIDE: Final = "add_outside"
SERVICE_REMOVE_OUTSIDE: Final = "remove_outside"
SERVICE_SETTLE_OUTSIDE: Final = "settle_outside"
SERVICE_ANSWER_OUTSIDE: Final = "answer_outside"
ATTR_ADD: Final = "add"
ATTR_FEED: Final = "feed"
ATTR_ITEM: Final = "item"
ATTR_TITLE: Final = "title"
ATTR_ALIKE: Final = "alike"
ATTR_ARRIVE_EARLY: Final = "arrive_early"
ATTR_BUILT_IN: Final = "built_in"
ATTR_CHOICE: Final = "choice"
