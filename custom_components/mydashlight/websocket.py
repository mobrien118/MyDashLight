"""The kitchen app's live plan, ``mydashlight/rides/subscribe``, and live chores,
``mydashlight/chores/subscribe``.

After subscribing, the app gets an event with the plan straight away, then another each time
the plan changes. ``days`` says how many days from today it covers: two weeks unless the app
asks for more, up to four (the board's "Show next week"). While a board asks for more, the
plan is made that far ahead. The plan is the same as ``get_plan`` returns for those days,
with the people the app's pickers need (``people``) and whether the last read of
the calendars worked (``status``). ``{"plan": null}`` means MyDashLight isn't running right
now (say, during a restart or while someone signs in to Google again); a plan follows once
it's back.

Calendars are read every minute, but an event is only sent when something in the plan
actually changed, not just the time it was checked.

Chores work the same way: an event with ``{"chores": ...}``, the same as ``get_chores``
returns, straight away and after each change, and ``{"chores": null}`` while MyDashLight
isn't running.

Lunches too, on ``mydashlight/lunch/subscribe``: ``{"lunch": ...}``, the same as
``get_lunches`` returns.
"""

from __future__ import annotations

from collections.abc import Callable
from typing import TYPE_CHECKING, Any

from homeassistant.components import websocket_api
from homeassistant.components.websocket_api.connection import ActiveConnection
from homeassistant.components.websocket_api.decorators import websocket_command
from homeassistant.components.websocket_api.messages import event_message
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
import voluptuous as vol

from .const import (
    DAYS_WANTED,
    DOMAIN,
    MAX_PLAN_DAYS,
    PLAN_DAYS,
    SIGNAL_CHORES_UPDATED,
    SIGNAL_LUNCH_UPDATED,
    SIGNAL_PLAN_UPDATED,
    WS_CHORES_SUBSCRIBE,
    WS_LUNCH_SUBSCRIBE,
    WS_SUBSCRIBE,
)

if TYPE_CHECKING:
    from . import MyDashLightConfigEntry


@callback
def async_setup_websocket(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, _ws_subscribe)
    websocket_api.async_register_command(hass, _ws_chores_subscribe)
    websocket_api.async_register_command(hass, _ws_lunch_subscribe)


def _current(hass: HomeAssistant) -> MyDashLightConfigEntry | None:
    entries: list[MyDashLightConfigEntry] = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0] if entries else None


def _content(plan: dict[str, Any] | None) -> dict[str, Any] | None:
    """What counts as a change: everything but when the calendars were last read."""
    return None if plan is None else {k: v for k, v in plan.items() if k != "updated"}


@callback
def _want_days(hass: HomeAssistant, days: int) -> Callable[[], None]:
    """Keep planning at least ``days`` days ahead while a board shows them, and start now if the
    plan doesn't reach that far yet. Returns a function that lets go."""
    wanted: dict[object, int] = hass.data.setdefault(DAYS_WANTED, {})
    key = object()
    wanted[key] = days
    entry = _current(hass)
    if entry is not None:
        coordinator = entry.runtime_data.coordinator
        if coordinator.data is not None and len(coordinator.data.days) < coordinator.horizon:
            entry.async_create_background_task(hass, coordinator.async_request_refresh(), f"{DOMAIN} more days")

    @callback
    def let_go() -> None:
        wanted.pop(key, None)

    return let_go


@websocket_command(
    {
        vol.Required("type"): WS_SUBSCRIBE,
        vol.Optional("days", default=PLAN_DAYS): vol.All(vol.Coerce(int), vol.Range(min=1, max=MAX_PLAN_DAYS)),
    }
)
@callback
def _ws_subscribe(hass: HomeAssistant, connection: ActiveConnection, msg: dict[str, Any]) -> None:
    msg_id: int = msg["id"]
    days: int = msg["days"]
    sent: dict[str, Any] = {}

    @callback
    def send(entry: MyDashLightConfigEntry | None) -> None:
        coordinator = entry.runtime_data.coordinator if entry is not None else None
        plan = coordinator.payload(coordinator.data.days[:days]) if coordinator and coordinator.data else None
        content = _content(plan)
        if "content" in sent and sent["content"] == content:
            return
        sent["content"] = content
        connection.send_message(event_message(msg_id, {"plan": plan}))

    stop = async_dispatcher_connect(hass, SIGNAL_PLAN_UPDATED, send)
    let_go = _want_days(hass, days) if days > PLAN_DAYS else None

    @callback
    def unsubscribe() -> None:
        stop()
        if let_go is not None:
            let_go()

    connection.subscriptions[msg_id] = unsubscribe
    connection.send_result(msg_id)
    send(_current(hass))


@websocket_command({vol.Required("type"): WS_CHORES_SUBSCRIBE})
@callback
def _ws_chores_subscribe(hass: HomeAssistant, connection: ActiveConnection, msg: dict[str, Any]) -> None:
    msg_id: int = msg["id"]
    sent: dict[str, Any] = {}

    @callback
    def send(entry: MyDashLightConfigEntry | None) -> None:
        chores = entry.runtime_data.chores.payload() if entry is not None else None
        content = _content(chores)
        if "content" in sent and sent["content"] == content:
            return
        sent["content"] = content
        connection.send_message(event_message(msg_id, {"chores": chores}))

    connection.subscriptions[msg_id] = async_dispatcher_connect(hass, SIGNAL_CHORES_UPDATED, send)
    connection.send_result(msg_id)
    send(_current(hass))


@websocket_command({vol.Required("type"): WS_LUNCH_SUBSCRIBE})
@callback
def _ws_lunch_subscribe(hass: HomeAssistant, connection: ActiveConnection, msg: dict[str, Any]) -> None:
    msg_id: int = msg["id"]
    sent: dict[str, Any] = {}

    @callback
    def send(entry: MyDashLightConfigEntry | None) -> None:
        lunch = entry.runtime_data.lunch.payload() if entry is not None else None
        content = _content(lunch)
        if "content" in sent and sent["content"] == content:
            return
        sent["content"] = content
        connection.send_message(event_message(msg_id, {"lunch": lunch}))

    connection.subscriptions[msg_id] = async_dispatcher_connect(hass, SIGNAL_LUNCH_UPDATED, send)
    connection.send_result(msg_id)
    send(_current(hass))
