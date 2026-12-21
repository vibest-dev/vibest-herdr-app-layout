// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var sameSession = (a, b) => a.environmentId === b.environmentId && a.sessionId === b.sessionId;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "The vibest layout needs updating to match vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
var refusalNote = (tag) => tag === "ProtocolRejected" ? MODS_OUTDATED : REFUSED;
var runningInHc = (s) => s.session.terminal?.runtime === "hc";
var runningAgents = (sessions, parent) => sessions.filter((s) => s.session.environmentId === parent.environmentId && s.session.parentSessionId === parent.sessionId).flatMap((s) => [...runningAgents(sessions, s.session), ...runningInHc(s) ? [s] : []]);
var hcMachine = (environment) => environment.here?.find((item) => item.runtime === "hc")?.as;
var hiddenTerminalNote = (state, session) => {
  const terminal = session.terminal;
  if (!terminal)
    return null;
  const environmentId = terminal.environmentId ?? session.environmentId;
  const environment = state.environments.find((each) => each.environmentId === environmentId);
  if (environment && environment.status !== "connected")
    return environment.why ?? `${environment.name} is ${environment.status.replaceAll("_", " ")}`;
  return environment?.here?.find((item) => item.runtime === terminal.runtime)?.note ?? null;
};
var environmentPlace = (state, environmentId) => {
  if (environmentId === state.localEnvironmentId)
    return { environmentId, label: null, machine: null };
  const environment = state.environments.find((each) => each.environmentId === environmentId);
  if (!environment)
    return { environmentId, label: environmentId, machine: undefined };
  const duplicate = state.environments.some((each) => each.environmentId !== environmentId && each.name === environment.name);
  return {
    environmentId,
    label: duplicate ? `${environment.name} (${environmentId})` : environment.name,
    machine: hcMachine(environment)
  };
};
var STATUS_TONE = {
  idle: "idle",
  working: "working",
  blocked: "blocked",
  done: "done",
  error: "blocked",
  unknown: "unknown"
};
var SHOWS_MARK = {
  idle: false,
  working: true,
  blocked: true,
  done: true,
  error: true,
  unknown: false
};
var isAgentStatus = (status) => status in STATUS_TONE;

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
      tops: sessions.filter((s) => s.parent === null && runningInHc(s)).sort(steady),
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

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/index.ts
import { ScrollHandle } from "gpui-base";
import { View } from "gpui-kit";
import { checking as checking2, nextCommand, notify as notify3, panes as panes3, spaces as spaces4, window as window3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/context-menu.ts
import { exec, notify as notify2, openOverlay as openOverlay2, run as run3, setShared as setShared8, shared as shared9, spaces as spaces3, window as window2 } from "herdr";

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
var placeLabel = (environmentId, label) => label === environmentId ? undefined : label?.replace(` (${environmentId})`, "");
var sessionName = (session, label) => {
  const title = session.title === session.sessionId ? "Untitled session" : session.title;
  return controlName(title, undefined, placeLabel(session.environmentId, label));
};

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared, shared } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/project-tabs.ts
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
var pruneProjectTabs = (state, live) => {
  const liveByKey = new Map(live.sessions.map((s) => [sessionTabKey(s), s]));
  const topsByProject = new Map;
  for (const session of live.sessions) {
    if (!session.isTop || !session.running)
      continue;
    const list = topsByProject.get(session.projectKey) ?? [];
    list.push(session);
    topsByProject.set(session.projectKey, list);
  }
  const allProjects = new Set([...Object.keys(state.byProject), ...topsByProject.keys()]);
  const nextByProject = {};
  for (const projectKey of allProjects) {
    const list = state.byProject[projectKey] ?? EMPTY_PROJECT_TAB_LIST;
    const topEntries = [];
    const extraEntries = [];
    const seen = new Set;
    let nestedUnder = null;
    for (const entry of list.entries) {
      const key = entryTabKey(entry);
      if (seen.has(key))
        continue;
      const match = liveByKey.get(key);
      if (match) {
        if (match.projectKey !== projectKey || !match.running)
          continue;
        seen.add(key);
        const refreshed = {
          kind: "session",
          environmentId: entry.environmentId,
          sessionId: entry.sessionId,
          title: match.title || entry.title,
          topLevel: match.isTop,
          running: match.running
        };
        if (refreshed.topLevel)
          topEntries.push(refreshed);
        else if (entry.topLevel) {
          if (list.activeKey === key && match.parentId !== null) {
            nestedUnder = { environmentId: entry.environmentId, parentId: match.parentId };
          }
        } else
          extraEntries.push(refreshed);
      } else if (live.pendingEnvironments === null || live.pendingEnvironments.has(entry.environmentId)) {
        seen.add(key);
        if (entry.topLevel)
          topEntries.push(entry);
        else
          extraEntries.push(entry);
      }
    }
    for (const top of topsByProject.get(projectKey) ?? []) {
      const key = sessionTabKey(top);
      if (seen.has(key))
        continue;
      seen.add(key);
      topEntries.push({
        kind: "session",
        environmentId: top.environmentId,
        sessionId: top.sessionId,
        title: top.title,
        topLevel: true,
        running: true
      });
    }
    const entries = [...topEntries, ...extraEntries];
    if (entries.length === 0)
      continue;
    const valid = new Set(entries.map(entryTabKey));
    const mru = list.mru.filter((k) => valid.has(k));
    const parentKey = nestedUnder === null ? null : sessionTabKey({ environmentId: nestedUnder.environmentId, sessionId: nestedUnder.parentId });
    const activeKey = parentKey !== null && valid.has(parentKey) ? parentKey : list.activeKey !== null && valid.has(list.activeKey) ? list.activeKey : mru[0] ?? (entries[0] ? entryTabKey(entries[0]) : null);
    nextByProject[projectKey] = { entries, activeKey, mru };
  }
  return { byProject: nextByProject };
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
  newMenuAgents: "vibest.environment.new-menu.agents",
  hub: "vibest.hub"
};
var SIGNAL = {
  projectTabsSync: "vibest.environment.project-tabs-sync",
  pendingLaunch: "vibest.environment.pending-launch",
  starting: "vibest.environment.starting",
  panelFocus: "vibest.panel-focus",
  panelClosedAt: "vibest.panel-close-at",
  issuesShownAt: "vibest.issues-shown-at",
  contextAction: "vibest.environment.context-action",
  openMenu: "vibest.open-menu",
  filesAction: "vibest.files-action",
  stopPending: "vibest.stop-pending",
  watchLease: "vibest.watch-lease",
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

// apps/vibest-herdr-app-layout/src/shared/file-view.ts
var sameFile = (a, b) => a !== null && b !== null && a.path === b.path && a.on === b.on;

// apps/vibest-herdr-app-layout/src/shared/panel-tab-list.ts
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

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared5, shared as shared6 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/layout-tree.ts
var MAIN = "main";
var PROJECT_HOME = "project-home";
var RIGHT_STACK = "right-stack";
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
var lightsShown = () => {
  const w = window();
  return w?.platform === "macos" && !w.fullscreen;
};

// apps/vibest-herdr-app-layout/src/shared/panel-state.ts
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

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
import { checking, panes, shared as shared5 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared3, shared as shared3, spaces } from "herdr";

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
  foldedMachines: kept(VIEW.foldedMachines),
  recentProjects: kept(VIEW.recentProjects),
  recentPlaces: kept(VIEW.recentPlaces)
};

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
var SYNC_KEY = SIGNAL.projectTabsSync;
var PENDING_MS = 1000;
var EMPTY_SYNC = { pendingFullKey: null, pendingUntil: 0, observedFullKey: null };
var fullKeyOf = (projectKey, tabKey) => `${projectKey}\x00${tabKey}`;
var readSyncState = () => {
  const raw = String(shared3(SYNC_KEY) ?? "");
  if (raw === "")
    return EMPTY_SYNC;
  const parsed = JSON.parse(raw);
  return {
    pendingFullKey: parsed.pendingFullKey ? String(parsed.pendingFullKey) : null,
    pendingUntil: Number(parsed.pendingUntil ?? 0),
    observedFullKey: parsed.observedFullKey ? String(parsed.observedFullKey) : null
  };
};
var writeSyncState = (next) => {
  const raw = JSON.stringify(next);
  if (String(shared3(SYNC_KEY) ?? "") !== raw)
    setShared3(SYNC_KEY, raw);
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
var sameSync = (a, b) => a.pendingFullKey === b.pendingFullKey && a.pendingUntil === b.pendingUntil && a.observedFullKey === b.observedFullKey;
var syncProjectTabs = (input) => {
  const liveSessions = [];
  for (const group of input.groups) {
    for (const session of group.sessions) {
      liveSessions.push({
        projectKey: group.key,
        environmentId: session.session.environmentId,
        sessionId: session.session.sessionId,
        title: session.session.title,
        isTop: session.parent === null,
        running: runningInHc(session),
        parentId: session.parent
      });
    }
  }
  const { pendingEnvironments } = input;
  const now = Date.now();
  const before = readProjectTabs();
  let next = pruneProjectTabs(before, { sessions: liveSessions, pendingEnvironments });
  const syncBefore = readSyncState();
  let syncNext = syncBefore;
  const liveFocus = focusedVibestSession(input.groups, input.sessions, input.panes);
  const ownedFocus = liveFocus !== null && liveFocus.session.parent !== null;
  if (!input.pageActive && liveFocus !== null && !ownedFocus) {
    const projectKey = liveFocus.group.key;
    const entry = sessionTabEntryFrom(liveFocus.session);
    const tabKey = entryTabKey(entry);
    const liveFullKey = fullKeyOf(projectKey, tabKey);
    const currentList = projectTabList(next, projectKey);
    if (syncBefore.pendingFullKey !== null) {
      if (liveFullKey === syncBefore.pendingFullKey) {
        next = activateProjectTab(next, projectKey, entry);
        syncNext = { pendingFullKey: null, pendingUntil: 0, observedFullKey: liveFullKey };
      } else if (now >= syncBefore.pendingUntil) {
        if (liveFullKey !== syncBefore.observedFullKey) {
          next = activateProjectTab(next, projectKey, entry);
          syncNext = { pendingFullKey: null, pendingUntil: 0, observedFullKey: liveFullKey };
        } else {
          syncNext = { pendingFullKey: null, pendingUntil: 0, observedFullKey: syncBefore.observedFullKey };
        }
      }
    } else if (liveFullKey !== syncBefore.observedFullKey) {
      next = activateProjectTab(next, projectKey, entry);
      syncNext = { pendingFullKey: null, pendingUntil: 0, observedFullKey: liveFullKey };
    } else if (currentList.activeKey !== tabKey && currentList.entries.some((item) => entryTabKey(item) === tabKey)) {
      next = activateProjectTab(next, projectKey, entry);
    }
  }
  if (!projectTabsEqual(before, next))
    writeProjectTabs(next);
  if (!sameSync(syncBefore, syncNext))
    writeSyncState(syncNext);
  return { tabs: next, focused: liveFocus };
};

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
import net from "net";

// packages/state/src/harness-list.ts
var fixOf = (status) => {
  if (status.type === "outdated")
    return status.update;
  return status.type === "setup" ? status.setup : undefined;
};
var harnessOf = (info) => {
  const fix = fixOf(info.status);
  return { id: info.harnessId, availability: info.status.type, ...fix !== undefined && { fix } };
};
var upsert = (harnesses, next) => harnesses.some((h) => h.id === next.id) ? harnesses.map((h) => h.id === next.id ? next : h) : [...harnesses, next];
var withoutHarnessList = (state, environmentId) => ({
  ...state,
  harnesses: state.harnesses.filter((list) => list.environmentId !== environmentId)
});
var harnessesConnected = (state, environmentId, infos) => ({
  ...state,
  harnesses: [
    ...state.harnesses.filter((list) => list.environmentId !== environmentId),
    { environmentId, harnesses: infos.map(harnessOf) }
  ]
});
var harnessChanged = (state, environmentId, info) => ({
  ...state,
  harnesses: state.harnesses.map((list) => list.environmentId === environmentId ? { ...list, harnesses: upsert(list.harnesses, harnessOf(info)) } : list)
});

// packages/state/src/turn-replies.ts
var TURN_ENDED = new Set([
  "session.execution.completed",
  "session.execution.failed",
  "session.execution.interrupted",
  "session.execution.unresolved"
]);
var isTurnEnded = (event) => TURN_ENDED.has(event.type);
var turnReplyOf = (event) => {
  const reply = isTurnEnded(event) ? event.data.reply ?? "" : "";
  return reply.trim() === "" ? null : { id: event.eventId, created: event.createdAt, reply };
};

// packages/state/src/watch-state.ts
var RECONNECTING = "Reconnecting to vibest…";
var RECENT_ISSUES = 100;
var RECENT_REPLIES = 200;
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
var project = (p, environmentId, now) => ({
  project: p,
  environmentId,
  changedAt: now
});
var branchOf = (git) => (git?.type === "known" ? git.branch : "").split(`
`).map((line) => line.split("=").at(-1) ?? "").filter((branch) => branch !== "").join(", ");
var UNOBSERVED = {
  status: "unknown",
  branch: ""
};
var session = (s, localEnvironmentId, before) => ({
  session: s,
  local: s.environmentId === localEnvironmentId,
  parent: s.parentSessionId,
  address: null,
  status: before?.status ?? UNOBSERVED.status,
  branch: before?.branch ?? UNOBSERVED.branch
});
var observed = (s, status) => ({
  ...s,
  status: status.status,
  branch: branchOf(status.git)
});
var matching = (ref) => (s) => sameSession(s.session, ref);
var sameProject = (projectId, where) => (p) => p.project.projectId === projectId && p.environmentId === where;
var withStatus = (sessions, status) => sessions.map((s) => sameSession(s.session, status) ? observed(s, status) : s);
var upsert2 = (list, next, same) => list.some(same) ? list.map((item) => same(item) ? next : item) : [...list, next];
var upsertSession = (list, next) => upsert2(list, next, matching(next.session));
var upsertProject = (list, next) => upsert2(list, next, sameProject(next.project.projectId, next.environmentId));
var touched = (projects, projectId, where, now) => projects.map((p) => sameProject(projectId, where)(p) ? { ...p, changedAt: now } : p);
var withoutEnvironment = (state, where) => ({
  ...withoutHarnessList(state, where),
  projects: state.projects.filter((p) => p.environmentId !== where),
  sessions: state.sessions.filter((s) => s.session.environmentId !== where)
});
var upsertIssue = (issues, next) => [
  ...issues.filter((issue) => issue.environmentId !== next.environmentId || issue.issueId !== next.issueId),
  next
].slice(-RECENT_ISSUES);
var RECENT_PAST_SESSIONS = 100;
var pastSessionEvents = (state, ref, eventId) => {
  const key = sessionKey(ref);
  const recent = Object.entries(state.pastSessionEvents ?? {}).filter(([id]) => id !== key);
  recent.push([key, eventId]);
  return Object.fromEntries(recent.slice(-RECENT_PAST_SESSIONS));
};
var turnEnded = (state, event) => {
  if (!("durable" in event))
    return state;
  const reply = turnReplyOf(event);
  if (reply === null)
    return state;
  const next = { environmentId: event.environmentId, sessionId: event.durable.aggregateId, reply };
  return { ...state, replies: [...state.replies, next].slice(-RECENT_REPLIES) };
};
var pendingEnvironments = (state, lists) => {
  if (state.note !== "" || state.localEnvironmentId === null)
    return null;
  const pending = new Set([state.localEnvironmentId, ...state.environments.map((e) => e.environmentId)]);
  for (const list of lists)
    pending.delete(list.environmentId);
  return pending;
};
var withInventory = (state, inventory) => {
  const { environmentId: localEnvironmentId, data: environments } = inventory;
  if (state.localEnvironmentId !== null && state.localEnvironmentId !== localEnvironmentId) {
    return { ...emptyState(state.note), localEnvironmentId, environments };
  }
  const known = new Set([localEnvironmentId, ...environments.map((e) => e.environmentId)]);
  return {
    ...state,
    localEnvironmentId,
    environments,
    harnesses: [],
    sessions: state.sessions.filter((s) => known.has(s.session.environmentId)),
    projects: state.projects.filter((p) => known.has(p.environmentId)),
    replies: state.replies.filter((s) => known.has(s.environmentId)),
    issues: state.issues.filter((i) => known.has(i.environmentId))
  };
};
var gone = (s) => s.state === "stopped" || s.state === "archived";
var applyLists = (state, where, lists, now) => {
  const kept = withoutEnvironment(state, where);
  const peer = lists.peer;
  const before = (s) => state.sessions.find(matching(s));
  const sessions = lists.sessions.filter((s) => !gone(s)).reduce((all, s) => upsertSession(all, session(s, state.localEnvironmentId, before(s))), kept.sessions);
  return {
    ...harnessesConnected(kept, where, lists.harnesses),
    projects: lists.projects.reduce((all, p) => upsertProject(all, project(p, where, now)), kept.projects),
    sessions: lists.statuses.reduce(withStatus, sessions),
    ...peer && {
      environments: state.environments.map((e) => e.environmentId === where ? { ...e, here: peer.here } : e)
    },
    ...where === state.localEnvironmentId && { localKind: lists.localKind ?? null, note: "" }
  };
};
var apply = {
  "project.updated": (state, event, now) => ({
    ...state,
    projects: upsertProject(state.projects, project(event.data.project, event.environmentId, now))
  }),
  "session.updated": (state, event, now) => {
    const s = event.data.session;
    const where = s.environmentId;
    return {
      ...state,
      projects: touched(state.projects, s.projectId, where, now),
      ...gone(s) && { pastSessionEvents: pastSessionEvents(state, s, event.eventId) },
      sessions: gone(s) ? state.sessions.filter((each) => !matching(s)(each)) : upsertSession(state.sessions, session(s, state.localEnvironmentId, state.sessions.find(matching(s))))
    };
  },
  "session.status": (state, event) => ({ ...state, sessions: withStatus(state.sessions, event.data.status) }),
  "session.removed": (state, event, now) => {
    const ref = { sessionId: event.data.sessionId, environmentId: event.environmentId };
    return {
      ...state,
      projects: touched(state.projects, event.data.projectId, event.environmentId, now),
      pastSessionEvents: pastSessionEvents(state, ref, event.eventId),
      sessions: state.sessions.filter((s) => !sameSession(s.session, ref))
    };
  },
  "project.removed": (state, event) => {
    const where = event.environmentId;
    return {
      ...state,
      projects: state.projects.filter((p) => !sameProject(event.data.projectId, where)(p)),
      sessions: state.sessions.filter((s) => !(s.session.projectId === event.data.projectId && s.session.environmentId === where))
    };
  },
  "environment.updated": (state, event) => {
    const next = event.data.environment;
    const same = (e) => e.environmentId === next.environmentId;
    const before = state.environments.find(same);
    return {
      ...next.status === "connected" ? state : withoutHarnessList(state, next.environmentId),
      environments: upsert2(state.environments, { ...next, here: next.here ?? (before?.status === next.status ? before.here : undefined) }, same)
    };
  },
  "environment.removed": (state, event) => {
    const id = event.data.environmentId;
    return {
      ...withoutEnvironment(state, id),
      environments: state.environments.filter((e) => e.environmentId !== id),
      issues: state.issues.filter((issue) => issue.environmentId !== id),
      replies: state.replies.filter((reply) => reply.environmentId !== id)
    };
  },
  "harness.updated": (state, event) => harnessChanged(state, event.environmentId, event.data.harness),
  "issue.updated": (state, event) => ({
    ...state,
    issues: upsertIssue(state.issues, { ...event.data.issue, environmentId: event.environmentId })
  }),
  "session.execution.completed": turnEnded,
  "session.execution.failed": turnEnded,
  "session.execution.interrupted": turnEnded,
  "session.execution.unresolved": turnEnded
};
var dispatch = (state, type, event, now) => apply[type]?.(state, event, now) ?? state;
var applyEvent = (state, event, now) => dispatch(state, event.type, event, now);

class ListOrder {
  held = new Map;
  count = 0;
  arrive(event) {
    const where = event.environmentId;
    if (!where)
      throw new Error("Missing event source environment ID");
    if (event.type === "server.connected") {
      this.count += 1;
      this.held.set(where, { id: this.count, events: [] });
      return { apply: [], read: { environmentId: where, id: this.count } };
    }
    if (event.type === "environment.removed" || event.type === "environment.updated") {
      if (event.type === "environment.removed")
        this.held.delete(event.data.environmentId);
      else if (event.data.environment.status !== "connected")
        this.held.delete(event.data.environment.environmentId);
      return { apply: [event], read: null };
    }
    const held = this.held.get(where);
    if (held === undefined)
      return { apply: [event], read: null };
    held.events.push(event);
    return { apply: [], read: null };
  }
  current(read) {
    return this.held.get(read.environmentId)?.id === read.id;
  }
  settle(read) {
    const held = this.held.get(read.environmentId);
    if (held?.id !== read.id)
      return null;
    this.held.delete(read.environmentId);
    return held.events;
  }
}
var listsRead = (state, read, lists, held, now) => held.reduce((next, event) => applyEvent(next, event, now), applyLists(state, read.environmentId, lists, now));
var firstDelivery = (before, after) => before.note !== "" && after.note === "";
var NOTHING_PUBLISHED = { view: "", harnesses: "", kinds: "", issues: "", replies: "" };
var kindsOf = (state) => Object.fromEntries([
  ...state.localKind === null ? [] : [["local", state.localKind]],
  ...state.environments.flatMap((e) => {
    const machine = hcMachine(e);
    return e.kind === undefined ? [] : [[e.environmentId, e.kind], ...machine === undefined ? [] : [[machine, e.kind]]];
  })
]);
var leading = (sessions) => {
  const holding = new Set(sessions.flatMap((s) => runningInHc(s) ? [sessionKey(s.session)] : []));
  return sessions.map((s) => s.parent === null || holding.has(sessionKey({ environmentId: s.session.environmentId, sessionId: s.parent })) ? s : { ...s, parent: null });
};
var watchState = (state) => ({ ...state, sessions: leading(state.sessions) });
var placed = (state, live) => ({
  ...state,
  sessions: state.sessions.map((s) => runningInHc(s) ? { ...s, address: live.get(s.session.sessionId) ?? null } : s)
});
var published = (state) => {
  const { harnesses, issues, replies, ...view } = state;
  return {
    view: JSON.stringify(watchState(view)),
    harnesses: JSON.stringify(harnesses),
    kinds: JSON.stringify(kindsOf(state)),
    issues: JSON.stringify(issues),
    replies: JSON.stringify(replies)
  };
};
var viewOf = (raw, note) => raw === "" ? emptyState(note) : JSON.parse(raw);
var harnessListsOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var issuesOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var repliesOf = (raw) => raw === "" ? [] : JSON.parse(raw);

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
import { appHome, home, readTextFile, setShared as setShared4, shared as shared4, terminals } from "herdr";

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
    description: "The caller's folder as raw UTF-8 bytes, not percent-encoded"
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
var PROTOCOL = 72;

// apps/vibest-herdr-app-layout/src/shared/hub-data.ts
var HUB_PAGES = ["attention", "automation"];
var NO_HUB = { attention: [], automations: [] };
var newestFirst = (attention) => [...attention].sort((a, b) => b.updatedAt - a.updatedAt);
var without = (hub, environmentId) => ({
  attention: hub.attention.filter((item) => item.environmentId !== environmentId),
  automations: hub.automations.filter((item) => item.environmentId !== environmentId)
});
var hubInventory = (hub, inventory) => {
  const here = new Set([
    inventory.environmentId,
    ...inventory.data.filter((e) => e.status === "connected").map((e) => e.environmentId)
  ]);
  return {
    attention: hub.attention.filter((item) => here.has(item.environmentId)),
    automations: hub.automations.filter((item) => here.has(item.environmentId))
  };
};
var hubListed = (hub, environmentId, lists) => {
  const kept = without(hub, environmentId);
  return {
    attention: newestFirst([...kept.attention, ...lists.attention.map((item) => ({ ...item, environmentId }))]),
    automations: [...kept.automations, ...lists.automations.map((item) => ({ ...item, environmentId }))]
  };
};
var hubEvent = (hub, event) => {
  switch (event.type) {
    case "attention.updated": {
      const item = { ...event.data.attention, environmentId: event.environmentId };
      const others = hub.attention.filter((each) => each.environmentId !== item.environmentId || each.attentionId !== item.attentionId);
      return { ...hub, attention: item.resolvedAt === null ? newestFirst([...others, item]) : others };
    }
    case "automation.updated": {
      const item = { ...event.data.automation, environmentId: event.environmentId };
      const same = (each) => each.environmentId === item.environmentId && each.automationId === item.automationId;
      return {
        ...hub,
        automations: hub.automations.some(same) ? hub.automations.map((each) => same(each) ? item : each) : [...hub.automations, item]
      };
    }
    case "automation.removed":
      return {
        ...hub,
        automations: hub.automations.filter((each) => each.environmentId !== event.environmentId || each.automationId !== event.data.automationId)
      };
    case "environment.removed":
      return without(hub, event.data.environmentId);
    case "environment.updated":
      return event.data.environment.status === "connected" ? hub : without(hub, event.data.environment.environmentId);
    default:
      return hub;
  }
};

// apps/vibest-herdr-app-layout/src/shared/sse.ts
import { Buffer as Buffer2 } from "buffer";
var HEAD_END2 = [13, 10, 13, 10];
var BLOCK_END = [10, 10];
var find = (bytes, needle) => {
  const [first = -1] = needle;
  for (let i = bytes.indexOf(first);i >= 0 && i + needle.length <= bytes.length; i = bytes.indexOf(first, i + 1)) {
    if (needle.every((b, j) => bytes[i + j] === b))
      return i;
  }
  return -1;
};
var text2 = (bytes) => Buffer2.from(bytes.slice()).toString("utf8");
var blockOf = (text) => {
  let event = "message";
  const data = [];
  for (const line of text.replaceAll("\r", "").split(`
`)) {
    if (line.startsWith("event:"))
      event = line.slice(6).trim();
    else if (line.startsWith("data:"))
      data.push(line.slice(5).trimStart());
  }
  return data.length === 0 ? null : { event, body: data.join(`
`) };
};
var frame = ({ event, body }) => {
  if (event === "message")
    return { result: [JSON.parse(body)] };
  const error = (() => {
    try {
      return JSON.parse(body);
    } catch {
      return { message: body };
    }
  })();
  return { error: { ...error, _tag: error?._tag ?? event } };
};

class SseResponse {
  status = 0;
  pending = new Uint8Array(0);
  blocks(bytes) {
    const joined = new Uint8Array(this.pending.length + bytes.length);
    joined.set(this.pending);
    joined.set(bytes, this.pending.length);
    this.pending = joined;
    if (this.status === 0) {
      const end = find(this.pending, HEAD_END2);
      if (end < 0)
        return [];
      this.status = Number(text2(this.pending.subarray(0, end)).split(" ")[1]) || -1;
      this.pending = this.pending.subarray(end + HEAD_END2.length);
    }
    if (this.status !== 200)
      return [];
    const found = [];
    for (let end = find(this.pending, BLOCK_END);end >= 0; end = find(this.pending, BLOCK_END)) {
      const next = blockOf(text2(this.pending.subarray(0, end)));
      this.pending = this.pending.subarray(end + BLOCK_END.length);
      if (next)
        found.push(next);
    }
    return found;
  }
  push(bytes) {
    return this.blocks(bytes).map(frame);
  }
  messages(bytes) {
    return this.blocks(bytes).flatMap((block) => block.event === "message" ? [block.body] : []);
  }
  refusalTag() {
    try {
      return String(JSON.parse(text2(this.pending))._tag ?? "");
    } catch {
      return "";
    }
  }
}

// apps/vibest-herdr-app-layout/src/shared/vibest-feed.ts
var RETRY_MS = 3000;
var STATE = "vibest.environment.state";
var HARNESSES = "vibest.environment.harnesses";
var ISSUES = "vibest.environment.issues";
var REPLIES = "vibest.environment.replies";
var CONNECTING = "Connecting…";
var auth = (d) => ({
  [AUTHORIZATION_HEADER]: bearer(d.token),
  [PROTOCOL_HEADER]: String(PROTOCOL)
});
var sharedWatched = (host) => ({
  ...viewOf(host.read(STATE), CONNECTING),
  harnesses: harnessListsOf(host.read(HARNESSES)),
  issues: issuesOf(host.read(ISSUES)),
  replies: repliesOf(host.read(REPLIES)),
  note: CONNECTING
});
var sharedHub = (host) => {
  const raw = host.read(CACHE.hub);
  return raw === "" ? NO_HUB : JSON.parse(raw);
};

class VibestFeed {
  host;
  delivered;
  state;
  written = NOTHING_PUBLISHED;
  hub;
  hubWritten = "";
  run = 0;
  order = null;
  constructor(host, delivered) {
    this.host = host;
    this.delivered = delivered;
    this.state = sharedWatched(host);
    this.hub = sharedHub(host);
  }
  start(cx) {
    this.run += 1;
    this.state = sharedWatched(this.host);
    this.written = NOTHING_PUBLISHED;
    this.hub = sharedHub(this.host);
    this.hubWritten = "";
    this.set(cx, this.state, this.run);
    this.follow(cx, this.run);
  }
  stop() {
    this.run += 1;
  }
  follow(cx, run) {
    if (run !== this.run)
      return;
    cx.spawn(async (task) => {
      await this.watch(task, run).catch(() => this.set(task, { ...this.state, note: NOT_CONNECTED }, run));
      task.timer.after(RETRY_MS, (again) => this.follow(again, run));
    });
  }
  set(cx, state, run, hub = this.hub) {
    if (run !== this.run)
      return;
    const next = published(state);
    const hubText = JSON.stringify(hub);
    const first = firstDelivery(this.state, state);
    if (next.view !== this.written.view)
      this.host.write(STATE, next.view);
    if (next.harnesses !== this.written.harnesses)
      this.host.write(HARNESSES, next.harnesses);
    if (next.kinds !== this.written.kinds)
      this.host.write(VIEW.machineKinds.key, next.kinds);
    if (next.issues !== this.written.issues)
      this.host.write(ISSUES, next.issues);
    if (next.replies !== this.written.replies)
      this.host.write(REPLIES, next.replies);
    if (hubText !== this.hubWritten)
      this.host.write(CACHE.hub, hubText);
    this.state = state;
    this.written = next;
    this.hub = hub;
    this.hubWritten = hubText;
    if (first)
      this.delivered();
    cx.notify();
  }
  read(cx, run, order, read) {
    if (run !== this.run || order !== this.order || !order.current(read))
      return;
    cx.spawn(async (task) => {
      const id = read.environmentId;
      const local = id === this.state.localEnvironmentId;
      const peer = this.state.environments.find((e) => e.environmentId === id);
      const lists = await Promise.all([
        this.host.lists(id, local),
        !local && (!peer?.here || peer.status !== "connected") ? this.host.inventory() : undefined
      ]).then(([rows, inventory]) => ({ ...rows, peer: inventory?.data.find((e) => e.environmentId === id) }), () => null);
      if (run !== this.run || order !== this.order || !order.current(read))
        return;
      if (lists === null) {
        task.timer.after(RETRY_MS, (again) => this.read(again, run, order, read));
        return;
      }
      const held = order.settle(read);
      if (held !== null)
        this.set(task, listsRead(this.state, read, lists, held, Date.now()), run, held.reduce(hubEvent, hubListed(this.hub, id, lists)));
    });
  }
  async watch(cx, run) {
    const d = await this.host.server();
    if (!d)
      return this.set(cx, { ...this.state, note: NOT_CONNECTED }, run);
    const { path, init } = requestFor(auth(d), "event.subscribe");
    const socket = await httpClient(() => this.host.connect(d.port)).open(path, {
      ...init,
      headers: { ...init.headers, accept: "text/event-stream" }
    });
    const sse = new SseResponse;
    const order = new ListOrder;
    this.order = order;
    let initialized = false;
    try {
      for (;; ) {
        const bytes = await socket.read();
        if (run !== this.run)
          return;
        if (bytes === null) {
          const note = sse.status === 200 ? RECONNECTING : refusalNote(sse.refusalTag());
          return this.set(cx, { ...this.state, note }, run);
        }
        const frames = sse.push(bytes);
        if (!initialized && sse.status === 200) {
          const inventory = await this.host.inventory();
          if (run !== this.run)
            return;
          this.set(cx, withInventory(this.state, inventory), run, hubInventory(this.hub, inventory));
          initialized = true;
        }
        const now = Date.now();
        let state = this.state;
        let hub = this.hub;
        for (const frame of frames) {
          if (frame.error)
            return this.set(cx, { ...state, note: RECONNECTING }, run);
          for (const item of frame.result ?? []) {
            const { apply, read } = order.arrive(item);
            state = apply.reduce((next, event) => applyEvent(next, event, now), state);
            hub = apply.reduce(hubEvent, hub);
            if (read !== null)
              this.read(cx, run, order, read);
          }
        }
        if (state !== this.state || hub !== this.hub)
          this.set(cx, state, run, hub);
      }
    } finally {
      if (this.order === order)
        this.order = null;
      socket.close();
    }
  }
}

// apps/vibest-herdr-app-layout/src/shared/watch-lease.ts
var LEASE_MS = 5000;
var STALE_MS = 2.5 * LEASE_MS;
var parseLease = (raw) => {
  if (raw === "")
    return null;
  const lease = JSON.parse(raw);
  return lease.owner !== undefined && lease.at !== undefined ? { owner: lease.owner, at: lease.at } : null;
};
var leaseHeld = (lease, now) => lease !== null && now - lease.at <= STALE_MS;
var leaseStep = (lease, self, owning, now) => {
  if (lease !== null && lease.owner === self)
    return "keep";
  if (!leaseHeld(lease, now))
    return "take";
  return owning ? "yield" : "wait";
};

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
var everyPage = async (page, cursor) => {
  const current = await page(cursor);
  const rest = current?.cursor.next === undefined ? [] : await everyPage(page, current.cursor.next);
  return [...current?.data ?? [], ...rest];
};
var LIMIT = "500";
var lists = async (environmentId, local) => {
  const [projects, sessions, statuses, harnesses, ping, attention, automations] = await Promise.all([
    everyPage((cursor) => call("project.list", { query: { limit: LIMIT, cursor }, environmentId })),
    everyPage((cursor) => call("session.list", { query: { allProjects: "true", limit: LIMIT, cursor }, environmentId })),
    call("session.status", { environmentId }),
    call("harness.list", { environmentId }),
    local ? call("server.ping") : undefined,
    everyPage((cursor) => call("attention.list", { query: { limit: LIMIT, cursor }, environmentId })),
    everyPage((cursor) => call("automation.list", { query: { limit: LIMIT, cursor }, environmentId }))
  ]);
  return {
    projects,
    sessions,
    statuses: Object.values(statuses ?? {}),
    harnesses: harnesses?.data ?? [],
    ...ping !== undefined && { localKind: ping?.kind ?? null },
    attention,
    automations
  };
};
var LEASE = SIGNAL.watchLease;
var sessionTerminals = () => new Map(terminals().flatMap((t) => t.labels?.["vibest.session"] ? [[t.labels["vibest.session"], t.address]] : []));
var host = {
  server,
  connect: (port) => net.connect("127.0.0.1", port),
  read: (key) => String(shared4(key) ?? ""),
  write: setShared4,
  inventory: async () => {
    const inventory = await call("environment.list");
    if (!inventory?.environmentId)
      throw new Error("Missing serving environment ID");
    return inventory;
  },
  lists
};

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
    const raw = String(shared4(STATE) ?? "");
    if (raw !== this.raw) {
      this.raw = raw;
      this.value = viewOf(raw, CONNECTING);
    }
    return placed(this.value, sessionTerminals());
  }
  get harnesses() {
    const raw = String(shared4(HARNESSES) ?? "");
    if (raw !== this.listsRaw) {
      this.listsRaw = raw;
      this.lists = harnessListsOf(raw);
    }
    return this.lists;
  }
  get issues() {
    const raw = String(shared4(ISSUES) ?? "");
    if (raw !== this.issuesRaw) {
      this.issuesRaw = raw;
      this.issueList = issuesOf(raw);
    }
    return this.issueList;
  }
  get replies() {
    const raw = String(shared4(REPLIES) ?? "");
    if (raw !== this.repliesRaw) {
      this.repliesRaw = raw;
      this.replyList = repliesOf(raw);
    }
    return this.replyList;
  }
  get lease() {
    return parseLease(String(shared4(LEASE) ?? ""));
  }
}

class WatchOwner {
  id = `${Date.now()}-${Math.random()}`;
  feed = new VibestFeed(host, () => this.renew());
  seen = new SharedVibestState;
  owning = false;
  get state() {
    return watchState(this.owning ? placed(this.feed.state, sessionTerminals()) : this.seen.state);
  }
  get pendingEnvironments() {
    return this.owning ? pendingEnvironments(this.feed.state, this.feed.state.harnesses) : pendingEnvironments(this.seen.state, this.seen.harnesses);
  }
  start(cx) {
    this.step(cx);
    cx.timer.every(LEASE_MS, (tick) => this.step(tick));
  }
  release() {
    if (!this.owning)
      return;
    this.owning = false;
    this.feed.stop();
    setShared4(LEASE, "");
  }
  renew() {
    if (this.owning)
      setShared4(LEASE, JSON.stringify({ owner: this.id, at: Date.now() }));
  }
  step(cx) {
    const now = Date.now();
    const step = leaseStep(parseLease(String(shared4(LEASE) ?? "")), this.id, this.owning, now);
    if (step === "yield") {
      this.owning = false;
      this.feed.stop();
    }
    if (step === "take" || step === "keep")
      setShared4(LEASE, JSON.stringify({ owner: this.id, at: now }));
    if (step === "take" && !this.owning) {
      this.owning = true;
      this.feed.start(cx);
    }
  }
}

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
var startRequest = () => {
  const value = shared5(SIGNAL.starting);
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
  const groups = projectGroups(state);
  const first = groups[0];
  const chosen = selected(groups) ?? (first ? { group: first, top: mainSession(first.tops) } : null);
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

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import { hc, notify, panes as panes2, run as run2, setShared as setShared7, shared as shared8, spaces as spaces2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var tabItem = (id, name, selected) => Tab.new(id).accessibility_label(name).selected(selected).justify_start().line_height(GPUI_LINE_HEIGHT);

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared as setShared6, shared as shared7 } from "herdr";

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
var isRecentClose = (closedAt, now, windowMs = 150) => closedAt > 0 && now >= closedAt && now - closedAt <= windowMs;

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared7(FOCUS_KEY) ?? ""));
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared6(FOCUS_KEY, "");
};
var markPanelClosedNow = () => {
  setShared6(CLOSED_AT_KEY, String(Date.now()));
};
var recentlyClosedPanel = (windowMs = 150) => {
  const raw = Number(shared7(CLOSED_AT_KEY) ?? 0);
  return Number.isFinite(raw) && isRecentClose(raw, Date.now(), windowMs);
};

// apps/vibest-herdr-app-layout/src/shared/project-page.ts
var closeStartPage = (groups, start, actions) => {
  const group = groups.find((g) => g.key === start?.key);
  if (!group)
    return;
  if (group.tops.length > 0)
    return actions.restore(group);
  actions.setStart(null);
  actions.overview(group);
};

class ProjectPage {
  originTab;
  sync(tab, start, homeKey) {
    if (start)
      this.originTab = start.originTab;
    else if (homeKey === null || this.originTab === undefined)
      this.originTab = tab;
    if (this.originTab !== tab)
      return null;
    if (start)
      return { key: start.key, start, child: "start" };
    if (homeKey !== null)
      return { key: homeKey, start: null, child: PROJECT_HOME };
    return null;
  }
}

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
var TAB_PREFIX = "vibest-";
var local = (id) => id.slice(id.indexOf("/") + 1);
var projectSpace = (projectId) => `${TAB_PREFIX}${projectId}`;
var isProjectSpace = (id) => local(id).startsWith(TAB_PREFIX);
var isProjectTab = (tab) => local(tab ?? "").startsWith(TAB_PREFIX);
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;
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
var BODY = 14;

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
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
  clearPanelFocus();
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
var syncProjectPage = (page, allSpaces) => {
  const tab = activeTab(allSpaces);
  let start = startRequest();
  if (start && tab !== start.originTab && !allSpaces.some((s) => s.tabs.some((t) => t.id === start?.originTab))) {
    start = { ...start, originTab: tab };
    setStart(start);
  }
  const target = page.sync(tab, start, projectHomeKey());
  if (start && !target)
    showTabs();
  return target;
};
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
var viewMode = () => {
  if (hubPage() !== null)
    return "hub";
  if (projectPageKey() !== null)
    return "project";
  const active = spaces2().find((s) => s.active);
  return active !== undefined && isProjectSpace(active.id) ? "project" : "space";
};
var followView = () => {
  const child = VIEW_CHILD.get(viewMode());
  if (findNode(liveLayout(), WORKSPACE)?.active === child)
    return false;
  run2("layout.select", { stack: WORKSPACE, child });
  return true;
};
var followMain = (child) => {
  if (findNode(liveLayout(), MAIN)?.active !== child)
    run2("layout.select", { stack: MAIN, child });
};
var setStart = (request) => setShared7(START, request ? JSON.stringify(request) : null);
var showStart = (request) => {
  leaveHub();
  setStart(request);
  run2("layout.select", { stack: MAIN, child: request ? "start" : "terminals" });
};
var showTabs = () => {
  clearPanelFocus();
  showStart(null);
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
  if (window2()?.platform === "macos") {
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
      openOverlay2({
        mod: "confirm",
        kind: "dialog",
        width: 420,
        height: 185,
        props: {
          title: `Stop ${title}?`,
          detail: `${agents.length === 1 ? "1 agent it started is" : `${agents.length} agents it started are`} still running: ${agents.map((s) => s.session.title || s.session.sessionId).join(", ")}. They stop too; a message resumes any of them.`,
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

// apps/vibest-herdr-app-layout/src/shared/sidebar-toggle.ts
import { run as run4 } from "herdr";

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
var HIT_BOX = 24;
var CHROME_ICON = 16;
var INLINE_ICON = 14;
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

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/topbar-state.ts
var projectAfterLastTab = (shown, groups, spaces) => {
  if (shown === null)
    return null;
  const space = spaces.find((s) => s.id === shown.spaceId);
  if (space && !space.active)
    return null;
  const group = groups.find((g) => g.key === shown.projectKey);
  if (!group || group.tops.some((s) => !sameSession(s.session, shown.session)))
    return null;
  return group.tops.length === 0 || !space ? group : null;
};
var activeTopbarTab = (tabs) => {
  const index = tabs.findIndex((tab) => tab.kind === "start" || tab.active);
  return index >= 0 ? { index, key: tabs[index]?.key ?? null } : { index: -1, key: null };
};
var topbarState = (input) => {
  const root = input.layout ?? undefined;
  const panel = findNode(root, RIGHT_PANEL);
  const shownPanel = panelMode(root) === "chat" ? "chat" : panel && !panel.hidden ? findNode(panel, RIGHT_STACK)?.active ?? null : null;
  const sidebarHidden = Boolean(findNode(root, "sidebar")?.hidden);
  if (input.activeProjectKey !== null) {
    const projectKey = input.activeProjectKey;
    const list = projectTabList(input.projectTabs, projectKey);
    const liveByKey = new Map(input.sessions.map((s) => [sessionTabKey(s.session), s]));
    const tabs = [];
    for (const entry of list.entries) {
      const key = entryTabKey(entry);
      const active = input.start === null && list.activeKey === key;
      const live = liveByKey.get(key);
      if (live ? live.parent !== null : !entry.topLevel)
        continue;
      tabs.push({
        kind: "session",
        key,
        projectKey,
        environmentId: entry.environmentId,
        label: environmentPlace(input.state, entry.environmentId).label,
        sessionId: entry.sessionId,
        title: live?.session.title || entry.title || entry.sessionId,
        harness: live ? harnessVisual(live.session.harness, []) : null,
        status: live?.status ?? "idle",
        active,
        closable: isClosableEntry(entry),
        entry
      });
    }
    if (input.start !== null) {
      tabs.push({
        kind: "start",
        key: "start",
        projectKey: input.start.key,
        title: "New session"
      });
    }
    return {
      activeProjectKey: projectKey,
      tabs: withControlNames(tabs, (tab) => tab.kind === "session" ? harnessTitle(sessionName(tab, tab.label), tab.harness) : tab.title),
      canAdd: input.hasActiveGroup,
      shownPanel,
      sidebarHidden
    };
  }
  return { activeProjectKey: null, tabs: [], canAdd: false, shownPanel, sidebarHidden };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/view.ts
import { h_flex as h_flex3, Tabs } from "gpui-base";
import { div as div3, svg as svg3 } from "gpui-kit";
import { run as run5 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex2 } from "gpui-base";
import { div as div2, image as image2 } from "gpui-kit";
var BADGE = 10;
var badged = (size, body, badge, ring, name) => div2().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div2().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/view.ts
var CLOSE_BOX = 18;
var CLOSE_ICON = 12;
var TAB_WIDTH = 152;
var DOT = 8;
var HARNESS_TILE = 18;
var DRAG_MIN_W = 24;
var panelButton = (t, on) => iconButton(t, "panel-right", "panel-right", on ? "Hide panel" : "Show panel", () => run5(on ? "layout.hide" : "layout.show", { id: RIGHT_PANEL }), {
  on
});
var statusColor = (t, status) => status !== null && isAgentStatus(status) && SHOWS_MARK[status] ? t[STATUS_TONE[status]] : null;
var closeButton = (t, tab, onClose) => button(`ws-tab-x-${tab.key}`, "Close tab", tab.controlName).size(CLOSE_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS_SMALL).text_color(t.dim).hover((s) => s.bg(`${t.foreground}14`).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  onClose(cx);
}).child(svg3(icon("x")).size(CLOSE_ICON));
var trailingSlot = (t, tab, active, hovered, closable, machine, ui) => {
  if (closable && hovered)
    return closeButton(t, tab, (cx) => ui.close(tab, cx));
  if (machine !== null)
    return div3().size(CLOSE_BOX).flex_none().flex().items_center().justify_center().text_color(active ? t.muted : t.dim).child(svg3(machine).size(INLINE_ICON));
  if (closable && active)
    return closeButton(t, tab, (cx) => ui.close(tab, cx));
  return div3().size(CLOSE_BOX).flex_none();
};
var tabElement = (t, tab, ui) => {
  const active = tab.kind === "start" || tab.active;
  const hovered = ui.hovered === tab.key;
  const closable = tab.kind === "session" ? tab.closable : true;
  const badge = tab.kind === "start" ? null : statusColor(t, tab.status);
  const harness = tab.kind === "session" ? tab.harness : null;
  const tabIcon = tab.kind === "session" && tab.label !== null ? machineIcon(tab.environmentId) : null;
  return tabItem(`ws-tab-${tab.key}`, tab.controlName, active).w(TAB_WIDTH).flex_none().h(TAB_HEIGHT).pl(8).pr(4).gap(6).items_center().map((el) => cardTab(t, el, active)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_mouse_down("right", (_e, cx) => {
    cx.stop_propagation();
    ui.menu(tab, cx);
  }).on_click((_e, cx) => ui.select(tab, cx)).on_hover(ui.hover(tab.key)).when(harness !== null, (el) => el.child(badged(HARNESS_TILE, toolTile(harness.icon, HARNESS_TILE), badge, active ? t.selected : t.background))).when(harness === null && badge !== null, (el) => el.child(div3().size(DOT).flex_none().rounded_full().bg(badge))).child(div3().flex_1().min_w(0).truncate().child(tab.title)).child(trailingSlot(t, tab, active, hovered, closable, tabIcon, ui)).map((el) => h_flex3().id(`ws-tab-wrap-${tab.key}`).flex_none().tooltip(tab.controlName).child(el));
};
var topbarView = (t, state, win, ui) => h_flex3().size_full().min_w(0).pl(win.inset > 0 ? win.inset : EDGE).pr(EDGE).pt(win.pad).gap(4).items_center().bg(t.background).text_size(BODY).when(state.sidebarHidden, (el) => el.child(showSidebarButton(t, "toggle-sidebar"))).when(state.tabs.length > 0, (el) => el.child(h_flex3().id("project-tabs").flex_initial().min_w(0).h(TAB_HEIGHT).gap(4).items_center().overflow_x_scroll().track_scroll(ui.scroll).on_size_change((_size, cx) => ui.reveal(cx)).children(state.tabs.map((tab) => tabElement(t, tab, ui))).map((el) => Tabs.new("project-tab-list").h_flex().flex_initial().min_w(0).child(el)))).when(state.canAdd, (el) => el.child(iconButton(t, "topbar-new-tab", "plus", "New session", (cx) => ui.add(cx)))).child(div3().flex_1().min_w(DRAG_MIN_W).h_full()).child(h_flex3().flex_none().gap(4).items_center().when(state.shownPanel === null, (el) => el.child(panelButton(t, false))).when(win.buttons, (el) => el.child(iconButton(t, "minimize", "minus", "Minimize window", () => run5("window.minimize"))).child(iconButton(t, "maximize", "square", "Maximize window", () => run5("window.maximize"))).child(iconButton(t, "close-window", "x", "Close window", () => run5("window.close")))));

// apps/vibest-herdr-app-layout/src/mods/vibest-topbar/index.ts
var activeProject = (pageKey, synced, groups) => {
  const focusedTab = activeFocus()?.tab;
  const tabFallbackProject = findProjectForSession(synced.tabs, tabSessionRef(focusedTab ?? "", groups));
  const key = pageKey ?? synced.focused?.group.key ?? tabFallbackProject;
  return { key, group: key ? groups.find((g) => g.key === key) ?? null : null };
};

class Topbar extends View {
  hovered = null;
  scroll;
  selectedKey = null;
  shown = null;
  page;
  selectedIndex = -1;
  feed;
  cx;
  init(_props, cx) {
    this.hovered = null;
    this.scroll = ScrollHandle.new();
    this.selectedKey = null;
    this.shown = null;
    this.page = new ProjectPage;
    this.selectedIndex = -1;
    this.feed = new WatchOwner;
    this.cx = cx;
    if (checking2())
      return;
    this.feed.start(cx);
    cx.spawn(async (task) => {
      for (;; )
        this.command(await nextCommand(), task);
    });
  }
  command(name, cx) {
    const state = this.feed.state;
    const groups = projectGroups(state);
    if (name === "new" || name === "new-menu")
      return this.openNewMenu(true);
    if (name === "recent")
      return switchRecentTab(groups, state.sessions, cx);
    if (name === "close-tab")
      return closeActiveTab(groups, state.sessions, cx);
    if (name.startsWith("tab:")) {
      const index = Number(name.slice("tab:".length));
      if (Number.isInteger(index))
        selectTabIndex(index, groups, state.sessions, cx);
    }
  }
  openNewMenu(fromKeyboard) {
    const tree = liveLayout();
    const sidebarHidden = Boolean(findNode(tree ?? undefined, "sidebar")?.hidden);
    const at = fromKeyboard ? { x: sidebarHidden ? 16 : 264, y: 44 } : "pointer";
    if (viewMode() === "space")
      return openSpaceNewMenu(at);
    const allSpaces = spaces4();
    const page = syncProjectPage(this.page, allSpaces);
    const live = this.feed.state;
    const groups = projectGroups(live);
    const allPanes = panes3();
    const synced = syncProjectTabs({
      groups,
      sessions: live.sessions,
      pendingEnvironments: this.feed.pendingEnvironments,
      panes: allPanes,
      pageActive: page !== null
    });
    const activeGroup = activeProject(page?.key ?? null, synced, groups).group;
    if (activeGroup !== null) {
      const defaultEnvironmentId = page?.start?.environmentId ?? lastActiveProjectTab(synced.tabs, activeGroup.key)?.environmentId;
      openProjectNewMenu(activeGroup, defaultEnvironmentId, at);
    }
  }
  hover(key) {
    return (on, cx) => {
      if (on)
        this.hovered = key;
      else if (this.hovered === key)
        this.hovered = null;
      cx.notify();
    };
  }
  close() {
    this.feed.release();
  }
  render() {
    const tree = liveLayout();
    const allSpaces = spaces4();
    let page = checking2() ? null : syncProjectPage(this.page, allSpaces);
    const allPanes = panes3();
    const live = this.feed.state;
    const groups = projectGroups(live);
    if (!checking2() && page === null && live.note === "") {
      const emptied = projectAfterLastTab(this.shown, groups, allSpaces);
      if (emptied) {
        newTop(emptied, emptied.tops.length > 0);
        page = syncProjectPage(this.page, allSpaces);
      }
    }
    const synced = checking2() ? { tabs: readProjectTabs(), focused: null } : syncProjectTabs({
      groups,
      sessions: live.sessions,
      pendingEnvironments: this.feed.pendingEnvironments,
      panes: allPanes,
      pageActive: page !== null
    });
    if (!checking2()) {
      if (!followView())
        followMain(page?.child ?? "terminals");
      processContextAction(groups, live.sessions, this.cx);
      followPendingLaunch(groups, this.cx);
    }
    const { key: activeProjectKey, group: activeGroup } = activeProject(page?.key ?? null, synced, groups);
    const spaceId = allSpaces.find((s) => s.active)?.id;
    if (page || !spaceId || !isProjectSpace(spaceId))
      this.shown = null;
    else if (synced.focused)
      this.shown = { projectKey: synced.focused.group.key, session: synced.focused.session.session, spaceId };
    else if (this.shown?.spaceId !== spaceId)
      this.shown = null;
    const state = topbarState({
      layout: tree,
      state: live,
      projectTabs: synced.tabs,
      activeProjectKey,
      hasActiveGroup: activeGroup !== null,
      sessions: live.sessions,
      start: page?.start ?? null
    });
    const active = activeTopbarTab(state.tabs);
    if (active.key !== this.selectedKey || active.index !== this.selectedIndex) {
      this.selectedKey = active.key;
      this.selectedIndex = active.index;
      if (active.index >= 0)
        this.scroll.scroll_to_item(active.index);
    }
    const ui = {
      hovered: this.hovered,
      scroll: this.scroll,
      reveal: (cx) => {
        if (this.selectedIndex >= 0) {
          this.scroll.scroll_to_item(this.selectedIndex);
          cx.notify();
        }
      },
      hover: (key) => this.hover(key),
      select: (tab, cx) => {
        if (tab.kind === "start" || focusProjectTab(tab.projectKey, tab.entry, groups, live.sessions, cx))
          return;
        const shown = live.sessions.find((s) => sameSession(s.session, tab.entry));
        const note = shown ? hiddenTerminalNote(live, shown.session) : null;
        if (note)
          notify3({ title: note, level: "warning" });
      },
      close: (tab, cx) => {
        if (tab.kind === "start")
          return closeStartTab(groups, cx);
        closeCurrentProjectTab(tab.projectKey, tab.key, groups, live.sessions, cx);
      },
      menu: (tab) => openTopbarTabContextMenu(tab, tab.controlName),
      add: () => this.openNewMenu(false)
    };
    return topbarView(themeColors(), state, {
      inset: barInset(state.sidebarHidden),
      buttons: Boolean(window3()?.buttons),
      pad: BAR_PAD
    }, ui);
  }
}
export {
  Topbar as default
};
