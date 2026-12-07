"""Outside calendars end to end: shown on the board, added to the family calendar, kept in step
when the feed moves or drops an event, all removed at once, and set up under Configure."""

from __future__ import annotations

from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker, AiohttpClientMockResponse
from yarl import URL

from custom_components.mydashlight.const import DOMAIN

from .common import BEN, FAMILY, OPTIONS, FakeGoogle, make_entry, setup_credentials

NOW = "2026-11-30T15:00:00+00:00"  # 9 AM in Central time, a Monday
FEED_URL = "https://club.example/calendar.ics"
CLUB = {"id": "club", "name": "Westside Rec", "url": FEED_URL, "people": [BEN], "match": ["(Red)"], "show": True}


def event(uid: str, title: str, start: str, end: str, extra: str = "") -> str:
    return (
        f"BEGIN:VEVENT\r\nUID:{uid}\r\nSUMMARY:{title}\r\nDTSTART;TZID=America/Chicago:{start}\r\n"
        f"DTEND;TZID=America/Chicago:{end}\r\nLOCATION:Rec Center\r\n{extra}END:VEVENT\r\n"
    )


PRACTICE = "1st/2nd Grade (Red) Practice"
EVENTS = {
    "e1": event("e1", PRACTICE, "20261201T170000", "20261201T175000", "DESCRIPTION:Bring shin guards\r\n"),
    "e2": event("e2", PRACTICE, "20261208T170000", "20261208T175000"),
    "e3": event("e3", "PreK (Blue) Practice", "20261201T170000", "20261201T175000"),
    "e4": "BEGIN:VEVENT\r\nUID:e4\r\nSUMMARY:Pajama Day (Red)\r\nDTSTART;VALUE=DATE:20261203\r\nEND:VEVENT\r\n",
}


class Feed:
    def __init__(self, aioclient_mock: AiohttpClientMocker) -> None:
        self.events = dict(EVENTS)
        self.status = 200
        aioclient_mock.get(FEED_URL, side_effect=self._handle)

    async def _handle(self, method: str, url: URL, data: Any) -> AiohttpClientMockResponse:
        body = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\n" + "".join(self.events.values()) + "END:VCALENDAR\r\n"
        return AiohttpClientMockResponse(method, url, status=self.status, text=body)


@pytest.fixture(autouse=True)
async def setup(hass: HomeAssistant, freezer: FrozenDateTimeFactory) -> None:
    await hass.config.async_set_time_zone("America/Chicago")
    freezer.move_to(NOW)
    await setup_credentials(hass)


@pytest.fixture
def google(aioclient_mock: AiohttpClientMocker) -> FakeGoogle:
    return FakeGoogle(aioclient_mock)


@pytest.fixture
def feed(aioclient_mock: AiohttpClientMocker) -> Feed:
    return Feed(aioclient_mock)


async def load(hass: HomeAssistant, feeds: list[dict[str, Any]] | None = None) -> MockConfigEntry:
    entry = make_entry({**OPTIONS, "outside_calendars": [CLUB] if feeds is None else feeds})
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    # The outside calendars are first read in the background, after the plan.
    await hass.async_block_till_done(wait_background_tasks=True)
    return entry


async def outside(hass: HomeAssistant) -> dict[str, Any]:
    plan = await hass.services.async_call(DOMAIN, "get_plan", {"days": 7}, blocking=True, return_response=True)
    assert isinstance(plan, dict)
    found = plan.get("outside")
    assert isinstance(found, dict)
    return found


async def reread(hass: HomeAssistant, entry: MockConfigEntry) -> None:
    await entry.runtime_data.outside.async_refresh()
    await hass.async_block_till_done()


async def add(hass: HomeAssistant, item: str = "e1|", **extra: Any) -> Any:
    return await hass.services.async_call(
        DOMAIN,
        "add_outside",
        {"feed": "club", "item": item, "people": [BEN], **extra},
        blocking=True,
        return_response=True,
    )


def private(item: dict[str, Any]) -> dict[str, str]:
    return dict((item.get("extendedProperties") or {}).get("private") or {})


async def test_board_shows_only_what_the_filter_keeps(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    await load(hass)
    out = await outside(hass)
    assert out["feeds"] == [
        {
            "id": "club",
            "name": "Westside Rec",
            "people": [BEN],
            "show": True,
            "added": 0,
            "ok": True,
            "auto": False,
            "waiting": 0,
            "waiting_first": None,
        }
    ]
    tuesday = out["days"]["2026-12-01"]
    assert [(i["key"], i["title"], i["start"], i["end"], i["people"], i["alike"]) for i in tuesday] == [
        ("e1|", PRACTICE, 17 * 60, 17 * 60 + 50, [BEN], 2)
    ]
    assert tuesday[0]["place"] == "Rec Center"
    assert tuesday[0]["notes"] == "Bring shin guards"
    assert [(i["title"], i["all_day"]) for i in out["days"]["2026-12-03"]] == [("Pajama Day (Red)", True)]
    assert out["copies"] == {}


async def test_hidden_feed_shows_nothing(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    await load(hass, [{**CLUB, "show": False}])
    out = await outside(hass)
    assert all(not items for items in out["days"].values())
    assert out["feeds"][0]["show"] is False


async def test_add_then_the_copy_follows_the_feed(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    entry = await load(hass)
    assert await add(hass, title="Ben Soccer") == {"added": 1}
    cal, made = google.inserted[0]
    assert cal == FAMILY
    assert made["summary"] == "Ben Soccer"
    assert made["start"] == {"dateTime": "2026-12-01T17:00:00-06:00"}
    assert made["location"] == "Rec Center"
    # The title says who it's for, so there's no For line, only where it came from.
    assert made["description"] == "Bring shin guards\n\n--- Rides ---\nFrom: Westside Rec"
    marks = private(made)
    assert marks["mydashlight_feed"] == "club"
    assert marks["mydashlight_feed_item"] == "e1|"
    assert marks["mydashlight_feed_synced"] == "2026-12-01T23:00:00+00:00|2026-12-01T23:50:00+00:00|Rec Center"

    out = await outside(hass)
    assert out["days"]["2026-12-01"] == []  # Added: it's the family's event now.
    assert out["copies"] == {"made-1": {"feed": "club", "feed_name": "Westside Rec", "gone": False}}
    assert out["feeds"][0]["added"] == 1

    # The club moves it half an hour later and to another field.
    feed.events["e1"] = event("e1", PRACTICE, "20261201T173000", "20261201T182000").replace(
        "Rec Center", "Rec Center Gym B"
    )
    await reread(hass, entry)
    copy = google.event(FAMILY, "made-1")
    assert copy is not None
    assert copy["start"] == {"dateTime": "2026-12-01T17:30:00-06:00"}
    assert copy["location"] == "Rec Center Gym B"
    assert copy["summary"] == "Ben Soccer"  # The family's name for it stays.
    moved = (await outside(hass))["copies"]["made-1"]["moved"]
    assert moved == {
        "was_date": "2026-12-01",
        "was_start": 17 * 60,
        "was_end": 17 * 60 + 50,
        "date": "2026-12-01",
        "start": 17 * 60 + 30,
        "end": 18 * 60 + 20,
        "place": "Rec Center Gym B",
        "was_place": "Rec Center",
    }


async def test_for_line_when_the_title_doesnt_say(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    await load(hass)
    await add(hass, title="Soccer")
    assert google.inserted[0][1]["description"].endswith("--- Rides ---\nFor: Ben\nFrom: Westside Rec")
    # With no title given, it's the names and the feed's title.
    await add(hass, item="e2|")
    assert google.inserted[1][1]["summary"] == f"Ben {PRACTICE}"


async def test_both_changed_asks_first(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    entry = await load(hass)
    await add(hass)
    copy = google.event(FAMILY, "made-1")
    assert copy is not None
    # Someone moved theirs to 5:15, then the club moves it to 5:30.
    copy["start"] = {"dateTime": "2026-12-01T17:15:00-06:00"}
    copy["etag"] = '"changed"'
    feed.events["e1"] = event("e1", PRACTICE, "20261201T173000", "20261201T182000")
    await reread(hass, entry)
    assert copy["start"] == {"dateTime": "2026-12-01T17:15:00-06:00"}
    offer = (await outside(hass))["copies"]["made-1"]["offer"]
    assert (offer["was_start"], offer["start"]) == (17 * 60 + 15, 17 * 60 + 30)
    await hass.services.async_call(DOMAIN, "settle_outside", {"event": "made-1", "choice": "theirs"}, blocking=True)
    assert copy["start"] == {"dateTime": "2026-12-01T17:30:00-06:00"}
    assert "offer" not in (await outside(hass))["copies"]["made-1"]


async def test_keep_ours_stops_asking(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    entry = await load(hass)
    await add(hass)
    copy = google.event(FAMILY, "made-1")
    assert copy is not None
    copy["start"] = {"dateTime": "2026-12-01T17:15:00-06:00"}
    feed.events["e1"] = event("e1", PRACTICE, "20261201T173000", "20261201T182000")
    await reread(hass, entry)
    await hass.services.async_call(DOMAIN, "settle_outside", {"event": "made-1", "choice": "ours"}, blocking=True)
    await reread(hass, entry)
    assert copy["start"] == {"dateTime": "2026-12-01T17:15:00-06:00"}
    assert "offer" not in (await outside(hass))["copies"]["made-1"]


async def test_dropped_by_the_feed(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    entry = await load(hass)
    await add(hass)
    await add(hass, item="e2|")
    del feed.events["e1"], feed.events["e2"]
    await reread(hass, entry)
    copies = (await outside(hass))["copies"]
    assert copies["made-1"]["gone"] is True
    assert copies["made-2"]["gone"] is True
    await hass.services.async_call(DOMAIN, "settle_outside", {"event": "made-1", "choice": "keep"}, blocking=True)
    await hass.services.async_call(DOMAIN, "settle_outside", {"event": "made-2", "choice": "remove"}, blocking=True)
    await reread(hass, entry)
    assert google.deleted == [(FAMILY, "made-2")]
    assert (await outside(hass))["copies"] == {"made-1": {"feed": "club", "feed_name": "Westside Rec", "gone": False}}


async def test_a_feed_that_cant_be_read_changes_nothing(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    entry = await load(hass)
    await add(hass)
    feed.status = 500
    await reread(hass, entry)
    out = await outside(hass)
    assert out["copies"]["made-1"]["gone"] is False
    assert out["feeds"][0]["ok"] is False
    # What it showed last still shows.
    assert [i["key"] for i in out["days"]["2026-12-03"]] == ["e4|"]


async def test_add_all_like_it_then_remove_all(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    await load(hass)
    assert await add(hass, alike=True) == {"added": 2}
    assert [m["start"]["dateTime"] for _, m in google.inserted] == [
        "2026-12-01T17:00:00-06:00",
        "2026-12-08T17:00:00-06:00",
    ]
    google.add(
        FAMILY,
        id="mine",
        summary="Ben Dentist",
        start={"dateTime": "2026-12-02T09:00:00-06:00"},
        end={"dateTime": "2026-12-02T10:00:00-06:00"},
    )
    removed = await hass.services.async_call(
        DOMAIN, "remove_outside", {"feed": "club"}, blocking=True, return_response=True
    )
    assert removed == {"removed": 2}
    assert sorted(google.deleted) == [(FAMILY, "made-1"), (FAMILY, "made-2")]
    assert google.event(FAMILY, "mine") is not None


async def test_google_calendar_as_the_source(hass: HomeAssistant, google: FakeGoogle) -> None:
    club = "club@import.calendar.google.com"
    google.calendars.append({"id": club, "summary": "Club", "accessRole": "reader"})
    google.add(
        club,
        id="g1",
        summary="Tournament (Red)",
        start={"dateTime": "2026-12-05T09:00:00-06:00"},
        end={"dateTime": "2026-12-05T12:00:00-06:00"},
    )
    await load(hass, [{**CLUB, "url": "", "calendar_id": club}])
    out = await outside(hass)
    assert [(i["key"], i["start"]) for i in out["days"]["2026-12-05"]] == [("g1|", 9 * 60)]


async def test_configure_outside_calendars(
    hass: HomeAssistant, google: FakeGoogle, feed: Feed, aioclient_mock: AiohttpClientMocker
) -> None:
    aioclient_mock.get("https://club.example/missing.ics", status=404)
    entry = await load(hass, [])
    result = await hass.config_entries.options.async_init(entry.entry_id)
    result = await hass.config_entries.options.async_configure(result["flow_id"], {"next_step_id": "outside"})
    # None yet: straight to adding one.
    assert result["step_id"] == "outside_edit"
    assert "delete" not in [str(k) for k in result["data_schema"].schema]
    result = await hass.config_entries.options.async_configure(result["flow_id"], {"name": "Club", "show": True})
    assert result["errors"] == {"base": "outside_no_source"}
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"name": "Club", "url": "https://club.example/missing.ics", "show": True}
    )
    assert result["errors"] == {"url": "outside_unreadable"}
    # Adding by itself needs to know who it's for.
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"name": "Club", "url": FEED_URL, "show": True, "auto": True}
    )
    assert result["errors"] == {"people": "outside_auto_people"}
    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {
            "name": " Westside  Rec ",
            "url": "webcal://club.example/calendar.ics",
            "people": [BEN],
            "match": ["(Red)"],
            "arrive_early": 20,
            "built_in": 0,
            "show": True,
            "auto": False,
        },
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    [saved] = entry.options["outside_calendars"]
    assert {k: v for k, v in saved.items() if k != "id"} == {
        "name": "Westside Rec",
        "url": FEED_URL,
        "calendar_id": "",
        "people": [BEN],
        "match": ["(Red)"],
        "show": True,
        "auto": False,
        "arrive_early": 20,
        "built_in": 0,
    }

    # Now it's listed, to change or remove.
    result = await hass.config_entries.options.async_init(entry.entry_id)
    result = await hass.config_entries.options.async_configure(result["flow_id"], {"next_step_id": "outside"})
    assert result["step_id"] == "outside"
    labels = [o["label"] for o in result["data_schema"].schema["outside_calendar"].config["options"]]
    assert labels == ["Westside Rec · For Ben · only “(Red)” · arrive 20 min early", "+ Add an outside calendar"]
    result = await hass.config_entries.options.async_configure(result["flow_id"], {"outside_calendar": saved["id"]})
    assert result["step_id"] == "outside_edit"
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], {"name": "Westside Rec", "url": FEED_URL, "show": True, "delete": True}
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    assert entry.options["outside_calendars"] == []


AUTO = {**CLUB, "auto": True}


async def test_adds_automatically(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    entry = await load(hass, [AUTO])
    # The next two weeks of what the filter keeps, named for who it's for.
    assert sorted((m["summary"], m["start"].get("dateTime") or m["start"]["date"]) for _, m in google.inserted) == [
        ("Ben 1st/2nd Grade (Red) Practice", "2026-12-01T17:00:00-06:00"),
        ("Ben 1st/2nd Grade (Red) Practice", "2026-12-08T17:00:00-06:00"),
        ("Ben Pajama Day (Red)", "2026-12-03"),
    ]
    made = {m["extendedProperties"]["private"]["mydashlight_feed_item"]: m["id"] for m in google.events[FAMILY]}
    # Added ones aren't dashed on the board any more.
    assert all(i["key"] != "e1|" for i in (await outside(hass))["days"]["2026-12-01"])
    await reread(hass, entry)
    assert len(google.inserted) == 3

    # Someone deletes one: it isn't added back.
    first = google.event(FAMILY, made["e1|"])
    assert first is not None
    google.events[FAMILY].remove(first)
    google.trash.setdefault(FAMILY, []).append({**first, "status": "cancelled"})
    await reread(hass, entry)
    assert len(google.inserted) == 3

    # The club drops one nobody touched: it goes too. One with a driver set is asked about.
    pajamas = google.event(FAMILY, made["e4|"])
    assert pajamas is not None
    pajamas["description"] += "\nDrop-off: Sam"
    del feed.events["e2"], feed.events["e4"]
    await reread(hass, entry)
    assert (FAMILY, made["e2|"]) in google.deleted
    assert google.event(FAMILY, made["e4|"]) is not None
    assert (await outside(hass))["copies"][made["e4|"]]["gone"] is True


def lots(n: int) -> dict[str, str]:
    return {
        f"p{d}": event(f"p{d}", PRACTICE, f"202612{d + 1:02d}T170000", f"202612{d + 1:02d}T175000") for d in range(n)
    }


async def test_too_many_at_once_waits_to_be_asked(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    feed.events = lots(12)
    entry = await load(hass, [AUTO])
    assert google.inserted == []
    [info] = (await outside(hass))["feeds"]
    assert (info["waiting"], info["waiting_first"]) == (12, {"title": PRACTICE, "date": "2026-12-01"})
    added = await hass.services.async_call(
        DOMAIN, "answer_outside", {"feed": "club", "add": True}, blocking=True, return_response=True
    )
    assert added == {"added": 12}
    assert (await outside(hass))["feeds"][0]["waiting"] == 0

    # The club moves every one of them at once: none follow, each is asked about instead.
    feed.events = {k: v.replace("T170000", "T180000").replace("T175000", "T185000") for k, v in feed.events.items()}
    await reread(hass, entry)
    assert all(m["start"]["dateTime"].endswith("T17:00:00-06:00") for m in google.events[FAMILY])
    copies = (await outside(hass))["copies"]
    assert len(copies) == 12
    assert all("offer" in c for c in copies.values())


async def test_not_now(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    feed.events = lots(12)
    entry = await load(hass, [AUTO])
    await hass.services.async_call(DOMAIN, "answer_outside", {"feed": "club", "add": False}, blocking=True)
    await reread(hass, entry)
    assert google.inserted == []
    assert (await outside(hass))["feeds"][0]["waiting"] == 0
    # A new one later is added by itself as usual.
    feed.events["new"] = event("new", PRACTICE, "20261213T090000", "20261213T095000")
    await reread(hass, entry)
    assert [m["start"]["dateTime"] for _, m in google.inserted] == ["2026-12-13T09:00:00-06:00"]


async def test_arrive_early_and_times_already_include(hass: HomeAssistant, google: FakeGoogle, feed: Feed) -> None:
    # Marty, 2026-12-07: a team calendar lists the game time, and the family wants to be there
    # 20 minutes early. Its events show that before they're added, and adding writes it.
    await load(hass, [{**CLUB, "arrive_early": 20}])
    shown = (await outside(hass))["days"]["2026-12-01"]
    [practice] = [i for i in shown if i["key"] == "e1|"]
    assert (practice["arrive_early"], practice["built_in"]) == (20, 0)
    [pajamas] = (await outside(hass))["days"]["2026-12-03"]
    assert (pajamas["arrive_early"], pajamas["built_in"]) == (0, 0)  # All day: no times.
    await add(hass, item="e2|", title="Ben Soccer")
    assert google.inserted[0][1]["description"] == "--- Rides ---\nFrom: Westside Rec\nArrive: 20 min early"
    # Changed when adding: that's what's written, not the calendar's setting.
    await add(hass, title="Ben Soccer", arrive_early=5, built_in=15)
    assert google.inserted[1][1]["description"].endswith(
        "--- Rides ---\nFrom: Westside Rec\nArrive: 5 min early\nActual start: 15 min later"
    )
    plan = await hass.services.async_call(
        DOMAIN, "get_plan", {"date": "2026-12-01"}, blocking=True, return_response=True
    )
    assert isinstance(plan, dict)
    [game] = [e for d in plan["days"] for e in d["events"] if e["title"] == "Soccer"]
    assert (game["start"], game["arrive_by"], game["actual_start"]) == (17 * 60, 17 * 60 - 5, 17 * 60 + 15)


async def test_added_automatically_with_the_calendars_times_still_counts_as_untouched(
    hass: HomeAssistant, google: FakeGoogle, feed: Feed
) -> None:
    entry = await load(hass, [{**AUTO, "arrive_early": 15, "built_in": 10}])
    made = {m["extendedProperties"]["private"]["mydashlight_feed_item"]: m for m in google.events[FAMILY]}
    assert made["e2|"]["description"].endswith("Arrive: 15 min early\nActual start: 10 min later")
    # The club drops it: the lines it was added with aren't a change, so it goes by itself.
    del feed.events["e2"]
    await reread(hass, entry)
    assert (FAMILY, made["e2|"]["id"]) in google.deleted
