// How the board reads the plan and saves ride changes.
//
// In Home Assistant, every change is a `mydashlight` action, which saves it in the event's notes
// on Google and replans. The board never keeps ride data of its own.

import { timeField } from "./format.ts";
import type { OutsideChoice, Plan, Scope, Side } from "./types.ts";
import type { ChoresPayload, ChoreTemplate, Skip, TemplateFields } from "./chores.ts";
import type { Lunch, LunchPayload } from "./lunch.ts";

/** Who drives to a stay and back: "" for the first parent on it with everyone else along, or "none". */
export interface StayDrive {
  driver: string;
  /** In the car there. */
  riders: string[];
  /** In the car back home. */
  backRiders: string[];
}

export interface Backend {
  /** Calls `onPlan` with the plan now and whenever it changes. Returns a function that stops it. */
  watch(
    onPlan: (plan: Plan) => void,
    onError: (err: BackendError) => void,
  ): () => void;
  /** Reads the plan again now. */
  refresh(): Promise<void>;
  /**
   * How many days from today the plan should cover, from {@link DAYS} (the start) to
   * {@link MAX_DAYS}. A plan that far ahead follows once it's made.
   */
  showDays(days: number): void;
  /** With `stay`, also sets whether the driver stays, in the same save. */
  setRide(
    event: string,
    side: Side | "both",
    driver: string,
    scope: Scope,
    stay?: boolean,
  ): Promise<void>;
  setStay(event: string, stay: boolean, scope: Scope): Promise<void>;
  /** `minutes` past midnight, or null to go back to a few minutes before the start. */
  setArriveBy(
    event: string,
    minutes: number | null,
    scope: Scope,
  ): Promise<void>;
  /** `minutes` past midnight, or null to go back to the end. */
  setLeaveBy(
    event: string,
    minutes: number | null,
    scope: Scope,
  ): Promise<void>;
  /** When the activity itself starts (its Actual start line): `minutes` past midnight, or null for the start. */
  setActualStart(event: string, minutes: number | null, scope: Scope): Promise<void>;
  /** Who rides along. On a kid's event, `side` picks the drop-off (default) or pick-up; staying is always both. */
  setTakeAlong(
    event: string,
    kids: string[],
    scope: Scope,
    side?: Side | "both",
  ): Promise<void>;
  /** A parent's own event as an errand that takes `minutes` any time in its window, or null for a set time. */
  setTakes(event: string, minutes: number | null, scope: Scope): Promise<void>;
  /** Going (true) or skipping this one (false). */
  setAttending(event: string, attending: boolean, scope: Scope): Promise<void>;
  applySuggestion(id: string): Promise<void>;
  /** Who an event is for, saved as a "For:" line in its notes; none goes back to the names in its title. */
  /**
   * Says who an event is for; `people` null keeps who it's for. `overnight` true makes it a
   * stay away from home and false "Not a stay"; null takes that away, so the board guesses.
   */
  setPeople(
    event: string,
    people: string[] | null,
    scope: Scope,
    drive?: StayDrive,
    overnight?: boolean | null,
  ): Promise<void>;
  /**
   * Adds an outside calendar's event to the family calendar, for `people`, named `title`; with
   * `alike`, every one from today on with the same title too. Resolves to how many were added.
   */
  /** `early` and `later` are its Arrive early and Times already include minutes; left out, the outside calendar's own. */
  addOutside(
    feed: string,
    item: string,
    people: string[],
    title: string,
    alike: boolean,
    early?: number,
    later?: number,
  ): Promise<number>;
  /** Deletes every event added from an outside calendar, from today on. Resolves to how many. */
  removeOutside(feed: string): Promise<number>;
  /** Answers the board's question about an added event the outside calendar dropped or changed. */
  settleOutside(event: string, choice: OutsideChoice): Promise<void>;
  /** Answers an outside calendar waiting to add more events than it adds at once. Resolves to how many were added. */
  answerOutside(feed: string, add: boolean): Promise<number>;
  /**
   * Calls `onChores` with the chores now and whenever they change; null while they can't be
   * read (MyDashLight not running, or a version without chores). Returns a function that stops it.
   */
  watchChores(onChores: (chores: ChoresPayload | null) => void): () => void;
  /** Checks a chore off, or opens it again. `by` is who did it, when it wasn't the kid it's for. */
  setChoreDone(chore: string, done: boolean, by?: string, skip?: Skip): Promise<void>;
  /** Adds a chore template (no `template`) or changes one. */
  saveChoreTemplate(fields: TemplateFields): Promise<void>;
  /** Removes a chore template; its chores that aren't done yet go too. */
  removeChoreTemplate(template: string): Promise<void>;
  /**
   * Calls `onLunch` with the lunches now and whenever they change; null while they can't be
   * read (MyDashLight not running, or a version without lunches). Returns a function that stops it.
   */
  watchLunch(onLunch: (lunch: LunchPayload | null) => void): () => void;
  /** Saves a kid's lunch on some school days; null takes the picks away, back to the kid's default. */
  setLunch(kid: string, dates: string[], lunch: Lunch | null): Promise<void>;
  /** Saves what the school serves on a day, for each of the kids; an empty dish removes it. */
  setLunchMenu(
    kids: string[],
    date: string,
    dish: string,
    details: string,
  ): Promise<void>;
  /** Changes are saved for real (false in the offline preview). */
  readonly saves: boolean;
  /** Home Assistant pushes each new plan, so the plan on screen is current. */
  readonly live: boolean;
}

export class BackendError extends Error {
  readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.code = code;
    this.name = "BackendError";
  }
}

/** What the header says while the plan on screen may be old. */
export function problemLine(err: BackendError): string {
  switch (err.code) {
    case "connection_lost":
    case "timeout":
      return "Can’t reach Home Assistant";
    case "not_running":
      return "MyDashLight isn’t running";
    default:
      return "Couldn’t get the latest plan";
  }
}

/**
 * A short line for a failed calendar read, and the detail behind it. MyDashLight's message
 * already starts "Couldn't read Google Calendar: ", often around "Couldn't reach Google
 * Calendar: ..."; the short line says which, and the detail is what's left.
 */
export function calendarProblem(error: string | null | undefined): { short: string; detail: string | null } {
  let rest = (error ?? "").trim();
  const strip = (prefix: RegExp): boolean => {
    const m = prefix.exec(rest);
    if (!m) return false;
    rest = rest.slice(m[0].length).trim();
    return true;
  };
  while (strip(/^Couldn['’]t read Google Calendar:?/i)) {
    // MyDashLight's message can repeat its own prefix.
  }
  const unreachable = strip(/^Couldn['’]t reach Google Calendar:?/i);
  return {
    short: unreachable ? "Can’t reach Google Calendar" : "Couldn’t read Google Calendar",
    detail: rest || null,
  };
}

/** The part of a Home Assistant WebSocket connection the board uses. */
export interface HassConnection {
  sendMessagePromise<T>(message: Record<string, unknown>): Promise<T>;
  subscribeMessage<T>(
    callback: (result: T) => void,
    message: Record<string, unknown>,
    options?: { resubscribe?: boolean },
  ): Promise<() => Promise<void>>;
  /** False while the socket is down (home-assistant-js-websocket). */
  readonly connected?: boolean;
  addEventListener?(event: "ready" | "disconnected", cb: () => void): void;
  removeEventListener?(event: "ready" | "disconnected", cb: () => void): void;
}

const DOMAIN = "mydashlight";
/** Days the board shows to start: today and the 13 after it. */
export const DAYS = 14;
/** "Show next week" adds this many days at a time... */
export const MORE_DAYS = 7;
/** ...up to four weeks, as far as MyDashLight plans. */
export const MAX_DAYS = 28;
/** How often to read the plan when Home Assistant can't push changes. It reads what's already planned, so it's cheap. */
export const POLL_MS = 30_000;
/** A read that hasn't answered by now is given up on, so the next one can go. */
export const READ_TIMEOUT_MS = 30_000;

function toError(err: unknown): BackendError {
  if (err instanceof BackendError) return err;
  if (err && typeof err === "object") {
    const e = err as { code?: unknown; message?: unknown };
    if (typeof e.message === "string")
      return new BackendError(String(e.code ?? "error"), e.message);
  }
  if (typeof err === "number") {
    // home-assistant-js-websocket rejects with a number when the connection drops.
    return new BackendError(
      "connection_lost",
      "Lost the connection to Home Assistant.",
    );
  }
  return new BackendError("error", String(err));
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(
      () =>
        reject(new BackendError("timeout", "Home Assistant didn’t answer.")),
      ms,
    );
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e: unknown) => {
        clearTimeout(t);
        reject(e);
      },
    );
  });
}

/**
 * One live subscription that survives reconnects and Home Assistant restarts.
 *
 * home-assistant-js-websocket can subscribe again after a reconnect, but when that fails (right
 * after a restart, before MyDashLight has loaded) it drops the subscription without a word, and
 * the board would wait for pushes that never come. So this subscribes again itself: on every
 * reconnect, and on every `open()` while it isn't open (the caller's poll), until it works.
 */
class LiveFeed<T> {
  /** The subscription is open and Home Assistant has sent on it. */
  live = false;
  private unsub: (() => Promise<void>) | null = null;
  private opening = false;
  /** Bumped when the socket drops or the feed closes, so answers to older tries are ignored. */
  private gen = 0;
  private closed = false;
  private readonly conn: HassConnection;
  private readonly message: Record<string, unknown>;
  private readonly onMessage: (msg: T) => void;
  private readonly onFailed: (err: unknown) => void;
  private readonly onReady = (): void => this.open();
  private readonly onDisconnected = (): void => this.dropped();

  constructor(
    conn: HassConnection,
    message: Record<string, unknown> & { type: string },
    onMessage: (msg: T) => void,
    onFailed: (err: unknown) => void,
  ) {
    this.conn = conn;
    this.message = message;
    this.onMessage = onMessage;
    this.onFailed = onFailed;
    conn.addEventListener?.("ready", this.onReady);
    conn.addEventListener?.("disconnected", this.onDisconnected);
  }

  get isOpen(): boolean {
    return this.unsub !== null || this.opening;
  }

  open(): void {
    // Subscribing while the socket is down never answers; the reconnect opens it.
    if (this.closed || this.isOpen || this.conn.connected === false) return;
    const gen = ++this.gen;
    this.opening = true;
    this.conn
      .subscribeMessage<T>(
        (msg) => {
          if (gen !== this.gen) return;
          this.live = true;
          this.onMessage(msg);
        },
        this.message,
        { resubscribe: false },
      )
      .then(
        (unsub) => {
          if (gen !== this.gen) {
            void unsub().catch(() => undefined);
            return;
          }
          this.opening = false;
          this.unsub = unsub;
        },
        (err: unknown) => {
          if (gen !== this.gen) return;
          this.opening = false;
          this.live = false;
          this.onFailed(err);
        },
      );
  }

  /** The socket closed, and the subscription went with it. */
  private dropped(): void {
    this.gen++;
    this.opening = false;
    this.unsub = null;
    this.live = false;
  }

  close(): void {
    this.closed = true;
    this.conn.removeEventListener?.("ready", this.onReady);
    this.conn.removeEventListener?.("disconnected", this.onDisconnected);
    const unsub = this.unsub;
    this.dropped();
    if (unsub) void unsub().catch(() => undefined);
  }
}

export class HassBackend implements Backend {
  readonly saves = true;
  private readonly conn: HassConnection;
  private listeners = new Set<{
    onPlan: (p: Plan) => void;
    onError: (e: BackendError) => void;
  }>();
  private timer: ReturnType<typeof setInterval> | null = null;
  private rides: LiveFeed<{ plan: Plan | null }> | null = null;
  private days = DAYS;
  private reading: Promise<void> | null = null;
  private readonly onVisible = (): void => {
    if (
      typeof document === "undefined" ||
      document.visibilityState === "visible"
    )
      void this.refresh();
  };
  private readonly onReady = (): void => void this.refresh();
  private readonly onDisconnected = (): void =>
    this.fail(
      new BackendError(
        "connection_lost",
        "Lost the connection to Home Assistant.",
      ),
    );

  get live(): boolean {
    return this.rides?.live ?? false;
  }

  constructor(conn: HassConnection) {
    this.conn = conn;
  }

  watch(
    onPlan: (plan: Plan) => void,
    onError: (err: BackendError) => void,
  ): () => void {
    const l = { onPlan, onError };
    this.listeners.add(l);
    if (this.listeners.size === 1) this.start();
    else void this.refresh();
    return () => {
      this.listeners.delete(l);
      if (!this.listeners.size) this.stop();
    };
  }

  private start(): void {
    void this.refresh();
    // Live updates, when this version of MyDashLight pushes them (0.5 and later). Until they
    // come, and whenever they stop, the board reads the plan every so often instead.
    this.openRides();
    this.timer = setInterval(() => {
      if (this.live) return;
      void this.refresh();
      this.rides?.open();
    }, POLL_MS);
    if (typeof document !== "undefined")
      document.addEventListener("visibilitychange", this.onVisible);
    this.conn.addEventListener?.("ready", this.onReady);
    this.conn.addEventListener?.("disconnected", this.onDisconnected);
  }

  /** The live plan, for as many days as the board shows. */
  private openRides(): void {
    this.rides?.close();
    const message: { type: string; days?: number } = { type: `${DOMAIN}/rides/subscribe` };
    // Left out for the usual two weeks, so it's the same ask as before "Show next week".
    if (this.days !== DAYS) message.days = this.days;
    this.rides = new LiveFeed<{ plan: Plan | null }>(
      this.conn,
      message,
      (msg) => {
        if (msg.plan) this.emit(msg.plan);
        else
          this.fail(
            new BackendError(
              "not_running",
              "MyDashLight isn’t running right now.",
            ),
          );
      },
      () => undefined,
    );
    this.rides.open();
  }

  showDays(days: number): void {
    const n = Math.min(MAX_DAYS, Math.max(DAYS, Math.round(days)));
    if (n === this.days) return;
    this.days = n;
    // Asks again with the new number. Without live updates, the reads stay at two weeks.
    if (this.rides) this.openRides();
  }

  private stop(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (typeof document !== "undefined")
      document.removeEventListener("visibilitychange", this.onVisible);
    this.conn.removeEventListener?.("ready", this.onReady);
    this.conn.removeEventListener?.("disconnected", this.onDisconnected);
    this.rides?.close();
    this.rides = null;
  }

  private fail(e: BackendError): void {
    for (const l of this.listeners) l.onError(e);
  }

  private emit(plan: Plan): void {
    for (const l of this.listeners) l.onPlan(plan);
  }

  refresh(): Promise<void> {
    // Taps and timers can ask at the same moment: one read answers both.
    if (this.reading) return this.reading;
    this.reading = this.read().finally(() => {
      this.reading = null;
    });
    return this.reading;
  }

  private async read(): Promise<void> {
    try {
      const res = await withTimeout(
        this.conn.sendMessagePromise<{ response: Plan }>({
          type: "call_service",
          domain: DOMAIN,
          service: "get_plan",
          service_data: { days: DAYS },
          return_response: true,
        }),
        READ_TIMEOUT_MS,
      );
      this.emit(res.response);
    } catch (err) {
      this.fail(toError(err));
    }
  }

  private async call(
    service: string,
    data: Record<string, unknown>,
  ): Promise<void> {
    try {
      await this.conn.sendMessagePromise({
        type: "call_service",
        domain: DOMAIN,
        service,
        service_data: data,
      });
    } catch (err) {
      throw toError(err);
    }
    // The action replans before it returns; read the new plan unless it's pushed.
    if (!this.live) await this.refresh();
  }

  /** Like `call`, for an action that answers with what it did. */
  private async ask<T>(service: string, data: Record<string, unknown>): Promise<T> {
    let res: { response: T };
    try {
      res = await this.conn.sendMessagePromise<{ response: T }>({
        type: "call_service",
        domain: DOMAIN,
        service,
        service_data: data,
        return_response: true,
      });
    } catch (err) {
      throw toError(err);
    }
    if (!this.live) await this.refresh();
    return res.response;
  }

  async addOutside(
    feed: string,
    item: string,
    people: string[],
    title: string,
    alike: boolean,
    early?: number,
    later?: number,
  ): Promise<number> {
    const res = await this.ask<{ added?: number }>("add_outside", {
      feed,
      item,
      people,
      title,
      alike,
      ...(early != null ? { arrive_early: early } : {}),
      ...(later != null ? { built_in: later } : {}),
    });
    return res?.added ?? 0;
  }

  async removeOutside(feed: string): Promise<number> {
    const res = await this.ask<{ removed?: number }>("remove_outside", { feed });
    return res?.removed ?? 0;
  }

  settleOutside(event: string, choice: OutsideChoice): Promise<void> {
    return this.call("settle_outside", { event, choice });
  }

  async answerOutside(feed: string, add: boolean): Promise<number> {
    const res = await this.ask<{ added?: number }>("answer_outside", { feed, add });
    return res?.added ?? 0;
  }

  setRide(
    event: string,
    side: Side | "both",
    driver: string,
    scope: Scope,
    stay?: boolean,
  ): Promise<void> {
    return this.call(
      "set_ride",
      stay === undefined
        ? { event, side, driver, scope }
        : { event, side, driver, scope, stay },
    );
  }

  setStay(event: string, stay: boolean, scope: Scope): Promise<void> {
    return this.call("set_stay", { event, stay, scope });
  }

  setAttending(event: string, attending: boolean, scope: Scope): Promise<void> {
    return this.call("set_attending", { event, attending, scope });
  }

  setArriveBy(
    event: string,
    minutes: number | null,
    scope: Scope,
  ): Promise<void> {
    return this.call(
      "set_arrive_by",
      minutes == null
        ? { event, scope }
        : { event, time: timeField(minutes), scope },
    );
  }

  setLeaveBy(
    event: string,
    minutes: number | null,
    scope: Scope,
  ): Promise<void> {
    return this.call(
      "set_leave_by",
      minutes == null
        ? { event, scope }
        : { event, time: timeField(minutes), scope },
    );
  }

  setActualStart(event: string, minutes: number | null, scope: Scope): Promise<void> {
    return this.call("set_actual_start", minutes == null ? { event, scope } : { event, time: timeField(minutes), scope });
  }

  setTakeAlong(
    event: string,
    kids: string[],
    scope: Scope,
    side: Side | "both" = "drop",
  ): Promise<void> {
    return this.call("set_take_along", { event, kids, scope, side });
  }

  setTakes(event: string, minutes: number | null, scope: Scope): Promise<void> {
    return this.call(
      "set_takes",
      minutes == null ? { event, scope } : { event, minutes, scope },
    );
  }

  applySuggestion(id: string): Promise<void> {
    return this.call("apply_suggestion", { suggestion: id });
  }

  setPeople(
    event: string,
    people: string[] | null,
    scope: Scope,
    drive?: StayDrive,
    overnight?: boolean | null,
  ): Promise<void> {
    return this.call("set_people", {
      event,
      ...(people ? { people } : {}),
      ...(overnight !== undefined ? { overnight } : {}),
      scope,
      ...(drive
        ? {
            driver: drive.driver,
            riders: drive.riders,
            back_riders: drive.backRiders,
          }
        : {}),
    });
  }

  watchChores(onChores: (chores: ChoresPayload | null) => void): () => void {
    let stopped = false;
    let seen = false;
    const read = async (): Promise<void> => {
      try {
        const res = await withTimeout(
          this.conn.sendMessagePromise<{ response: ChoresPayload }>({
            type: "call_service",
            domain: DOMAIN,
            service: "get_chores",
            service_data: {},
            return_response: true,
          }),
          READ_TIMEOUT_MS,
        );
        if (stopped) return;
        seen = true;
        onChores(res.response ?? null);
      } catch {
        // Keep the chores on screen through a blip; only say there are none if they never came.
        if (!stopped && !seen) onChores(null);
      }
    };
    const feed = new LiveFeed<{ chores: ChoresPayload | null }>(
      this.conn,
      { type: `${DOMAIN}/chores/subscribe` },
      (msg) => {
        if (stopped) return;
        seen = true;
        onChores(msg.chores);
      },
      // A version that can't push chores, or MyDashLight isn't loaded yet: read them now.
      () => void read(),
    );
    feed.open();
    // Until they're pushed, each try to subscribe that fails reads them instead.
    const timer = setInterval(() => {
      if (!feed.live) feed.open();
    }, POLL_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
      feed.close();
    };
  }

  watchLunch(onLunch: (lunch: LunchPayload | null) => void): () => void {
    let stopped = false;
    let seen = false;
    const feed = new LiveFeed<{ lunch: LunchPayload | null }>(
      this.conn,
      { type: `${DOMAIN}/lunch/subscribe` },
      (msg) => {
        if (stopped) return;
        seen = true;
        onLunch(msg.lunch);
      },
      () => {
        // A version of MyDashLight without lunches. After a restart, keep what's on screen.
        if (!stopped && !seen) onLunch(null);
      },
    );
    feed.open();
    const timer = setInterval(() => {
      if (!feed.live) feed.open();
    }, POLL_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
      feed.close();
    };
  }

  async setLunch(
    kid: string,
    dates: string[],
    lunch: Lunch | null,
  ): Promise<void> {
    await this.choreCall("set_lunch", {
      kid,
      dates,
      lunch: lunch ?? "default",
    });
  }

  async setLunchMenu(
    kids: string[],
    date: string,
    dish: string,
    details: string,
  ): Promise<void> {
    await this.choreCall("set_lunch_menu", { kids, date, menu: dish, details });
  }

  async setChoreDone(chore: string, done: boolean, by?: string, skip?: Skip): Promise<void> {
    await this.choreCall("set_chore_done", {
      chore,
      done,
      ...(done && by ? { by } : {}),
      ...(done && skip ? { skip } : {}),
    });
  }

  async saveChoreTemplate(fields: TemplateFields): Promise<void> {
    await this.choreCall("save_chore_template", { ...fields });
  }

  async removeChoreTemplate(template: string): Promise<void> {
    await this.choreCall("remove_chore_template", { template });
  }

  /** Chore actions read the chores again themselves, and the change is pushed to the board. */
  private async choreCall(
    service: string,
    data: Record<string, unknown>,
  ): Promise<void> {
    try {
      await this.conn.sendMessagePromise({
        type: "call_service",
        domain: DOMAIN,
        service,
        service_data: data,
      });
    } catch (err) {
      throw toError(err);
    }
  }
}

/** The offline preview: a fixed sample plan. Changes show a note instead of saving. */
export class PreviewBackend implements Backend {
  readonly saves = false;
  readonly live = false;
  private readonly plan: Plan;
  private days = DAYS;
  private onPlan: ((plan: Plan) => void) | null = null;
  private chores: ChoresPayload | null;
  private onChores: ((chores: ChoresPayload | null) => void) | null = null;
  private lunch: LunchPayload | null;
  private onLunch: ((lunch: LunchPayload | null) => void) | null = null;

  constructor(
    plan: Plan,
    chores: ChoresPayload | null = null,
    lunch: LunchPayload | null = null,
  ) {
    this.plan = plan;
    this.chores = chores;
    this.lunch = lunch;
  }

  watchLunch(onLunch: (lunch: LunchPayload | null) => void): () => void {
    this.onLunch = onLunch;
    queueMicrotask(() => onLunch(this.lunch));
    return () => {
      this.onLunch = null;
    };
  }

  /** Lunch picks stay in this page only, so the preview can be tried out. */
  async setLunch(
    kid: string,
    dates: string[],
    lunch: Lunch | null,
  ): Promise<void> {
    const data = this.lunch;
    if (!data) return this.nope();
    const kids = data.kids.map((k) => {
      if (k.id !== kid) return k;
      const picks = { ...k.picks };
      for (const d of dates) {
        if (lunch) picks[d] = lunch;
        else delete picks[d];
      }
      return { ...k, picks };
    });
    this.lunch = { ...data, kids };
    const emit = this.onLunch;
    if (emit) queueMicrotask(() => emit(this.lunch));
  }

  /** Menus too stay in this page only. */
  async setLunchMenu(
    kids: string[],
    date: string,
    dish: string,
    details: string,
  ): Promise<void> {
    const data = this.lunch;
    if (!data) return this.nope();
    this.lunch = {
      ...data,
      kids: data.kids.map((k) => {
        if (!kids.includes(k.id)) return k;
        const menus = { ...k.menus };
        if (dish.trim())
          menus[date] = { dish: dish.trim(), details: details.trim() };
        else delete menus[date];
        return { ...k, menus };
      }),
    };
    const emit = this.onLunch;
    if (emit) queueMicrotask(() => emit(this.lunch));
  }

  watchChores(onChores: (chores: ChoresPayload | null) => void): () => void {
    this.onChores = onChores;
    queueMicrotask(() => onChores(this.chores));
    return () => {
      this.onChores = null;
    };
  }

  /** Chore changes stay in this page only, so the preview can be tried out. */
  async setChoreDone(chore: string, done: boolean, by?: string, skip?: Skip): Promise<void> {
    const data = this.chores;
    if (!data) return this.nope();
    const chores = data.chores.map((c) => {
      if (c.id !== chore) return c;
      if (!done)
        return {
          ...c,
          state:
            c.due && c.due < data.today
              ? ("overdue" as const)
              : ("open" as const),
          done_at: null,
          done_by: null,
          earned: null,
        };
      // Roughly as MyDashLight scores it: all of it on time by its kid, the late share late, nothing for a favor.
      const worth = c.worth ?? data.points?.default ?? 1;
      const who = by ?? c.kid;
      const late = Math.round((worth * (data.points?.late_share ?? 50)) / 10) / 10;
      const earned = skip ? 0 : c.state === "overdue" ? late : who === c.kid ? worth : 0;
      return {
        ...c,
        state: skip ?? (c.state === "overdue" ? ("late" as const) : ("done" as const)),
        done_at: new Date().toISOString(),
        done_by: who,
        earned,
      };
    });
    let points = data.points;
    if (points) {
      const before = data.chores.find((c) => c.id === chore);
      const after = chores.find((c) => c.id === chore);
      const scores = { ...points.scores };
      if (before?.earned && before.done_by) scores[before.done_by] = (scores[before.done_by] ?? 0) - before.earned;
      if (after?.earned && after.done_by) scores[after.done_by] = (scores[after.done_by] ?? 0) + after.earned;
      const top = Math.max(0, ...data.kids.map((k) => scores[k.id] ?? 0));
      points = { ...points, scores, leaders: top > 0 ? data.kids.filter((k) => (scores[k.id] ?? 0) === top).map((k) => k.id) : [] };
    }
    this.setChores({ ...data, chores, ...(points ? { points } : {}) });
  }

  async saveChoreTemplate(fields: TemplateFields): Promise<void> {
    const data = this.chores;
    if (!data) return this.nope();
    const old = data.templates.find((t) => t.id === fields.template);
    const made: ChoreTemplate = {
      ...(old ?? { problems: [] }),
      id: old?.id ?? `sample-t${data.templates.length}`,
      repeats: fields.repeats,
      title: fields.title,
      icon: fields.icon || null,
      details: fields.details,
      who: fields.who,
      take_turns: fields.take_turns,
      days: fields.days,
      every: fields.every,
      paused: fields.paused,
      problems: [],
    };
    const templates = old
      ? data.templates.map((t) => (t === old ? made : t))
      : [...data.templates, made];
    this.setChores({ ...data, templates });
  }

  async removeChoreTemplate(template: string): Promise<void> {
    const data = this.chores;
    if (!data) return this.nope();
    this.setChores({
      ...data,
      templates: data.templates.filter((t) => t.id !== template),
    });
  }

  private setChores(chores: ChoresPayload): void {
    this.chores = chores;
    const emit = this.onChores;
    if (emit) queueMicrotask(() => emit(this.chores));
  }

  watch(onPlan: (plan: Plan) => void): () => void {
    this.onPlan = onPlan;
    queueMicrotask(() => onPlan(this.shown()));
    return () => {
      this.onPlan = null;
    };
  }

  async refresh(): Promise<void> {}

  showDays(days: number): void {
    this.days = Math.min(MAX_DAYS, Math.max(DAYS, days));
    const emit = this.onPlan;
    // A moment's wait, like Home Assistant planning the extra days.
    if (emit) setTimeout(() => emit(this.shown()), 400);
  }

  /** The sample plan for as many days as the board shows. */
  private shown(): Plan {
    const plan = this.plan;
    return plan.days.length > this.days ? { ...plan, days: plan.days.slice(0, this.days) } : plan;
  }

  private nope(): Promise<void> {
    return Promise.reject(
      new BackendError(
        "preview",
        "This is a preview, so changes aren’t saved. In Home Assistant they go into the event’s notes.",
      ),
    );
  }

  setRide(): Promise<void> {
    return this.nope();
  }

  setStay(): Promise<void> {
    return this.nope();
  }

  setAttending(): Promise<void> {
    return this.nope();
  }

  setArriveBy(): Promise<void> {
    return this.nope();
  }

  setLeaveBy(): Promise<void> {
    return this.nope();
  }

  setActualStart(): Promise<void> {
    return this.nope();
  }

  setTakeAlong(): Promise<void> {
    return this.nope();
  }

  setTakes(): Promise<void> {
    return this.nope();
  }

  applySuggestion(): Promise<void> {
    return this.nope();
  }

  setPeople(): Promise<void> {
    return this.nope();
  }

  addOutside(): Promise<number> {
    return this.nope().then(() => 0);
  }

  removeOutside(): Promise<number> {
    return this.nope().then(() => 0);
  }

  settleOutside(): Promise<void> {
    return this.nope();
  }

  answerOutside(): Promise<number> {
    return this.nope().then(() => 0);
  }
}
