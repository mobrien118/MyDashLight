"""Events nobody is going to turn red in Google Calendar, and back when someone is again."""

from __future__ import annotations

from dataclasses import replace
from datetime import datetime
import time
from typing import Any

from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant
import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.mydashlight.colors import ColorWrite, color_writes
from custom_components.mydashlight.const import DOMAIN
from custom_components.mydashlight.google import NOT_GOING_COLOR, NOT_GOING_MARK
from custom_components.mydashlight.settings import HubSettings
from custom_components.mydashlight.week import WeekInput, build_week

from .common import AVA, BEN, FAMILY, OPTIONS, FakeGoogle, google_error, make_entry, setup_credentials, timed
from .test_week import DIRECTORY, ROLES, SCHOOL, TODAY, TZ, at, ev, week

MORNING = datetime(2026, 11, 3, 9, tzinfo=TZ)
MARKED = ((NOT_GOING_MARK, "1"),)


def piano(**extra: Any) -> dict[str, Any]:
    return timed("piano", "Piano", at(3, "16:00"), at(3, "17:00"), location=SCHOOL, **extra)


def test_not_going_turns_red() -> None:
    w = week({AVA: [piano(description="Attending: no")]}, days=2)
    assert color_writes(w.days, MORNING, TZ) == [ColorWrite(AVA, "piano", w.days[0].refs["piano"].etag, True)]


def test_the_old_no_prefix_counts_too() -> None:
    w = week({AVA: [piano(summary="NO Piano")]}, days=2)
    assert [(x.event_id, x.not_going) for x in color_writes(w.days, MORNING, TZ)] == [("piano", True)]
    # "No-bake cookies" isn't the prefix.
    w = week({AVA: [piano(summary="No-bake cookies")]}, days=2)
    assert color_writes(w.days, MORNING, TZ) == []


def test_going_events_are_left_alone() -> None:
    w = week({AVA: [piano()]}, days=2)
    assert color_writes(w.days, MORNING, TZ) == []
    # Even red ones: someone colored it themselves.
    w = week({AVA: [piano(colorId=NOT_GOING_COLOR)]}, days=2)
    assert color_writes(w.days, MORNING, TZ) == []


def test_already_red_needs_nothing() -> None:
    w = week({AVA: [piano(description="Attending: no", colorId=NOT_GOING_COLOR)]}, days=2)
    assert color_writes(w.days, MORNING, TZ) == []
    marked = {"private": {NOT_GOING_MARK: "1"}}
    w = week({AVA: [piano(description="Attending: no", colorId="5", extendedProperties=marked)]}, days=2)
    # Someone recolored it after MyDashLight made it red: theirs stays.
    assert color_writes(w.days, MORNING, TZ) == []


def test_going_again_takes_only_its_own_red_off() -> None:
    w = week({AVA: [piano(colorId=NOT_GOING_COLOR, extendedProperties={"private": {NOT_GOING_MARK: "1"}})]}, days=2)
    writes = color_writes(w.days, MORNING, TZ)
    assert [(x.event_id, x.not_going, x.reset_color) for x in writes] == [("piano", False, True)]
    # Recolored by someone in the meantime: only the mark comes off.
    ref = w.days[0].refs["piano"]
    w.days[0].refs["piano"] = replace(ref, color="5")
    writes = color_writes(w.days, MORNING, TZ)
    assert [(x.event_id, x.not_going, x.reset_color) for x in writes] == [("piano", False, False)]
    # A mark that was taken off already ("") is no mark.
    w.days[0].refs["piano"] = replace(ref, private=((NOT_GOING_MARK, ""),))
    assert color_writes(w.days, MORNING, TZ) == []


def test_turned_off_takes_its_red_off() -> None:
    marked = {"private": {NOT_GOING_MARK: "1"}}
    w = week({AVA: [piano(description="Attending: no", colorId=NOT_GOING_COLOR, extendedProperties=marked)]}, days=2)
    assert color_writes(w.days, MORNING, TZ) == []
    writes = color_writes(w.days, MORNING, TZ, enabled=False)
    assert [(x.event_id, x.not_going, x.reset_color) for x in writes] == [("piano", False, True)]
    w = week({AVA: [piano(description="Attending: no")]}, days=2)
    assert color_writes(w.days, MORNING, TZ, enabled=False) == []


def test_red_only_when_nobody_is_going() -> None:
    # One shared event on the family calendar, read into both kids' lanes.
    def shared(ava: str, ben: str) -> WeekInput:
        swim = timed("swim", "Swim", at(3, "16:00"), at(3, "17:00"), location=SCHOOL)
        lanes = {
            AVA: [ev(FAMILY, {**swim, "description": ava})],
            BEN: [ev(FAMILY, {**swim, "description": ben})],
        }
        return build_week(lanes, ROLES, DIRECTORY, TODAY, 2, TZ)

    # Ava isn't going, but Ben still is.
    assert color_writes(shared("Attending: no", "").days, MORNING, TZ) == []
    nobody = color_writes(shared("Attending: no", "Attending: no").days, MORNING, TZ)
    assert [(x.calendar_id, x.event_id) for x in nobody] == [(FAMILY, "swim")]


def test_events_that_are_over_are_left_alone() -> None:
    w = week({AVA: [piano(description="Attending: no")]}, days=2)
    assert color_writes(w.days, datetime(2026, 11, 3, 16, 30, tzinfo=TZ), TZ) != []
    assert color_writes(w.days, datetime(2026, 11, 3, 17, tzinfo=TZ), TZ) == []


def test_setting() -> None:
    assert HubSettings.from_options(OPTIONS).color_not_going is True
    assert HubSettings.from_options({**OPTIONS, "color_not_going": False}).color_not_going is False


# In Home Assistant.

NOW = "2026-11-03T15:00:00+00:00"  # 9 AM in Central time, a Tuesday


@pytest.fixture
async def google(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, aioclient_mock: AiohttpClientMocker
) -> FakeGoogle:
    await hass.config.async_set_time_zone("America/Chicago")
    freezer.move_to(NOW)
    await setup_credentials(hass)
    g = FakeGoogle(aioclient_mock)
    g.add(
        FAMILY,
        **timed(
            "piano",
            "Ava Piano",
            "2026-11-03T16:00:00-06:00",
            "2026-11-03T17:00:00-06:00",
            location="Piano studio, 1 Elm St",
            description="Drop-off: Robin\nPick-up: Robin",
        ),
    )
    return g


async def load(hass: HomeAssistant, options: dict[str, Any] | None = None) -> MockConfigEntry:
    entry = make_entry(OPTIONS if options is None else options, expires_at=time.time() + 86400)
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def settle(hass: HomeAssistant, entry: MockConfigEntry, times: int = 2) -> None:
    """Read the calendars again a few times, as the minutely update does."""
    for _ in range(times):
        await entry.runtime_data.coordinator.async_refresh()
        await hass.async_block_till_done()


def color_patches(google: FakeGoogle) -> list[dict[str, Any]]:
    return [body for _cal, _ev, _etag, body in google.patches if "colorId" in body or NOT_GOING_MARK in str(body)]


async def test_not_going_and_back(hass: HomeAssistant, google: FakeGoogle) -> None:
    entry = await load(hass)
    assert color_patches(google) == []

    await hass.services.async_call(DOMAIN, "set_attending", {"event": "piano", "attending": False}, blocking=True)
    await settle(hass, entry)
    assert color_patches(google) == [
        {"extendedProperties": {"private": {NOT_GOING_MARK: "1"}}, "colorId": NOT_GOING_COLOR}
    ]
    event = google.event(FAMILY, "piano")
    assert event is not None
    assert event["colorId"] == NOT_GOING_COLOR
    # Done once: reading again changes nothing.
    await settle(hass, entry)
    assert len(color_patches(google)) == 1

    await hass.services.async_call(DOMAIN, "set_attending", {"event": "piano", "attending": True}, blocking=True)
    await settle(hass, entry)
    assert color_patches(google)[-1] == {"extendedProperties": {"private": {NOT_GOING_MARK: ""}}, "colorId": None}
    assert event["colorId"] is None
    await settle(hass, entry)
    assert len(color_patches(google)) == 2


async def test_no_typed_in_google(hass: HomeAssistant, google: FakeGoogle) -> None:
    entry = await load(hass)
    event = google.event(FAMILY, "piano")
    assert event is not None
    event["summary"] = "NO Ava Piano"
    event["etag"] = '"typed"'
    await settle(hass, entry)
    assert event["colorId"] == NOT_GOING_COLOR
    # Taking the NO off puts the calendar's color back.
    event["summary"] = "Ava Piano"
    event["etag"] = '"typed again"'
    await settle(hass, entry)
    assert event["colorId"] is None


async def test_turned_off(hass: HomeAssistant, google: FakeGoogle) -> None:
    event = google.event(FAMILY, "piano")
    assert event is not None
    event["description"] = "Attending: no"
    entry = await load(hass, {**OPTIONS, "color_not_going": False})
    await settle(hass, entry)
    assert color_patches(google) == []


async def test_a_failed_save_is_logged_once(
    hass: HomeAssistant, google: FakeGoogle, caplog: pytest.LogCaptureFixture
) -> None:
    event = google.event(FAMILY, "piano")
    assert event is not None
    event["description"] = "Attending: no"
    google.write_errors["piano"] = google_error(403, "forbidden")
    entry = await load(hass)
    await settle(hass, entry)
    assert caplog.text.count("Couldn't change an event's color") == 1
    google.write_errors.clear()
    await settle(hass, entry)
    assert event["colorId"] == NOT_GOING_COLOR
