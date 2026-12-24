// apps/vibest-herdr-app-layout/src/mods/vibest-space-tabs/index.ts
import { ScrollHandle } from "gpui-base";
import { View } from "gpui-kit";
import { checking as checking2, panes as panes3, run as run6, spaces as spaces4, window as window4 } from "herdr";
// packages/state/src/panel-tabs.ts
var PINNED_TAB = "overview";
var ALL_TABS = [
  "overview",
  "agents",
  "issues",
  "notes",
  "library",
  "files",
  "changes",
  "prs"
];
var DEFAULT_OPEN = ["overview", "agents", "issues"];
var pinnedFirst = (open) => [
  PINNED_TAB,
  ...open.filter((tab) => tab !== PINNED_TAB)
];
var openTabs = (saved) => {
  const open = saved.flatMap((name, at) => ALL_TABS.filter((tab) => tab === name && saved.indexOf(name) === at));
  return open.length > 0 ? pinnedFirst(open) : DEFAULT_OPEN;
};

// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "The vibest layout needs updating to match vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
var runningInHc = (s) => s.session.terminal?.runtime === "hc";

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

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
import { exec, notify as notify2, openOverlay as openOverlay2, run as run3, setShared as setShared8, shared as shared9, spaces as spaces3, window as window3 } from "herdr";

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
var RADIUS_SMALL = 4;
var TAB_HEIGHT = 28;
var MENU_ROW_H = 30;
var cardTab = (t, el, on) => el.rounded(RADIUS).when(on, (s) => s.bg(t.selected).border(1).border_color(t.border).text_color(t.foreground)).when(!on, (s) => s.text_color(t.muted).hover((h) => h.bg(t.hover).text_color(t.foreground)));

// apps/vibest-herdr-app-layout/src/shared/context-menu-items.ts
var CONTEXT_ROW_H = MENU_ROW_H;
var SEPARATOR_H = 9;
var MENU_PAD_Y = 12;
var contextMenuHeight = (items) => {
  let height = MENU_PAD_Y;
  for (const item of items) {
    height += item.kind === "separator" ? SEPARATOR_H : CONTEXT_ROW_H;
  }
  return Math.max(MENU_PAD_Y + CONTEXT_ROW_H, height);
};
var topbarTabContextItems = (input) => {
  const { tab, spaceTabCount } = input;
  if (tab.kind === "start") {
    return [
      {
        kind: "action",
        id: "start-close-tab",
        label: "Close tab",
        icon: "x",
        action: { kind: "close-start-tab" }
      }
    ];
  }
  if (tab.kind === "space-tab") {
    const items = [
      {
        kind: "action",
        id: "space-rename-tab",
        label: "Rename tab…",
        icon: "square-pen",
        action: { kind: "rename-tab", tabId: tab.tabId }
      },
      { kind: "separator" },
      {
        kind: "action",
        id: "space-close-tab",
        label: "Close tab",
        icon: "x",
        action: { kind: "close-space-tab", tabId: tab.tabId }
      }
    ];
    if (spaceTabCount > 1) {
      items.push({
        kind: "action",
        id: "space-close-others",
        label: "Close other tabs",
        icon: "x",
        action: { kind: "close-other-space-tabs", spaceId: tab.spaceId, keepTabId: tab.tabId }
      });
    }
    return items;
  }
  const items = [
    {
      kind: "action",
      id: "ses-copy-id",
      label: "Copy session ID",
      icon: "files",
      action: { kind: "copy-text", text: tab.sessionId }
    }
  ];
  if (tab.entry.running || tab.closable)
    items.push({ kind: "separator" });
  if (tab.entry.running) {
    items.push({
      kind: "action",
      id: "ses-stop",
      label: "Stop session",
      icon: "square",
      action: { kind: "stop-session", session: { environmentId: tab.environmentId, sessionId: tab.sessionId } }
    });
  }
  if (tab.closable) {
    items.push({
      kind: "action",
      id: "ses-close-tab",
      label: "Close tab",
      icon: "x",
      action: { kind: "close-project-tab", projectKey: tab.projectKey, tabKey: tab.key }
    });
  }
  return items;
};

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};
var withControlNames = (rows, title) => {
  const totals = new Map;
  const seen = new Map;
  const names = rows.map(title);
  for (const name of names)
    totals.set(name, (totals.get(name) ?? 0) + 1);
  return rows.map((row, index) => {
    const name = names[index];
    const ordinal = (seen.get(name) ?? 0) + 1;
    seen.set(name, ordinal);
    return { ...row, controlName: totals.get(name) === 1 ? name : `${name} (${ordinal})` };
  });
};

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared, shared } from "herdr";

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
var SIGNAL = {
  projectTabsSync: "vibest.environment.project-tabs-sync",
  pendingLaunch: "vibest.environment.pending-launch",
  starting: "vibest.environment.starting",
  panelFocus: "vibest.panel-focus",
  panelClosedAt: "vibest.panel-close-at",
  panelShownAt: "vibest.panel-shown-at",
  contextAction: "vibest.environment.context-action",
  openMenu: "vibest.open-menu",
  filesAction: "vibest.files-action",
  stopPending: "vibest.stop-pending",
  projectSwitch: "vibest.project-switch",
  switcherOpen: "vibest.switcher-open",
  switcherSteps: "vibest.switcher-steps",
  hubPage: "vibest.hub-page"
};

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
var OPEN_MENU_KEY = SIGNAL.openMenu;
var openMenu = (spec) => {
  const menu = `${Date.now()}:${Math.random()}`;
  setShared(OPEN_MENU_KEY, menu);
  openOverlay({ ...spec, props: { ...spec.props, menu } });
};

// packages/state/src/panel-state.ts
var initial = {
  badges: { agents: 0, issues: 0 },
  open: openTabs([]),
  files: [],
  preview: null,
  active: "overview",
  issuesView: "board",
  flipped: [],
  filesTreeOpen: true,
  mdSource: false
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared7, window as window2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/layout-tree.ts
var MAIN = "main";
var PROJECT_HOME = "project-home";
var WORKSPACE = "workspace";
var findNode = (node, id) => {
  if (node?.id === id)
    return node;
  for (const child of node?.children ?? []) {
    const found = findNode(child, id);
    if (found)
      return found;
  }
  return;
};

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window } from "herdr";
var liveLayout = () => {
  const raw = layout();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
};
var lightsShown = () => {
  const w = window();
  return w?.platform === "macos" && !w.fullscreen;
};

// apps/vibest-herdr-app-layout/src/shared/panel-focus-state.ts
var parsePanelFocus = (raw) => {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{"))
    return {};
  try {
    const parsed = JSON.parse(trimmed);
    if (!parsed || Array.isArray(parsed))
      return {};
    const out = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (value === true)
        out[key] = true;
    }
    return out;
  } catch {
    return {};
  }
};
var anyPanelFocused = (map) => Object.values(map).some(Boolean);

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared as setShared2, shared as shared2 } from "herdr";
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared2(FOCUS_KEY) ?? ""));
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared2(FOCUS_KEY, "");
};

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
import { checking, panes, shared as shared6 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/hc-tabs.ts
var leadingInHc = (state) => {
  const holding = new Set(state.sessions.filter(runningInHc).map((s) => sessionKey(s.session)));
  return {
    ...state,
    sessions: state.sessions.map((s) => s.parent === null || holding.has(sessionKey({ environmentId: s.session.environmentId, sessionId: s.parent })) ? s : { ...s, parent: null })
  };
};

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared4, shared as shared4, spaces } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/view-state.ts
import { setShared as setShared3, shared as shared3 } from "herdr";
var storedAt = (key) => {
  const value = shared3(key);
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
      setShared3(slot.key, slot.serialize(value));
    },
    setIfChanged: (value) => {
      const next = slot.serialize(value);
      if (next !== storedAt(slot.key))
        setShared3(slot.key, next);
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

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
var SYNC_KEY = SIGNAL.projectTabsSync;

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
import { appHome, home, readTextFile, setShared as setShared5, shared as shared5, terminals } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var HUB_PAGES = ["attention", "automation"];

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
    const raw = String(shared5(STATE) ?? "");
    if (raw !== this.raw) {
      this.raw = raw;
      this.value = leadingInHc(viewOf(raw, CONNECTING));
    }
    return placed(this.value, sessionTerminals());
  }
  get harnesses() {
    const raw = String(shared5(HARNESSES) ?? "");
    if (raw !== this.listsRaw) {
      this.listsRaw = raw;
      this.lists = harnessListsOf(raw);
    }
    return this.lists;
  }
  get issues() {
    const raw = String(shared5(ISSUES) ?? "");
    if (raw !== this.issuesRaw) {
      this.issuesRaw = raw;
      this.issueList = issuesOf(raw);
    }
    return this.issueList;
  }
  get replies() {
    const raw = String(shared5(REPLIES) ?? "");
    if (raw !== this.repliesRaw) {
      this.repliesRaw = raw;
      this.replyList = repliesOf(raw);
    }
    return this.replyList;
  }
}

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
var startRequest = () => {
  const value = shared6(SIGNAL.starting);
  if (!value)
    return null;
  const request = JSON.parse(String(value));
  return request;
};
var projectHomeKey = () => findNode(liveLayout(), MAIN)?.active === PROJECT_HOME ? viewState.recentProjects.get()[0] ?? null : null;
var projectPageKey = () => startRequest()?.key ?? projectHomeKey();
var feed = new SharedVibestState;

// packages/state/src/project-space.ts
var TAB_PREFIX = "vibest-";
var local = (id) => id.slice(id.indexOf("/") + 1);
var isProjectSpace = (id) => local(id).startsWith(TAB_PREFIX);

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import { hc, notify, panes as panes2, run as run2, setShared as setShared7, shared as shared8, spaces as spaces2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var tabItem = (id, name, selected) => Tab.new(id).accessibility_label(name).selected(selected).justify_start().line_height(GPUI_LINE_HEIGHT);

// apps/vibest-herdr-app-layout/src/shared/harness-visual.ts
var STATIC_HARNESS_ICONS = new Map([
  ["agy", { icon: "icons/antigravity.svg", tint: false, label: "Antigravity" }],
  ["antigravity", { icon: "icons/antigravity.svg", tint: false, label: "Antigravity" }],
  ["claude", { icon: "icons/claude.svg", tint: false, label: "Claude Code" }],
  ["codex", { icon: "icons/codex.svg", tint: true, label: "Codex" }],
  ["grok", { icon: "icons/grok.svg", tint: true, label: "Grok" }],
  ["pi", { icon: "icons/pi.svg", tint: true, label: "Pi" }],
  ["opencode", { icon: "icons/opencode.svg", tint: true, label: "OpenCode" }],
  ["gemini", { icon: "icons/gemini.svg", tint: false, label: "Gemini" }],
  ["amp", { icon: "icons/amp.svg", tint: false, label: "Amp" }],
  ["goose", { icon: "icons/goose.svg", tint: true, label: "Goose" }],
  ["kimi", { icon: "icons/kimi.svg", tint: true, label: "Kimi" }]
]);

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var viewBelowHub = (pageKey, spaces) => {
  if (pageKey !== null)
    return "project";
  const active = spaces.find((s) => s.active);
  return active !== undefined && isProjectSpace(active.id) ? "project" : "space";
};

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var BODY = 14;

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
var START = SIGNAL.starting;
var VIEW_CHILD = new Map([
  ["project", "project-view"],
  ["space", "space-view"],
  ["hub", "hub-view"]
]);
var hubPage = () => HUB_PAGES.find((page) => page === shared8(SIGNAL.hubPage)) ?? null;
var leaveHub = () => {
  if (hubPage() !== null)
    setShared7(SIGNAL.hubPage, null);
};
var viewMode = () => hubPage() === null ? viewBelowHub(projectPageKey(), spaces2()) : "hub";
var followView = () => {
  const child = VIEW_CHILD.get(viewMode());
  if (findNode(liveLayout(), WORKSPACE)?.active === child)
    return false;
  run2("layout.select", { stack: WORKSPACE, child });
  return true;
};
var setStart = (request) => setShared7(START, request ? JSON.stringify(request) : null);
var showStart = (request) => {
  clearPanelFocus();
  leaveHub();
  setStart(request);
  run2("layout.select", { stack: MAIN, child: request ? "start" : "terminals" });
};
var showTabs = () => showStart(null);
var openSpaceNewMenu = (at = "pointer") => {
  openMenu({
    mod: "vibest-new-menu",
    kind: "popup",
    width: 260,
    height: 560,
    at,
    props: {
      mode: "space"
    }
  });
};

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
var CONTEXT_ACTION_KEY = SIGNAL.contextAction;
var FILES_ACTION_KEY = SIGNAL.filesAction;
var STOP_PENDING_KEY = SIGNAL.stopPending;
var MENU_WIDTH = 210;
var openContextMenu = (items, subject) => {
  if (items.length === 0)
    return;
  openMenu({
    mod: "vibest-context-menu",
    kind: "popup",
    width: MENU_WIDTH,
    height: contextMenuHeight(items),
    at: "pointer",
    props: { items, subject }
  });
};
var openTopbarTabContextMenu = (tab, title, spaceTabCount = 0) => {
  openContextMenu(topbarTabContextItems({ tab, spaceTabCount }), title);
};

// apps/vibest-herdr-app-layout/src/shared/sidebar-toggle.ts
import { run as run4 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { svg as svg2 } from "gpui-kit";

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

// apps/vibest-herdr-app-layout/src/shared/sidebar-toggle.ts
var BAR_PAD = BAR_TOP - EDGE - CARD_BORDER;
var SHOW_SIDEBAR_ICON = "mods/vibest-topbar/panel-left-open.svg";
var barInset = (sidebarHidden) => lightsShown() && sidebarHidden ? LIGHTS_INSET - CARD_BORDER : 0;
var showSidebarButton = (t, id) => iconButton(t, id, SHOW_SIDEBAR_ICON, "Show sidebar", () => run4("layout.toggle", { id: "sidebar" }));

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

// packages/state/src/thread-title.ts
var leading = (s) => s.replace(/^[^\p{L}\p{N}]+/u, "").trim();
var looksLikePath = (s) => /^[~/]|^[A-Za-z]:\\/.test(s) || s.includes("@");
var threadTitle = (tab, tabPanes) => {
  if (tab.named)
    return tab.name;
  const lead = tabPanes.find((p) => p.program?.agent) ?? tabPanes.find((p) => p.terminal) ?? tabPanes[0];
  const raw = (lead?.title ?? "").trim();
  const live = leading(raw);
  if (live && live !== lead?.terminal && !looksLikePath(raw) && live.toLowerCase() !== lead?.program?.key)
    return live;
  return lead?.program?.agent ? lead.program.name : `Terminal ${tab.index}`;
};

// packages/state/src/space-tabs.ts
var spaceTabsState = (spaces, panes) => {
  const space = spaces.find((s) => s.active && !isProjectSpace(s.id));
  if (!space)
    return { spaceId: null, tabs: [] };
  return {
    spaceId: space.id,
    tabs: space.tabs.map((tab) => ({
      key: `space-tab:${tab.id}`,
      tabId: tab.id,
      title: threadTitle(tab, panes.filter((p) => p.tab === tab.id)),
      status: tab.status,
      active: tab.active
    }))
  };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-space-tabs/named-tabs.ts
var namedTabs = (...shown) => {
  const { spaceId, tabs } = spaceTabsState(...shown);
  return { spaceId, tabs: withControlNames(tabs, (tab) => tab.title) };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-space-tabs/view.ts
import { h_flex as h_flex2, Tabs } from "gpui-base";
import { div as div2, svg as svg3 } from "gpui-kit";
import { run as run5 } from "herdr";
var CLOSE_BOX = 18;
var CLOSE_ICON = 12;
var TAB_WIDTH = 152;
var DOT = 8;
var DRAG_MIN_W = 24;
var closeButton = (t, tab, onClose) => button(`space-tab-x-${tab.key}`, "Close tab", tab.controlName).size(CLOSE_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS_SMALL).text_color(t.dim).hover((s) => s.bg(`${t.foreground}14`).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  onClose();
}).child(svg3(icon("x")).size(CLOSE_ICON));
var trailingSlot = (t, tab, hovered, ui) => {
  if (hovered)
    return closeButton(t, tab, () => ui.close(tab));
  if (tab.status === "working" || tab.status === "blocked" || tab.status === "done") {
    return h_flex2().size(CLOSE_BOX).flex_none().items_center().justify_center().child(div2().size(DOT).flex_none().rounded_full().bg(t[tab.status] ?? t.foreground));
  }
  if (tab.active)
    return closeButton(t, tab, () => ui.close(tab));
  return div2().size(CLOSE_BOX).flex_none();
};
var tabElement = (t, tab, ui) => tabItem(`space-tab-${tab.key}`, tab.controlName, tab.active).w(TAB_WIDTH).flex_none().h(TAB_HEIGHT).pl(8).pr(4).gap(6).items_center().map((el) => cardTab(t, el, tab.active)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_mouse_down("right", (_e, cx) => {
  cx.stop_propagation();
  ui.menu(tab);
}).on_click(() => ui.select(tab)).on_hover(ui.hover(tab.key)).child(div2().flex_1().min_w(0).truncate().child(tab.title)).child(trailingSlot(t, tab, ui.hovered === tab.key, ui)).map((el) => h_flex2().id(`space-tab-wrap-${tab.key}`).flex_none().tooltip(tab.title).child(el));
var spaceTabsView = (t, state, win, ui) => h_flex2().size_full().min_w(0).pl(win.inset > 0 ? win.inset : EDGE).pr(EDGE).pt(win.pad).gap(4).items_center().bg(t.background).text_size(BODY).when(win.sidebarHidden, (el) => el.child(showSidebarButton(t, "space-toggle-sidebar"))).when(state.tabs.length > 0, (el) => el.child(h_flex2().id("space-tabs").flex_initial().min_w(0).h(TAB_HEIGHT).gap(4).items_center().overflow_x_scroll().track_scroll(ui.scroll).on_size_change((_size, cx) => ui.reveal(cx)).children(state.tabs.map((tab) => tabElement(t, tab, ui))).map((el) => Tabs.new("space-tab-list").h_flex().flex_initial().min_w(0).child(el)))).when(state.spaceId !== null, (el) => el.child(iconButton(t, "space-new-tab", "plus", "New space tab", () => ui.add()))).child(div2().flex_1().min_w(DRAG_MIN_W).h_full()).when(win.buttons, (el) => el.child(iconButton(t, "space-minimize", "minus", "Minimize window", () => run5("window.minimize"))).child(iconButton(t, "space-maximize", "square", "Maximize window", () => run5("window.maximize"))).child(iconButton(t, "space-close-window", "x", "Close window", () => run5("window.close"))));

// apps/vibest-herdr-app-layout/src/mods/vibest-space-tabs/index.ts
class SpaceTabs extends View {
  hovered = null;
  scroll;
  selectedIndex = -1;
  init() {
    this.hovered = null;
    this.scroll = ScrollHandle.new();
    this.selectedIndex = -1;
  }
  render() {
    if (!checking2()) {
      followView();
    }
    const tree = liveLayout();
    const state = namedTabs(spaces4(), panes3());
    const active = state.tabs.findIndex((tab) => tab.active);
    if (active !== this.selectedIndex) {
      this.selectedIndex = active;
      if (active >= 0)
        this.scroll.scroll_to_item(active);
    }
    const sidebarHidden = Boolean(findNode(tree, "sidebar")?.hidden);
    const ui = {
      hovered: this.hovered,
      scroll: this.scroll,
      reveal: (cx) => {
        if (this.selectedIndex >= 0) {
          this.scroll.scroll_to_item(this.selectedIndex);
          cx.notify();
        }
      },
      hover: (key) => (on, cx) => {
        if (on)
          this.hovered = key;
        else if (this.hovered === key)
          this.hovered = null;
        cx.notify();
      },
      select: (tab) => {
        showTabs();
        run6("tab.select", { id: tab.tabId });
      },
      close: (tab) => run6("tab.close", { id: tab.tabId }),
      menu: (tab) => openTopbarTabContextMenu({ kind: "space-tab", tabId: tab.tabId, spaceId: state.spaceId ?? "" }, tab.controlName, state.tabs.length),
      add: () => openSpaceNewMenu("pointer")
    };
    return spaceTabsView(themeColors(), state, {
      inset: barInset(sidebarHidden),
      buttons: Boolean(window4()?.buttons),
      pad: BAR_PAD,
      sidebarHidden
    }, ui);
  }
}
export {
  SpaceTabs as default
};
