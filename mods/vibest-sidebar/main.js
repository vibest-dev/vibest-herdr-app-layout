// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/index.ts
import { ScrollHandle } from "gpui-base";
import { div as div7, View } from "gpui-kit";
import { nextCommand } from "herdr";

// packages/schema/src/text.ts
var MARK = "…";
var clusterStart = (text, index) => new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text.slice(0, index + 2)).containing(index)?.index ?? index;
var cut = (text, max, mark = MARK) => text.length <= max ? text : `${text.slice(0, clusterStart(text, Math.max(0, max - mark.length)))}${mark}`;

// packages/state/src/confirm-text.ts
var TITLE_WIDTH = 46;
var NAMES_SHOWN = 4;
var LIST_WIDTH = 60;
var WIDE = [
  [4352, 4447],
  [11904, 42191],
  [44032, 55203],
  [63744, 64255],
  [65072, 65103],
  [65280, 65376],
  [65504, 65510]
];
var width = (char) => {
  const code = char.codePointAt(0) ?? 0;
  return WIDE.some(([from, to]) => code >= from && code <= to) ? 2 : 1;
};
var textWidth = (text) => {
  let used = 0;
  for (const char of text)
    used += width(char);
  return used;
};
var fitting = (text, room) => {
  let used = 0;
  let units = 0;
  for (const char of text) {
    used += width(char);
    if (used > room)
      return units;
    units += char.length;
  }
  return units;
};
var confirmTitle = (verb, name) => {
  const room = TITLE_WIDTH - verb.length - 2;
  const plain = name.replace(/\s+/g, " ").trim();
  const whole = fitting(plain, room) === plain.length;
  return `${verb} ${whole ? plain : cut(plain, fitting(plain, room - 1) + MARK.length).replace(/[\s,，:：;；]+…$/u, MARK)}?`;
};
var nameList = (names) => {
  const counts = new Map;
  for (const name of names)
    counts.set(name, (counts.get(name) ?? 0) + 1);
  const entries = [...counts].map(([name, count]) => count === 1 ? name : `${name} ×${count}`);
  for (let shown = Math.min(entries.length, NAMES_SHOWN);shown > 0; shown--) {
    const more = entries.length - shown;
    const list = entries.slice(0, shown).join(", ") + (more > 0 ? ` and ${more} more` : "");
    if (textWidth(list) <= LIST_WIDTH)
      return list;
  }
  return "";
};

// packages/state/src/panel-file.ts
var sameFile = (a, b) => a !== null && b !== null && a.path === b.path && a.on === b.on;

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
var closeTab = (open, tab) => {
  const at = open.indexOf(tab);
  if (at < 0 || open.length < 2 || tab === PINNED_TAB)
    return { open, next: null };
  const rest = open.filter((other) => other !== tab);
  return { open: rest, next: rest[Math.min(at, rest.length - 1)] ?? null };
};

// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var sameSession = (a, b) => a.environmentId === b.environmentId && a.sessionId === b.sessionId;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "The vibest layout needs updating to match vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
var failureOf = ({ execution }) => execution?.outcome === "failed" || execution?.outcome === "not_started" ? execution.summary : null;
var shownStatus = ({ session, status }) => {
  const live = status === "unknown" && session.state === "running" ? "working" : status;
  if (session.needs === undefined)
    return live;
  if (session.needs === "answer")
    return "blocked";
  if (live === "working" || live === "blocked" || live === "error")
    return live;
  if (session.needs === "look")
    return failureOf(session) === null ? "done" : "error";
  return live === "done" ? "idle" : live;
};
var runningInHc = (s) => s.session.terminal?.runtime === "hc";
var runningAgents = (sessions, parent) => sessions.filter((s) => s.session.environmentId === parent.environmentId && s.session.parentSessionId === parent.sessionId).flatMap((s) => [...runningAgents(sessions, s.session), ...runningInHc(s) ? [s] : []]);
var sharesName = (environments, { environmentId, name }) => environments.some((each) => each.environmentId !== environmentId && each.name === name);
var loginCommand = (environments, environment) => `vibest environment login ${sharesName(environments, environment) ? environment.environmentId : environment.name}`;
var hcMachine = (environment) => environment.here?.find((item) => item.runtime === "hc")?.as;
var environmentPlace = (state, environmentId) => {
  if (environmentId === state.localEnvironmentId)
    return { environmentId, label: null, machine: null };
  const environment = state.environments.find((each) => each.environmentId === environmentId);
  if (!environment)
    return { environmentId, label: environmentId, machine: undefined };
  return {
    environmentId,
    label: sharesName(state.environments, environment) ? `${environment.name} (${environmentId})` : environment.name,
    machine: hcMachine(environment)
  };
};
var RANK = { blocked: 5, error: 4, done: 3, working: 2, idle: 1, unknown: 0 };
var loudest = (statuses) => statuses.reduce((best, status) => status !== "unknown" && RANK[status] > RANK[best] ? status : best, "idle");
var STATUS_LABEL = {
  idle: null,
  working: "Working",
  blocked: "Needs you",
  done: "Done",
  error: "Error",
  unknown: null
};
var STATUS_TONE = {
  idle: "idle",
  working: "working",
  blocked: "blocked",
  done: "done",
  error: "blocked",
  unknown: "unknown"
};
var relativeTime = (at, now) => {
  if (at === null)
    return "";
  const minutes = Math.floor(Math.max(0, now - at) / 60000);
  if (minutes < 1)
    return "now";
  if (minutes < 60)
    return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  return hours < 24 ? `${hours}h` : `${Math.floor(hours / 24)}d`;
};

// packages/state/src/project-tabs.ts
var PROJECT_TABS_MAX = 12;
var EMPTY_PROJECT_TAB_LIST = { entries: [], activeKey: null, mru: [] };
var EMPTY_PROJECT_TABS = { byProject: {} };
var sessionTabKey = (ref) => `session:${sessionKey(ref)}`;
var entryTabKey = (entry) => sessionTabKey(entry);
var isClosableEntry = (entry) => !(entry.topLevel && entry.running);
var projectTabList = (state, projectKey) => state.byProject[projectKey] ?? EMPTY_PROJECT_TAB_LIST;
var sameEntry = (a, b) => sameSession(a, b) && a.title === b.title && a.topLevel === b.topLevel && a.running === b.running;
var sameList = (a, b) => {
  if (a.activeKey !== b.activeKey || a.entries.length !== b.entries.length || a.mru.length !== b.mru.length) {
    return false;
  }
  for (let i = 0;i < a.entries.length; i += 1) {
    const left = a.entries[i];
    const right = b.entries[i];
    if (!left || !right || !sameEntry(left, right))
      return false;
  }
  for (let i = 0;i < a.mru.length; i += 1) {
    if (a.mru[i] !== b.mru[i])
      return false;
  }
  return true;
};
var projectTabsEqual = (a, b) => {
  const keysA = Object.keys(a.byProject);
  const keysB = Object.keys(b.byProject);
  if (keysA.length !== keysB.length)
    return false;
  for (const key of keysA) {
    const left = a.byProject[key];
    const right = b.byProject[key];
    if (!left || !right || !sameList(left, right))
      return false;
  }
  return true;
};
var bumpMru = (mru, key, valid) => [
  key,
  ...mru.filter((k) => k !== key && valid.has(k))
];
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
var mergeEntry = (prev, next) => ({
  kind: "session",
  environmentId: prev.environmentId,
  sessionId: prev.sessionId,
  title: next.title || prev.title,
  topLevel: next.topLevel,
  running: next.running
});
var withProjectList = (state, projectKey, list) => {
  if (list.entries.length === 0) {
    const { [projectKey]: _removed, ...rest } = state.byProject;
    return { byProject: rest };
  }
  return { byProject: { ...state.byProject, [projectKey]: list } };
};
var activateProjectTab = (state, projectKey, entry, max = PROJECT_TABS_MAX) => {
  if (!projectKey)
    return state;
  const list = projectTabList(state, projectKey);
  const key = entryTabKey(entry);
  const existing = list.entries.findIndex((item) => entryTabKey(item) === key);
  const updated = orderTopsFirst(existing === -1 ? [...list.entries, entry] : list.entries.map((item, i) => i === existing ? mergeEntry(item, entry) : item));
  const valid = new Set(updated.map(entryTabKey));
  const mru = bumpMru(list.mru, key, valid);
  const capped = capEntries(updated, mru, key, max);
  return withProjectList(state, projectKey, { entries: capped.entries, activeKey: key, mru: capped.mru });
};
var closeProjectTab = (state, projectKey, key) => {
  const list = projectTabList(state, projectKey);
  const index = list.entries.findIndex((item) => entryTabKey(item) === key);
  const target = index === -1 ? undefined : list.entries[index];
  if (!target || !isClosableEntry(target))
    return { next: state, focus: null };
  const entries = list.entries.filter((_, i) => i !== index);
  const valid = new Set(entries.map(entryTabKey));
  const mru = list.mru.filter((k) => k !== key && valid.has(k));
  if (list.activeKey !== key) {
    return {
      next: withProjectList(state, projectKey, { entries, activeKey: list.activeKey, mru }),
      focus: null
    };
  }
  const neighbor = entries[Math.min(index, entries.length - 1)] ?? null;
  if (neighbor === null) {
    return { next: withProjectList(state, projectKey, EMPTY_PROJECT_TAB_LIST), focus: null };
  }
  const nextKey = entryTabKey(neighbor);
  return {
    next: withProjectList(state, projectKey, { entries, activeKey: nextKey, mru: bumpMru(mru, nextKey, valid) }),
    focus: neighbor
  };
};
var previousProjectTab = (state, projectKey) => {
  const list = projectTabList(state, projectKey);
  if (list.entries.length < 2)
    return null;
  const byKey = new Map(list.entries.map((entry) => [entryTabKey(entry), entry]));
  for (const key of list.mru) {
    if (key === list.activeKey)
      continue;
    const match = byKey.get(key);
    if (match)
      return match;
  }
  return list.entries.find((entry) => entryTabKey(entry) !== list.activeKey) ?? null;
};
var lastActiveProjectTab = (state, projectKey) => {
  const list = projectTabList(state, projectKey);
  if (list.entries.length === 0)
    return null;
  const byKey = new Map(list.entries.map((entry) => [entryTabKey(entry), entry]));
  if (list.activeKey !== null) {
    const active = byKey.get(list.activeKey);
    if (active)
      return active;
  }
  for (const key of list.mru) {
    const match = byKey.get(key);
    if (match)
      return match;
  }
  return list.entries[0] ?? null;
};
var projectTabAtIndex = (state, projectKey, oneBasedIndex) => {
  if (oneBasedIndex < 1)
    return null;
  return projectTabList(state, projectKey).entries[oneBasedIndex - 1] ?? null;
};
var findProjectForSession = (state, ref) => {
  for (const [projectKey, list] of Object.entries(state.byProject)) {
    if (list.entries.some((entry) => ref !== null && sameSession(entry, ref)))
      return projectKey;
  }
  return null;
};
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
var CLEAR = "#00000000";
var CONTROL_INSET_X = 8;
var ROW_HEIGHT = 24;
var MENU_ROW_H = 30;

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
var projectContextItems = (input) => {
  const { group, closableCount, isMac } = input;
  const primary = group.members[0] ?? null;
  const localDir = group.members.find((m) => m.machine === null)?.project.project.directory || null;
  const top = [
    {
      kind: "action",
      id: "project-new-session",
      label: "New session…",
      icon: "plus",
      action: { kind: "open-new-menu", projectKey: group.key, defaultEnvironmentId: primary?.environmentId ?? null }
    }
  ];
  if (primary?.project.project.directory && primary.machine !== undefined) {
    top.push({
      kind: "action",
      id: "project-open-space",
      label: "Open a space here",
      icon: "terminal",
      action: { kind: "open-space", directory: primary.project.project.directory, machine: primary.machine ?? "" }
    });
  }
  const bottom = [];
  if (primary?.project.project.directory) {
    bottom.push({
      kind: "action",
      id: "project-copy-path",
      label: "Copy path",
      icon: "files",
      action: { kind: "copy-text", text: primary.project.project.directory }
    });
  }
  if (isMac && localDir !== null) {
    bottom.push({
      kind: "action",
      id: "project-open-finder",
      label: "Open in Finder",
      icon: "folder",
      action: { kind: "open-finder", path: localDir }
    });
  }
  if (closableCount > 0) {
    bottom.push({
      kind: "action",
      id: "project-close-extra",
      label: "Close extra tabs",
      icon: "x",
      action: { kind: "close-other-project-tabs", projectKey: group.key, keepKey: null }
    });
  }
  const archiveItem = {
    kind: "action",
    id: "project-archive",
    label: "Archive project",
    icon: "archive",
    action: { kind: "archive-project", projectKey: group.key }
  };
  return bottom.length > 0 ? [...top, { kind: "separator" }, ...bottom, { kind: "separator" }, archiveItem] : [...top, { kind: "separator" }, archiveItem];
};

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};
var placeLabel = (environmentId, label) => label === environmentId ? undefined : label?.replace(` (${environmentId})`, "");
var projectName = (group) => {
  const member = group.members[0];
  return controlName(group.label, undefined, member && placeLabel(member.environmentId, member.label));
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
var switchChoice = (key, projectKeys, spaceIds) => {
  if (projectKeys.includes(key))
    return "project";
  if (spaceIds.includes(key))
    return "space";
  return null;
};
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
var isPanelTab = (item) => ALL_TABS.some((tab) => tab === item);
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
var projectPanel = (panels, key) => {
  const saved = panels[key];
  return saved ? { ...initial, ...saved, open: openTabs(saved.open) } : initial;
};
var patchPanel = (panels, key, patch) => ({
  ...panels,
  [key]: { ...projectPanel(panels, key), ...patch }
});
var visibleDoc = (state) => isPanelTab(state.active) ? null : state.active;
var openItem = (state, item, keep = false) => {
  if (isPanelTab(item))
    return { ...state, active: item, open: state.open.includes(item) ? state.open : [...state.open, item] };
  const { files, preview } = state;
  const existing = files.find((file) => sameFile(file, item));
  if (existing)
    return {
      ...state,
      active: item,
      files: item.project ? files.map((file) => file === existing ? item : file) : files,
      preview: keep && sameFile(item, preview) ? null : preview
    };
  return {
    ...state,
    active: item,
    files: preview && !keep ? files.map((file) => sameFile(file, preview) ? item : file) : [...files, item],
    preview: keep ? preview : item
  };
};
var closeItem = (state, item) => {
  if (isPanelTab(item)) {
    const { open, next } = closeTab(state.open, item);
    return { ...state, open, active: item === state.active && next !== null ? next : state.active };
  }
  const at = state.files.findIndex((file) => sameFile(file, item));
  const files = state.files.filter((file) => !sameFile(file, item));
  const rest = { ...state, files, preview: sameFile(item, state.preview) ? null : state.preview };
  if (!sameFile(item, visibleDoc(state)))
    return rest;
  const next = files[Math.min(at, files.length - 1)];
  return openItem(rest, next ?? (item.pull ? "prs" : item.project ? "library" : "files"));
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared7, window as window2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/layout-tree.ts
var MAIN = "main";
var PROJECT_HOME = "project-home";
var RIGHT_PANEL = "right-panel";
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
var panelVisibility = (mode) => ({
  "workspace-main": mode !== "panel",
  "chat-tabs": mode === "chat",
  [RIGHT_PANEL]: mode === "split" || mode === "panel"
});

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window } from "herdr";
var liveLayout = () => {
  const raw = layout();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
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
var keepsPanelFocus = (mode) => panelVisibility(mode)[RIGHT_PANEL];
var anyPanelFocused = (map) => Object.values(map).some(Boolean);
var isRecentClose = (closedAt, now, windowMs = 150) => closedAt > 0 && now >= closedAt && now - closedAt <= windowMs;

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
var markPanelClosedNow = () => {
  setShared2(CLOSED_AT_KEY, String(Date.now()));
};
var recentlyClosedPanel = (windowMs = 150) => {
  const raw = Number(shared2(CLOSED_AT_KEY) ?? 0);
  return Number.isFinite(raw) && isRecentClose(raw, Date.now(), windowMs);
};

// packages/state/src/project-groups.ts
var physicalKey = (p) => `environment:${p.environmentId}:${p.project.directory}`;
var groupKey = (p) => {
  const identities = p.project.repositories.flatMap((r) => r.identity === null ? [] : [r.identity]);
  if (identities.length === 0 || identities.length < p.project.repositories.length)
    return physicalKey(p);
  return [...new Set(identities)].sort().join("+");
};
var lastSegment = (path) => path.split("/").filter(Boolean).at(-1) ?? path;
var singleIdentity = (key, p) => {
  const single = p.project.repositories.length === 1 ? p.project.repositories[0]?.identity ?? null : null;
  return single === key ? single : null;
};
var labelOf = (key, p) => {
  const single = singleIdentity(key, p);
  const folder = lastSegment(p.project.directory);
  if (!single)
    return folder;
  const name = lastSegment(single);
  return folder.toLowerCase() === name.toLowerCase() ? folder : name;
};
var ownerAndName = (key, p) => {
  const single = singleIdentity(key, p);
  return single ? single.split("/").filter(Boolean).slice(-2).join("/") : p.project.directory;
};
var distinct = (groups) => {
  const count = new Map;
  for (const g of groups)
    count.set(g.label, (count.get(g.label) ?? 0) + 1);
  return groups.map((g) => (count.get(g.label) ?? 0) > 1 ? { ...g, label: ownerAndName(g.key, g.members[0].project) } : g);
};
var sessionOrder = (a, b) => Number(b.local) - Number(a.local) || a.session.environmentId.localeCompare(b.session.environmentId);
var recent = (a, b) => (b.session.activeAt ?? 0) - (a.session.activeAt ?? 0);
var shown = (s) => s.address === null ? 0 : 1;
var mainSession = (sessions) => sessions.filter((s) => s.parent === null).sort((a, b) => shown(b) - shown(a) || sessionOrder(a, b) || recent(a, b))[0] ?? null;
var steady = (a, b) => sessionOrder(a, b) || a.session.title.localeCompare(b.session.title) || a.session.sessionId.localeCompare(b.session.sessionId);
var projectGroups = (state) => {
  const listed = new Set(state.sessions.map((s) => sessionKey(s.session)));
  const startedByListed = (s) => s.parent !== null && listed.has(sessionKey({ environmentId: s.session.environmentId, sessionId: s.parent }));
  const sessionsOf = new Map;
  for (const s of state.sessions) {
    const key = `${s.session.environmentId}:${s.session.projectId}`;
    const list = sessionsOf.get(key);
    if (list)
      list.push(s);
    else
      sessionsOf.set(key, [s]);
  }
  const groups = new Map;
  for (const project of state.projects) {
    const key = groupKey(project);
    const group = groups.get(key) ?? { members: [], sessions: [] };
    group.members.push({ ...environmentPlace(state, project.environmentId), project });
    group.sessions.push(...sessionsOf.get(`${project.environmentId}:${project.project.projectId}`) ?? []);
    groups.set(key, group);
  }
  return distinct([...groups].map(([key, { members, sessions }]) => {
    const sorted = members.sort((a, b) => Number(b.environmentId === state.localEnvironmentId) - Number(a.environmentId === state.localEnvironmentId) || a.environmentId.localeCompare(b.environmentId));
    return {
      key,
      label: labelOf(key, sorted[0].project),
      members: sorted,
      tops: sessions.filter((s) => !startedByListed(s)).sort(steady),
      sessions: sessions.sort(recent)
    };
  }));
};
var activeProjectMember = (group, selectedSession, fallbackEnvironmentId) => {
  if (!group || group.members.length === 0)
    return null;
  if (selectedSession) {
    const matched = group.members.find((m) => m.environmentId === selectedSession.session.environmentId && m.project.project.projectId === selectedSession.session.projectId);
    if (matched)
      return matched;
  }
  if (fallbackEnvironmentId) {
    const matched = group.members.find((m) => m.environmentId === fallbackEnvironmentId);
    if (matched)
      return matched;
  }
  return group.members[0] ?? null;
};

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
import { checking, panes, shared as shared6 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/focus-target.ts
var resolveActiveFocus = (focus, allSpaces) => {
  if (!focus)
    return null;
  const activeSpace = allSpaces.find((s) => s.active);
  if (activeSpace && focus.space && focus.space !== activeSpace.id)
    return null;
  return focus;
};
var groupLookup = (groups) => {
  const map = new Map;
  for (const group of groups) {
    for (const session of group.sessions)
      map.set(sessionKey(session.session), group);
  }
  return map;
};
var resolveFocusedVibestSession = (groups, sessions, allPanes, focus) => {
  if (!focus)
    return null;
  const byTerminal = new Map;
  for (const session of sessions) {
    if (session.address !== null)
      byTerminal.set(session.address, session);
  }
  const bySession = groupLookup(groups);
  const direct = focus.pane === null ? [] : [focus.terminal, focus.shown].filter((t) => t !== null);
  for (const terminal of direct) {
    const match = byTerminal.get(terminal);
    if (!match)
      continue;
    const group = bySession.get(sessionKey(match.session));
    if (group)
      return { kind: "session", group, session: match };
  }
  for (const pane of allPanes) {
    if (pane.tab !== focus.tab || pane.terminal === null)
      continue;
    const match = byTerminal.get(pane.terminal);
    if (!match)
      continue;
    const group = bySession.get(sessionKey(match.session));
    if (group)
      return { kind: "session", group, session: match };
  }
  return null;
};
var rootTop = (group, session) => {
  const byId = new Map(group.sessions.map((s) => [sessionKey(s.session), s]));
  let current = session;
  const seen = new Set;
  while (current && current.parent !== null) {
    const key = sessionKey(current.session);
    if (seen.has(key))
      break;
    seen.add(key);
    current = byId.get(sessionKey({ environmentId: current.session.environmentId, sessionId: current.parent }));
  }
  return current && group.tops.includes(current) ? current : null;
};
var resolveSelection = (groups, drawn) => {
  for (const group of groups) {
    const top = group.tops.find((s) => s.address !== null && drawn.has(s.address));
    if (top)
      return { group, top };
  }
  for (const group of groups) {
    const child = group.sessions.find((s) => s.address !== null && drawn.has(s.address));
    if (child)
      return { group, top: rootTop(group, child) };
  }
  return null;
};
var lastSelection = (groups, recent, tabs) => {
  const lastKey = recent.find((key) => groups.some((g) => g.key === key));
  const group = groups.find((g) => g.key === lastKey) ?? groups[0];
  if (!group)
    return null;
  const { activeKey } = projectTabList(tabs, group.key);
  return { group, top: group.tops.find((s) => sessionTabKey(s.session) === activeKey) ?? mainSession(group.tops) };
};

// apps/vibest-herdr-app-layout/src/shared/hc-tabs.ts
var leadingInHc = (state) => {
  const holding = new Set(state.sessions.filter(runningInHc).map((s) => sessionKey(s.session)));
  return {
    ...state,
    sessions: state.sessions.map((s) => s.parent === null || holding.has(sessionKey({ environmentId: s.session.environmentId, sessionId: s.parent })) ? s : { ...s, parent: null })
  };
};
var projectGroups2 = (state) => projectGroups(state).map((group) => ({ ...group, tops: group.tops.filter(runningInHc) }));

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
var PENDING_MS = 1000;
var fullKeyOf = (projectKey, tabKey) => `${projectKey}\x00${tabKey}`;
var writeSyncState = (next) => {
  const raw = JSON.stringify(next);
  if (String(shared4(SYNC_KEY) ?? "") !== raw)
    setShared4(SYNC_KEY, raw);
};
var readProjectTabs = () => viewState.projectTabs.get();
var writeProjectTabs = (next) => {
  viewState.projectTabs.setIfChanged(next);
};
var sessionTabEntryFrom = (session) => ({
  kind: "session",
  environmentId: session.session.environmentId,
  sessionId: session.session.sessionId,
  title: session.session.title,
  topLevel: session.parent === null,
  running: runningInHc(session)
});
var recordActivatedProjectTab = (projectKey, entry) => {
  if (!projectKey || !entry.topLevel)
    return readProjectTabs();
  const before = readProjectTabs();
  const next = activateProjectTab(before, projectKey, entry);
  const fullKey = fullKeyOf(projectKey, entryTabKey(entry));
  if (!projectTabsEqual(before, next))
    writeProjectTabs(next);
  writeSyncState({ pendingFullKey: fullKey, pendingUntil: Date.now() + PENDING_MS, observedFullKey: fullKey });
  return next;
};
var removeProjectTab = (projectKey, key) => {
  const before = readProjectTabs();
  const beforeList = projectTabList(before, projectKey);
  const result = closeProjectTab(before, projectKey, key);
  if (!projectTabsEqual(before, result.next))
    writeProjectTabs(result.next);
  if (result.focus !== null) {
    const focusFullKey = fullKeyOf(projectKey, entryTabKey(result.focus));
    writeSyncState({
      pendingFullKey: focusFullKey,
      pendingUntil: Date.now() + PENDING_MS,
      observedFullKey: focusFullKey
    });
  } else if (beforeList.activeKey === key) {
    writeSyncState({ pendingFullKey: null, pendingUntil: 0, observedFullKey: fullKeyOf(projectKey, key) });
  }
  return result;
};
var activeFocus = () => resolveActiveFocus(focused(), spaces());
var focusedVibestSession = (groups, sessions, allPanes) => resolveFocusedVibestSession(groups, sessions, allPanes, activeFocus());

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
import net from "net";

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

// apps/vibest-herdr-app-layout/src/shared/http-client.ts
import { Buffer } from "buffer";
var CRLF = [13, 10];
var HEAD_END = [13, 10, 13, 10];
var indexOf = (bytes, needle, from = 0) => {
  for (let i = from;i + needle.length <= bytes.length; i++) {
    if (needle.every((b, j) => bytes[i + j] === b))
      return i;
  }
  return -1;
};
var joined = (parts) => {
  const all = new Uint8Array(parts.reduce((n, part) => n + part.length, 0));
  parts.reduce((at, part) => (all.set(part, at), at + part.length), 0);
  return all;
};
var utf8 = (bytes) => Buffer.from(bytes.slice()).toString("utf8");
var requestText = (path, { method = "GET", headers = {}, body }) => {
  const lines = Object.entries(headers).map(([k, v]) => `${k}: ${v}\r
`);
  const length = body === undefined ? "" : `content-length: ${Buffer.from(body).length}\r
`;
  return `${method} ${path} HTTP/1.0\r
connection: close\r
${lines.join("")}${length}\r
${body ?? ""}`;
};
var unchunked = (bytes) => {
  const parts = [];
  for (let at = 0;; ) {
    const line = indexOf(bytes, CRLF, at);
    const size = line < 0 ? 0 : parseInt(utf8(bytes.subarray(at, line)), 16);
    if (!(size > 0))
      return joined(parts);
    parts.push(bytes.subarray(line + 2, line + 2 + size));
    at = line + 2 + size + 2;
  }
};
var responseOf = (bytes) => {
  const end = indexOf(bytes, HEAD_END);
  if (end < 0)
    throw new Error("vibestd closed the connection before it answered");
  const head = utf8(bytes.subarray(0, end));
  const body = bytes.subarray(end + HEAD_END.length);
  const chunked = /^transfer-encoding:\s*chunked\s*$/im.test(head);
  return { status: Number(head.split(" ")[1]) || -1, text: utf8(chunked ? unchunked(body) : body) };
};
var httpClient = (connect) => {
  const open = async (path, request = {}) => {
    const socket = await connect();
    try {
      await socket.write(requestText(path, request));
    } catch (error) {
      socket.close();
      throw error;
    }
    return socket;
  };
  const send = async (path, request = {}) => {
    const socket = await open(path, request);
    const read = [];
    try {
      for (let bytes = await socket.read();bytes !== null; bytes = await socket.read())
        read.push(bytes);
    } finally {
      socket.close();
    }
    return responseOf(joined(read));
  };
  return { send, open };
};

// apps/vibest-herdr-app-layout/src/shared/refusal.ts
class VibestdError extends Error {
  tag;
  reason;
  action;
  actionBy;
  constructor(tag, message, reason, action, actionBy) {
    super(message);
    this.tag = tag;
    this.reason = reason;
    this.action = action;
    this.actionBy = actionBy;
  }
}
var refusalFrom = (status, body) => new VibestdError(body?._tag ?? "", body?.message ?? `vibestd answered ${status}`, body?.reason, body?.action, body?.actionBy);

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
var bearer = (token) => `Bearer ${token}`;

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
var queryText = (query) => {
  const pairs = Object.entries(query).filter(([, value]) => value !== undefined).map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`);
  return pairs.length === 0 ? "" : `?${pairs.join("&")}`;
};
var target = (id, ...[request]) => {
  const params = request?.params ?? {};
  const path = ROUTES[id][1].replace(/:(\w+)/g, (_, name) => encodeURIComponent(params[name]));
  return `${path}${queryText(request?.query ?? {})}`;
};
var requestFor = (auth, id, ...[request]) => {
  const { environmentId, projectId } = request ?? {};
  const headers = {
    ...auth,
    ...projectId !== undefined && { [PROJECT_HEADER]: projectId },
    ...environmentId !== undefined && { [ENVIRONMENT_ID_HEADER]: environmentId }
  };
  const method = ROUTES[id][0];
  const init = request?.payload === undefined ? { method, headers } : { method, headers: { ...headers, "content-type": "application/json" }, body: JSON.stringify(request.payload) };
  return { path: target(id, request), init };
};

// packages/schema/src/version.ts
var PROTOCOL = 75;

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var HUB_PAGES = ["attention", "automation"];

// apps/vibest-herdr-app-layout/src/shared/vibest-feed.ts
var STATE = "vibest.environment.state";
var HARNESSES = "vibest.environment.harnesses";
var ISSUES = "vibest.environment.issues";
var REPLIES = "vibest.environment.replies";
var CONNECTING = "Connecting…";
var auth = (d) => ({
  [AUTHORIZATION_HEADER]: bearer(d.token),
  [PROTOCOL_HEADER]: String(PROTOCOL)
});

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
var vibestHome = async () => {
  const text = await readTextFile(`${appHome()}/vibest.json`);
  const config = text === null ? {} : JSON.parse(text);
  return config.home ?? `${home()}/.vibest`;
};
var server = async () => {
  const home = await vibestHome();
  const text = await readTextFile(`${home}/vibestd.json`);
  return text === null || text.trim() === "" ? null : JSON.parse(text).http ?? null;
};
var call = async (id, ...args) => {
  const d = await server();
  if (!d)
    throw new Error("vibestd is not running");
  const { path, init } = requestFor(auth(d), id, ...args);
  const { status, text } = await httpClient(() => net.connect("127.0.0.1", d.port)).send(path, init);
  if (status < 200 || status > 299)
    throw refusalFrom(status, text.startsWith("{") ? JSON.parse(text) : text === "" ? null : { message: text });
  const reply = text === "" ? null : JSON.parse(text);
  return reply;
};
var launch = async (projectId, payload, environmentId) => {
  const result = await call("session.launch", { payload, environmentId, projectId });
  return result === null ? null : { environmentId, sessionId: result.sessionId };
};
var stopSession = async ({ sessionId, environmentId }) => {
  await call("session.stop", { params: { sessionId }, environmentId });
};
var archiveProject = async (projectId, environmentId, force = false) => {
  await call("project.archive", { params: { projectId }, payload: force ? { force: true } : {}, environmentId });
};
var addProject = async (directory) => (await call("project.add", { payload: { directory } }))?.projectId ?? null;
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
var startPlace = (request) => request.places.find((p) => p.environmentId === request.environmentId);
var startPlaces = (group) => group.members.map(({ project, ...place }) => ({
  ...place,
  projectId: project.project.projectId,
  directory: project.project.directory
}));
var pagePlace = (groups) => {
  const start = startRequest();
  if (start)
    return startPlace(start);
  const key = projectHomeKey();
  const group = key === null ? undefined : groups().find((g) => g.key === key);
  return group ? startPlaces(group)[0] : undefined;
};
var selected = (groups) => {
  const key = projectPageKey();
  if (key !== null) {
    const group = groups.find((g) => g.key === key);
    return group ? { group, top: null } : null;
  }
  const f = activeFocus();
  const tab = f?.tab;
  const drawn = new Set([
    ...panes().flatMap((p) => p.tab === tab && p.terminal ? [p.terminal] : []),
    ...((f?.pane) ? [f.terminal, f.shown] : []).filter((t) => Boolean(t))
  ]);
  return resolveSelection(groups, drawn);
};
var feed = new SharedVibestState;
var memberKeyOf = (member) => `${member.environmentId}:${member.project.project.projectId}`;
var panelProject = (state = feed.state) => {
  const groups = projectGroups2(state);
  const chosen = selected(groups) ?? lastSelection(groups, viewState.recentProjects.get(), readProjectTabs());
  const fallback = pagePlace(() => groups)?.environmentId ?? (checking() ? null : focusedVibestSession(groups, state.sessions, panes())?.session.session.environmentId);
  const member = activeProjectMember(chosen?.group, chosen?.top ?? null, fallback);
  return { chosen, member, key: member ? memberKeyOf(member) : "", groups, sessions: state.sessions };
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
var readPanel = (key = panelProject().key) => projectPanel(viewState.panels.get(), key);
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch));
};
var setPanelMode = (mode) => {
  if (!keepsPanelFocus(mode))
    clearPanelFocus();
  const root = liveLayout();
  for (const [id, visible] of Object.entries(panelVisibility(mode))) {
    if (Boolean(findNode(root, id)?.hidden) === visible)
      run(visible ? "layout.show" : "layout.hide", { id });
  }
};
var closePanelItem = (item) => updatePanel(closeItem(readPanel(), item));
var closeActivePanelTab = () => {
  const panel = findNode(liveLayout(), RIGHT_PANEL);
  if (!panel || panel.hidden)
    return false;
  closePanelItem(readPanel().active);
  return true;
};

// packages/state/src/project-page.ts
var followedTop = (group, start) => {
  if (start?.key !== group.key)
    return null;
  const { launched, fresh } = start;
  if (launched !== null)
    return group.tops.find((s) => sameSession(s.session, launched)) ?? null;
  return fresh ? null : mainSession(group.tops);
};
var closeStartPage = (groups, start, actions) => {
  const group = groups.find((g) => g.key === start?.key);
  if (!group)
    return;
  if (group.tops.length > 0)
    return actions.restore(group);
  actions.setStart(null);
  actions.overview(group);
};

// packages/state/src/project-space.ts
var TAB_PREFIX = "vibest-";
var local = (id) => id.slice(id.indexOf("/") + 1);
var projectSpace = (projectId) => `${TAB_PREFIX}${projectId}`;
var isProjectSpace = (id) => local(id).startsWith(TAB_PREFIX);
var isProjectTab = (tab) => local(tab ?? "").startsWith(TAB_PREFIX);

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import { hc, notify, panes as panes2, run as run2, setShared as setShared7, shared as shared8, spaces as spaces2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);

// apps/vibest-herdr-app-layout/src/shared/harness-visual.ts
var harnessTitle = (title, harness) => harness ? `${harness.label} · ${title}` : title;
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
var harnessVisual = (harness, known) => {
  const key = harness.trim().toLowerCase();
  const matched = known.find((p) => p.key.toLowerCase() === key || p.name.toLowerCase() === key);
  if (matched?.icon) {
    return { icon: matched.icon, tint: matched.tint, label: matched.name || harness };
  }
  return STATIC_HARNESS_ICONS.get(key) ?? { icon: "icons/agent.svg", tint: true, label: harness };
};

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var LEGACY_SPACE = "vibest-projects";
var viewBelowHub = (pageKey, spaces) => {
  if (pageKey !== null)
    return "project";
  const active = spaces.find((s) => s.active);
  return active !== undefined && isProjectSpace(active.id) ? "project" : "space";
};
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;
var nativeTabTitle = (s, tops) => {
  const { title, harness } = s.session;
  const shared = s.parent === null && tops.some((top) => top.session.environmentId === s.session.environmentId && top.session.title === title && top.session.harness !== harness);
  return shared ? harnessTitle(title, harnessVisual(harness, [])) : title;
};
var spaceUpkeep = (spaces, panes, sessions) => {
  const spaceOf = new Map(spaces.flatMap((space) => space.tabs.map((tab) => [tab.id, space])));
  const tabOf = new Map(spaces.flatMap((space) => space.tabs.map((tab) => [tab.id, tab])));
  const steps = [];
  const renamed = new Set;
  for (const s of sessions) {
    const pane = panes.find((p) => p.terminal === s.terminal);
    const space = pane === undefined ? undefined : spaceOf.get(pane.tab);
    const tab = pane === undefined ? undefined : tabOf.get(pane.tab);
    if (space === undefined || tab === undefined)
      continue;
    if (local(space.id) === LEGACY_SPACE) {
      steps.push({ kind: "move", terminal: s.terminal });
      continue;
    }
    if (local(space.id) !== projectSpace(s.projectId))
      continue;
    if (s.projectLabel !== "" && space.name !== s.projectLabel && !renamed.has(space.id)) {
      renamed.add(space.id);
      steps.push({ kind: "rename-space", id: space.id, name: s.projectLabel });
    }
    if (s.title !== "" && tab.name !== s.title)
      steps.push({ kind: "rename-tab", id: tab.id, name: s.title });
  }
  for (const space of spaces) {
    const tabs = new Set(space.tabs.map((tab) => tab.id));
    if (local(space.id) === LEGACY_SPACE && !panes.some((p) => tabs.has(p.tab)))
      steps.push({ kind: "close-space", id: space.id });
  }
  return steps;
};
var tabSessionRef = (tab, groups) => {
  if (!isProjectTab(tab))
    return null;
  const name = local(tab);
  const machine = name === tab ? null : tab.slice(0, tab.length - name.length - 1);
  const owners = new Set(groups.flatMap((g) => g.members.filter((m) => m.machine === machine).map((m) => m.environmentId)));
  return owners.size === 1 ? { environmentId: [...owners][0], sessionId: name.slice(TAB_PREFIX.length) } : null;
};

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var SECTION = 13;
var BODY = 14;
var META = 12;

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var statusText = (t, status) => {
  const label = STATUS_LABEL[status];
  return label === null ? null : readable("project-status", label).flex_none().text_size(META).text_color(t[STATUS_TONE[status]]);
};
var RECENT_KEEP = 8;
var FOCUS_TRIES = 30;
var FOCUS_MS = 100;
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
var PENDING_LAUNCH_MS = 30000;
var sessionTab = (s) => `${TAB_PREFIX}${s.session.sessionId}`;
var showSession = (s, project) => {
  const terminal = s.address;
  if (terminal === null)
    return false;
  showStart(null);
  if (project?.key) {
    remember(project.key);
    recordActivatedProjectTab(project.key, sessionTabEntryFrom(s));
  }
  const pane = paneOf(terminal);
  const peek = opensByPeek(pane, pane === undefined ? undefined : spaceOfTab(pane.tab)?.id, {
    sessionId: s.session.sessionId,
    projectId: s.session.projectId,
    parent: s.parent
  });
  run2(peek ? "terminal.peek" : "pane.focus", { terminal });
  return true;
};
var recentProjects = (groups) => viewState.recentProjects.get().filter((key) => groups.some((group) => group.key === key));
var START = SIGNAL.starting;
var activeTab = (allSpaces) => allSpaces.find((s) => s.active)?.tabs.find((t) => t.active)?.id ?? null;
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
var showHub = (page) => {
  setShared7(SIGNAL.hubPage, page);
  followView();
};
var showTabs = () => showStart(null);
var selectSpace = (id) => {
  showTabs();
  run2("space.select", { id });
};
var paneOf = (terminal) => panes2().find((p) => p.terminal === terminal);
var spaceOfTab = (tab) => spaces2().find((s) => s.tabs.some((t) => t.id === tab));
var placed2 = (pane, s, space = spaceOfTab(pane.tab)) => local(space?.id ?? "") === projectSpace(s.session.projectId) && local(pane.tab) === sessionTab(s);
var place = (terminal, s) => {
  hc(["label", terminal, `herdr.space=${projectSpace(s.session.projectId)}`, `herdr.tab=${sessionTab(s)}`]).catch(() => {
    return;
  });
};
var moveIntoProject = (terminal, s, cx, tries = FOCUS_TRIES, sent) => {
  const pane = paneOf(terminal);
  if (pane === undefined)
    return place(terminal, s);
  const space = spaceOfTab(pane.tab);
  if (!space || placed2(pane, s, space))
    return;
  const [command, args] = moveCommand(space, terminal);
  if (command !== sent)
    run2(command, args);
  if (tries > 0)
    cx.timer.after(FOCUS_MS, (next) => moveIntoProject(terminal, s, next, tries - 1, command));
};
var focusWhenShown = (terminal, s, cx, tries = FOCUS_TRIES) => {
  const pane = paneOf(terminal);
  if (pane && placed2(pane, s)) {
    run2("pane.focus", { terminal });
    return;
  }
  if (tries > 0)
    cx.timer.after(FOCUS_MS, (next) => focusWhenShown(terminal, s, next, tries - 1));
};
var showMain = (terminal, group, s, cx) => {
  showStart(null);
  recordActivatedProjectTab(group.key, sessionTabEntryFrom(s));
  moveIntoProject(terminal, s, cx);
  focusWhenShown(terminal, s, cx);
};
var rememberPlace = (key) => {
  const places = viewState.recentPlaces.get();
  if (places[0] !== key)
    viewState.recentPlaces.set([key, ...places.filter((k) => k !== key)].slice(0, RECENT_KEEP));
};
var remember = (key) => {
  leaveHub();
  viewState.recentProjects.set([key, ...viewState.recentProjects.get().filter((k) => k !== key)].slice(0, RECENT_KEEP));
  rememberPlace(key);
};
var shownSpace = () => spaces2().find((s) => s.active && !isProjectSpace(s.id))?.id ?? null;
var followSpace = () => {
  const space = viewMode() === "space" ? shownSpace() : null;
  if (space !== null)
    rememberPlace(space);
};
var openTop = (group, top, cx) => {
  remember(group.key);
  if (top.address)
    showMain(top.address, group, top, cx);
};
var newTop = (group, fresh, environmentId = group.members[0].environmentId) => {
  remember(group.key);
  showStart({
    key: group.key,
    label: group.label,
    fresh,
    places: startPlaces(group),
    environmentId,
    launched: null,
    originTab: activeTab(spaces2())
  });
};
var openProjectNewMenu = (group, defaultEnvironmentId, at = "pointer") => {
  const places = startPlaces(group);
  const environmentId = places.find((p) => p.environmentId === defaultEnvironmentId)?.environmentId ?? places[0].environmentId;
  openMenu({
    mod: "vibest-new-menu",
    kind: "popup",
    width: 260,
    height: 560,
    at,
    props: {
      projectKey: group.key,
      label: group.label,
      places,
      environmentId
    }
  });
};
var pendingLaunch = () => {
  const raw = shared8(PENDING_LAUNCH_KEY);
  if (!raw)
    return null;
  try {
    const parsed = JSON.parse(String(raw));
    return parsed?.projectKey && parsed?.environmentId && parsed?.sessionId ? parsed : null;
  } catch {
    return null;
  }
};
var launchProjectAgent = async (projectKey, place, harness) => {
  remember(projectKey);
  const launched = await launch(place.projectId, { harness, runtime: "hc", focus: false, harnessSession: "new" }, place.environmentId);
  if (launched !== null) {
    const next = { projectKey, ...launched, until: Date.now() + PENDING_LAUNCH_MS };
    setShared7(PENDING_LAUNCH_KEY, JSON.stringify(next));
  }
};
var requestNewAgent = (cx, projectKey, place, harness) => {
  cx.spawn(async () => {
    await launchProjectAgent(projectKey, place, harness).catch(() => {
      notify({ title: `Couldn't start ${harness}`, level: "error" });
    });
  }, { owner: null });
};
var followPendingLaunch = (groups, cx) => {
  const pending = pendingLaunch();
  if (!pending)
    return;
  if (Date.now() > pending.until) {
    setShared7(PENDING_LAUNCH_KEY, null);
    return;
  }
  const group = groups.find((g) => g.key === pending.projectKey);
  const wanted = group?.tops.find((s) => sameSession(s.session, pending));
  if (group && wanted?.address) {
    setShared7(PENDING_LAUNCH_KEY, null);
    showMain(wanted.address, group, wanted, cx);
  }
};
var focusProjectTab = (projectKey, entry, groups, sessions, cx) => {
  clearPanelFocus();
  const live = sessions.find((s) => sameSession(s.session, entry));
  const group = groups.find((g) => g.key === projectKey) ?? groups.find((g) => g.sessions.some((s) => sameSession(s.session, entry)));
  if (!live || live.address === null)
    return false;
  if (live.parent === null && group && group.tops.includes(live)) {
    openTop(group, live, cx);
    return true;
  }
  return showSession(live, group ?? { key: projectKey });
};
var openProjectAt = (group, wanted, cx) => {
  const restored = wanted ? group.sessions.find((s) => sameSession(s.session, wanted) && s.address !== null) : undefined;
  openSessionOrStart(group, { session: restored ?? mainSession(group.tops), environmentId: group.members[0].environmentId, fresh: false }, cx);
};
var openSessionOrStart = (group, { session, environmentId, fresh }, cx) => {
  clearPanelFocus();
  if (session === null)
    newTop(group, fresh, environmentId);
  else if (session.parent === null && group.tops.includes(session))
    openTop(group, session, cx);
  else
    showSession(session, group);
};
var openProject = (group, cx) => openProjectAt(group, lastActiveProjectTab(readProjectTabs(), group.key), cx);
var closeStartTab = (groups, cx) => {
  closeStartPage(groups, startRequest(), {
    setStart,
    restore: (group) => openProject(group, cx),
    overview: (group) => {
      clearPanelFocus();
      updatePanel({ active: "overview" }, memberKeyOf(group.members[0]));
      run2("layout.select", { stack: MAIN, child: PROJECT_HOME });
      if (findNode(liveLayout(), RIGHT_PANEL)?.hidden)
        setPanelMode("split");
    }
  });
};
var closeCurrentProjectTab = (projectKey, key, groups, sessions, cx) => {
  const { next, focus } = removeProjectTab(projectKey, key);
  if (focus !== null) {
    focusProjectTab(projectKey, focus, groups, sessions, cx);
    return;
  }
  const group = groups.find((g) => g.key === projectKey);
  if (group && projectTabList(next, projectKey).entries.length === 0)
    newTop(group, true);
};
var activeProjectKey = (groups, sessions) => {
  const pageKey = projectPageKey();
  if (pageKey !== null)
    return pageKey;
  if (viewMode() === "space")
    return null;
  const tabs = readProjectTabs();
  const target = focusedVibestSession(groups, sessions, panes2());
  if (target !== null)
    return target.group.key;
  const tab = activeFocus()?.tab;
  return findProjectForSession(tabs, tabSessionRef(tab ?? "", groups));
};
var switchRecentTab = (groups, sessions, cx) => {
  const projectKey = activeProjectKey(groups, sessions);
  if (projectKey !== null) {
    const prev = previousProjectTab(readProjectTabs(), projectKey);
    if (prev !== null) {
      focusProjectTab(projectKey, prev, groups, sessions, cx);
      return;
    }
  }
  const key = recentProjects(groups)[viewMode() === "space" ? 0 : 1];
  const g = groups.find((group) => group.key === key);
  if (g)
    openProject(g, cx);
};
var selectTabIndex = (index, groups, sessions, cx) => {
  const projectKey = activeProjectKey(groups, sessions);
  if (projectKey !== null) {
    const entry = projectTabAtIndex(readProjectTabs(), projectKey, index);
    if (entry !== null)
      focusProjectTab(projectKey, entry, groups, sessions, cx);
    return;
  }
  const space = spaces2().find((s) => s.active && !isProjectSpace(s.id));
  const tab = space?.tabs[index - 1];
  if (tab) {
    showTabs();
    run2("tab.select", { id: tab.id });
  }
};
var closeActiveTab = (groups, sessions, cx) => {
  if (viewMode() === "hub")
    return;
  if (viewMode() === "space") {
    run2("tab.close");
    return;
  }
  if (recentlyClosedPanel())
    return;
  if (isPanelFocused() && closeActivePanelTab()) {
    markPanelClosedNow();
    return;
  }
  if (projectPageKey() !== null)
    return closeStartTab(groups, cx);
  const tabs = readProjectTabs();
  const target = focusedVibestSession(groups, sessions, panes2());
  if (target !== null) {
    const entry = sessionTabEntryFrom(target.session);
    if (entry.topLevel)
      return;
    const key = entryTabKey(entry);
    const list = projectTabList(tabs, target.group.key);
    if (list.entries.some((item) => entryTabKey(item) === key)) {
      closeCurrentProjectTab(target.group.key, key, groups, sessions, cx);
    }
    return;
  }
  const projectKey = activeProjectKey(groups, sessions);
  if (projectKey !== null) {
    const list = projectTabList(tabs, projectKey);
    if (list.activeKey !== null)
      closeCurrentProjectTab(projectKey, list.activeKey, groups, sessions, cx);
  }
};
var keepSpaces = (groups, moving, cx) => {
  const placedSessions = groups.flatMap((g) => g.sessions.flatMap((s) => s.address === null ? [] : [
    {
      terminal: s.address,
      projectId: s.session.projectId,
      title: nativeTabTitle(s, g.tops),
      projectLabel: g.label,
      session: s
    }
  ]));
  for (const step of spaceUpkeep(spaces2(), panes2(), placedSessions)) {
    if (step.kind === "rename-space")
      run2("space.rename", { id: step.id, name: step.name });
    else if (step.kind === "rename-tab")
      run2("tab.rename", { id: step.id, name: step.name });
    else if (step.kind === "close-space")
      run2("space.close", { id: step.id });
    else if (!moving.has(step.terminal)) {
      const s = placedSessions.find((p) => p.terminal === step.terminal)?.session;
      if (s === undefined)
        continue;
      const shown = activeFocus()?.terminal === step.terminal;
      moving.add(step.terminal);
      moveIntoProject(step.terminal, s, cx);
      if (shown)
        focusWhenShown(step.terminal, s, cx);
      cx.timer.after(FOCUS_MS * FOCUS_TRIES, () => moving.delete(step.terminal));
    }
  }
};
var followProjects = (groups, moving, cx) => {
  keepSpaces(groups, moving, cx);
  const start = startRequest();
  for (const group of groups) {
    const wanted = followedTop(group, start);
    if (wanted?.address)
      showMain(wanted.address, group, wanted, cx);
  }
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
var openProjectContextMenu = (group) => {
  const list = projectTabList(readProjectTabs(), group.key);
  const closableCount = list.entries.filter(isClosableEntry).length;
  const isMac = window3()?.platform === "macos";
  openContextMenu(projectContextItems({ group, closableCount, isMac }), projectName(group));
};
var confirmStop = (cx) => {
  const raw = shared9(STOP_PENDING_KEY);
  setShared8(STOP_PENDING_KEY, null);
  if (raw)
    stopSessions(JSON.parse(String(raw)), cx);
};
var stopSessions = (refs, cx) => {
  cx.spawn(async () => {
    for (const ref of refs) {
      await stopSession(ref).catch(() => {
        notify2({ title: "Couldn't stop the session", level: "error" });
      });
    }
  });
};
var copyToClipboard = async (text) => {
  if (window3()?.platform === "macos") {
    await exec("sh", ["-c", 'printf %s "$1" | pbcopy', "copy", text]);
    return;
  }
  await exec("sh", [
    "-c",
    'if command -v wl-copy >/dev/null 2>&1; then printf %s "$1" | wl-copy; elif command -v xclip >/dev/null 2>&1; then printf %s "$1" | xclip -selection clipboard; fi',
    "copy",
    text
  ]);
};
var processContextAction = (groups, sessions, cx) => {
  const raw = shared9(CONTEXT_ACTION_KEY);
  if (!raw)
    return;
  setShared8(CONTEXT_ACTION_KEY, null);
  let action = null;
  try {
    action = JSON.parse(String(raw));
  } catch {
    return;
  }
  if (!action)
    return;
  switch (action.kind) {
    case "open-new-menu": {
      const group = groups.find((g) => g.key === action.projectKey);
      if (group)
        openProjectNewMenu(group, action.defaultEnvironmentId, "pointer");
      return;
    }
    case "start-agent":
      requestNewAgent(cx, action.projectKey, action.place, action.harness);
      return;
    case "stop-session": {
      const agents = runningAgents(sessions, action.session);
      if (agents.length === 0)
        return stopSessions([action.session], cx);
      setShared8(STOP_PENDING_KEY, JSON.stringify([...agents.map((s) => s.session), action.session].map(({ environmentId, sessionId }) => ({
        environmentId,
        sessionId
      }))));
      const title = sessions.find((s) => sameSession(s.session, action.session))?.session.title || "this session";
      const names = nameList(agents.map((s) => s.session.title || s.session.sessionId));
      openOverlay2({
        mod: "confirm",
        kind: "dialog",
        width: 420,
        height: 185,
        props: {
          title: confirmTitle("Stop", title),
          detail: `${agents.length === 1 ? "1 agent it started is" : `${agents.length} agents it started are`} still running${names ? `: ${names}` : ""}. They stop too; a message resumes any of them.`,
          command: { name: "vibest-sidebar.confirm-stop" }
        }
      });
      return;
    }
    case "copy-text": {
      const text = action.text;
      cx.spawn(async () => {
        await copyToClipboard(text).catch(() => {
          return;
        });
      });
      return;
    }
    case "open-finder": {
      const path = action.path;
      const args = action.reveal ? ["-R", path] : [path];
      cx.spawn(async () => {
        await exec("open", args).catch(() => {
          return;
        });
      });
      return;
    }
    case "close-start-tab":
      return closeStartTab(groups, cx);
    case "close-project-tab":
      closeCurrentProjectTab(action.projectKey, action.tabKey, groups, sessions, cx);
      return;
    case "close-other-project-tabs": {
      const list = projectTabList(readProjectTabs(), action.projectKey);
      const closable = list.entries.filter((entry) => isClosableEntry(entry) && entryTabKey(entry) !== action.keepKey);
      for (const entry of closable) {
        closeCurrentProjectTab(action.projectKey, entryTabKey(entry), groups, sessions, cx);
      }
      return;
    }
    default:
      return;
  }
};

// apps/vibest-herdr-app-layout/src/shared/key-copy.ts
import { props } from "herdr";
var isKeyCopy = () => {
  const given = props() ?? {};
  return given.keys === true;
};

// apps/vibest-herdr-app-layout/src/shared/switcher-signal.ts
import { openOverlay as openOverlay3, setShared as setShared9, shared as shared10 } from "herdr";
var SWITCHER_HEIGHT = 240;
var switcherSteps = () => Number(shared10(SIGNAL.switcherSteps) ?? 0) || 0;
var switchProjects = (by) => {
  if (shared10(SIGNAL.switcherOpen)) {
    setShared9(SIGNAL.switcherSteps, String(switcherSteps() + by));
    return;
  }
  setShared9(SIGNAL.switcherOpen, "1");
  openOverlay3({
    mod: "vibest-switcher",
    kind: "window",
    frame: "none",
    width: 1,
    height: SWITCHER_HEIGHT,
    props: { back: by < 0 }
  });
};
var switcherClosed = (projectKey) => {
  setShared9(SIGNAL.switcherOpen, null);
  if (projectKey !== null)
    setShared9(SIGNAL.projectSwitch, projectKey);
};
var takeProjectSwitch = () => {
  const key = shared10(SIGNAL.projectSwitch);
  if (!key)
    return null;
  setShared9(SIGNAL.projectSwitch, null);
  return String(key);
};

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

// packages/state/src/project-status.ts
var projectStatus = (sessions, openAttention) => openAttention > 0 ? "blocked" : loudest(sessions.map(shownStatus));

// packages/state/src/start.ts
var shortPath = (directory, home) => home !== "" && (directory === home || directory.startsWith(`${home}/`)) ? `~${directory.slice(home.length)}` : directory;

// packages/state/src/project-card.ts
var FOLDER_MAX = 32;
var tailFolder = (folder) => {
  const parts = folder.split("/").filter((part) => part !== "");
  return folder.length <= FOLDER_MAX || parts.length <= 2 ? folder : `…/${parts.slice(-2).join("/")}`;
};
var plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
var note = {
  idle: null,
  working: "working",
  blocked: "needs you",
  done: null,
  error: "needs you",
  unknown: null
};
var projectCard = (g, home) => {
  const running = g.sessions;
  const waiting = running.filter((s) => note[shownStatus(s)] === "needs you").length;
  const working = running.filter((s) => note[shownStatus(s)] === "working").length;
  const agents = running.length === 0 ? "No agent running" : [
    plural(running.length, "agent running", "agents running"),
    ...working > 0 ? [`${working} working`] : [],
    ...waiting > 0 ? [plural(waiting, "needs you", "need you")] : []
  ].join(" · ");
  const active = g.sessions.flatMap((s) => s.session.activeAt === null ? [] : [s.session.activeAt]);
  return {
    places: g.members.map((m) => ({
      machine: m.label ?? "This computer",
      iconMachine: m.machine === undefined ? m.environmentId : m.machine,
      folder: tailFolder(m.label === null ? shortPath(m.project.project.directory, home) : m.project.project.directory)
    })),
    agents,
    status: STATUS_LABEL[projectStatus(g.sessions, 0)],
    lastActive: active.length === 0 ? null : Math.max(...active)
  };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects-view.ts
import { h_flex as h_flex3, HoverCard, v_flex as v_flex2 } from "gpui-base";
import { div as div3, svg as svg4 } from "gpui-kit";
import { home as home2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex2, v_flex } from "gpui-base";
import { div as div2, svg as svg3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { svg as svg2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div, image, svg } from "gpui-kit";
var RADIUS_RATIO = 0.28;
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
var tileRadius = (size) => Math.round(size * RADIUS_RATIO);
var tile = (size, fill, content) => {
  const radius = tileRadius(size);
  return h_flex().relative().size(size).flex_none().items_center().justify_center().rounded(radius).bg(fill).border(1).border_color("#0000001f").shadow_xs().child(content).child(div().absolute().top(0).left(0).right(0).h(size / 2).rounded_t(radius - 1).bg("#ffffff2e"));
};

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var HIT_BOX = 24;
var CHROME_ICON = 16;
var INLINE_ICON = 14;
var icon = (name) => name.endsWith(".svg") ? name : `mods/workspace-chrome/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.selected)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/card.ts
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(ROW_HEIGHT).px(CONTROL_INSET_X).items_center().justify_center().rounded(RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(META).text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.selected))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

// apps/vibest-herdr-app-layout/src/shared/machine-icons.ts
var LOCAL = "local";
var machineKinds = () => viewState.machineKinds.get();
var ICONS = {
  server: "server",
  desktop: "monitor",
  linux: "mods/vibest-sidebar/machine-linux.svg",
  cloud: "mods/vibest-sidebar/machine-cloud.svg",
  laptop: "mods/vibest-sidebar/machine-laptop.svg",
  "mac-mini": "mods/vibest-sidebar/machine-mac-mini.svg",
  "mac-studio": "mods/vibest-sidebar/machine-mac-studio.svg"
};
var KIND_LABELS = {
  server: "Server",
  cloud: "Cloud VM",
  linux: "Linux/WSL",
  desktop: "Desktop",
  laptop: "Laptop",
  "mac-mini": "Mini PC",
  "mac-studio": "Workstation"
};
var chosenKinds = () => viewState.machineIcons.get();
var chooseKind = (machine, kind) => {
  const name = machine ?? LOCAL;
  const rest = Object.entries(chosenKinds()).filter(([key]) => key !== name);
  viewState.machineIcons.set(Object.fromEntries(kind ? [...rest, [name, kind]] : rest));
};
var kindIcon = (kind) => icon(ICONS[kind]);
var detectedKind = (machine) => {
  const name = machine ?? LOCAL;
  return machineKinds()[name] ?? (name === LOCAL ? "desktop" : "server");
};
var machineIcon = (machine) => kindIcon(chosenKinds()[machine ?? LOCAL] ?? detectedKind(machine));

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects-view.ts
var ROW = 32;
var CARD_WIDTH = 280;
var CARD_DELAY = 500;
var LINK_ROW = 44;
var HEADER = 32;

class ProjectsView {
  t;
  ui;
  constructor(t, ui) {
    this.t = t;
    this.ui = ui;
  }
  row(id, name, height, on, onClick) {
    const t = this.t;
    return button(id, name).h(height).mx(4).px(8).gap(8).items_center().rounded(RADIUS).flex_none().border(1).border_color(on ? t.border : CLEAR).when(on, (el) => el.bg(t.selected).shadow_xs()).when(!on, (el) => el.hover((s) => s.bg(t.hover))).cursor_pointer().on_click((_, cx) => onClick(cx)).on_hover(this.ui.hover(id));
  }
  title(text, strong) {
    return div3().flex_1().min_w(0).truncate().text_size(BODY).text_color(strong ? this.t.foreground : this.t.muted).child(text);
  }
  mark(g, badge, ring, status) {
    return this.ui.tiles.tile(g, badge, ring, status);
  }
  card(g) {
    const t = this.t;
    const card = projectCard(g, home2());
    const active = relativeTime(card.lastActive, Date.now());
    const when = active === "now" ? "Active now" : `Active ${active} ago`;
    const tone = t[STATUS_TONE[projectStatus(g.sessions, 0)]];
    return v_flex2().w(CARD_WIDTH).p(10).gap(8).rounded(RADIUS).border(1).border_color(t.border).bg(t.popover).shadow_md().child(h_flex3().gap(8).items_center().child(this.mark(g, null, t.popover)).child(div3().flex_1().min_w(0).truncate().text_size(BODY).font_medium().text_color(t.foreground).child(g.label)).when(card.status !== null, (el) => el.child(div3().flex_none().text_size(META).text_color(tone).child(card.status)))).children(card.places.map((place) => h_flex3().gap(8).items_center().text_size(META).child(svg4(machineIcon(place.iconMachine)).size(INLINE_ICON).flex_none().text_color(t.dim)).child(div3().flex_none().text_color(t.foreground).child(place.machine)).child(div3().flex_1().min_w(0).truncate().text_color(t.dim).child(place.folder)))).child(div3().pt(8).border_t(1).border_color(t.border).text_size(META).text_color(t.dim).child([card.agents, ...active === "" ? [] : [when]].join(" · ")));
  }
  group(g, index) {
    const t = this.t;
    const ui = this.ui;
    const id = `group-${g.key}`;
    const on = ui.selected?.group.key === g.key;
    const hovered = ui.hovered === id;
    const status = projectStatus(g.sessions, 0);
    const label = statusText(t, status);
    const project = projectName(g);
    const row = this.row(id, controlName("Project", project), ROW, on, (cx) => openProject(g, cx)).on_mouse_down("right", (_e, cx) => {
      cx.stop_propagation();
      openProjectContextMenu(g);
    }).child(this.mark(g, null, on ? t.selected : t.chrome)).child(this.title(g.label, true).font_medium());
    const withCard = (trigger) => HoverCard.new(`project-card-${g.key}`).anchor("left_center").open_delay(CARD_DELAY).close_delay(0).trigger(trigger).content(ui.lastHovered === id ? this.card(g) : div3());
    if (ui.hints && index < 9) {
      return withCard(row.child(div3().flex_none().text_size(META).text_color(t.dim).child(`⌃${index + 1}`)));
    }
    return withCard(row.when(hovered, (el) => el.child(iconButton(t, `new-${g.key}`, "plus", controlName("New session in", project), () => openProjectNewMenu(g)))).when(!hovered && label !== null, (el) => el.child(label)));
  }
  hubRow(page, label, on, count, loud) {
    const t = this.t;
    return this.row(`hub-${page}`, label, ROW, on, () => showHub(page)).child(svg4(`mods/vibest-sidebar/${page}.svg`).size(CHROME_ICON).flex_none().text_color(on ? t.foreground : t.muted)).child(this.title(label, true).font_medium()).when(count > 0, (el) => el.child(div3().flex_none().text_size(META).text_color(loud ? t.foreground : t.dim).when(loud, (s) => s.font_medium()).child(String(count))));
  }
  link(row) {
    const t = this.t;
    return h_flex3().id(`machine-link-${row.environmentId}`).h(LINK_ROW).mx(4).px(8).gap(8).items_center().flex_none().text_size(META).tooltip(row.login !== null ? `${row.name} needs a login: run ${row.login}` : `${row.name} · ${row.why === "" ? row.note : row.why}`).child(svg4(machineIcon(row.environmentId)).size(INLINE_ICON).flex_none().text_color(t.dim)).child(v_flex2().flex_1().min_w(0).child(div3().truncate().text_color(t.muted).child(row.name)).child(div3().truncate().text_color(t.dim).child(row.note))).when(row.login !== null, (el) => el.child(actionPill(t, `machine-login-copy-${row.environmentId}`, controlName("Copy login for", row.name), this.ui.copiedLogin === row.login ? "Copied" : "Copy login", false, false, (cx) => this.ui.copyLogin(row.login, cx)))).when(row.upgrade !== null, (el) => el.child(iconButton(t, `machine-upgrade-${row.environmentId}`, "mods/vibest-sidebar/upgrade.svg", controlName("Upgrade vibest on", row.upgrade.target), () => this.ui.upgrade(row.upgrade.argv)).tooltip(`Upgrade vibest on ${row.upgrade.target}`)));
  }
  section(groups, links, note) {
    const t = this.t;
    const projectRows = groups.length === 0 ? [readable("projects-empty", "No vibest projects yet.").mx(4).px(8).pt(8).text_size(BODY).text_color(t.muted)] : groups.map((g, i) => this.group(g, i));
    return {
      header: h_flex3().h(HEADER).pl(12).pr(8).flex_none().items_center().text_size(META).text_color(t.dim).gap(8).child(div3().flex_none().text_size(SECTION).font_semibold().text_color(t.muted).child("Projects")).child(readable("project-note", note).flex_1().min_w(0).truncate().text_right().justify_end()).child(iconButton(t, "project-new", "plus", "Add project", () => this.ui.addProject())),
      projectRows,
      links: links.map((row) => this.link(row))
    };
  }
}

// packages/state/src/archive-failure.ts
var archiveFailure = (label) => `Couldn't archive the project on ${label ?? "this machine"}`;
var archiveOffer = (force, refused) => !force && refused.tag === "ProjectArchiveRefused" && refused.reason?.type === "live_sessions" ? "confirm" : "failure";

// packages/state/src/machine-links.ts
var NOTES = {
  connecting: "Connecting…",
  needs_login: "Needs a login",
  needs_upgrade: "Runs another vibest version"
};
var upgradeOf = (why, name) => {
  const argv = /\bvibest (environment upgrade \S+|upgrade)\b/.exec(why)?.[0].split(" ");
  return argv ? { argv, target: argv[1] === "upgrade" ? "this computer" : name } : null;
};
var upgradeSpace = (spaces) => {
  const plain = spaces.filter((s) => s.machine === null && !isProjectSpace(s.id));
  return (plain.find((s) => s.active) ?? plain[0])?.id ?? null;
};
var machineLinkRows = (environments) => environments.flatMap((environment) => {
  const { environmentId, name, status, why } = environment;
  return status === "connected" || status === "unreachable" ? [] : [
    {
      environmentId,
      name,
      note: NOTES[status],
      why: why ?? "",
      login: status === "needs_login" ? loginCommand(environments, environment) : null,
      upgrade: status === "needs_upgrade" ? upgradeOf(why ?? "", name) : null
    }
  ];
});

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects.ts
import { checking as checking2, focused as focused2, notify as notify3, openOverlay as openOverlay4, pickFolder, run as run4, spaces as spaces4 } from "herdr";

// packages/state/src/project-mark.ts
var COLORS = ["#22a99a", "#e3814f", "#5b8def", "#8b7cf6", "#3fae6a", "#d9649a"];
var WORD = /[\p{L}\p{N}]+/gu;
var ONE_GLYPH = /^[\p{scx=Han}\p{scx=Hiragana}\p{scx=Katakana}\p{scx=Hangul}]/u;
var monogram = (name) => {
  const words = name.normalize("NFKC").match(WORD) ?? [];
  const glyphs = [...words[0] ?? ""];
  const [first] = glyphs;
  if (first === undefined)
    return "PR";
  if (ONE_GLYPH.test(first))
    return first;
  const second = words.length > 1 ? [...words.at(-1) ?? ""][0] : glyphs.at(-1);
  return `${first}${second ?? first}`.toUpperCase();
};
var projectMark = (name) => {
  const seed = name.normalize("NFKC").trim().toLowerCase();
  const index = [...seed].reduce((n, glyph) => (n * 31 + (glyph.codePointAt(0) ?? 0)) % COLORS.length, 0);
  const color = COLORS[index] ?? "#5b8def";
  return { text: monogram(name), color, fill: `${color}24` };
};
var chosenMark = (name, choice) => {
  const made = projectMark(name);
  const color = choice?.color ?? made.color;
  return { text: choice?.text || made.text, color, fill: `${color}24` };
};
var FAVICONS = [
  "favicon.svg",
  "favicon.ico",
  "favicon.png",
  "public/favicon.svg",
  "public/favicon.ico",
  "public/favicon.png",
  "app/favicon.ico",
  "app/favicon.png",
  "app/icon.svg",
  "app/icon.png",
  "app/icon.ico",
  "src/favicon.ico",
  "src/favicon.svg",
  "src/app/favicon.ico",
  "src/app/icon.svg",
  "src/app/icon.png",
  "assets/icon.svg",
  "assets/icon.png",
  "assets/logo.svg",
  "assets/logo.png",
  ".idea/icon.svg",
  "web/favicon.png"
];

// apps/vibest-herdr-app-layout/src/shared/project-tile.ts
import { appHome as appHome2, exec as exec2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/mark-style.ts
import * as herdr from "herdr";
var olderHerdrApp = herdr;
var lettersOn = () => olderHerdrApp.layoutOptions?.().space_marks === "letter";

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex4 } from "gpui-base";
import { div as div4, image as image2 } from "gpui-kit";
var TILE = 22;
var BADGE = 10;
var DOT = 9;
var DOT_BOX = 14;
var badged = (size, body, badge, ring, name) => div4().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div4().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));
var appTile = (mark, picture, badge, ring, name) => badged(TILE, picture === null ? tile(TILE, mark.color, div4().text_size(META).font_bold().text_color("#ffffff").child(mark.text)) : tile(TILE, "#ffffff", image2(picture).size(TILE - 2).rounded(tileRadius(TILE) - 1)), badge, ring, name);
var spaceTile = (color, text) => h_flex4().size(TILE).flex_none().items_center().justify_center().rounded(tileRadius(TILE)).bg(`${color}29`).text_size(META).font_bold().text_color(color).child(text);
var markDot = (color, badge, ring, name) => badged(DOT_BOX, h_flex4().size_full().items_center().justify_center().child(div4().size(DOT).rounded(3).bg(color)), badge, ring, name);

// apps/vibest-herdr-app-layout/src/shared/project-tile.ts
var ICONS2 = "cache/vibest-icons";
var COPY_FIRST = 'to=$1; shift; for f in "$@"; do [ -f "$f" ] || continue; ext=${f##*.}; mkdir -p "${to%/*}"; cmp -s "$f" "$to.$ext" || cp "$f" "$to.$ext"; printf %s "$ext"; exit 0; done';
var favicon = async (directory) => {
  const name = `${ICONS2}/${directory.replaceAll(/[^A-Za-z0-9]+/g, "_")}`;
  const candidates = FAVICONS.map((file) => `${directory}/${file}`);
  const copied = await exec2("sh", ["-c", COPY_FIRST, "favicon", `${appHome2()}/${name}`, ...candidates]);
  return copied.stdout ? `${name}.${copied.stdout}` : null;
};
var localDirectory = (g) => g.members.find((m) => m.machine === null)?.project.project.directory ?? null;

class ProjectTiles {
  cx;
  favicons = new Map;
  constructor(cx) {
    this.cx = cx;
  }
  favicon(g) {
    const directory = localDirectory(g);
    return directory === null ? null : this.favicons.get(directory) ?? null;
  }
  find(groups) {
    if (!lettersOn())
      return;
    for (const g of groups) {
      const directory = localDirectory(g);
      if (directory === null || this.favicons.has(directory))
        continue;
      this.favicons.set(directory, null);
      this.cx.spawn(async (task) => {
        const found = await favicon(directory).catch(() => null);
        if (found === null)
          return;
        this.favicons.set(directory, found);
        task.notify();
      });
    }
  }
  tile(g, badge, ring, status) {
    const choice = viewState.projectMarks.get()[g.key];
    const mark = chosenMark(g.label, choice);
    if (!lettersOn())
      return markDot(mark.color, badge, ring, status);
    return appTile(mark, choice ? null : this.favicon(g), badge, ring, status);
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/projects.ts
var HINT_MS = 2000;

class Projects {
  hovered;
  lastHovered;
  hints;
  ctrlAt;
  selected;
  feed;
  cx;
  tiles;
  pendingArchiveKey = null;
  addedProjectId = null;
  copiedLogin = null;
  init(cx) {
    this.hovered = null;
    this.lastHovered = null;
    this.hints = false;
    this.ctrlAt = null;
    this.tiles = new ProjectTiles(cx);
    this.pendingArchiveKey = null;
    this.addedProjectId = null;
    this.copiedLogin = null;
    this.feed = new SharedVibestState;
    this.cx = cx;
  }
  addProject() {
    this.cx.spawn(async (task) => {
      const directory = await pickFolder({ prompt: "Add project" });
      if (directory === null)
        return;
      const projectId = await addProject(directory).catch(() => null);
      if (projectId === null) {
        notify3({ title: "Couldn't add the project", level: "error" });
        return;
      }
      this.addedProjectId = projectId;
      task.notify();
    });
  }
  copyLogin(command, cx) {
    cx.write_to_clipboard(command);
    this.copiedLogin = command;
    cx.notify();
  }
  upgrade(argv) {
    showTabs();
    const space = upgradeSpace(spaces4());
    const name = argv.join(" ");
    if (space === null)
      run4("space.new", { machine: "", tab: name, argv: [...argv] });
    else
      run4("tab.new", { space, name, argv: [...argv] });
  }
  startAdded(groups) {
    const group = groups.find((g) => g.members.some((m) => m.environmentId === this.feed.state.localEnvironmentId && m.project.project.projectId === this.addedProjectId));
    if (!group)
      return;
    this.addedProjectId = null;
    if (group.tops.length === 0)
      newTop(group, false);
    else
      openProject(group, this.cx);
  }
  archiveGroup(group, force = false) {
    this.cx.spawn(async (task) => {
      for (const member of group.members) {
        const refused = await archiveProject(member.project.project.projectId, member.environmentId, force).then(() => null, (err) => err);
        if (refused === null)
          continue;
        if (refused instanceof VibestdError && archiveOffer(force, refused) === "confirm") {
          this.pendingArchiveKey = group.key;
          openOverlay4({
            mod: "confirm",
            kind: "dialog",
            width: 420,
            height: 185,
            props: {
              title: confirmTitle("Archive", group.label),
              detail: "It still has live sessions. Archive them too?",
              command: { name: "vibest-sidebar.confirm-archive" }
            }
          });
        } else {
          notify3({ title: archiveFailure(member.label), level: "error" });
        }
        break;
      }
      if (projectPageKey() === group.key)
        showTabs();
      task.notify();
    });
  }
  command(name, cx) {
    const state = this.feed.state;
    const groups = projectGroups2(state);
    if (name.startsWith("archive:")) {
      const key = name.slice("archive:".length);
      const target = groups.find((g) => g.key === key);
      if (target)
        this.archiveGroup(target);
      return;
    }
    if (name === "confirm-archive") {
      const key = this.pendingArchiveKey;
      this.pendingArchiveKey = null;
      const target = key ? groups.find((g) => g.key === key) : undefined;
      if (target)
        this.archiveGroup(target, true);
      return;
    }
    if (name === "confirm-stop")
      return confirmStop(this.cx);
    if (name === "recent")
      return switchRecentTab(groups, state.sessions, cx);
    if (name === "close_start_panel_or_space_tab" || name === "close-tab")
      return closeActiveTab(groups, state.sessions, cx);
    if (name === "close-pane") {
      if (viewMode() === "hub")
        return;
      const terminal = focused2()?.terminal ?? null;
      if (viewMode() === "space" || !state.sessions.some((s) => s.address === terminal))
        run4("pane.close");
      return;
    }
    if (name.startsWith("project:")) {
      const group = groups[Number(name.slice("project:".length)) - 1];
      if (group)
        openProject(group, cx);
      return;
    }
    if (name.startsWith("tab:")) {
      const index = Number(name.slice("tab:".length));
      if (Number.isInteger(index))
        selectTabIndex(index, groups, state.sessions, cx);
    }
  }
  hover(id) {
    return (on, cx) => {
      if (on) {
        this.hovered = id;
        this.lastHovered = id;
      } else if (this.hovered === id)
        this.hovered = null;
      cx.notify();
    };
  }
  watchCtrl(held, cx) {
    if (!held) {
      this.ctrlAt = null;
      if (this.hints) {
        this.hints = false;
        cx.notify();
      }
      return;
    }
    if (this.ctrlAt !== null)
      return;
    const at = Date.now();
    this.ctrlAt = at;
    this.cx.timer.after(HINT_MS, (later) => {
      if (this.ctrlAt !== at)
        return;
      this.hints = true;
      later.notify();
    });
  }
  sync() {
    const state = this.feed.state;
    const groups = projectGroups2(state);
    const watching = state.note === "" && !checking2();
    this.selected = viewMode() === "project" ? selected(groups) : null;
    if (!checking2()) {
      this.tiles.find(groups);
      if (this.addedProjectId !== null)
        this.startAdded(groups);
      const page = projectPageKey();
      if (page !== null && state.note === "" && !groups.some((g) => g.key === page))
        showTabs();
    }
    const linkRows = watching ? machineLinkRows(state.environments) : [];
    const chosen = this.selected;
    const projectIndex = chosen === null ? -1 : groups.findIndex((g) => g.key === chosen.group.key);
    return { groups, linkRows, note: state.note, projectIndex };
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/sidebar.ts
import { v_flex as v_flex3 } from "gpui-base";
import { div as div5 } from "gpui-kit";
import { spaces as spaces5 } from "herdr";

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/sidebar-reveal.ts
var sidebarRevealIndex = (projectCount, linkCount, projectIndex, spaceActiveAt) => {
  if (projectIndex >= 0)
    return 1 + projectIndex;
  if (spaceActiveAt < 0)
    return -1;
  const projectRows = projectCount === 0 ? 1 : projectCount;
  return 1 + projectRows + linkCount + 1 + spaceActiveAt;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/sidebar.ts
var BOTTOM = 16;
var HUB_TOP = 8;
var sidebarCommand = (name) => {
  if (name === "switch") {
    switchProjects(1);
    return true;
  }
  if (name === "switch-back") {
    switchProjects(-1);
    return true;
  }
  return false;
};
var followSwitch = (groups, cx) => {
  const key = takeProjectSwitch();
  if (key === null)
    return;
  const choice = switchChoice(key, groups.map((g) => g.key), spaces5().map((s) => s.id));
  if (choice === "project") {
    const group = groups.find((g) => g.key === key);
    if (group)
      openProject(group, cx);
    return;
  }
  if (choice === "space")
    selectSpace(key);
};
var listRevealIndex = (projectCount, linkCount, projectIndex, spaceActiveAt) => sidebarRevealIndex(projectCount, linkCount, projectIndex, viewMode() === "space" ? spaceActiveAt : -1);
var revealed = (scroll, revealedAt, revealIndex) => {
  if (revealIndex === revealedAt)
    return revealedAt;
  if (revealIndex >= 0)
    scroll.scroll_to_item(revealIndex);
  return revealIndex;
};

class SidebarView {
  t;
  constructor(t) {
    this.t = t;
  }
  render(hubRows, header, projectRows, links, spaceList, scroll, onResize, watchCtrl) {
    const t = this.t;
    const lists = v_flex3().id("sidebar-lists").flex_1().min_h(0).gap(4).overflow_y_scroll().track_scroll(scroll).on_size_change((size, cx) => onResize(size.height, cx)).on_mouse_up("left", (_e, cx) => spaceList.clearPress(cx)).on_window_mouse_move((e, cx) => watchCtrl(e.modifiers.control, cx)).child(header).children(projectRows).children(links).child(spaceList.header).children(spaceList.items).child(div5().flex_none().h(BOTTOM));
    return v_flex3().size_full().min_h(0).bg(t.chrome).gap(4).child(v_flex3().flex_none().pt(HUB_TOP).gap(4).children(hubRows)).child(lists);
  }
}

// packages/state/src/space-tree.ts
var spaceTree = (list) => {
  const mains = new Set(list.flatMap(({ g }) => g && !g.linked ? [g.repo] : []));
  const nested = ({ g }) => g !== null && g.linked && mains.has(g.repo);
  const out = [];
  const placed = new Set;
  for (const row of list) {
    if (nested(row))
      continue;
    out.push({ ...row, tree: null });
    if (row.g === null || row.g.linked || placed.has(row.g.repo))
      continue;
    const { repo } = row.g;
    placed.add(repo);
    const kids = list.filter((kid) => nested(kid) && kid.g?.repo === repo);
    for (const [n, kid] of kids.entries())
      out.push({ ...kid, tree: n === kids.length - 1 ? "└─" : "├─" });
  }
  return out;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/spaces.js
import { v_flex as v_flex4, h_flex as h_flex5 } from "gpui-base";
import { div as div6, svg as svg5 } from "gpui-kit";
import {
  spaces as allSpaces,
  machines,
  panes as panes3,
  run as run5,
  openOverlay as openOverlay5,
  exec as exec3,
  hc as hc2,
  theme as theme2,
  shared as shared11,
  setShared as setShared10,
  watchFolder,
  window as window4,
  layout as layout2
} from "herdr";
var inSpaces = () => viewMode() === "space";
var spaces6 = () => allSpaces().filter((s) => !isProjectSpace(s.id));
function find(node, id) {
  if (node?.id === id)
    return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found)
      return found;
  }
  return null;
}
var narrow = () => (find(layout2(), "sidebar")?.size?.px ?? Infinity) < 160;
function place2(s, ps) {
  const tabs = new Set((s.tabs ?? []).map((c) => c.id));
  return ps.find((p) => tabs.has(p.tab) && p.cwd)?.cwd || s.folder;
}
var rowHeight = () => 32;
var RAIL_CELL = 32;
var SIDE_MIN = 48;
var railCell = (el) => h_flex5().flex_none().justify_center().child(el);
var where = (s, ps) => JSON.stringify([s.machine ?? null, place2(s, ps)]);
var base = (path) => path.replace(/\/+$/, "").split("/").pop();
var repoName = (common) => {
  if (common.endsWith("/.git"))
    return base(common.slice(0, -5));
  const own = base(common);
  return own === ".bare" ? base(common.slice(0, -own.length - 1)) : own.replace(/\.git$/, "");
};
var FALLBACK = 60000;
var AT_ONCE = 6;
async function both(a, b) {
  const done = await Promise.allSettled([a, b]);
  const failed = done.find((d) => d.status === "rejected");
  if (failed)
    throw failed.reason;
  return done.map((d) => d.value);
}
var MARK2 = {
  ansi6: "#22a99a",
  ansi3: "#e3814f",
  ansi4: "#5b8def",
  ansi5: "#8b7cf6",
  ansi2: "#3fae6a",
  ansi1: "#d9649a"
};
function glyph(status) {
  return status === "blocked" || status === "done" ? "●" : "·";
}
function tone(t, status) {
  return t[status] ?? t.unknown;
}

class Spaces {
  init(_props, cx) {
    this.git = {};
    this.checked = {};
    this.unsure = new Set;
    this.pending = new Set;
    this.busy = {};
    this.ready = {};
    this.at = {};
    this.watching = new Map;
    this.shown = new Set(spaces6().map((s) => s.id));
    this.born = {};
    this.pressed = null;
    this.over = null;
    this.activeAt = -1;
    this.machines = [];
    this.pickingIcon = undefined;
    try {
      this.reconnecting = JSON.parse(localStorage.getItem("machines.reconnecting") ?? "{}");
      if (!this.reconnecting || typeof this.reconnecting !== "object" || Array.isArray(this.reconnecting))
        this.reconnecting = {};
      for (const state of Object.values(this.reconnecting))
        state.busy = false;
    } catch {
      this.reconnecting = {};
    }
    this.folded = new Set(viewState.foldedMachines.get());
    this.refreshMachines(cx);
    cx.timer.every(250, (cx) => {
      if (!window4()?.visible)
        return;
      if (Date.now() - this.machinesAt >= 15000)
        this.refreshMachines(cx);
      this.checkNew(cx);
    });
  }
  checkNew(cx) {
    const now = Date.now();
    const sp = spaces6();
    for (const s of sp)
      if (!this.shown.has(s.id))
        this.born[s.id] ??= now;
    const due = this.due(now, sp, panes3());
    if (due.size || this.pending.size)
      this.refreshGit(due, cx);
    if (sp.some((s) => !this.shown.has(s.id)) || this.orderingDue(now))
      cx.notify();
  }
  due(now, sp, ps) {
    const at = {};
    for (const s of sp)
      at[s.id] = where(s, ps);
    const keys = new Set(Object.values(at).filter((k) => JSON.parse(k)[1]));
    for (const k of Object.keys(this.git))
      if (!keys.has(k)) {
        delete this.git[k];
        delete this.checked[k];
        this.unsure.delete(k);
      }
    const repos = new Set(Object.values(this.git).filter(Boolean).map((g) => g.repo));
    for (const [repo, pending] of this.watching)
      if (!repos.has(JSON.stringify([null, repo]))) {
        this.watching.delete(repo);
        pending.cancel();
      }
    const due = new Set([...keys].filter((k) => !(k in this.git)));
    for (const [id, k] of Object.entries(at))
      if (this.at[id] && this.at[id] !== k && keys.has(k))
        due.add(k);
    this.at = at;
    const spaceOf = {};
    for (const s of sp)
      for (const t of s.tabs ?? [])
        spaceOf[t.id] = s;
    const busy = {};
    for (const p of ps) {
      if (!p.terminal || !spaceOf[p.tab])
        continue;
      busy[p.pane] = p.status === "working" || !(p.program?.shell || p.program?.agent);
      if (this.busy[p.pane] && !busy[p.pane])
        this.sameRepo(at[spaceOf[p.tab].id], keys).forEach((k) => due.add(k));
    }
    this.busy = busy;
    for (const m of machines()) {
      const ready = m.layout === "ready";
      if (ready && this.ready[m.name] === false) {
        for (const k of keys)
          if (JSON.parse(k)[0] === m.name)
            due.add(k);
      }
      this.ready[m.name] = ready;
    }
    if (window4().active) {
      for (const k of keys) {
        const asks = this.git[k] || this.unsure.has(k);
        if (asks && !this.folded.has(JSON.parse(k)[0]) && now - (this.checked[k] ?? 0) > FALLBACK)
          due.add(k);
      }
    }
    return due;
  }
  sameRepo(key, keys) {
    const repo = this.git[key]?.repo;
    return [key, ...repo ? [...keys].filter((k) => this.git[k]?.repo === repo) : []];
  }
  refreshMachines(cx) {
    this.machinesAt = Date.now();
    cx.spawn(async (cx) => {
      try {
        const r = await hc2(["machine", "ls", "--json"]);
        if (r.code === 0)
          this.machines = (JSON.parse(r.stdout).machines ?? []).filter((m) => !m.temporary);
      } catch {}
      cx.notify();
    });
  }
  rebuilt(machine) {
    return machine?.state === "unreachable" && /^a different core answers there \("[^"]+"\)$/.test(machine.why ?? "");
  }
  reconnect(machine, cx) {
    const name = machine.name;
    if (this.reconnecting[name]?.busy)
      return;
    const state = this.reconnecting[name] ??= { machine, removed: false };
    state.busy = true;
    state.error = null;
    localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
    cx.notify();
    cx.spawn(async (cx) => {
      try {
        const ask = async (args) => {
          const r = await hc2([...args, "--json"]);
          if (r.code !== 0) {
            let error;
            try {
              error = JSON.parse(r.stdout || r.stderr).error?.message;
            } catch {}
            throw new Error(error || r.stderr || r.stdout || "Couldn't connect.");
          }
        };
        if (!state.removed) {
          await ask(["machine", "rm", name]);
          state.removed = true;
          localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
        }
        const args = ["machine", "add"];
        if (machine.via)
          args.push("--via", machine.target);
        else
          args.push(machine.target);
        args.push("--name", name);
        if (machine.session)
          args.push("--session", machine.session);
        if (machine.temporary)
          args.push("--temp");
        await ask(args);
        this.folded.delete(name);
        viewState.foldedMachines.set([...this.folded]);
        delete this.reconnecting[name];
      } catch {
        state.error = "Couldn't connect";
        state.busy = false;
      }
      localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
      this.refreshMachines(cx);
      cx.notify();
    });
  }
  refreshGit(keys, cx) {
    for (const k of keys)
      this.pending.add(k);
    if (this.refreshing)
      return;
    this.refreshing = true;
    cx.spawn(async (cx) => {
      while (this.pending.size) {
        const keys = [...this.pending];
        this.pending.clear();
        let next = 0;
        await Promise.all(Array.from({ length: Math.min(AT_ONCE, keys.length) }, async () => {
          while (next < keys.length)
            await this.check(keys[next++], cx);
        }));
      }
      this.refreshing = false;
      cx.notify();
    });
  }
  async check(key, cx) {
    const [on, cwd] = JSON.parse(key);
    this.checked[key] = Date.now();
    this.unsure.delete(key);
    try {
      const [r, common] = await both(exec3("git", ["rev-parse", "--path-format=absolute", "--show-toplevel"], { cwd, on }), exec3("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd, on }));
      if (r.code !== 0 || common.code !== 0) {
        if (!/not a git repository/i.test(r.code !== 0 ? r.stderr : common.stderr)) {
          this.unsure.add(key);
          this.git[key] ??= null;
        } else
          this.git[key] = null;
        return;
      }
      const top = r.stdout.replace(/\n$/, ""), repo = common.stdout.replace(/\n$/, "");
      const [branch, counts] = await both(exec3("git", ["symbolic-ref", "-q", "HEAD"], { cwd, on }), exec3("git", ["rev-list", "--left-right", "--count", "HEAD...@{upstream}"], { cwd, on }));
      const name = repoName(repo);
      const [ahead, behind] = counts.code === 0 ? counts.stdout.trim().split(/\s+/).map(Number) : [0, 0];
      const info = {
        name,
        branch: branch.code === 0 ? branch.stdout.trim().replace(/^refs\/heads\//, "") : "(detached)",
        ahead,
        behind,
        repo: JSON.stringify([on, repo]),
        linked: repo !== `${top}/.git`
      };
      this.git[key] = info;
      if (!on)
        this.watch(repo, cx);
    } catch {
      this.git[key] ??= null;
      this.unsure.add(key);
    }
  }
  watch(repo, cx) {
    if (this.watching.has(repo))
      return;
    const pending = watchFolder(repo);
    this.watching.set(repo, pending);
    cx.spawn(async (cx) => {
      let current = pending;
      try {
        for (;; ) {
          await current;
          if (this.watching.get(repo) !== current)
            return;
          const mine = JSON.stringify([null, repo]);
          const keys = Object.keys(this.git).filter((k) => this.git[k]?.repo === mine);
          if (!keys.length)
            break;
          if (window4()?.visible)
            this.refreshGit(keys, cx);
          else
            for (const k of keys)
              this.pending.add(k);
          current = watchFolder(repo);
          this.watching.set(repo, current);
        }
      } catch {}
      if (this.watching.get(repo) === current)
        this.watching.delete(repo);
    });
  }
  menu(w) {
    openMenu({ mod: "menu", kind: "popup", width: 200, height: 260, props: { tab: "space", target: { id: w.id } } });
  }
  orderingDue(now) {
    return this.ordering && now - this.ordering.at >= 1000 && this.ordering.machines.every((name) => machines().some((m) => m.name === name && m.layout === "ready"));
  }
  ordered() {
    const sp = spaces6(), ps = panes3();
    const ready = (w) => this.shown.has(w.id) || where(w, ps) in this.git || Date.now() - (this.born[w.id] ??= Date.now()) > 1500;
    for (const w of sp)
      if (!this.shown.has(w.id) && ready(w))
        this.shown.add(w.id);
    const out = spaceTree(sp.map((w, i) => ({ w, i, g: this.git[where(w, ps)] ?? null })));
    const order = sp.map((w) => w.id);
    const target = out.map((r) => r.w.id);
    const key = JSON.stringify([order, target, machines()]);
    if (order.every((id, i) => id === target[i])) {
      this.ordering = null;
    } else if (this.ordering?.key !== key || this.orderingDue(Date.now())) {
      const moved = new Set;
      this.ordering = { key, at: Date.now(), machines: [] };
      for (let i = 0;i < out.length; i++) {
        const from = order.indexOf(out[i].w.id);
        if (from === i)
          continue;
        run5("space.move", { id: out[i].w.id, index: i + 1 });
        moved.add(out[i].w.machine ?? null);
        order.splice(i, 0, order.splice(from, 1)[0]);
      }
      this.ordering.machines = [...moved];
    }
    return out.filter((r) => this.shown.has(r.w.id));
  }
  grouped(t, collapsed) {
    const rows = this.ordered();
    const draw = (r) => collapsed ? this.compact(r, t) : this.row(r, t);
    this.activeAt = -1;
    const remote = [
      ...new Set([
        ...rows.map((r) => r.w.machine).filter(Boolean),
        ...this.machines.map((m) => m.name),
        ...Object.keys(this.reconnecting)
      ])
    ].filter((m) => m in this.reconnecting || this.machines.find((k) => k.name === m)?.state !== "unreachable").sort();
    const loading = (m) => {
      const layout = machines().find((k) => k.name === m)?.layout;
      return layout === "loading" || !layout && this.machines.some((k) => k.name === m && k.state === "connected") || spaces6().some((s) => (s.machine ?? null) === m && !this.shown.has(s.id));
    };
    const loadingRow = (m) => h_flex5().id(`machine-loading-${m ?? "local"}`).h(32).flex_none().px(collapsed ? 0 : 8).items_center().when(collapsed, (el) => el.justify_center()).text_size(META).text_color(t.dim).child(collapsed ? "…" : "Loading…");
    if (!remote.length) {
      const local = rows.filter((r) => !r.w.machine);
      if (loading(null) && !local.length)
        return [loadingRow(null)];
      this.activeAt = local.findIndex((r) => r.w.active);
      return local.map(draw);
    }
    let before = 0;
    const machineNames = [null, ...remote];
    return machineNames.flatMap((m) => {
      const mine = rows.filter((r) => (r.w.machine ?? null) === m);
      const repair = this.reconnecting[m];
      const machine = this.machines.find((k) => k.name === m) ?? repair?.machine;
      const connected = !m || machine?.state === "connected";
      const rebuilt = this.rebuilt(machine) || !!repair;
      const login = machine?.state === "needs_login" ? `hc machine login ${m}` : null;
      const folded = this.folded.has(m);
      const icon = svg5(machineIcon(m)).size(INLINE_ICON).flex_none();
      const badge = div6().absolute().right(-3).bottom(-2).size(6).rounded_full().border_1().border_color(t.chrome).bg(t.dim);
      const bar = button(`machine-${m ?? "local"}`, "Machine", m ?? "This computer").on_mouse_down("right", (_e, cx) => {
        this.pickingIcon = this.pickingIcon === m ? undefined : m;
        cx.notify();
      }).h(32).flex_none().px(collapsed ? 0 : 8).gap(8).items_center().text_size(META).text_color(t.dim).when(collapsed, (el) => el.mt(4).w(RAIL_CELL).justify_center().rounded(RADIUS).tooltip(login ? `${m} needs a login: run ${login}. Click for Copy.` : m ? `${m} · ${connected ? "connected" : (machine?.state ?? "asleep").replace(/_/g, " ")}` : "This computer")).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
        if (collapsed && login) {
          run5("app.settings", { section: "machines" });
          return;
        }
        folded ? this.folded.delete(m) : this.folded.add(m);
        viewState.foldedMachines.set([...this.folded]);
        cx.notify();
      }).when(machine?.keeps_running_after_logout === false, (el) => el.child(button(`machine-logout-${m}`, "Fix logout for", m).flex_none().text_color(t.blocked).tooltip("Agents stop when you disconnect. Click for the fix.").on_click((_e, cx) => {
        cx.stop_propagation();
        openOverlay5({ mod: "machine-add", kind: "dialog", width: 560 });
      }).child("⚠"))).when(!collapsed, (el) => el.child(icon)).when(collapsed, (el) => el.child(div6().relative().flex_none().child(icon).when(Boolean(m) && !connected, (el) => el.child(badge)))).when(!collapsed, (el) => el.child(div6().flex_1().truncate().child(m ?? "This computer")).when(!connected && !rebuilt && !login, (el) => el.child(div6().flex_none().child((machine?.state ?? "asleep").replace(/_/g, " ")))).when(rebuilt, (el) => el.child(h_flex5().flex_none().gap(4).items_center().child(div6().max_w(128).truncate().child(repair?.error || "rebuilt ·")).child(button(`machine-connect-${m}`, "Connect to", m).text_color(repair?.error ? t.blocked : t.muted).hover((s) => s.text_color(t.foreground)).tooltip(repair?.error || "This machine was rebuilt or replaced. Click to connect to the new one.").cursor_pointer().on_click((_e, cx) => {
        cx.stop_propagation();
        this.reconnect(machine, cx);
      }).child(repair?.busy ? "Connecting…" : "Connect")))).when(connected, (el) => el.child(button(`machine-add-${m ?? "local"}`, "New space on", m ?? "This computer").flex_none().size(HIT_BOX).flex().items_center().justify_center().rounded(RADIUS).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_click((_e, cx) => {
        cx.stop_propagation();
        showTabs();
        run5("space.new", { machine: m ?? "" });
      }).child(svg5("mods/workspace-chrome/plus.svg").size(CHROME_ICON)))).child(svg5(`mods/workspace-chrome/chevron-${folded ? "right" : "down"}.svg`).size(INLINE_ICON).flex_none()));
      const chosen = chosenKinds()[m ?? "local"];
      const picker = () => h_flex5().h(32).flex_none().px(8).gap(4).items_center().text_size(META).text_color(t.dim).children(Object.keys(KIND_LABELS).map((kind) => button(`machine-icon-${m ?? "local"}-${kind}`, `${KIND_LABELS[kind]} icon for`, m ?? "This computer").flex_none().size(HIT_BOX).flex().items_center().justify_center().rounded(RADIUS).when(kind === (chosen ?? detectedKind(m)), (el) => el.bg(t.raised).text_color(t.foreground)).hover((s) => s.bg(t.hover).text_color(t.foreground)).tooltip(KIND_LABELS[kind]).cursor_pointer().on_click((_e, cx) => {
        chooseKind(m, kind);
        cx.notify();
      }).child(svg5(kindIcon(kind)).size(CHROME_ICON)))).when(Boolean(chosen), (el) => el.child(button(`machine-icon-${m ?? "local"}-auto`, "Automatic icon for", m ?? "This computer").flex_none().px(4).rounded(RADIUS_SMALL).hover((s) => s.text_color(t.foreground)).tooltip(`Detected: ${KIND_LABELS[detectedKind(m)]}`).cursor_pointer().on_click((_e, cx) => {
        chooseKind(m, null);
        cx.notify();
      }).child("Auto")));
      const head = !collapsed && this.pickingIcon === m ? v_flex4().flex_none().child(bar).child(picker()) : bar;
      const empty = button(`machine-new-${m ?? "local"}`, "Create first space on", m ?? "This computer").h(32).flex_none().px(collapsed ? 0 : 8).gap(8).items_center().rounded(RADIUS).text_size(META).text_color(t.dim).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_click(() => (showTabs(), run5("space.new", { machine: m ?? "" }))).when(collapsed, (el) => el.w(RAIL_CELL).rounded(RADIUS).justify_center().tooltip(`New space on ${m ?? "this computer"}`).child(svg5("mods/workspace-chrome/plus.svg").size(CHROME_ICON))).when(!collapsed, (el) => el.child(svg5("mods/workspace-chrome/plus.svg").size(INLINE_ICON)).child("New space there"));
      if (!collapsed && rebuilt) {
        before += 1;
        return [head];
      }
      const cell = collapsed ? railCell : (el) => el;
      const guidance = !collapsed && login ? [
        v_flex4().px(8).pb(8).gap(4).flex_none().child(div6().text_size(META).text_color(t.blocked).child("needs a login: run")).child(h_flex5().gap(4).items_center().child(div6().flex_1().min_w(0).truncate().tooltip(login).text_size(META).text_color(t.muted).child(login)).child(button(`machine-login-copy-${m}`, "Copy machine login for", m).flex_none().px(4).py(4).rounded(RADIUS_SMALL).text_size(META).text_color(t.foreground).bg(t.raised).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
          cx.stop_propagation();
          cx.write_to_clipboard(login);
          this.copiedLogin = login;
          cx.notify();
        }).child(this.copiedLogin === login ? "Copied" : "Copy")))
      ] : [];
      const items = [
        cell(head),
        ...guidance,
        ...folded ? [] : mine.length ? mine.map(draw) : [loading(m) ? loadingRow(m) : cell(empty)]
      ];
      const first = folded ? -1 : mine.findIndex((r) => r.w.active);
      if (first >= 0)
        this.activeAt = before + 1 + guidance.length + first;
      before += items.length;
      return items;
    });
  }
  gitTail(g, tree, name, t) {
    const raw = g.branch ?? "detached";
    const same = (a) => a.toLowerCase() === name.toLowerCase();
    const branch = same(raw) || raw === "master" || raw === "main" ? "" : raw;
    const repo = tree || same(g.name) ? "" : g.name;
    const where = [repo, branch].filter(Boolean).join(" · ");
    return h_flex5().flex_auto().min_w(where ? SIDE_MIN : 0).gap(4).justify_end().items_center().text_size(META).text_color(t.dim).when(Boolean(where), (el) => el.child(div6().min_w(0).truncate().child(where))).when(g.ahead > 0, (el) => el.child(div6().flex_none().text_color(t.ansi2).child(`↑${g.ahead}`))).when(g.behind > 0, (el) => el.child(div6().flex_none().text_color(t.ansi1).child(`↓${g.behind}`)));
  }
  row({ w, i, g, tree }, t) {
    const on = w.active && inSpaces();
    const fromIndex = this.pressed === null ? -1 : spaces6().findIndex((s) => s.id === this.pressed);
    const colors = shared11("space.colors") ?? {};
    const color = colors[w.id] ?? "ansi6";
    const fill = color.startsWith("#") ? color : MARK2[color] ?? t[color];
    return button(`space-${w.id}`, "Space", w.name, w.machine).flex_col().items_stretch().relative().px(8).h(rowHeight({ tree })).flex_none().justify_center().rounded(RADIUS).border(1).border_color(on ? t.border : CLEAR).when(on, (el) => el.bg(t.selected).shadow_xs()).when(!on, (el) => el.hover((s) => s.bg(t.hover))).cursor_pointer().when(this.pressed === w.id && this.over !== w.id, (el) => el.opacity(0.5)).when(this.pressed !== null && this.over === w.id && this.pressed !== w.id, (el) => el.child(div6().absolute().left(0).right(0).h(2).bg(t.accent).when(fromIndex < i, (line) => line.bottom(0)).when(fromIndex > i, (line) => line.top(0)))).on_mouse_down("left", () => {
      this.pressed = w.id;
      this.over = w.id;
    }).on_mouse_up("left", (_e, cx) => {
      const from = this.pressed;
      const over = this.over;
      this.pressed = null;
      this.over = null;
      if (from !== null && over === w.id && from !== w.id) {
        const index = spaces6().findIndex((s) => s.id === w.id);
        if (index !== -1)
          run5("space.move", { id: from, index: index + 1 });
      }
      cx.notify();
    }).on_mouse_down("right", () => this.menu(w)).on_click(() => selectSpace(w.id)).child(h_flex5().gap(8).items_center().when(Boolean(tree), (el) => el.pl(16).child(svg5("mods/workspace-chrome/branch.svg").size(INLINE_ICON).flex_none().text_color(t.dim))).when(!tree, (el) => el.child(lettersOn() ? spaceTile(fill, projectMark(w.name).text) : markDot(fill, null, t.chrome))).child(div6().flex_initial().min_w(SIDE_MIN).truncate().text_size(BODY).font_medium().text_color(t.foreground).child(w.name)).child(g ? this.gitTail(g, tree, w.name, t) : div6().flex_1())).map((row) => v_flex4().id(`space-drag-${w.id}`).flex_none().on_mouse_move((_e, cx) => {
      const source = spaces6().find((s) => s.id === this.pressed);
      const over = source && (source.machine ?? null) === (w.machine ?? null) ? w.id : null;
      if (this.pressed !== null && this.over !== over) {
        this.over = over;
        cx.notify();
      }
    }).child(row));
  }
  compact({ w, i }, t) {
    return railCell(button(`space-${w.id}`, "Space", w.name, w.machine).relative().w(RAIL_CELL).h(32).rounded(RADIUS).justify_center().items_center().border(1).border_color(w.active && inSpaces() ? t.border : CLEAR).when(w.active && inSpaces(), (el) => el.bg(t.selected).shadow_xs()).when(!w.active || !inSpaces(), (el) => el.hover((s) => s.bg(t.hover))).cursor_pointer().on_click(() => selectSpace(w.id)).child(div6().text_color(w.active && inSpaces() ? t.foreground : t.muted).child(String(i + 1))).child(div6().absolute().right(4).text_color(tone(t, w.status)).child(glyph(w.status))));
  }
  render() {
    const t = theme2();
    const collapsed = narrow();
    const palette = ["ansi6", "ansi3", "ansi4", "ansi5", "ansi2", "ansi1"];
    const sp = spaces6();
    const ids = new Set(sp.map((p) => p.id));
    const kept = Object.fromEntries(Object.entries(shared11("space.colors") ?? {}).filter(([id]) => ids.has(id)));
    let changed = Object.keys(kept).length !== Object.keys(shared11("space.colors") ?? {}).length;
    for (const p of sp) {
      if (kept[p.id] || p.name === "~")
        continue;
      const uses = (c) => Object.values(kept).filter((v) => v === c).length;
      kept[p.id] = palette.reduce((best, c) => uses(c) < uses(best) ? c : best);
      changed = true;
    }
    if (changed)
      setShared10("space.colors", kept);
    const list = this.grouped(t, collapsed);
    const header = h_flex5().h(32).mt(12).pl(12).pr(8).items_center().justify_between().text_size(META).text_color(t.dim).when(collapsed, (el) => el.pl(0).pr(0).justify_center()).when(!collapsed, (el) => el.child(div6().text_size(SECTION).font_semibold().text_color(t.muted).child("Spaces"))).child(button("space-new", "New space").size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_click(() => (showTabs(), run5("space.new"))).child(svg5("mods/workspace-chrome/plus.svg").size(CHROME_ICON)));
    return {
      header,
      items: list.map((el) => collapsed ? el : el.mx(4)),
      activeAt: this.activeAt,
      clearPress: (cx) => {
        this.pressed = null;
        cx.notify();
      }
    };
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-sidebar/index.ts
class Sidebar extends View {
  projects;
  spaces;
  scroll;
  revealedAt;
  listHeight;
  cx;
  moving = new Set;
  init(_props, cx) {
    this.projects = new Projects;
    this.projects.init(cx);
    this.scroll = ScrollHandle.new();
    this.revealedAt = -1;
    this.listHeight = 0;
    this.cx = cx;
    if (!isKeyCopy()) {
      this.spaces = new Spaces;
      this.spaces.init(undefined, cx);
      return;
    }
    switcherClosed(null);
    cx.spawn(async (task) => {
      for (;; )
        this.command(await nextCommand(), task);
    });
  }
  command(name, cx) {
    if (sidebarCommand(name))
      return;
    this.projects.command(name, cx);
  }
  render() {
    if (isKeyCopy()) {
      const state = this.projects.feed.state;
      const groups = projectGroups2(state);
      followSwitch(groups, this.cx);
      processContextAction(groups, state.sessions, this.cx);
      followPendingLaunch(groups, this.cx);
      followProjects(groups, this.moving, this.cx);
      followSpace();
      return div7();
    }
    const frame = this.projects.sync();
    const spaceList = this.spaces.render();
    const revealIndex = listRevealIndex(frame.groups.length, frame.linkRows.length, frame.projectIndex, spaceList.activeAt);
    this.revealedAt = revealed(this.scroll, this.revealedAt, revealIndex);
    const theme = themeColors();
    const projectsView = new ProjectsView(theme, this.projects);
    const parts = projectsView.section(frame.groups, frame.linkRows, frame.note);
    const counts = viewState.hubCounts.get();
    const page = hubPage();
    const hubRows = [
      projectsView.hubRow("attention", "Attention", page === "attention", counts.attention, true),
      projectsView.hubRow("automation", "Automation", page === "automation", counts.automation, false)
    ];
    return new SidebarView(theme).render(hubRows, parts.header, parts.projectRows, parts.links, spaceList, this.scroll, (height, cx) => this.resized(height, revealIndex, cx), (held, cx) => this.projects.watchCtrl(held, cx));
  }
  resized(height, revealIndex, cx) {
    if (height === this.listHeight)
      return;
    this.listHeight = height;
    if (revealIndex < 0)
      return;
    this.scroll.scroll_to_item(revealIndex);
    cx.notify();
  }
}
export {
  Sidebar as default
};
