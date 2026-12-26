// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "The vibest layout needs updating to match vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
var cannotWatch = (note) => CANNOT_WATCH.has(note);
var runningInHc = (s) => s.session.terminal?.runtime === "hc";
var sharesName = (environments, { environmentId, name }) => environments.some((each) => each.environmentId !== environmentId && each.name === name);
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

// packages/state/src/harness-list.ts
var reachable = (state, environmentId) => environmentId === state.localEnvironmentId || state.environments.some((m) => m.environmentId === environmentId && m.status === "connected");
var harnessView = (state, lists, environmentId) => {
  const list = lists.find((each) => each.environmentId === environmentId);
  if (list !== undefined)
    return { harnesses: list.harnesses, loading: false, failed: false };
  const failed = cannotWatch(state.note) || !reachable(state, environmentId);
  return { harnesses: [], loading: !failed, failed };
};
var PROBLEMS = {
  available: "",
  missing: "Not installed",
  outdated: "Needs an update",
  setup: "Needs setup",
  plugin: "Plugin isn't working"
};
var harnessProblem = (availability) => PROBLEMS[availability];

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
var hasRepositories = (member) => member === null || member.project.project.repositories.length > 0;
var memberAt = (groups, machine, folder) => groups.flatMap((g) => g.members).filter((m) => m.machine === machine && `${folder}/`.startsWith(`${m.project.project.directory}/`)).sort((a, b) => b.project.project.directory.length - a.project.project.directory.length)[0] ?? null;

// packages/state/src/start.ts
var harnessRows = (harnesses) => {
  let shortcut = 0;
  return harnesses.map((harness) => {
    const problem = harnessProblem(harness.availability);
    const enabled = problem === "";
    if (enabled)
      shortcut += 1;
    return { harness: harness.id, enabled, hint: enabled ? shortcut <= 9 ? String(shortcut) : "" : problem };
  });
};
var agentRows = (known, failed) => {
  const installed = known.filter((agent) => agent.installed);
  const chosen = failed ? installed : [...installed, ...known.filter((agent) => !agent.installed).slice(0, 2)];
  let shortcut = 0;
  return chosen.map((agent) => {
    if (agent.installed)
      shortcut += 1;
    return {
      agent,
      enabled: agent.installed,
      hint: agent.installed ? shortcut <= 9 ? String(shortcut) : "" : "not installed"
    };
  });
};
var nextMenuHover = (ids, current, direction) => {
  if (ids.length === 0)
    return null;
  const index = current === null ? -1 : ids.indexOf(current);
  if (index === -1)
    return direction === "down" ? ids[0] ?? null : ids.at(-1) ?? null;
  const next = (index + (direction === "down" ? 1 : ids.length - 1)) % ids.length;
  return ids[next] ?? null;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-new-menu/index.ts
import { Checkbox, h_flex as h_flex3, v_flex as v_flex3 } from "gpui-base";
import { div as div4, svg as svg4, View } from "gpui-kit";
import { checking as checking2, closeOverlay, knownAgents, openOverlay as openOverlay3, panes as panes3, props, run as run4, setShared as setShared9, shared as shared10, spaces as spaces4 } from "herdr";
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

// packages/state/src/project-tabs.ts
var PROJECT_TABS_MAX = 12;
var EMPTY_PROJECT_TAB_LIST = { entries: [], activeKey: null, mru: [] };
var EMPTY_PROJECT_TABS = { byProject: {} };
var sessionTabKey = (ref) => `session:${sessionKey(ref)}`;
var entryTabKey = (entry) => sessionTabKey(entry);
var isClosableEntry = (entry) => !(entry.topLevel && entry.running);
var projectTabList = (state, projectKey) => state.byProject[projectKey] ?? EMPTY_PROJECT_TAB_LIST;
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
var CLEAR = "#00000000";
var CONTROL_INSET_X = 8;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var MENU_ROW_H = 30;
var MENU_PAD = 5;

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
var placeLabel = (environmentId, label) => label === environmentId ? undefined : label?.replace(` (${environmentId})`, "");
var environmentName = (place, local) => place.label === null ? local : placeLabel(place.environmentId, place.label) ?? "Remote environment";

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
var CACHE = {
  newMenuAgents: "vibest.environment.new-menu.agents"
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
var replacedMenu = (menu) => menu !== undefined && shared(OPEN_MENU_KEY) !== menu;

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
var isInspectorTab = (item) => isPanelTab(item) && item !== "files" && item !== "changes" && item !== "prs";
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
var keepOnly = (state, item) => ({
  ...state,
  active: item,
  preview: null,
  open: pinnedFirst(isPanelTab(item) ? [item] : []),
  files: isPanelTab(item) ? [] : [item]
});

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared7, window as window2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/layout-tree.ts
var MAIN = "main";
var PROJECT_HOME = "project-home";
var RIGHT_PANEL = "right-panel";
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
var panelMode = (root) => {
  if (findNode(root, "workspace-main")?.hidden)
    return "panel";
  const chat = findNode(root, "chat-tabs");
  if (chat && !chat.hidden)
    return "chat";
  return findNode(root, RIGHT_PANEL)?.hidden ? "hidden" : "split";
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
var readProjectTabs = () => viewState.projectTabs.get();
var activeFocus = () => resolveActiveFocus(focused(), spaces());
var focusedVibestSession = (groups, sessions, allPanes) => resolveFocusedVibestSession(groups, sessions, allPanes, activeFocus());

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
var showItem = (item, keep = false) => {
  if (isInspectorTab(item))
    setShared6(SIGNAL.panelShownAt, String(Date.now()));
  updatePanel(openItem(readPanel(), item, keep));
  if (panelMode(liveLayout()) === "chat")
    setPanelMode("panel");
};
var showPanelTab = (tab) => showItem(tab);
var showPanelFile = (file, keep = false) => showItem(file, keep);
var closePanelItem = (item) => updatePanel(closeItem(readPanel(), item));
var closeOtherPanelItems = (item) => updatePanel(keepOnly(readPanel(), item));

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import { hc, notify, panes as panes2, run as run2, setShared as setShared7, shared as shared8, spaces as spaces2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);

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
var harnessVisual = (harness, known) => {
  const key = harness.trim().toLowerCase();
  const matched = known.find((p) => p.key.toLowerCase() === key || p.name.toLowerCase() === key);
  if (matched?.icon) {
    return { icon: matched.icon, tint: matched.tint, label: matched.name || harness };
  }
  return STATIC_HARNESS_ICONS.get(key) ?? { icon: "icons/agent.svg", tint: true, label: harness };
};

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var BODY = 14;
var META = 12;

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
var setStart = (request) => setShared7(START, request ? JSON.stringify(request) : null);
var showStart = (request) => {
  clearPanelFocus();
  leaveHub();
  setStart(request);
  run2("layout.select", { stack: MAIN, child: request ? "start" : "terminals" });
};
var showTabs = () => showStart(null);

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
var CONTEXT_ACTION_KEY = SIGNAL.contextAction;
var FILES_ACTION_KEY = SIGNAL.filesAction;
var STOP_PENDING_KEY = SIGNAL.stopPending;
var queueContextAction = (action) => {
  setShared8(CONTEXT_ACTION_KEY, JSON.stringify(action));
};
var executeContextAction = (action) => {
  switch (action.kind) {
    case "open-space":
      showTabs();
      run3("space.new", { folder: action.directory, machine: action.machine });
      return;
    case "open-new-menu":
    case "start-agent":
    case "stop-session":
    case "copy-text":
    case "open-finder":
    case "close-start-tab":
    case "close-project-tab":
    case "close-other-project-tabs":
      queueContextAction(action);
      return;
    case "terminal-right-click":
      run3("terminal.right_click", { terminal: action.terminal, to: action.to });
      return;
    case "park-terminal":
      run3("terminal.park", { terminal: action.terminal });
      return;
    case "rename-tab":
      run3("tab.rename", { id: action.tabId });
      return;
    case "close-space-tab":
      run3("tab.close", { id: action.tabId });
      return;
    case "close-other-space-tabs": {
      const space = spaces3().find((s) => s.id === action.spaceId);
      if (!space)
        return;
      for (const tab of space.tabs) {
        if (tab.id !== action.keepTabId)
          run3("tab.close", { id: tab.id });
      }
      return;
    }
    case "close-panel-tab":
      return closePanelItem(action.tab);
    case "close-other-panel-tabs":
      return closeOtherPanelItems(action.keepTab);
    case "close-panel-file":
      return closePanelItem(action.file);
    case "close-other-panel-files":
      return closeOtherPanelItems(action.keepFile);
    case "open-file":
      showPanelFile(action.file);
      return;
    case "show-panel-tab":
      showPanelTab(action.tab);
      return;
    case "files-toggle-md":
    case "files-toggle-wrap":
      setShared8(FILES_ACTION_KEY, action.kind);
      return;
    case "archive-project":
      run3(`vibest-sidebar.archive:${action.projectKey}`);
      return;
    case "hide-right-panel":
      setPanelMode("hidden");
  }
};

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { svg as svg2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div, image, svg } from "gpui-kit";
var RADIUS_RATIO = 0.28;
var GLYPH_RATIO = 0.6;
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
var AGENT = "#64748b";
var toolName = (path) => path.slice(path.lastIndexOf("/") + 1).replace(/\.svg$/, "");
var tileRadius = (size) => Math.round(size * RADIUS_RATIO);
var tile = (size, fill, content) => {
  const radius = tileRadius(size);
  return h_flex().relative().size(size).flex_none().items_center().justify_center().rounded(radius).bg(fill).border(1).border_color("#0000001f").shadow_xs().child(content).child(div().absolute().top(0).left(0).right(0).h(size / 2).rounded_t(radius - 1).bg("#ffffff2e"));
};
var toolTile = (path, size) => {
  const glyph = Math.round(size * GLYPH_RATIO);
  if (!path.endsWith(".svg"))
    return tile(size, "#ffffff", image(path).size(glyph));
  const name = toolName(path);
  return tile(size, FILLS.get(name) ?? AGENT, svg(path).size(glyph).text_color(GLYPHS.get(name) ?? "#ffffff"));
};

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var INLINE_ICON = 14;
var icon = (name) => name.endsWith(".svg") ? name : `mods/workspace-chrome/${name}.svg`;
var HARNESS_TILE = 20;
var harnessRowIcon = (path, enabled) => toolTile(path, HARNESS_TILE).when(!enabled, (el) => el.opacity(0.45));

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
var chosenKinds = () => viewState.machineIcons.get();
var kindIcon = (kind) => icon(ICONS[kind]);
var detectedKind = (machine) => {
  const name = machine ?? LOCAL;
  return machineKinds()[name] ?? (name === LOCAL ? "desktop" : "server");
};
var machineIcon = (machine) => kindIcon(chosenKinds()[machine ?? LOCAL] ?? detectedKind(machine));

// apps/vibest-herdr-app-layout/src/shared/menu.ts
import { Popover, v_flex as v_flex2 } from "gpui-base";
import { div as div3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex2, v_flex } from "gpui-base";
import { div as div2, svg as svg3 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/menu.ts
var HINT_MAX = 128;
var menuSurface = (t, el) => el.role("menu").bg(t.popover).p(MENU_PAD).text_size(BODY);
var menuRow = (t, id, name, active, enabled, subject) => button(id, name, subject).role("menu_item").disabled(!enabled).h(MENU_ROW_H).px(CONTROL_INSET_X).gap(INLINE_GAP).rounded(RADIUS).items_center().flex_none().text_color(enabled ? t.foreground : t.dim).when(active, (el) => el.bg(t.border)).when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.border)));
var menuLabel = (text) => div3().flex_1().min_w(0).truncate().child(text);
var menuHint = (t, text) => div3().flex_none().max_w(HINT_MAX).truncate().text_size(META).text_color(t.dim).child(text);
var menuHeading = (t, text) => div3().px(CONTROL_INSET_X).py(INLINE_GAP_TIGHT).text_size(META).text_color(t.dim).child(text);
var menuSeparator = (t, id) => div3().id(id).h(1).mx(4).my(4).flex_none().bg(t.border);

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

// apps/vibest-herdr-app-layout/src/mods/vibest-new-menu/menu-data.ts
var menuHarnessRows = (harnesses, known) => {
  const rows = harnessRows(harnesses).map((row) => {
    const visual = harnessVisual(row.harness, known);
    return { ...row, label: visual.label || row.harness, icon: visual.icon };
  });
  return withControlNames(rows, (row) => row.label);
};
var spaceAgentRows = (known, failed) => {
  const rows = agentRows(known, failed).map(({ agent, enabled, hint }) => ({
    key: agent.key,
    label: agent.name,
    icon: agent.icon || harnessVisual(agent.key, []).icon,
    enabled,
    hint,
    argv: agent.run
  }));
  return withControlNames(rows, (row) => row.label);
};
var MENU_MAX_HEIGHT = 540;
var MENU_FRAME = 14;
var HEADING = 24;
var SEPARATOR = 9;
var MACHINE_BAR = 34;
var SPACE_ACTIONS = 1;
var WORKTREE_ACTIONS = 2;
var listHeight = (rowCount) => Math.max(1, rowCount) * MENU_ROW_H;
var menuHeight = (rowCount, hasMachinePicker) => {
  const base = MENU_FRAME + HEADING + (hasMachinePicker ? MACHINE_BAR + SEPARATOR : 0);
  return Math.min(MENU_MAX_HEIGHT, base + listHeight(rowCount));
};
var spaceMenuHeight = (rowCount, git) => {
  const actions = SPACE_ACTIONS + (git ? WORKTREE_ACTIONS : 0);
  const base = MENU_FRAME + MENU_ROW_H + HEADING + SEPARATOR + actions * MENU_ROW_H;
  return Math.min(MENU_MAX_HEIGHT, base + listHeight(rowCount));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-new-menu/index.ts
var AGENT_CACHE = CACHE.newMenuAgents;
var readAgentCache = () => {
  const raw = shared10(AGENT_CACHE);
  if (!raw)
    return {};
  try {
    const parsed = JSON.parse(String(raw));
    return parsed ?? {};
  } catch {
    return {};
  }
};
var writeAgentCache = (key, list) => {
  const next = { ...readAgentCache(), [key]: list };
  setShared9(AGENT_CACHE, JSON.stringify(next));
};

class VibestNewMenu extends View {
  handle;
  environmentId;
  hovered;
  feed;
  known;
  loading;
  error;
  loadedKey;
  cx;
  init(_props, cx) {
    const menuProps = this.menuProps();
    const spaceMode = this.isSpaceMode();
    const activeSpace = spaceMode ? spaces4().find((s) => s.active) : undefined;
    this.handle = cx.focus_handle();
    this.environmentId = menuProps.environmentId ?? menuProps.places?.[0]?.environmentId ?? null;
    this.hovered = null;
    this.feed = new SharedVibestState;
    this.known = [];
    this.loading = false;
    this.error = "";
    this.loadedKey = null;
    this.cx = cx;
    if (checking2())
      return;
    this.handle.focus();
    this.load(spaceMode ? activeSpace?.machine ?? null : this.activePlace()?.machine);
  }
  menuProps() {
    const raw = props();
    return raw ?? {};
  }
  isSpaceMode() {
    const menuProps = this.menuProps();
    return menuProps.mode === "space" || !menuProps.projectKey;
  }
  activePlace() {
    const places = this.menuProps().places ?? [];
    return places.find((p) => p.environmentId === this.environmentId) ?? null;
  }
  load(machine) {
    const key = this.environmentId ?? `space:${machine ?? ""}`;
    this.loadedKey = key;
    this.known = readAgentCache()[key] ?? [];
    if (machine === undefined)
      return;
    this.loading = this.known.length === 0;
    this.error = "";
    this.cx.spawn(async (task) => {
      try {
        const agents = await knownAgents({ on: machine });
        if (this.loadedKey !== key)
          return;
        this.known = agents;
        this.loading = false;
        this.error = "";
        writeAgentCache(key, agents);
      } catch {
        if (this.loadedKey !== key)
          return;
        this.loading = false;
        this.error = "Could not check installed agents";
      }
      task.notify();
    });
  }
  close() {
    const overlay = this.menuProps().overlay;
    if (overlay)
      closeOverlay(overlay);
  }
  startAgent(harness) {
    const menuProps = this.menuProps();
    const place = this.activePlace();
    if (menuProps.projectKey && place) {
      executeContextAction({ kind: "start-agent", projectKey: menuProps.projectKey, place, harness });
    }
    this.close();
  }
  closeToSpace() {
    this.close();
    showTabs();
  }
  startSpaceTerminal(spaceId) {
    this.closeToSpace();
    run4("tab.new", { space: spaceId });
  }
  startSpaceAgent(spaceId, name, argv) {
    this.closeToSpace();
    run4("tab.new", { name, space: spaceId, argv: [...argv] });
  }
  startNewSpace() {
    this.closeToSpace();
    run4("space.new");
  }
  openWorktreeDialog(action, spaceId) {
    const folder = panes3().find((p) => p.focused)?.cwd;
    this.closeToSpace();
    openOverlay3({
      mod: "worktree",
      kind: "dialog",
      width: action === "new" ? 460 : 560,
      height: action === "new" ? 280 : 480,
      props: { space: spaceId, folder, action }
    });
  }
  pickPlace(place, cx) {
    if (this.environmentId === place.environmentId)
      return;
    this.environmentId = place.environmentId;
    this.hovered = null;
    this.load(place.machine);
    cx.notify();
  }
  hover(id) {
    return (on, cx) => {
      if (on) {
        if (this.hovered === id)
          return;
        this.hovered = id;
        cx.notify();
        return;
      }
      if (this.hovered !== id)
        return;
      this.hovered = null;
      cx.notify();
    };
  }
  handleKey(e, cx, items, onTerminal, shortcuts) {
    if (e.key === "escape") {
      this.close();
      return;
    }
    if (e.modifiers.control || e.modifiers.platform || e.modifiers.alt)
      return;
    if (e.key === "down" || e.key === "up") {
      this.hovered = nextMenuHover(items.map((item) => item.id), this.hovered, e.key);
      cx.notify();
      return;
    }
    if (e.key === "enter") {
      const selected = this.hovered ? items.find((item) => item.id === this.hovered) : items[0];
      selected?.trigger();
      return;
    }
    if (onTerminal !== null && (e.key === "t" || e.key === "T")) {
      onTerminal();
      return;
    }
    if (/^[1-9]$/.test(e.key)) {
      const trigger = shortcuts[Number(e.key) - 1];
      trigger?.();
    }
  }
  row(t, id, lead, name, action, hint = "", enabled = true, controlName = name) {
    return menuRow(t, id, controlName, enabled && this.hovered === id, enabled).when(enabled, (el) => el.on_hover(this.hover(id))).on_click((_e, cx) => action(cx)).child(lead).child(menuLabel(name)).when(hint !== "", (el) => el.child(menuHint(t, hint)));
  }
  machineBar(t, places) {
    const hoverBg = t.border;
    return h_flex3().id("new-menu-machines").h(30).p(2).mb(4).gap(2).rounded(RADIUS).bg(t.chrome).border(1).border_color(t.border).flex_none().items_center().children(places.map((place) => {
      const id = `new-menu-environment-${place.environmentId}`;
      const active = place.environmentId === this.environmentId;
      const hovered = !active && this.hovered === id;
      return Checkbox.new(id).accessibility_label(environmentName(place, "Local")).role("menu_item_radio").checked(active).h_flex().flex_1().min_w(0).h_full().px(6).gap(6).rounded(RADIUS).items_center().justify_center().border(1).border_color(active ? t.border : CLEAR).when(active, (el) => el.bg(t.selected).text_color(t.foreground)).when(!active && hovered, (el) => el.bg(hoverBg).text_color(t.foreground)).when(!active && !hovered, (el) => el.text_color(t.muted)).when(!active, (el) => el.hover((s) => s.bg(hoverBg).text_color(t.foreground)).on_hover(this.hover(id))).cursor_pointer().on_change((_checked, cx) => this.pickPlace(place, cx)).child(svg4(machineIcon(place.machine === undefined ? place.environmentId : place.machine)).size(INLINE_ICON).flex_none().text_color(active || hovered ? t.foreground : t.dim)).child(div4().min_w(0).truncate().text_size(META).child(place.label ?? "Local"));
    }));
  }
  renderSpace(t) {
    const space = spaces4().find((s) => s.active);
    const spaceId = space?.id;
    const hasSpace = Boolean(space);
    const rows = spaceAgentRows(this.known, this.error !== "");
    const installed = rows.filter((r) => r.enabled);
    const statusLine = this.error || (this.loading && rows.length === 0 ? "Checking installed agents…" : "");
    const folder = panes3().find((p) => p.focused)?.cwd || space?.folder || "";
    const git = hasRepositories(memberAt(projectGroups2(this.feed.state), space?.machine ?? null, folder));
    const height = spaceMenuHeight(rows.length + (statusLine ? 1 : 0), git);
    const items = [
      { id: "new-menu-terminal", trigger: () => this.startSpaceTerminal(spaceId) },
      ...installed.map((row) => ({
        id: `new-menu-agent-${row.key}`,
        trigger: () => this.startSpaceAgent(spaceId, row.label, row.argv)
      })),
      { id: "new-menu-space", trigger: () => this.startNewSpace() },
      ...hasSpace && git ? [
        { id: "new-menu-worktree-new", trigger: () => this.openWorktreeDialog("new", spaceId) },
        { id: "new-menu-worktree-open", trigger: () => this.openWorktreeDialog("open", spaceId) }
      ] : []
    ];
    const shortcuts = installed.map((row) => () => this.startSpaceAgent(spaceId, row.label, row.argv));
    return menuSurface(t, v_flex3().id("vibest-new-menu").min_h(0).w_full().h(height)).track_focus(this.handle).on_key_down((e, cx) => this.handleKey(e, cx, items, () => this.startSpaceTerminal(spaceId), shortcuts)).child(this.row(t, "new-menu-terminal", harnessRowIcon("icons/shell.svg", true), "Terminal", () => this.startSpaceTerminal(spaceId), "T")).child(menuHeading(t, "Start an agent")).child(v_flex3().id("new-menu-agents").flex_1().min_h(0).overflow_y_scrollbar().children(rows.map((row) => this.row(t, `new-menu-agent-${row.key}`, harnessRowIcon(row.icon, row.enabled), row.label, () => this.startSpaceAgent(spaceId, row.label, row.argv), row.hint, row.enabled, row.controlName))).when(statusLine !== "", (el) => el.child(div4().px(CONTROL_INSET_X).py(6).text_size(META).text_color(this.error ? t.blocked : t.dim).child(statusLine)))).child(menuSeparator(t, "new-menu-separator")).child(this.row(t, "new-menu-space", div4().w(16).flex_none().text_center().text_color(t.foreground).child("+"), "New space", () => this.startNewSpace())).when(git, (el) => el.child(this.row(t, "new-menu-worktree-new", svg4("mods/workspace-chrome/branch.svg").size(16).flex_none().text_color(hasSpace ? t.foreground : t.dim), "New worktree…", () => this.openWorktreeDialog("new", spaceId), "", hasSpace)).child(this.row(t, "new-menu-worktree-open", svg4("mods/workspace-chrome/branch.svg").size(16).flex_none().text_color(hasSpace ? t.foreground : t.dim), "Open worktree…", () => this.openWorktreeDialog("open", spaceId), "", hasSpace)));
  }
  render() {
    const t = themeColors();
    if (replacedMenu(this.menuProps().menu))
      this.close();
    if (this.isSpaceMode())
      return this.renderSpace(t);
    const places = this.menuProps().places ?? [];
    const hasMachinePicker = places.length > 1;
    const listed = harnessView(this.feed.state, this.feed.harnesses, this.environmentId);
    const rows = menuHarnessRows(listed.harnesses, this.known);
    const usable = rows.filter((r) => r.enabled);
    let statusLine = listed.failed ? "Couldn't load harnesses" : "";
    if (statusLine === "") {
      if (listed.loading)
        statusLine = "Checking harnesses…";
      else if (rows.length === 0)
        statusLine = "No harnesses found";
    }
    const height = menuHeight(rows.length + (statusLine ? 1 : 0), hasMachinePicker);
    const items = usable.map((row) => ({
      id: `new-menu-harness-${row.harness}`,
      trigger: () => this.startAgent(row.harness)
    }));
    const shortcuts = usable.map((row) => () => this.startAgent(row.harness));
    return menuSurface(t, v_flex3().id("vibest-new-menu").min_h(0).w_full().h(height)).track_focus(this.handle).on_key_down((e, cx) => this.handleKey(e, cx, items, null, shortcuts)).when(hasMachinePicker, (el) => el.child(this.machineBar(t, places)).child(menuSeparator(t, "new-menu-machines-separator"))).child(menuHeading(t, "Start an agent")).child(v_flex3().id("new-menu-agents").flex_1().min_h(0).overflow_y_scrollbar().children(rows.map((row) => this.row(t, `new-menu-harness-${row.harness}`, harnessRowIcon(row.icon, row.enabled), row.label, () => this.startAgent(row.harness), row.hint, row.enabled, row.controlName))).when(statusLine !== "", (el) => el.child(div4().px(CONTROL_INSET_X).py(6).text_size(META).text_color(listed.failed ? t.blocked : t.dim).child(statusLine))));
  }
}
export {
  VibestNewMenu as default
};
