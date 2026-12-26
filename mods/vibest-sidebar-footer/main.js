// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "The vibest layout needs updating to match vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
var runningInHc = (s) => s.session.terminal?.runtime === "hc";

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar-footer/index.ts
import { h_flex as h_flex3 } from "gpui-base";
import { div as div3, View } from "gpui-kit";
import { appHome as appHome2, exec, readTextFile as readTextFile2, run, updates, writeTextFile } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex2, v_flex } from "gpui-base";
import { div as div2, svg as svg3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { svg as svg2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/metrics.ts
var EDGE = 6;
var CARD_BORDER = 1;
var BAR_TOP = EDGE + CARD_BORDER + EDGE;
var PANE_INSET = 4;
var ROW_X = 8;
var ROW_Y = 4;
var PANE_TEXT_X = PANE_INSET + ROW_X;
var PANE_TEXT_Y = PANE_INSET + ROW_Y;
var LIGHTS_INSET = 76 - EDGE;

// apps/vibest-herdr-app-layout/src/shared/tokens.ts
var RADIUS = 8;
var CONTROL_INSET_X = 8;
var ROW_HEIGHT = 24;

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div, image, svg } from "gpui-kit";
var FILLS = new Map([
  ["claude", "#d97757"],
  ["codex", "#000000"],
  ["grok", "#000000"],
  ["pi", "#000000"],
  ["opencode", "#000000"],
  ["antigravity", "#3186ff"],
  ["gemini", "#4893fc"],
  ["amp", "#f34e3f"],
  ["goose", "#000000"],
  ["kimi", "#1783ff"],
  ["copilot", "#000000"],
  ["cursor", "#000000"],
  ["kiro", "#9046ff"],
  ["qoder", "#000000"],
  ["crush", "#ff388b"],
  ["shell", "#1f1f1f"]
]);
var GLYPHS = new Map([["shell", "#4ade80"]]);

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var HIT_BOX = 24;
var CHROME_ICON = 16;
var icon = (name) => name.endsWith(".svg") ? name : `mods/workspace-chrome/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.selected)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var META = 12;

// apps/vibest-herdr-app-layout/src/shared/card.ts
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(ROW_HEIGHT).px(CONTROL_INSET_X).items_center().justify_center().rounded(RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(META).text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.selected))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";
var THEME_COLORS = [
  "background",
  "surface",
  "canvas",
  "chrome",
  "popover",
  "raised",
  "hover",
  "selected",
  "border",
  "input",
  "foreground",
  "muted",
  "dim",
  "accent",
  "accent_foreground",
  "solid",
  "solid_foreground",
  "selection",
  "working",
  "blocked",
  "done",
  "idle",
  "unknown",
  "ansi0",
  "ansi1",
  "ansi2",
  "ansi3",
  "ansi4",
  "ansi5",
  "ansi6",
  "ansi7",
  "ansi8",
  "ansi9",
  "ansi10",
  "ansi11",
  "ansi12",
  "ansi13",
  "ansi14",
  "ansi15"
];
var isTheme = (colors) => THEME_COLORS.every((key) => colors[key] !== undefined);
var isColor = (value) => value.startsWith("#");
var themeColors = () => {
  const colors = {};
  for (const [key, value] of Object.entries(theme())) {
    if (isColor(value))
      colors[key] = value;
  }
  for (const key of THEME_COLORS)
    colors[key] ??= colors["foreground"] ?? "#808080";
  if (!isTheme(colors))
    throw new Error("unreachable: every theme color was filled");
  return colors;
};

// packages/state/src/turn-replies.ts
var TURN_ENDED = new Set([
  "session.execution.completed",
  "session.execution.failed",
  "session.execution.interrupted",
  "session.execution.unresolved"
]);

// packages/state/src/watch-state.ts
var emptyState = (note) => ({
  projects: [],
  sessions: [],
  localEnvironmentId: null,
  environments: [],
  localKind: null,
  harnesses: [],
  issues: [],
  replies: [],
  note
});
var placed = (state, live) => ({
  ...state,
  sessions: state.sessions.map((s) => runningInHc(s) ? { ...s, address: live.get(s.session.sessionId) ?? null } : s)
});
var viewOf = (raw, note) => raw === "" ? emptyState(note) : JSON.parse(raw);
var harnessListsOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var issuesOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var repliesOf = (raw) => raw === "" ? [] : JSON.parse(raw);

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
import { appHome, home, readTextFile, setShared, shared, terminals } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/hc-tabs.ts
var leadingInHc = (state) => {
  const holding = new Set(state.sessions.filter(runningInHc).map((s) => sessionKey(s.session)));
  return {
    ...state,
    sessions: state.sessions.map((s) => s.parent === null || holding.has(sessionKey({ environmentId: s.session.environmentId, sessionId: s.parent })) ? s : { ...s, parent: null })
  };
};

// packages/schema/src/headers.ts
var PROTOCOL_HEADER = "vibest-protocol";
var GENERATION_HEADER = "vibest-generation";
var SESSION_HEADER = "vibest-session-id";
var PROJECT_HEADER = "vibest-project-id";
var HARNESS_HEADER = "vibest-harness";
var APP_HEADER = "vibest-app";
var DIRECTORY_HEADER = "vibest-directory";
var ENVIRONMENT_ID_HEADER = "vibest-environment-id";
var AUTHORIZATION_HEADER = "authorization";
var USER_AGENT_HEADER = "user-agent";
var VIA_HEADER = "via";
var PREFER_HEADER = "prefer";
var MINIMAL_ANSWER = "return=minimal";
var HEADERS = [
  {
    name: PROTOCOL_HEADER,
    grammar: "integer",
    forwarded: false,
    tcp: true,
    description: "The PROTOCOL of the caller's vibest install; another is refused with ProtocolRejected. An environment sends vibest-generation and via instead"
  },
  {
    name: GENERATION_HEADER,
    grammar: "integer",
    forwarded: false,
    tcp: false,
    description: "The GENERATION of the calling environment's vibestd, sent with via; another is refused with ProtocolRejected"
  },
  {
    name: SESSION_HEADER,
    grammar: "item",
    forwarded: true,
    tcp: false,
    description: "The calling session's id (optional parameter process); without it the caller is the user"
  },
  {
    name: PROJECT_HEADER,
    grammar: "token",
    forwarded: true,
    tcp: true,
    description: "The project the call is about"
  },
  {
    name: HARNESS_HEADER,
    grammar: "item",
    forwarded: true,
    tcp: false,
    description: "The calling harness (optional parameter session: its harness session)"
  },
  {
    name: APP_HEADER,
    grammar: "item",
    forwarded: true,
    tcp: false,
    description: "The app the user acts through (optional parameter session)"
  },
  {
    name: DIRECTORY_HEADER,
    grammar: "path",
    forwarded: true,
    tcp: false,
    description: "The caller's folder, an absolute path as raw UTF-8 bytes, not percent-encoded; a user's call without vibest-project-id is about the project registered for it"
  },
  {
    name: ENVIRONMENT_ID_HEADER,
    grammar: "uuid",
    forwarded: false,
    tcp: true,
    description: "The UUID of the destination environment; omit for a local call"
  },
  {
    name: AUTHORIZATION_HEADER,
    grammar: "bearer",
    forwarded: false,
    tcp: true,
    description: "Bearer token vibestd wrote at its start; required on the TCP listener, not used on the Unix socket"
  },
  {
    name: USER_AGENT_HEADER,
    grammar: "products",
    forwarded: true,
    tcp: true,
    description: "vibest-<harness>/<version> from a harness integration"
  },
  {
    name: VIA_HEADER,
    grammar: "via",
    forwarded: false,
    tcp: false,
    description: "1.1 <environmentId>: the environment a call between environments comes from"
  },
  {
    name: PREFER_HEADER,
    grammar: "preference",
    forwarded: false,
    tcp: true,
    description: `${MINIMAL_ANSWER} (RFC 7240), optional: a buffered JSON 200 over 20 KiB may be the Spilled schema instead of the success schema; otherwise the success schema comes back whole. Event streams and errors are unchanged`
  }
];

// apps/vibest-herdr-app-layout/src/shared/vibest-api.ts
var routes = (table) => table;
var ROUTES = routes({
  "attention.list": ["GET", "/api/attention"],
  "attention.resolve": ["POST", "/api/attention/resolve"],
  "experimental.attention.ui": ["GET", "/api/experimental/attention/:attentionId/ui"],
  "automation.list": ["GET", "/api/automation"],
  "automation.pause": ["POST", "/api/automation/:automationId/pause"],
  "automation.resume": ["POST", "/api/automation/:automationId/resume"],
  "automation.runNow": ["POST", "/api/automation/:automationId/run-now"],
  "event.subscribe": ["GET", "/api/event"],
  "harness.list": ["GET", "/api/harness"],
  "issue.get": ["GET", "/api/issue/:issueId"],
  "issue.list": ["GET", "/api/issue"],
  "issue.update": ["PATCH", "/api/issue/:issueId"],
  "environment.list": ["GET", "/api/environment"],
  "project.add": ["POST", "/api/project/location"],
  "project.archive": ["POST", "/api/project/:projectId/archive"],
  "project.current": ["GET", "/api/project/current"],
  "project.list": ["GET", "/api/project"],
  "server.ping": ["GET", "/api/server/ping"],
  "session.get": ["GET", "/api/session/:sessionId"],
  "session.launch": ["POST", "/api/session/launch"],
  "session.list": ["GET", "/api/session"],
  "session.markSeen": ["POST", "/api/session/:sessionId/mark-seen"],
  "session.status": ["GET", "/api/session/status"],
  "session.stop": ["POST", "/api/session/:sessionId/stop"],
  "worktree.list": ["GET", "/api/worktree"]
});

// packages/state/src/project-tabs.ts
var PROJECT_TABS_MAX = 12;
var EMPTY_PROJECT_TABS = { byProject: {} };
var sessionTabKey = (ref) => `session:${sessionKey(ref)}`;
var entryTabKey = (entry) => sessionTabKey(entry);
var isClosableEntry = (entry) => !(entry.topLevel && entry.running);
var evictionIndex = (entries, mru, keepKey) => {
  const rank = new Map(mru.map((key, index) => [key, index]));
  let victim = -1;
  let worstRank = -1;
  for (let i = 0;i < entries.length; i += 1) {
    const entry = entries[i];
    if (!entry || !isClosableEntry(entry))
      continue;
    const key = entryTabKey(entry);
    if (key === keepKey)
      continue;
    const mruIndex = rank.get(key);
    if (mruIndex === undefined)
      return i;
    if (mruIndex > worstRank) {
      worstRank = mruIndex;
      victim = i;
    }
  }
  return victim;
};
var capEntries = (entries, mru, keepKey, max) => {
  const limit = Math.max(1, max);
  const kept = [...entries];
  while (kept.length > limit) {
    const index = evictionIndex(kept, mru, keepKey);
    if (index === -1)
      break;
    kept.splice(index, 1);
  }
  const valid = new Set(kept.map(entryTabKey));
  return { entries: kept, mru: mru.filter((k) => valid.has(k)) };
};
var isTopLevelSession = (entry) => entry.topLevel;
var orderTopsFirst = (entries) => [
  ...entries.filter(isTopLevelSession),
  ...entries.filter((entry) => !isTopLevelSession(entry))
];
var normalizeList = (raw, max) => {
  if (!raw || !Array.isArray(raw.entries))
    return null;
  const seen = new Set;
  const entries = [];
  for (const item of raw.entries) {
    if (!item || item.kind !== "session" || !item.environmentId || !item.sessionId || item.topLevel === undefined || item.running === undefined) {
      continue;
    }
    const entry = {
      kind: "session",
      environmentId: String(item.environmentId),
      sessionId: String(item.sessionId),
      title: String(item.title ?? ""),
      topLevel: item.topLevel,
      running: item.running
    };
    const key = entryTabKey(entry);
    if (seen.has(key))
      continue;
    seen.add(key);
    entries.push(entry);
  }
  if (entries.length === 0)
    return null;
  const ordered = orderTopsFirst(entries);
  const rawMru = Array.isArray(raw.mru) ? raw.mru.map(String) : [];
  const mru = [...new Set(rawMru.filter((k) => seen.has(k)))];
  const storedActive = String(raw.activeKey ?? "");
  const activeKey = seen.has(storedActive) ? storedActive : mru[0] ?? null;
  const capped = capEntries(ordered, mru, activeKey ?? "", max);
  const keptKeys = new Set(capped.entries.map(entryTabKey));
  return {
    entries: capped.entries,
    activeKey: activeKey && keptKeys.has(activeKey) ? activeKey : capped.mru[0] ?? null,
    mru: capped.mru
  };
};
var parseProjectTabs = (raw, max = PROJECT_TABS_MAX) => {
  if (!raw)
    return EMPTY_PROJECT_TABS;
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return EMPTY_PROJECT_TABS;
  }
  if (!parsed || !parsed.byProject)
    return EMPTY_PROJECT_TABS;
  const byProject = {};
  for (const [projectKey, list] of Object.entries(parsed.byProject)) {
    if (!projectKey)
      continue;
    const normalized = normalizeList(list, max);
    if (normalized)
      byProject[projectKey] = normalized;
  }
  return { byProject };
};
var serializeProjectTabs = (state) => JSON.stringify(state);

// apps/vibest-herdr-app-layout/src/shared/view-state-slots.ts
var text = (stored) => String(stored ?? "");
var json = (stored, empty) => {
  const raw = text(stored);
  if (raw === "")
    return empty;
  const value = JSON.parse(raw);
  return value;
};
var jsonSlot = (key, empty) => ({
  key,
  parse: (stored) => json(stored, empty),
  serialize: (value) => JSON.stringify(value)
});
var listSlot = (key) => ({
  key,
  parse: (stored) => Array.isArray(stored) ? stored.map(String) : [],
  serialize: (value) => value
});
var noKinds = {};
var noMarks = {};
var noCounts = { attention: 0, automation: 0 };
var noAttention = [];
var VIEW = {
  projectTabs: {
    key: "vibest.environment.project-tabs",
    parse: (stored) => parseProjectTabs(text(stored)),
    serialize: serializeProjectTabs
  },
  panels: jsonSlot("vibest.environment.panels", {}),
  projectMarks: jsonSlot("vibest.project-marks", noMarks),
  machineKinds: jsonSlot("vibest.environment.machine-kinds", noKinds),
  machineIcons: jsonSlot("vibest.machine-icons", noKinds),
  hubCounts: jsonSlot("vibest.hub-counts", noCounts),
  attention: jsonSlot("vibest.attention", noAttention),
  hub: jsonSlot("vibest.hub", null),
  vibestdVersion: {
    key: "vibest.vibestd-version",
    parse: text,
    serialize: (value) => value
  },
  foldedMachines: {
    key: "machines.folded",
    parse: (stored) => {
      try {
        return json(stored, []).map(String);
      } catch {
        return [];
      }
    },
    serialize: (value) => JSON.stringify(value)
  },
  recentProjects: listSlot("vibest.recent"),
  recentPlaces: listSlot("vibest.recent-places")
};

// apps/vibest-herdr-app-layout/src/shared/vibest-feed.ts
var STATE = "vibest.environment.state";
var HARNESSES = "vibest.environment.harnesses";
var ISSUES = "vibest.environment.issues";
var REPLIES = "vibest.environment.replies";
var CONNECTING = "Connecting…";

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
var sessionTerminals = () => new Map(terminals().flatMap((t) => t.labels?.["vibest.session"] ? [[t.labels["vibest.session"], t.address]] : []));
class SharedVibestState {
  raw = "";
  value = viewOf("", CONNECTING);
  listsRaw = "";
  lists = [];
  issuesRaw = "";
  issueList = [];
  repliesRaw = "";
  replyList = [];
  get state() {
    const raw = String(shared(STATE) ?? "");
    if (raw !== this.raw) {
      this.raw = raw;
      this.value = leadingInHc(viewOf(raw, CONNECTING));
    }
    return placed(this.value, sessionTerminals());
  }
  get harnesses() {
    const raw = String(shared(HARNESSES) ?? "");
    if (raw !== this.listsRaw) {
      this.listsRaw = raw;
      this.lists = harnessListsOf(raw);
    }
    return this.lists;
  }
  get issues() {
    const raw = String(shared(ISSUES) ?? "");
    if (raw !== this.issuesRaw) {
      this.issuesRaw = raw;
      this.issueList = issuesOf(raw);
    }
    return this.issueList;
  }
  get replies() {
    const raw = String(shared(REPLIES) ?? "");
    if (raw !== this.repliesRaw) {
      this.repliesRaw = raw;
      this.replyList = repliesOf(raw);
    }
    return this.replyList;
  }
}

// apps/vibest-herdr-app-layout/src/shared/view-state.ts
import { setShared as setShared2, shared as shared2 } from "herdr";
var storedAt = (key) => {
  const value = shared2(key);
  if (Array.isArray(value))
    return value.map(String);
  return value === null || value === undefined ? null : String(value);
};
var kept = (slot) => {
  let known = null;
  return {
    get: () => {
      const stored = storedAt(slot.key);
      if (known === null || known.stored !== stored)
        known = { stored, value: slot.parse(stored) };
      return known.value;
    },
    set: (value) => {
      setShared2(slot.key, slot.serialize(value));
    },
    setIfChanged: (value) => {
      const next = slot.serialize(value);
      if (next !== storedAt(slot.key))
        setShared2(slot.key, next);
    }
  };
};
var viewState = {
  projectTabs: kept(VIEW.projectTabs),
  panels: kept(VIEW.panels),
  projectMarks: kept(VIEW.projectMarks),
  machineKinds: kept(VIEW.machineKinds),
  machineIcons: kept(VIEW.machineIcons),
  hubCounts: kept(VIEW.hubCounts),
  attention: kept(VIEW.attention),
  hub: kept(VIEW.hub),
  vibestdVersion: kept(VIEW.vibestdVersion),
  foldedMachines: kept(VIEW.foldedMachines),
  recentProjects: kept(VIEW.recentProjects),
  recentPlaces: kept(VIEW.recentPlaces)
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar-footer/layout-version.ts
var LAYOUT_VERSION = "0.0.7";

// packages/schema/src/semver.ts
var SEMVER = /(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/;
var NUMERIC = /^\d+$/;
var compareIdentifiers = (left, right) => {
  const leftNumeric = NUMERIC.test(left);
  const rightNumeric = NUMERIC.test(right);
  if (leftNumeric && rightNumeric)
    return Number(left) - Number(right);
  if (leftNumeric !== rightNumeric)
    return leftNumeric ? -1 : 1;
  return left < right ? -1 : left > right ? 1 : 0;
};
var comparePrerelease = (left, right) => {
  if (left === right)
    return 0;
  if (left === undefined)
    return 1;
  if (right === undefined)
    return -1;
  const a = left.split(".");
  const b = right.split(".");
  for (let i = 0;i < Math.min(a.length, b.length); i++) {
    const order = compareIdentifiers(a[i], b[i]);
    if (order !== 0)
      return order;
  }
  return a.length - b.length;
};
var compareVersions = (left, right) => {
  const a = SEMVER.exec(left);
  const b = SEMVER.exec(right);
  if (a === null || b === null)
    return 0;
  for (const part of [1, 2, 3]) {
    const order = Number(a[part]) - Number(b[part]);
    if (order !== 0)
      return order;
  }
  return comparePrerelease(a[4], b[4]);
};
var isOutdated = (installed, min) => installed !== undefined && min !== undefined && compareVersions(installed, min) < 0;

// packages/schema/src/text.ts
var MARK = "…";
var firstLine = (text, mark = MARK) => {
  const end = text.indexOf(`
`);
  return end === -1 ? text : `${text.slice(0, end).trimEnd()}${mark}`;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar-footer/merge-keys.ts
var isCommand = (action) => typeof action !== "string";
var actionId = (action) => isCommand(action) ? action.command : action;
var missingVibestMod = (action, mods) => {
  const name = actionId(action).split(":")[0] ?? "";
  const dot = name.indexOf(".");
  const mod = name.slice(0, dot);
  const command = name.slice(dot + 1);
  return name.startsWith("vibest-") && dot > "vibest-".length && command !== "" && !mods.has(mod);
};
var mergeKeys = (mine, shipped, mods) => {
  const keys = {};
  const kept = [];
  const sections = [...Object.keys(mine), ...Object.keys(shipped).filter((section) => mine[section] === undefined)];
  for (const section of sections) {
    const have = mine[section] ?? {};
    const give = shipped[section] ?? {};
    const into = {};
    const names = [...Object.keys(have), ...Object.keys(give).filter((key) => have[key] === undefined)];
    for (const key of names) {
      const mineAction = have[key];
      const shippedAction = give[key];
      if (mineAction !== undefined && !missingVibestMod(mineAction, mods)) {
        into[key] = mineAction;
        if (shippedAction !== undefined && JSON.stringify(mineAction) !== JSON.stringify(shippedAction)) {
          kept.push(`${section} ${key}`);
        }
      } else if (shippedAction !== undefined)
        into[key] = shippedAction;
    }
    if (Object.keys(into).length > 0)
      keys[section] = into;
  }
  return { keys, kept };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar-footer/update-mods.ts
var updateOffer = (refused, layout, vibestd) => {
  const older = isOutdated(layout, vibestd);
  return { shown: refused || older, versions: older ? `Layout ${layout}, vibest ${vibestd}` : null };
};
var failed = (error) => ({ step: "failed", error });
var RELEASES = "https://github.com/vibest-dev/vibest/releases/download";
var INSTALL_TIMEOUT = 300000;
var INSTALL_SCRIPT = `base=$1 asset=$2 home=$3
tmp=$(mktemp -d) || { echo "no temporary folder" >&2; exit 1; }
fail() { echo "$1" >&2; rm -rf "$tmp"; exit 1; }
curl -fsL -o "$tmp/$asset" "$base/$asset" || fail "the download failed"
curl -fsL -o "$tmp/SHA256SUMS" "$base/SHA256SUMS" || fail "the download failed"
want=$(awk -v a="$asset" '$2 == a { print $1 }' "$tmp/SHA256SUMS")
if command -v sha256sum >/dev/null 2>&1; then got=$(sha256sum "$tmp/$asset"); else got=$(shasum -a 256 "$tmp/$asset"); fi
[ -n "$want" ] && [ "\${got%% *}" = "$want" ] || fail "the checksum does not match"
mkdir "$tmp/tree" && tar -xzf "$tmp/$asset" -C "$tmp/tree" || fail "the archive could not be unpacked"
for dir in mods layouts themes; do
  mkdir -p "$home/$dir" || fail "$home/$dir could not be written"
  for new in "$tmp/tree/$dir"/*; do
    [ -e "$new" ] || continue
    name=\${new##*/}
    rm -rf "$home/$dir/.$name.new" && cp -R "$new" "$home/$dir/.$name.new" || fail "$home/$dir could not be written"
    if [ -d "$home/$dir/$name" ]; then mv "$home/$dir/$name" "$tmp/old-$dir-$name" || fail "$home/$dir could not be written"; fi
    mv -f "$home/$dir/.$name.new" "$home/$dir/$name" || fail "$home/$dir could not be written"
  done
  for old in "$home/$dir"/vibest-* "$home/$dir"/vibest.*; do
    [ -e "$old" ] || continue
    [ -e "$tmp/tree/$dir/\${old##*/}" ] || rm -rf "$old"
  done
done
echo "$tmp"
ls "$tmp/tree/mods"`;
var mergeIntoHome = async (host, tree, mods) => {
  const shipped = await host.readTextFile(`${tree}/keys.json`);
  const file = `${host.appHome()}/keys.json`;
  const mine = await host.readTextFile(file);
  if (shipped === null)
    return;
  const have = mine === null ? {} : JSON.parse(mine);
  const give = JSON.parse(shipped);
  const merged = mergeKeys(have, give, mods);
  if (JSON.stringify(merged.keys) !== JSON.stringify(have)) {
    await host.writeTextFile(file, `${JSON.stringify(merged.keys, null, 2)}
`, mine);
  }
};
var updateMods = async (host, version, releases = RELEASES) => {
  if (version === "")
    return failed("vibest did not report its version");
  const asset = `vibest-herdr-app-layout-${version}.tar.gz`;
  const installed = await host.exec("sh", ["-c", INSTALL_SCRIPT, "update-mods", `${releases}/v${version}`, asset, host.appHome()], {
    timeout: INSTALL_TIMEOUT
  }).catch(() => null);
  if (installed === null || installed.code !== 0) {
    return failed(firstLine(installed?.stderr.trim() || "the update could not run"));
  }
  const [tmp = "", ...mods] = installed.stdout.trim().split(`
`);
  try {
    await mergeIntoHome(host, `${tmp}/tree`, new Set(mods));
  } catch {
    return failed("keys.json could not be merged");
  } finally {
    await host.exec("rm", ["-rf", tmp]).catch(() => null);
  }
  return { step: "done", error: "" };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar-footer/index.ts
var MODS_BUTTON = new Map([
  ["idle", "Update layout"],
  ["running", "Updating layout…"],
  ["done", "Layout updated"],
  ["failed", "Update layout"]
]);

class SidebarFooter extends View {
  feed;
  modsUpdate;
  cx;
  init(_props, cx) {
    this.feed = new SharedVibestState;
    this.modsUpdate = { step: "idle", error: "" };
    this.cx = cx;
  }
  updateMods(cx) {
    this.modsUpdate = { step: "running", error: "" };
    cx.notify();
    this.cx.spawn(async (task) => {
      this.modsUpdate = await updateMods({ exec, readTextFile: readTextFile2, writeTextFile, appHome: appHome2 }, viewState.vibestdVersion.get());
      task.notify();
    });
  }
  render() {
    const t = themeColors();
    const { step, error } = this.modsUpdate;
    const refused = this.feed.state.note === MODS_OUTDATED;
    const { shown, versions } = updateOffer(refused, LAYOUT_VERSION, viewState.vibestdVersion.get());
    return h_flex3().size_full().bg(t.chrome).px(4 + (HIT_BOX - CHROME_ICON) / 2).gap(8).items_center().child(div3().relative().flex_none().child(iconButton(t, "settings", "settings", "Settings", () => run("app.settings"))).when(Boolean(updates().app.ready), (el) => el.child(div3().absolute().top(2).right(2).size(8).rounded_full().bg(t.accent)))).child(div3().id("mods-update-error").flex_1().min_w(0).truncate().text_right().text_size(META).text_color(t.blocked).when(shown && step === "failed", (el) => el.tooltip(error).child(error))).when(shown, (el) => el.child(actionPill(t, "update-mods", MODS_BUTTON.get("idle"), MODS_BUTTON.get(step), true, step === "running" || step === "done", (cx) => this.updateMods(cx)).when(versions !== null, (pill) => pill.tooltip(versions))));
  }
}
export {
  SidebarFooter as default
};
