"""MyDashLight's outside calendar services: add an outside event to the family calendar,
remove everything added from one outside calendar, and answer the board's questions about
added events the feed moved or dropped.

These change calendar data, so they're done from the board. Setting up an outside calendar is
configuration, under the integration's Configure button (Marty, 2026-12-01).
"""

from __future__ import annotations

from typing import TYPE_CHECKING

from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse, callback
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError
from homeassistant.helpers import config_validation as cv
import voluptuous as vol

from .const import (
    ATTR_ADD,
    ATTR_ALIKE,
    ATTR_ARRIVE_EARLY,
    ATTR_BUILT_IN,
    ATTR_CHOICE,
    ATTR_EVENT,
    ATTR_FEED,
    ATTR_ITEM,
    ATTR_PEOPLE,
    ATTR_TITLE,
    DOMAIN,
    SERVICE_ADD_OUTSIDE,
    SERVICE_ANSWER_OUTSIDE,
    SERVICE_REMOVE_OUTSIDE,
    SERVICE_SETTLE_OUTSIDE,
)
from .google import GoogleAuthError, GoogleConflict, GoogleError
from .outside import MAX_LEAD

if TYPE_CHECKING:
    from . import MyDashLightConfigEntry

ADD_OUTSIDE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_FEED): cv.string,
        vol.Required(ATTR_ITEM): cv.string,
        vol.Optional(ATTR_PEOPLE, default=[]): vol.All(cv.ensure_list, [cv.string]),
        vol.Optional(ATTR_TITLE, default=""): vol.All(vol.Any(None, cv.string), lambda v: v or ""),
        vol.Optional(ATTR_ALIKE, default=False): cv.boolean,
        # Left out, the outside calendar's own settings count.
        vol.Optional(ATTR_ARRIVE_EARLY): vol.All(vol.Coerce(int), vol.Range(min=0, max=MAX_LEAD)),
        vol.Optional(ATTR_BUILT_IN): vol.All(vol.Coerce(int), vol.Range(min=0, max=MAX_LEAD)),
    }
)
REMOVE_OUTSIDE_SCHEMA = vol.Schema({vol.Required(ATTR_FEED): cv.string})
ANSWER_OUTSIDE_SCHEMA = vol.Schema({vol.Required(ATTR_FEED): cv.string, vol.Required(ATTR_ADD): cv.boolean})
SETTLE_OUTSIDE_SCHEMA = vol.Schema(
    {vol.Required(ATTR_EVENT): cv.string, vol.Required(ATTR_CHOICE): vol.In(("keep", "remove", "theirs", "ours"))}
)


@callback
def async_setup_outside_services(hass: HomeAssistant) -> None:
    hass.services.async_register(
        DOMAIN, SERVICE_ADD_OUTSIDE, _async_add, schema=ADD_OUTSIDE_SCHEMA, supports_response=SupportsResponse.OPTIONAL
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_REMOVE_OUTSIDE,
        _async_remove,
        schema=REMOVE_OUTSIDE_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )
    hass.services.async_register(DOMAIN, SERVICE_SETTLE_OUTSIDE, _async_settle, schema=SETTLE_OUTSIDE_SCHEMA)
    hass.services.async_register(
        DOMAIN,
        SERVICE_ANSWER_OUTSIDE,
        _async_answer,
        schema=ANSWER_OUTSIDE_SCHEMA,
        supports_response=SupportsResponse.OPTIONAL,
    )


def _entry(hass: HomeAssistant) -> MyDashLightConfigEntry:
    entries: list[MyDashLightConfigEntry] = hass.config_entries.async_loaded_entries(DOMAIN)
    if not entries:
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="not_loaded")
    return entries[0]


def _known_people(entry: MyDashLightConfigEntry, people: list[str]) -> list[str]:
    settings = entry.runtime_data.settings
    known = {**settings.people.kids, **settings.people.parents}
    unknown = [p for p in people if p not in known]
    if unknown:
        raise ServiceValidationError(f"Not one of the family: {', '.join(unknown)}")
    return people


async def _async_add(call: ServiceCall) -> ServiceResponse:
    entry = _entry(call.hass)
    people = _known_people(entry, list(call.data[ATTR_PEOPLE]))
    try:
        added = await entry.runtime_data.outside.async_add(
            call.data[ATTR_FEED],
            call.data[ATTR_ITEM],
            people,
            call.data[ATTR_TITLE],
            call.data[ATTR_ALIKE],
            arrive_early=call.data.get(ATTR_ARRIVE_EARLY),
            built_in=call.data.get(ATTR_BUILT_IN),
        )
    except GoogleAuthError as err:
        entry.async_start_reauth(call.hass)
        raise HomeAssistantError("Sign in to Google again") from err
    except GoogleError as err:
        raise HomeAssistantError(f"Couldn't add it to the calendar: {err}") from err
    await entry.runtime_data.coordinator.async_refresh()
    return {"added": added}


async def _async_remove(call: ServiceCall) -> ServiceResponse:
    entry = _entry(call.hass)
    try:
        removed = await entry.runtime_data.outside.async_remove_all(call.data[ATTR_FEED])
    except GoogleAuthError as err:
        entry.async_start_reauth(call.hass)
        raise HomeAssistantError("Sign in to Google again") from err
    except GoogleError as err:
        raise HomeAssistantError(f"Couldn't remove them all: {err}") from err
    await entry.runtime_data.coordinator.async_refresh()
    return {"removed": removed}


async def _async_settle(call: ServiceCall) -> None:
    entry = _entry(call.hass)
    try:
        await entry.runtime_data.outside.async_settle(call.data[ATTR_EVENT], call.data[ATTR_CHOICE])
    except GoogleConflict as err:
        raise HomeAssistantError("It changed meanwhile. Try again in a moment.") from err
    except GoogleAuthError as err:
        entry.async_start_reauth(call.hass)
        raise HomeAssistantError("Sign in to Google again") from err
    except GoogleError as err:
        raise HomeAssistantError(f"Couldn't save that: {err}") from err
    await entry.runtime_data.coordinator.async_refresh()


async def _async_answer(call: ServiceCall) -> ServiceResponse:
    entry = _entry(call.hass)
    try:
        added = await entry.runtime_data.outside.async_answer_held(call.data[ATTR_FEED], call.data[ATTR_ADD])
    except GoogleAuthError as err:
        entry.async_start_reauth(call.hass)
        raise HomeAssistantError("Sign in to Google again") from err
    except GoogleError as err:
        raise HomeAssistantError(f"Couldn't add them to the calendar: {err}") from err
    await entry.runtime_data.coordinator.async_refresh()
    return {"added": added}
