// packages/schema/src/project-folder.ts
var ProjectFolder = {
  projects: "projects",
  notes: "notes.md",
  preferences: "preferences.md",
  memory: "memory",
  memoryIndex: "MEMORY.md",
  artifacts: "artifacts",
  sessions: "sessions",
  codemode: "codemode"
};
var projectNotesPath = (directory) => `${directory.endsWith("/") ? directory.slice(0, -1) : directory}/${ProjectFolder.notes}`;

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
var sharesName = (environments, { environmentId, name }) => environments.some((each) => each.environmentId !== environmentId && each.name === name);
var loginCommand = (environments, environment) => `vibest environment login ${sharesName(environments, environment) ? environment.environmentId : environment.name}`;
var hcMachine = (environment) => environment.here?.find((item) => item.runtime === "hc")?.as;
var environmentDown = (state, environmentId) => {
  const environment = state.environments.find((each) => each.environmentId === environmentId);
  return environment && environment.status !== "connected" ? environment.why ?? `${environment.name} is ${environment.status.replaceAll("_", " ")}` : null;
};
var isDisconnected = (state, environmentId) => environmentDown(state, environmentId) !== null;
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
var statusLabel = (status) => STATUS_LABEL[status] ?? "Idle";
var STATUS_TONE = {
  idle: "idle",
  working: "working",
  blocked: "blocked",
  done: "done",
  error: "blocked",
  unknown: "unknown"
};
var BUSY = {
  idle: false,
  working: true,
  blocked: true,
  done: false,
  error: false,
  unknown: false
};
var isBusy = (status) => BUSY[status];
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

// packages/state/src/project-status.ts
var projectStatus = (sessions, openAttention) => openAttention > 0 ? "blocked" : loudest(sessions.map(shownStatus));

// packages/state/src/project-focus.ts
var mergeIssues = (own, updates) => {
  const newer = updates.filter((update) => own.every((each) => each.issueId !== update.issueId || each.updatedAt < update.updatedAt));
  return newer.length === 0 ? own : [...own.filter((each) => !newer.some((update) => update.issueId === each.issueId)), ...newer];
};
var URGENCY = {
  idle: 0,
  working: 1,
  blocked: 2,
  done: 0,
  error: 2,
  unknown: 0
};
var urgency = (card) => URGENCY[shownStatus(card.session)];
var byUrgencyThenRecent = (a, b) => urgency(b) - urgency(a) || (b.session.session.activeAt ?? 0) - (a.session.session.activeAt ?? 0);
var projectRows = (group) => (group?.sessions ?? []).map((session) => ({ session, depth: 0 }));
var agentCards = (rows, issues) => {
  const names = new Map(rows.map((row) => [sessionKey(row.session.session), row.session.session.title]));
  const cards = rows.map(({ session }) => ({
    session,
    startedBy: session.parent === null ? null : names.get(sessionKey({ environmentId: session.session.environmentId, sessionId: session.parent })) ?? null,
    role: session.session.agent === "" || session.session.agent.toLowerCase() === session.session.title.toLowerCase() ? null : session.session.agent,
    issues: issues.filter((issue) => issue.sessions.some((ref) => sameSession(ref, session.session)))
  }));
  const active = cards.filter((card) => isBusy(shownStatus(card.session)));
  const finished = cards.filter((card) => !active.includes(card));
  return { active: active.sort(byUrgencyThenRecent), finished: finished.sort(byUrgencyThenRecent) };
};
var issueRef = (card) => card.issues.map((issue) => `I-${issue.number}`).join(" ");
var waitsForYou = (status) => status === "blocked" || status === "error";
var headlineOf = (status, needsYou, toReview, working) => {
  if (waitsForYou(status))
    return `${needsYou} waiting for you`;
  if (toReview > 0)
    return `Nothing is waiting for you. ${toReview} to review`;
  return working > 0 ? `Nothing needs you. ${working} working` : "Nothing needs you";
};
var agentItem = (card, title) => ({
  id: sessionKey(card.session.session),
  kind: "session",
  title,
  detail: issueRef(card),
  session: card.session
});
var stuckItem = (card) => {
  const { title } = card.session.session;
  const reason = shownStatus(card.session) === "error" ? failureOf(card.session.session) : null;
  if (reason === null)
    return agentItem(card, `${title} is waiting for you`);
  const item = agentItem(card, `${title} stopped with an error`);
  return { ...item, detail: [reason, item.detail].filter((part) => part !== "").join(" · ") };
};
var focusOfStatus = {
  idle: null,
  working: "working",
  blocked: "stuck",
  done: null,
  error: "stuck",
  unknown: null
};
var focusOf = (cards, issues, attention) => {
  const all = [...cards.active, ...cards.finished];
  const open = attention.filter((ask) => ask.resolvedAt === null);
  const status = projectStatus(all.map((card) => card.session), open.length);
  const asks = (card, ask) => ask.sessionId !== null && sameSession({ environmentId: ask.environmentId, sessionId: ask.sessionId }, card.session.session);
  const quiet = (card, kind) => focusOfStatus[shownStatus(card.session)] === kind && !open.some((ask) => asks(card, ask));
  const asked = open.map((ask) => {
    const session = all.find((card) => asks(card, ask))?.session ?? null;
    return { kind: "attention", id: ask.attentionId, title: ask.summary, detail: session?.session.title ?? "", session };
  });
  const stuck = all.flatMap((card) => quiet(card, "stuck") ? [stuckItem(card)] : []);
  const inReview = issues.flatMap((issue) => issue.status === "in_review" ? [
    {
      id: issue.issueId,
      title: `I-${issue.number} ${issue.title}`,
      detail: "In review",
      kind: "issue",
      session: all.find((card) => card.issues.includes(issue))?.session ?? null
    }
  ] : []);
  const working = all.flatMap((card) => quiet(card, "working") ? [agentItem(card, card.session.session.title)] : []);
  const needsYou = [...asked, ...stuck];
  const toReview = inReview;
  return {
    status,
    needsYou,
    toReview,
    working,
    headline: headlineOf(status, needsYou.length, toReview.length, working.length)
  };
};
var ISSUE_ORDER = [
  "in_review",
  "blocked",
  "in_progress",
  "todo",
  "backlog",
  "done",
  "canceled"
];
var ISSUE_LABELS = {
  backlog: "Backlog",
  todo: "Todo",
  in_progress: "In progress",
  in_review: "In review",
  blocked: "Blocked",
  done: "Done",
  canceled: "Canceled"
};
var issueLabel = (status) => ISSUE_LABELS[status];
var isClosedIssue = (status) => status === "done" || status === "canceled";
var openIssueCount = (issues) => issues.filter((issue) => !isClosedIssue(issue.status)).length;
var firstBranch = (branch) => {
  const [first = "", ...rest] = branch.split(",").map((b) => b.trim());
  return rest.length > 0 ? `${first} +${rest.length}` : first;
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
var pendingEnvironments = (state, lists) => {
  if (state.note !== "" || state.localEnvironmentId === null)
    return null;
  const pending = new Set([state.localEnvironmentId, ...state.environments.map((e) => e.environmentId)]);
  for (const list of lists)
    pending.delete(list.environmentId);
  return pending;
};
var placed = (state, live) => ({
  ...state,
  sessions: state.sessions.map((s) => runningInHc(s) ? { ...s, address: live.get(s.session.sessionId) ?? null } : s)
});
var viewOf = (raw, note) => raw === "" ? emptyState(note) : JSON.parse(raw);
var harnessListsOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var issuesOf = (raw) => raw === "" ? [] : JSON.parse(raw);
var repliesOf = (raw) => raw === "" ? [] : JSON.parse(raw);

// packages/state/src/panel-data.ts
var loadedBundle = (bundle, snap, now) => ({
  ...bundle,
  loading: false,
  issues: snap.issues,
  info: snap.info,
  notes: snap.notes,
  loadFailed: false,
  loadedAt: now
});
var withIssueUpdates = (bundle, updates) => {
  const issues = mergeIssues(bundle.issues, updates);
  return issues === bundle.issues ? bundle : { ...bundle, issues };
};
var withFeedIssues = (bundle, projectId, updates) => bundle === null || projectId === undefined ? bundle : withIssueUpdates(bundle, updates.filter((issue) => issue.projectId === projectId && issue.environmentId === bundle.environmentId));
var steadyAgents = (rows, issues) => {
  const { active, finished } = agentCards(rows, issues);
  return [...active, ...finished].sort(({ session: { session: a } }, { session: { session: b } }) => b.createdAt - a.createdAt || a.sessionId.localeCompare(b.sessionId));
};
var artifactFile = (folder, rel, machine, label) => ({
  project: { directory: folder.directory, label },
  path: `${folder.artifacts}/${rel}`,
  on: machine
});
var failedBundle = (bundle) => ({
  ...bundle,
  loading: false,
  loadFailed: true
});
var mayRead = (state, lists, member) => {
  const { environmentId } = member;
  const pending = pendingEnvironments(state, lists);
  const unreachable = state.environments.some((e) => e.environmentId === environmentId && e.status !== "connected" && e.status !== "connecting");
  return pending !== null && (unreachable || !pending.has(environmentId)) && state.projects.some((p) => p.project.projectId === member.project.project.projectId && p.environmentId === environmentId);
};
var NO_PROJECT = "No vibest project selected.";
var LOADING = "Loading…";
var ISSUES_NOT_LOADED = "Couldn't load issues";
var overviewUnknown = (member, bundle) => {
  if (member === null)
    return NO_PROJECT;
  return bundle === null || bundle.loadedAt === 0 && !bundle.loadFailed ? LOADING : "";
};
var issueTone = (status) => `issue_${status}`;
var isHttpUrl = (ref) => /^https?:\/\//i.test(ref.trim());
var artifactRelPath = (ref) => {
  const trimmed = ref.trim();
  if (trimmed === "" || isHttpUrl(trimmed))
    return null;
  const normalized = trimmed.replace(/^\.\//, "");
  const artifacts = `${ProjectFolder.artifacts}/`;
  if (!normalized.startsWith(artifacts))
    return null;
  const rel = normalized.slice(artifacts.length);
  return rel === "" ? null : rel;
};
var focusCardTarget = (item) => item.session?.address ? item.session : item.kind === "issue" ? "issues" : null;
var environmentNote = (environments, m) => m.status === "needs_login" ? `${m.name} needs a login: run ${loginCommand(environments, m)}` : [m.name, m.status.replaceAll("_", " "), m.why ?? ""].filter((part) => part !== "").join(" · ");
var projectOfflineEnvironments = (group, environments) => {
  if (!group)
    return [];
  return environments.filter((m) => m.status !== "connected" && group.members.some((member) => member.environmentId === m.environmentId));
};

// packages/state/src/panel-file.ts
var sameFile = (a, b) => a !== null && b !== null && a.path === b.path && a.on === b.on;
var fileName = (path) => path.split("/").pop() || path;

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
var MAX_DEPTH = 3;
var agentTree = (sessions, parent, depth = 0) => sessions.filter((s) => s.session.environmentId === parent.environmentId && s.parent === parent.sessionId).flatMap((s) => [{ session: s, depth: Math.min(depth, MAX_DEPTH) }, ...agentTree(sessions, s.session, depth + 1)]);
var groupAgents = (group, top) => top ? agentTree(group.sessions, top.session) : [];

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/index.ts
import { View } from "gpui-kit";
import { checking as checking2, nextCommand, panes as panes3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared, shared } from "herdr";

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
var updatePanelFocus = (current, mod, focused) => {
  const prev = current[mod] === true;
  if (prev === focused)
    return { next: current, changed: false };
  const next = {};
  for (const [key, value] of Object.entries(current)) {
    if (key !== mod && value === true)
      next[key] = true;
  }
  if (focused)
    next[mod] = true;
  return { next, changed: true };
};
var keepsPanelFocus = (mode) => panelVisibility(mode)[RIGHT_PANEL];
var anyPanelFocused = (map) => Object.values(map).some(Boolean);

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

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared(FOCUS_KEY) ?? ""));
var setPanelFocus = (mod, focused) => {
  const current = readFocusMap();
  const { next, changed } = updatePanelFocus(current, mod, focused);
  if (!changed)
    return;
  setShared(FOCUS_KEY, anyPanelFocused(next) ? JSON.stringify(next) : "");
};
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared(FOCUS_KEY, "");
};
var markPanelClosedNow = () => {
  setShared(CLOSED_AT_KEY, String(Date.now()));
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared5, shared as shared6, window as window3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window as window2 } from "herdr";
var liveLayout = () => {
  const raw = layout();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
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

// apps/vibest-herdr-app-layout/src/shared/vibest-source.ts
import net from "net";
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
var everyPage = async (page, cursor) => {
  const current = await page(cursor);
  const rest = current?.cursor.next === undefined ? [] : await everyPage(page, current.cursor.next);
  return [...current?.data ?? [], ...rest];
};
var updateIssue = async ({ issueId, projectId }, environmentId, payload) => {
  await call("issue.update", { params: { issueId }, projectId, environmentId, payload });
};
var linkedSession = async ({ sessionId, environmentId }) => (await call("session.get", { params: { sessionId }, environmentId }))?.session;
var projectIssues = (projectId, environmentId) => everyPage((cursor) => call("issue.list", { query: { limit: "500", cursor }, projectId, environmentId }));
var projectSnapshot = async (projectId, environmentId, machine) => {
  const [issues, info] = await Promise.all([
    projectIssues(projectId, environmentId),
    call("project.current", { projectId, environmentId })
  ]);
  const notes = info === null || machine === undefined ? null : await readTextFile(projectNotesPath(info.directory), { on: machine });
  return { issues, info, notes };
};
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
    const raw = String(shared4(STATE) ?? "");
    if (raw !== this.raw) {
      this.raw = raw;
      this.value = leadingInHc(viewOf(raw, CONNECTING));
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
  const groups = projectGroups2(state);
  const chosen = selected(groups) ?? lastSelection(groups, viewState.recentProjects.get(), readProjectTabs());
  const fallback = pagePlace(() => groups)?.environmentId ?? (checking() ? null : focusedVibestSession(groups, state.sessions, panes())?.session.session.environmentId);
  const member = activeProjectMember(chosen?.group, chosen?.top ?? null, fallback);
  return { chosen, member, key: member ? memberKeyOf(member) : "", groups, sessions: state.sessions };
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
var readPanel = (key = panelProject().key) => projectPanel(viewState.panels.get(), key);
var panelShownAt = () => Number(shared6(SIGNAL.panelShownAt) ?? 0);
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch));
};
var panelOpen = (child) => {
  const root = liveLayout();
  return findNode(root, WORKSPACE)?.active === "project-view" && findNode(root, RIGHT_PANEL)?.hidden !== true && findNode(root, RIGHT_STACK)?.active === child;
};
var panelShows = (child) => Boolean(window3()?.visible) && panelOpen(child);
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
    setShared5(SIGNAL.panelShownAt, String(Date.now()));
  updatePanel(openItem(readPanel(), item, keep));
  if (panelMode(liveLayout()) === "chat")
    setPanelMode("panel");
};
var showPanelTab = (tab) => showItem(tab);
var showPanelFile = (file, keep = false) => showItem(file, keep);
var closePanelItem = (item) => updatePanel(closeItem(readPanel(), item));
var closeActivePanelTab = () => {
  const panel = findNode(liveLayout(), RIGHT_PANEL);
  if (!panel || panel.hidden)
    return false;
  closePanelItem(readPanel().active);
  return true;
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
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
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

// packages/state/src/branch.ts
var parseStatus = (porcelain) => {
  const lines = porcelain.split(`
`).filter(Boolean);
  const header = (name) => lines.find((line) => line.startsWith(`# branch.${name} `))?.slice(`# branch.${name} `.length) ?? null;
  const head = header("head");
  const [ahead = 0, behind = 0] = (header("ab") ?? "").split(" ").map((n) => Math.abs(Number(n)) || 0);
  return {
    branch: head === null || head === "(detached)" ? null : head,
    head: (header("oid") ?? "").slice(0, 7),
    upstream: header("upstream"),
    ahead,
    behind
  };
};
var changeTotals = (files) => ({
  files: files.length,
  add: files.reduce((n, f) => n + f.add, 0),
  del: files.reduce((n, f) => n + f.del, 0)
});
var shortFolder = (directory, root) => {
  const trimmed = directory.replace(/\/+$/, "");
  if (trimmed === root.replace(/\/+$/, ""))
    return trimmed.split("/").at(-1) ?? trimmed;
  return trimmed.split("/").slice(-2).join("/");
};
var changesLabel = (c) => c.files === 0 ? "No changes" : `${c.files} file${c.files === 1 ? "" : "s"} changed`;
var branchLabel = (c) => c.branch ?? `detached at ${c.head}`;
var syncLabel = (c) => {
  const arrows = [c.ahead > 0 && `↑${c.ahead}`, c.behind > 0 && `↓${c.behind}`].filter(Boolean).join(" ");
  const upstream = c.upstream !== null ? arrows || "synced" : c.branch !== null ? "no upstream" : "";
  const base = c.base === null || c.commits === 0 ? "" : `${c.commits} ahead of ${c.base}`;
  return [upstream, base].filter(Boolean).join(" · ");
};

// packages/state/src/git-refs.ts
var BASE_REFS = ["refs/remotes/origin/HEAD", "refs/remotes/origin/main", "refs/heads/main"];
var shortRef = (ref) => ref.replace(/^refs\/(heads|remotes)\//, "");
var compareBase = (forEachRef) => {
  const refs = new Map(forEachRef.split(`
`).filter(Boolean).map((line) => {
    const [name = "", target = ""] = line.split("\t");
    return [name, target];
  }));
  const base = refs.get(BASE_REFS[0]) || BASE_REFS.slice(1).find((ref) => refs.has(ref));
  return base ? shortRef(base) : null;
};

// packages/state/src/changed-files.ts
var statusOf = (letter) => letter === "A" || letter === "D" || letter === "U" ? letter : "M";
var statOf = (a, d) => ({ add: Number(a) || 0, del: Number(d) || 0, binary: a === "-" });
var newFileStat = (numstat) => {
  const [a = "", d = ""] = numstat.split("\t");
  return statOf(a, d);
};
var changedFiles = (nameStatus, numstat, untracked) => {
  const stats = new Map;
  for (const entry of numstat.split("\x00")) {
    const [a = "", d = "", ...parts] = entry.split("\t");
    if (parts.length > 0)
      stats.set(parts.join("\t"), statOf(a, d));
  }
  const fields = nameStatus.split("\x00");
  const files = [];
  for (let i = 0;i + 1 < fields.length; i += 2) {
    const path = fields[i + 1];
    const stat = stats.get(path) ?? { add: 0, del: 0, binary: false };
    files.push({ path, status: statusOf(fields[i].charAt(0)), ...stat, fresh: false });
  }
  for (const { path, stat } of untracked) {
    files.push({ path, status: "A", ...stat, fresh: true });
  }
  return files.sort((a, b) => a.path.localeCompare(b.path));
};

// apps/vibest-herdr-app-layout/src/shared/git-read.ts
import { exec } from "herdr";
var READ = ["--no-optional-locks", "-c", "core.fsmonitor=false", "-c", "diff.autoRefreshIndex=false"];
var git = async (cwd, on, args) => {
  const r = await exec("git", [...READ, ...args], { cwd, on });
  if (r.code !== 0)
    throw new Error(r.stderr);
  return r.stdout;
};
var readChanged = async (path, on, against, untracked) => {
  const [names, stats, others] = await Promise.all([
    git(path, on, ["diff", ...against, "--name-status", "-z", "--no-renames", "--"]),
    git(path, on, ["diff", ...against, "--numstat", "-z", "--no-renames", "--"]),
    untracked ? git(path, on, ["ls-files", "--others", "--exclude-standard", "-z"]) : ""
  ]);
  const fresh = await Promise.all(others.split("\x00").filter(Boolean).map(async (file) => {
    const stat = await exec("git", [...READ, "diff", "--no-index", "--numstat", "--", "/dev/null", file], {
      cwd: path,
      on
    });
    return { path: file, stat: newFileStat(stat.stdout) };
  }));
  return changedFiles(names, stats, fresh);
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/context.ts
var REFRESH_MS = 1e4;
var read = async ({ directory: cwd, on }) => {
  const [status, changed, refs] = await Promise.all([
    git(cwd, on, ["status", "--porcelain=v2", "--branch"]),
    readChanged(cwd, on, ["HEAD"], true).catch(() => []),
    git(cwd, on, ["for-each-ref", "--format=%(refname)%09%(symref)", ...BASE_REFS])
  ]);
  const base = compareBase(refs);
  const commits = base === null ? 0 : Number(await git(cwd, on, ["rev-list", "--count", `${base}..HEAD`, "--"]).catch(() => "0"));
  return { ...parseStatus(status), ...changeTotals(changed), base, commits: commits || 0 };
};

class WorkContextState {
  where = null;
  context = null;
  failed = false;
  at = 0;
  loading = false;
  follow(where, cx) {
    const moved = where?.directory !== this.where?.directory || where?.on !== this.where?.on || where?.git !== this.where?.git;
    if (moved) {
      this.where = where;
      this.context = null;
      this.failed = false;
      this.at = 0;
    }
    const shown = this.where;
    if (shown === null || !shown.git || this.loading || Date.now() - this.at < REFRESH_MS)
      return;
    this.loading = true;
    this.at = Date.now();
    cx.spawn(async (task) => {
      try {
        const context = await read(shown);
        if (this.where === shown) {
          this.context = context;
          this.failed = false;
        }
      } catch {
        if (this.where === shown)
          this.failed = true;
      }
      this.loading = false;
      task.notify();
    });
  }
}

// packages/state/src/github-pull.ts
var githubPull = (url) => {
  const match = /^https?:\/\/github\.com\/([^/]+\/[^/]+)\/pull\/(\d+)(?:[/?#]|$)/i.exec(url);
  return match ? { repository: match[1].toLowerCase(), number: match[2] } : null;
};

// packages/state/src/issues.ts
var artifactHeading = (text) => /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(text)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim() ?? "";
var issueRow = (issue, links, mark) => {
  const title = mark(issue.title);
  const chips = [];
  for (const ref of issue.artifacts) {
    const rel = artifactRelPath(ref);
    if (rel !== null) {
      chips.push({
        name: `Open artifact ${rel}`,
        label: mark(links.headings.get(rel) || rel.split("/").pop() || rel),
        target: { type: "file", rel }
      });
    } else {
      const number = githubPull(ref)?.number;
      const label = number ? "#" + number : ref;
      chips.push({
        name: `${number ? "Open pull request" : "Open link"} ${label}`,
        label: mark(label),
        target: { type: number ? "pr" : "url", url: ref }
      });
    }
  }
  const statuses = [];
  let subtitle = issue.status === "todo" ? "Not started" : "";
  for (const ref of issue.sessions) {
    const key = sessionKey(ref);
    const session = links.live.get(key) ?? null;
    const past = links.past.get(key);
    const state = session ? statusLabel(shownStatus(session)) : past?.state === "archived" ? "Archived" : "Stopped";
    if (session)
      statuses.push(shownStatus(session));
    else if (past)
      subtitle = state;
    const name = session?.session.title || past?.title;
    const note = session || !past ? undefined : past.state === "archived" ? "This session is archived." : "This session is stopped. Send it a message with vibest send to resume it.";
    const subject = name && name !== ref.sessionId ? name : "Untitled session";
    chips.push({
      name: `${note ? "Session details" : "Open session"} ${subject}`,
      label: mark(name ? state + " · " + name : "Session"),
      target: { type: "session", session },
      note
    });
  }
  if (statuses.length)
    subtitle = statusLabel(loudest(statuses));
  const target = chips.find((c) => c.target.type === "file") ?? chips.find((c) => c.target.type === "pr") ?? chips.find((c) => c.target.type === "session" && c.target.session?.address);
  return {
    issue,
    title,
    subtitle,
    chips,
    target: target?.target
  };
};
var issueFold = (status, empty, filter) => {
  const key = filter.view === "board" ? "column-" + status : status;
  const folded = empty || !filter.query.trim() && isClosedIssue(status);
  return { key, folded: folded !== filter.flipped.has(key) };
};

class IssueDetails {
  live = new Map;
  past = new Map;
  headings = new Map;
  revisions = new Map;
  pastEvents;
  requestedHeadings = new Set;
  shownAt = 0;
  active = false;
  focused = false;
  show(shownAt, active, focused) {
    if (this.shownAt !== shownAt || active && !this.active || focused && !this.focused)
      this.requestedHeadings.clear();
    this.shownAt = shownAt;
    this.active = active;
    this.focused = focused;
  }
  setSessions(state) {
    this.live = new Map(state.sessions.map((s) => [sessionKey(s.session), s]));
    if (state.pastSessionEvents === this.pastEvents)
      return;
    for (const [key, event] of Object.entries(state.pastSessionEvents ?? {})) {
      if (this.pastEvents?.[key] !== event)
        this.past.delete(key);
    }
    this.pastEvents = state.pastSessionEvents;
  }
  reads(issues, filter) {
    const sessions = new Map;
    const files = new Set;
    for (const issue of issues) {
      if (filter.statuses.size && !filter.statuses.has(issue.status))
        continue;
      if (!filter.query.trim() && issueFold(issue.status, false, filter).folded)
        continue;
      const { issueId, updatedAt } = issue;
      const seen = this.revisions.get(issueId);
      const changed = seen !== undefined && seen !== updatedAt;
      this.revisions.set(issueId, updatedAt);
      for (const ref of issue.sessions) {
        const key = sessionKey(ref);
        if (this.live.has(key) || !changed && this.past.has(key))
          continue;
        if (!this.past.has(key))
          this.past.set(key, null);
        sessions.set(key, ref);
      }
      for (const ref of issue.artifacts) {
        const rel = artifactRelPath(ref);
        if (!rel || !changed && this.requestedHeadings.has(rel))
          continue;
        this.requestedHeadings.add(rel);
        files.add(rel);
      }
    }
    return { sessions, files };
  }
}
var issueResults = (issues, links, filter) => {
  const needle = filter.query.trim().toLowerCase();
  const hits = [];
  const groups = [];
  for (const status of ISSUE_ORDER) {
    if (filter.statuses.size && !filter.statuses.has(status))
      continue;
    const inGroup = issues.filter((item) => item.status === status);
    const unsearched = issueFold(status, inGroup.length === 0, filter);
    if (!needle && inGroup.length > 0 && unsearched.folded) {
      groups.push({ status, rows: [], count: inGroup.length, ...unsearched });
      continue;
    }
    const rows = [];
    const startOfGroup = hits.length;
    for (const issue of inGroup.sort((a, b) => a.number - b.number)) {
      const before = hits.length;
      const row = issueRow(issue, links, (value) => {
        const matches = [];
        if (needle) {
          const text = value.toLowerCase();
          for (let start = text.indexOf(needle);start >= 0; start = text.indexOf(needle, start + needle.length)) {
            matches.push({ start, end: start + needle.length, index: hits.length });
            hits.push(issue);
          }
        }
        return { value, matches };
      });
      if (!needle || hits.length > before)
        rows.push(row);
    }
    if (rows.length === 0 && filter.view === "list")
      continue;
    const fold = issueFold(status, rows.length === 0, filter);
    if (fold.folded)
      hits.length = startOfGroup;
    groups.push({ status, rows, count: rows.length, ...fold });
  }
  return { groups, hits };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-state.ts
import { InputState, ScrollHandle } from "gpui-base";
import { notify, readTextFile as readTextFile2 } from "herdr";

// packages/schema/src/text.ts
var MARK = "…";
var clusterStart = (text, index) => new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text.slice(0, index + 2)).containing(index)?.index ?? index;
var cut = (text, max, mark = MARK) => text.length <= max ? text : `${text.slice(0, clusterStart(text, Math.max(0, max - mark.length)))}${mark}`;
var cap = (items, max) => ({
  shown: items.slice(0, max),
  more: Math.max(0, items.length - max)
});

// apps/vibest-herdr-app-layout/src/shared/file-editor.ts
import { EditorState, TextView, v_flex } from "gpui-base";
import { theme as theme2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var SECTION = 13;
var BODY = 14;
var META = 12;

// apps/vibest-herdr-app-layout/src/shared/file-editor.ts
var markdownView = (id, text, color, size) => v_flex().id(`${id}-scroll`).size_full().min_h(0).overflow_y_scrollbar().px(20).py(16).text_size(size).text_color(color).child(TextView.markdown(id, text).selectable(true));
var isMarkdown = (path) => /\.(md|markdown|mdx)$/i.test(path);
var LANG = new Map([
  ["ts", "js"],
  ["tsx", "js"],
  ["mts", "js"],
  ["cts", "js"],
  ["jsx", "js"],
  ["mjs", "js"],
  ["cjs", "js"],
  ["toml", "yaml"],
  ["yml", "yaml"],
  ["jsonc", "json"],
  ["svelte", "html"],
  ["vue", "html"],
  ["md", "markdown"],
  ["markdown", "markdown"],
  ["mdx", "markdown"],
  ["zsh", "bash"],
  ["sh", "bash"]
]);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-state.ts
class IssueState {
  cx;
  search = InputState.new({ placeholder: "Search issues" });
  statusSearch = InputState.new({ placeholder: "Set status" });
  filterSearch = InputState.new({ placeholder: "Filter statuses" });
  rename = InputState.new();
  statuses = new Set;
  scroll = ScrollHandle.new();
  columns = new Map(ISSUE_ORDER.map((status) => [status, ScrollHandle.new()]));
  menu = "";
  editing = null;
  inputFocused = false;
  match = 0;
  count = 0;
  reveal = false;
  environmentId = "";
  memberKey = "";
  details = new IssueDetails;
  searchFolds = new Set;
  constructor(cx) {
    this.cx = cx;
    for (const input of [this.search, this.rename, this.statusSearch, this.filterSearch]) {
      input.on("focus", (_, focused) => {
        this.inputFocused = true;
        focused.notify();
      });
      input.on("blur", (_, blurred) => {
        this.inputFocused = false;
        if (input === this.rename)
          this.editing = null;
        blurred.notify();
      });
    }
    this.search.on("change", (_, changed) => {
      this.searchFolds.clear();
      this.match = 0;
      this.reveal = true;
      changed.notify();
    });
    this.search.on("submit", (event, submitted) => {
      if (!this.count)
        return;
      this.match = (this.match + (event.shift ? -1 : 1) + this.count) % this.count;
      this.reveal = true;
      submitted.notify();
    });
    this.statusSearch.on("change", (_, changed) => changed.notify());
    this.filterSearch.on("change", (_, changed) => changed.notify());
    this.rename.on("submit", (_, submitted) => {
      const title = this.rename.value().trim();
      if (!this.editing || !title)
        return;
      if (title !== this.editing.title)
        this.save(this.editing, { title });
      this.editing = null;
      submitted.notify();
    });
  }
  close() {
    this.search.release();
    this.statusSearch.release();
    this.filterSearch.release();
    this.rename.release();
    this.scroll.release();
    for (const scroll of this.columns.values())
      scroll.release();
  }
  setMenu(id, cx) {
    this.menu = id;
    this.statusSearch.set_value("");
    this.filterSearch.set_value("");
    cx.notify();
  }
  startRename(issue, cx) {
    this.setMenu("", cx);
    this.editing = issue;
    this.rename.set_value(issue.title);
    this.rename.set_selected_range({ start: 0, end: issue.title.length });
    this.rename.focus();
  }
  save(issue, payload) {
    const environmentId = this.environmentId;
    this.cx.spawn(async () => {
      await updateIssue(issue, environmentId, payload).catch(() => {
        notify({ title: "Couldn't update I-" + issue.number, level: "error" });
      });
    });
  }
  sync(member, bundle, state, canRead, filter, focused) {
    if (this.memberKey !== bundle.memberKey) {
      this.memberKey = bundle.memberKey;
      this.environmentId = bundle.environmentId;
      this.menu = "";
      this.editing = null;
      this.details = new IssueDetails;
    }
    const details = this.details;
    details.show(panelShownAt(), window.is_window_active(), focused);
    details.setSessions(state);
    if (!canRead)
      return;
    const { sessions, files } = details.reads(bundle.issues, filter);
    for (const [key, ref] of sessions) {
      this.cx.spawn(async (task) => {
        const session = await linkedSession(ref).catch(() => {
          return;
        });
        if (!session)
          return;
        details.past.set(key, { title: session.title, state: session.state });
        task.notify();
      });
    }
    const folder = bundle.info?.artifacts;
    const on = member.machine;
    const docs = [...files].filter(isMarkdown);
    if (folder && on !== undefined && docs.length)
      this.cx.spawn(async (task) => {
        await Promise.all(docs.map(async (rel) => {
          const text = await readTextFile2(`${folder}/${rel}`, { on }).catch(() => null);
          if (text !== null)
            details.headings.set(rel, artifactHeading(text));
        }));
        task.notify();
      });
  }
}

// packages/state/src/file-meta.ts
var libraryRoots = [
  ProjectFolder.notes,
  ProjectFolder.preferences,
  ProjectFolder.artifacts,
  ProjectFolder.memory
];
var IMAGE_EXTS = new Set(["png", "jpg", "jpeg", "gif", "webp", "svg"]);
var SHELL_NAMES = new Set([".zshrc", ".zprofile", ".zshenv", ".bashrc", ".bash_profile", ".profile"]);
var CONFIG_NAMES = new Set(["dockerfile", "makefile", ".env"]);
var EXT_VISUALS = new Map([
  ["ts", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["tsx", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["mts", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["cts", { kind: "badge", badge: "TS", color: "ansi4" }],
  ["js", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["jsx", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["mjs", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["cjs", { kind: "badge", badge: "JS", color: "ansi3" }],
  ["py", { kind: "badge", badge: "PY", color: "ansi4" }],
  ["pyi", { kind: "badge", badge: "PY", color: "ansi4" }],
  ["rs", { kind: "badge", badge: "RS", color: "ansi1" }],
  ["go", { kind: "badge", badge: "GO", color: "ansi6" }],
  ["json", { kind: "badge", badge: "{}", color: "ansi3" }],
  ["jsonc", { kind: "badge", badge: "{}", color: "ansi3" }],
  ["json5", { kind: "badge", badge: "{}", color: "ansi3" }],
  ["md", { kind: "badge", badge: "MD", color: "ansi5" }],
  ["markdown", { kind: "badge", badge: "MD", color: "ansi5" }],
  ["mdx", { kind: "badge", badge: "MD", color: "ansi5" }],
  ["sh", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["zsh", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["bash", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["fish", { kind: "badge", badge: "$_", color: "ansi2" }],
  ["toml", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["yaml", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["yml", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["ini", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["conf", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["env", { kind: "badge", badge: "CFG", color: "ansi6" }],
  ["css", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["scss", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["sass", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["less", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["html", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["htm", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["vue", { kind: "badge", badge: "UI", color: "ansi5" }],
  ["svelte", { kind: "badge", badge: "UI", color: "ansi5" }]
]);
var IMAGE_VISUAL = { kind: "image", badge: null, color: "ansi5" };
var FALLBACK_VISUAL = { kind: "file", badge: null, color: "muted" };
var extensionOf = (nameOrPath) => {
  const base = (nameOrPath.split("/").pop() ?? nameOrPath).toLowerCase();
  const dot = base.lastIndexOf(".");
  return dot > 0 ? base.slice(dot + 1) : "";
};
var fileVisual = (nameOrPath) => {
  const base = (nameOrPath.split("/").pop() ?? nameOrPath).toLowerCase();
  if (SHELL_NAMES.has(base))
    return { kind: "badge", badge: "$_", color: "ansi2" };
  if (CONFIG_NAMES.has(base) || base.startsWith(".env."))
    return { kind: "badge", badge: "CFG", color: "ansi6" };
  const ext = extensionOf(base);
  if (IMAGE_EXTS.has(ext))
    return IMAGE_VISUAL;
  return EXT_VISUALS.get(ext) ?? FALLBACK_VISUAL;
};
var MARK_PRIORITY = new Map([
  ["U", 4],
  ["D", 3],
  ["M", 2],
  ["A", 1]
]);
var MUTED_ENTRIES = new Set(["node_modules", "dist", "build", "target", ".turbo", ".next", ".cache", ".DS_Store"]);

// packages/state/src/library.ts
var libraryEntries = (output) => output.split(`
`).flatMap((line) => {
  const match = /^([df]) (\d+) (\d+) (.+)$/.exec(line);
  return match ? [{ path: match[4], dir: match[1] === "d", size: Number(match[2]), modified: Number(match[3]) * 1000 }] : [];
});
var recentFiles = (entries) => cap(entries.filter((e) => !e.dir).sort((a, b) => b.modified - a.modified), 5).shown;
var folderKey = (path) => `library:${path}`;
var sortBy = (sort, column) => ({
  column,
  descending: sort.column === column ? !sort.descending : column !== "name"
});
var libraryRows = (entries, expanded, { column, descending }) => {
  const children = new Map;
  for (const entry of entries) {
    const parent = entry.path.slice(0, Math.max(0, entry.path.lastIndexOf("/")));
    const list = children.get(parent) ?? [];
    list.push(entry);
    children.set(parent, list);
  }
  const rows = [];
  const visit = (path) => {
    const list = children.get(path) ?? [];
    list.sort((a, b) => {
      if (a.dir !== b.dir)
        return a.dir ? -1 : 1;
      const delta = column === "name" || column === "size" && a.dir ? 0 : a[column] - b[column];
      return (descending ? -1 : 1) * (delta || a.path.localeCompare(b.path));
    });
    for (const entry of list) {
      rows.push(entry);
      if (entry.dir && expanded.has(folderKey(entry.path)))
        visit(entry.path);
    }
  };
  visit("");
  return rows;
};
var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var modifiedDate = (time) => {
  const date = new Date(time);
  return `${months[date.getMonth()]} ${date.getDate()}`;
};
var fileSize = (bytes) => {
  if (bytes < 1024)
    return `${bytes} B`;
  const unit = bytes < 1024 ** 2 ? 1 : bytes < 1024 ** 3 ? 2 : 3;
  return `${Number((bytes / 1024 ** unit).toFixed(1))} ${["B", "KB", "MB", "GB"][unit]}`;
};

// packages/state/src/markdown.ts
var markdownDocument = (text) => {
  const header = /^---[ \t]*\r?\n([\s\S]*?\n)---[ \t]*(?:\r?\n|$)/.exec(text);
  const body = header ? text.slice(header[0].length) : text;
  const title = /^title:[ \t]*(.+)$/im.exec(header?.[1] ?? "")?.[1]?.trim().replace(/^(["'])(.*)\1$/, "$2");
  const heading = /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(body)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim();
  return { body, title: title || heading };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/library.ts
import { h_flex as h_flex3, v_flex as v_flex2 } from "gpui-base";
import { div as div2, svg as svg5 } from "gpui-kit";
import { exec as exec2, readTextFile as readTextFile3 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";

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

// apps/vibest-herdr-app-layout/src/shared/controls.ts
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
import { h_flex as h_flex2 } from "gpui-base";
import { svg as svg3 } from "gpui-kit";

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
var RADIUS_SMALL = 4;
var PANEL_INSET = 6;
var CARD_INSET_X = 12;
var CARD_INSET_Y = 6;
var CONTROL_INSET_X = 8;
var TAG_INSET_X = 6;
var SECTION_GAP = 8;
var CARD_STACK_GAP = 4;
var CARD_PART_GAP = 4;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var ROW_HEIGHT = 24;
var HEADING_HEIGHT = 28;
var CARD_ROW_HEIGHT = 36;
var TAG_HEIGHT = 20;
var COLUMN_WIDTH = 220;
var panelDivider = (t, el, edge = "bottom") => (edge === "left" ? el.border_l(1) : el.border_b(1)).border_color(t.border);
var hoverFill = (t) => `${t.border}80`;
var raisedSurface = (t, el) => el.rounded(RADIUS).border(1).border_color(t.border).bg(t.selected);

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

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
var tint = (hex, alpha) => hex.length === 7 ? `${hex}${alpha}` : hex;
var fileBadge = (t, nameOrPath, compact = false) => {
  const visual = fileVisual(nameOrPath);
  const color = t[visual.color] ?? t.muted;
  if (visual.kind === "badge" && visual.badge !== null) {
    return h_flex2().min_w(compact ? 26 : 28).h(compact ? 18 : 20).px(3).flex_none().items_center().justify_center().rounded(RADIUS_SMALL).bg(tint(color, "1f")).text_color(color).text_size(META).font_bold().child(visual.badge);
  }
  if (visual.kind === "image") {
    return h_flex2().min_w(compact ? 26 : 28).h(compact ? 18 : 20).px(3).flex_none().items_center().justify_center().rounded(RADIUS_SMALL).bg(tint(color, "1f")).text_color(color).text_size(META).font_bold().child("IMG");
  }
  return h_flex2().w(compact ? 26 : 28).h(compact ? 18 : 20).flex_none().items_center().justify_center().child(svg3("mods/files/file.svg").size(INLINE_ICON).flex_none().text_color(color));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/panel-parts.ts
import { svg as svg4 } from "gpui-kit";
var statusIcon = (t, status, size = CHROME_ICON) => svg4(`mods/vibest-agents/status-${status}.svg`).size(size).flex_none().text_color(t[issueTone(status)] ?? t.muted);
var paneText = (t, text) => readable("panel-note", text).p(PANEL_INSET).text_size(BODY).text_color(t.muted);
var noProject = (t) => paneText(t, NO_PROJECT);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/library.ts
var listLibrary = `set -e
[ -e "$1" ] || exit 0
cd "$1"
shift
for path do
  if [ -e "$path" ]; then
    if [ "$(uname)" = Darwin ]; then
      find "$path" -type d -exec stat -f 'd %z %m %N' {} + -o -type f -exec stat -f 'f %z %m %N' {} +
    else
      find "$path" -type d -exec stat -c 'd %s %Y %n' {} + -o -type f -exec stat -c 'f %s %Y %n' {} +
    fi
  fi
done`;
var thumbnails = async (where, entries) => {
  const previews = new Map;
  await Promise.all(recentFiles(entries).map(async (entry) => {
    if (!isMarkdown(entry.path) || entry.size > 1024 * 1024)
      return;
    const text = await readTextFile3(where.directory + "/" + entry.path, { on: where.on }).catch(() => null);
    if (text) {
      const { title, body } = markdownDocument(text);
      previews.set(entry.path, title || cut(body.trim(), 120));
    }
  }));
  return previews;
};
var metadata = (t, size, date) => h_flex3().flex_none().text_size(META).text_color(t.muted).child(div2().w(76).child(size)).child(div2().w(80).text_right().child(date));

class Library {
  where;
  entries = [];
  previews = new Map;
  sort = { column: "name", descending: false };
  message = "";
  follow(directory, on, cx) {
    if (!directory || on === undefined) {
      this.where = undefined;
      return;
    }
    if (this.where?.directory === directory && this.where.on === on)
      return;
    const where = { directory, on };
    this.where = where;
    this.entries = [];
    this.previews.clear();
    this.message = LOADING;
    cx.spawn(async (task) => {
      try {
        const r = await exec2("sh", ["-c", listLibrary, "library", directory, ...libraryRoots], { on });
        if (r.code !== 0)
          throw new Error("Couldn't read the project folder");
        const entries = libraryEntries(r.stdout);
        if (this.where !== where)
          return;
        this.entries = entries;
        this.message = entries.length === 0 ? "No project files yet." : "";
        task.notify();
        const previews = await thumbnails(where, entries);
        if (this.where === where)
          this.previews = previews;
      } catch {
        if (this.where === where)
          this.message = "Couldn't read the project folder";
      }
      task.notify();
    });
  }
  heading(column, label) {
    const active = this.sort.column === column;
    const arrow = this.sort.descending ? " ↓" : " ↑";
    return button("library-" + column, "Sort by", label).selected(active).when(column === "name", (el) => el.flex_1().min_w(0)).cursor_pointer().on_click((_e, cx) => {
      this.sort = sortBy(this.sort, column);
      cx.notify();
    }).child(label + (active ? arrow : ""));
  }
  card(t, entry, open) {
    const name = fileName(entry.path);
    const preview = this.previews.get(entry.path);
    const kind = isMarkdown(name) ? "Markdown" : name.split(".").pop()?.toUpperCase();
    return button("recent-" + entry.path, "Open recent", entry.path).v_flex().items_stretch().w(168).flex_none().gap(6).cursor_pointer().tooltip(entry.path).on_click(() => open(entry.path)).child(v_flex2().h(144).p(10).rounded(RADIUS).bg(t.hover).hover((s) => s.bg(t.border)).overflow_hidden().child(v_flex2().size_full().p(10).bg(t.background).rounded(RADIUS).overflow_hidden().text_size(META).when(preview !== undefined, (el) => el.child(preview ?? "")).when(!preview, (el) => el.justify_center().items_center().child(fileBadge(t, name))))).child(div2().truncate().child(name)).child(div2().text_color(t.muted).text_size(META).truncate().child(kind + " · " + modifiedDate(entry.modified)));
  }
  body(t, label, member, bundle, flipped, toggle) {
    if (!member)
      return noProject(t);
    const where = this.where;
    if (!where)
      return paneText(t, member.machine === undefined || bundle?.loadFailed ? "Project folder unavailable" : LOADING);
    const project = { directory: where.directory, label: label ?? "Project" };
    const open = (path) => showPanelFile({ path: where.directory + "/" + path, on: where.on, project });
    const rows = libraryRows(this.entries, flipped, this.sort);
    const recent = recentFiles(this.entries);
    return v_flex2().id("library").flex_1().min_h(0).overflow_y_scrollbar().p(CARD_INSET_X).gap(12).text_size(BODY).text_color(t.foreground).child(h_flex3().items_center().gap(8).child(div2().flex_1().font_semibold().child("Recent files")).child(iconButton(t, "library-refresh", "mods/vibest-agents/refresh-cw.svg", "Refresh library", (cx) => {
      this.where = undefined;
      cx.notify();
    }).tooltip("Refresh library"))).when(this.message !== "", (el) => el.child(paneText(t, this.message))).when(recent.length > 0, (el) => el.child(h_flex3().id("library-recent").w_full().flex_none().gap(12).overflow_x_scroll().pb(8).children(recent.map((e) => this.card(t, e, open))))).when(rows.length > 0, (el) => el.child(v_flex2().flex_none().child(h_flex3().h(36).px(10).items_center().bg(t.hover).rounded(RADIUS).map((row) => panelDivider(t, row)).child(this.heading("name", "Name")).child(metadata(t, this.heading("size", "Size"), this.heading("modified", "Modified")))).children(rows.map((entry) => {
      const key = folderKey(entry.path);
      const expanded = flipped.has(key);
      const depth = entry.path.split("/").length - 1;
      return button(key, entry.dir ? expanded ? "Collapse" : "Expand" : "Open", entry.path).h(40).flex_none().pl(10 + depth * 16).pr(10).gap(6).items_center().rounded(RADIUS).hover((s) => s.bg(t.hover)).cursor_pointer().tooltip(entry.path).on_click((_e, cx) => entry.dir ? toggle(key, cx) : open(entry.path)).when(entry.dir, (row) => row.child(svg5(icon(expanded ? "chevron-down" : "chevron-right")).size(INLINE_ICON).text_color(t.dim)).child(svg5(icon("folder")).size(INLINE_ICON).text_color(t.muted))).when(!entry.dir, (row) => row.child(fileBadge(t, entry.path, true))).child(div2().flex_1().min_w(0).truncate().child(fileName(entry.path))).child(metadata(t, entry.dir ? "" : fileSize(entry.size), modifiedDate(entry.modified)));
    }))));
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/view.ts
import { v_flex as v_flex9 } from "gpui-base";
import { div as div8 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/agents-panel.ts
import { h_flex as h_flex5, v_flex as v_flex4 } from "gpui-base";
import { div as div4 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex4, v_flex as v_flex3 } from "gpui-base";
import { div as div3, svg as svg6 } from "gpui-kit";
var card = (t, id, name, open, hoveredText = t.foreground) => {
  const row = open === null ? v_flex3().id(id).role("group") : button(id, name).flex_col().items_stretch().cursor_pointer().hover((s) => s.bg(t.hover).text_color(hoveredText)).on_click(open);
  return raisedSurface(t, row.flex_none().px(CARD_INSET_X).py(CARD_INSET_Y));
};
var chevron = (shown) => svg6(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();
var sectionLabel = (text, color) => h_flex4().px(CARD_INSET_X).h(ROW_HEIGHT).gap(INLINE_GAP).items_center().text_size(META).child(div3().font_medium().text_color(color).child(text));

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

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import { hc, notify as notify2, panes as panes2, run as run2, setShared as setShared7, shared as shared8, spaces as spaces2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared as setShared6, shared as shared7 } from "herdr";
var OPEN_MENU_KEY = SIGNAL.openMenu;

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
var peekSession = (s) => {
  if (s.address === null)
    return false;
  clearPanelFocus();
  run2("terminal.peek", { terminal: s.address });
  return true;
};
var START = SIGNAL.starting;
var VIEW_CHILD = new Map([
  ["project", "project-view"],
  ["space", "space-view"],
  ["hub", "hub-view"]
]);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/agents-panel.ts
var statusText = (t, status) => readable("status", statusLabel(status)).flex_none().text_size(META).text_color(t[STATUS_TONE[status]]);
var AGENT_TILE = 20;
var TAG_ICON = 12;
var agentIcon = (harness) => toolTile(harnessVisual(harness, []).icon, AGENT_TILE);
var cardAttribute = (t, text) => div4().flex_initial().min_w(0).truncate().text_size(META).text_color(t.dim).child(text);
var issueTag = (t, issue, agent) => button(`agent-issue-${issue.issueId}`, `Open I-${issue.number} for`, agent).flex_none().h(TAG_HEIGHT).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded(RADIUS_SMALL).bg(t.hover).text_size(META).cursor_pointer().hover((el) => el.bg(hoverFill(t))).on_click((_e, cx) => {
  cx.stop_propagation();
  showPanelTab("issues");
}).child(statusIcon(t, issue.status, TAG_ICON)).child(`I-${issue.number}`);
var agentCard = (t, item, now, group) => {
  const s = item.session;
  const placed = item.issues.length > 0 || s.branch !== "" || item.startedBy !== null || !s.local;
  const id = `agent-${sessionKey(s.session)}`;
  const place = group?.members.find((m) => m.environmentId === s.session.environmentId)?.label;
  const name = sessionName(s.session, place);
  return card(t, id, `Open agent ${name}`, s.address ? () => peekSession(s) : null, isLight(t) ? t.foreground : t.muted).text_color(t.muted).gap(CARD_PART_GAP).child(h_flex5().gap(INLINE_GAP).items_center().child(agentIcon(s.session.harness)).child((s.address ? div4().child(s.session.title) : readable("agent-title", s.session.title, name)).flex_initial().min_w(0).truncate().text_size(BODY).font_medium().text_color(isBusy(shownStatus(s)) ? t.foreground : t.muted)).when(item.role !== null, (el) => el.child(cardAttribute(t, item.role ?? ""))).child(div4().flex_1()).child(statusText(t, shownStatus(s))).child(div4().flex_none().text_size(META).text_color(t.dim).child(relativeTime(s.session.activeAt, now)))).when(placed, (el) => el.child(h_flex5().gap(INLINE_GAP).items_center().children(item.issues.map((issue) => issueTag(t, issue, name))).when(s.branch !== "", (row) => row.child(cardAttribute(t, firstBranch(s.branch)))).when(item.startedBy !== null, (row) => row.child(cardAttribute(t, `from ${item.startedBy}`))).when(!s.local, (row) => row.child(div4().flex_none().px(TAG_INSET_X).rounded(RADIUS_SMALL).bg(t.hover).text_size(META).child(place ?? s.session.environmentId)))));
};
var agentsBody = (t, shown, bundle, state, now) => {
  const group = shown?.group;
  const rows = shown ? groupAgents(shown.group, shown.top) : [];
  const offline = projectOfflineEnvironments(group, state.environments);
  return v_flex4().id("agents-list").role("list").flex_1().min_h(0).p(PANEL_INSET).gap(CARD_STACK_GAP).overflow_y_scrollbar().when(rows.length === 0, (el) => el.child(readable("agents-empty", group ? "No agents under this conversation." : "No vibest projects yet.").text_size(BODY).text_color(t.muted))).children(steadyAgents(rows, bundle?.issues ?? []).map((item) => agentCard(t, item, now, group))).children(offline.map((m) => div4().id(`offline-${m.environmentId}`).px(CARD_INSET_X).text_size(META).text_color(t.dim).truncate().child(environmentNote(state.environments, m))));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issues-panel.ts
import { h_flex as h_flex6, Input as Input2, v_flex as v_flex6 } from "gpui-base";
import { div as div6, svg as svg8 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-chips.ts
var namedChips = ({ issue, chips }) => withControlNames(chips, (chip) => controlName(chip.name, `for I-${issue.number}`)).map((chip) => chip.note ? { ...chip, controlName: `${chip.controlName}. ${chip.note}` } : chip);

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issue-menu.ts
import { Checkbox, Input, Popover, v_flex as v_flex5 } from "gpui-base";
import { div as div5, svg as svg7 } from "gpui-kit";
var menu = (t) => v_flex5().w(208).p(PANEL_INSET).rounded(RADIUS).border_1().border_color(t.border).shadow_md().bg(t.popover).text_color(t.foreground).text_size(BODY).on_mouse_down("left", (_, cx) => cx.stop_propagation());
var item = (t, row) => row.h(32).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().hover((el) => el.bg(t.hover));
var statusMenu = (t, state, issue) => {
  const input = issue ? state.statusSearch : state.filterSearch;
  const query = input.value().toLowerCase().trim();
  return menu(t).id("issue-status-menu").role("menu").child(Input.new(input).accessibility_label(issue ? controlName("Search statuses for", `I-${issue.number}`) : "Filter statuses").h(HEADING_HEIGHT).text_size(META).text_color(t.foreground)).children(ISSUE_ORDER.filter((s) => issueLabel(s).toLowerCase().includes(query)).map((status) => {
    const selected = issue ? issue.status === status : state.statuses.has(status);
    const choice = Checkbox.new("issue-choice-" + status).h_flex().role(issue ? "menu_item_radio" : "menu_item_check_box").checked(selected).accessibility_label(controlName(issue ? `Set I-${issue.number} to` : "Filter by", issueLabel(status)));
    return item(t, choice).on_change((_, cx) => {
      cx.stop_propagation();
      if (issue) {
        if (!selected)
          state.save(issue, { status });
        state.setMenu("", cx);
      } else {
        if (!state.statuses.delete(status))
          state.statuses.add(status);
        state.match = 0;
        state.reveal = true;
        cx.notify();
      }
    }).child(statusIcon(t, status)).child(div5().flex_1().child(issueLabel(status))).child(div5().size(INLINE_ICON).rounded(3).when(!issue, (el) => el.border_1().border_color(t.border)).when(selected, (el) => el.child(svg7(icon("check")).size_full().text_color(t.foreground))));
  }));
};
var trigger = (t, id, name, tip = name) => button(id, name).size(HIT_BOX).flex_none().items_center().justify_center().cursor_pointer().rounded(RADIUS).tooltip(tip).hover((el) => el.bg(t.selected));
var popover = (id, state, trigger, content) => Popover.new(id).open(state.menu === id).on_open_change((open, cx) => {
  if (open || state.menu === id)
    state.setMenu(open ? id : "", cx);
}).trigger(trigger).when(state.menu === id, (el) => el.content(content()));
var clickPopover = (id, state, trigger, content) => {
  const toggle = trigger.on_mouse_down("left", (_, cx) => cx.stop_propagation()).on_click((_, cx) => {
    cx.stop_propagation();
    state.setMenu(state.menu === id ? "" : id, cx);
  });
  return popover(id, state, toggle, content);
};
var statusFilter = (t, state) => clickPopover("filter-status", state, trigger(t, "issues-filter", "Filter by status").when(state.statuses.size > 0, (el) => el.bg(t.selected)).child(svg7("mods/vibest-agents/filter.svg").size(CHROME_ICON).text_color(state.statuses.size ? t.accent : t.muted)), () => statusMenu(t, state)).anchor("top_right");
var changeId = (issue) => "change-status-" + issue.issueId;
var issueStatus = (t, state, issue) => clickPopover(changeId(issue), state, trigger(t, "issue-status-" + issue.issueId, controlName("Change status for", `I-${issue.number}`), "Change status: " + issueLabel(issue.status)).child(statusIcon(t, issue.status)), () => statusMenu(t, state, issue));
var issueMenu = (t, state, issue, row) => popover("actions-" + issue.issueId, state, row, () => menu(t).id("issue-actions").role("menu").child(item(t, button("issue-actions-status", "Status for", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.setMenu(changeId(issue), cx);
}).child(statusIcon(t, issue.status)).child(div5().flex_1().child("Status")).child(svg7(icon("chevron-right")).size(INLINE_ICON))).child(item(t, button("issue-actions-rename", "Rename", `I-${issue.number}`).role("menu_item")).on_click((_, cx) => {
  cx.stop_propagation();
  state.startRename(issue, cx);
}).child(svg7(icon("square-pen")).size(INLINE_ICON)).child("Rename"))).mouse_button("right");

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/issues-panel.ts
var highlighted = (t, text, active) => {
  if (!text.matches.length)
    return div6().min_w(0).truncate().child(text.value);
  const parts = [];
  let from = 0;
  for (const { start, end, index } of text.matches) {
    if (start > from)
      parts.push(div6().min_w(0).truncate().child(text.value.slice(from, start)));
    parts.push(div6().flex_none().bg(t.selection).when(index === active, (el) => el.bg(t.accent).text_color(t.accent_foreground)).child(text.value.slice(start, end)));
    from = end;
  }
  return h_flex6().min_w(0).overflow_hidden().children(parts).child(div6().min_w(0).truncate().child(text.value.slice(from)));
};
var open = (target, ui, cx) => {
  switch (target.type) {
    case "file":
      return ui.openArtifact(target.rel);
    case "url":
    case "pr":
      return cx.open_url(target.url);
    case "session":
      if (target.session)
        peekSession(target.session);
  }
};
var chip = (t, id, { label, target, note, controlName: name }, ui) => {
  const enabled = note !== undefined || target.type !== "session" || target.session?.address != null;
  const mark = target.type === "session" ? div6().size(6).rounded_full().flex_none().bg(target.session ? t[STATUS_TONE[shownStatus(target.session)]] : t.dim) : svg8(target.type === "pr" ? "mods/vibest-agents/pull-request.svg" : icon("file-text")).size(INLINE_ICON).flex_none();
  const link = button(id, name).disabled(!enabled).h(HIT_BOX).px(TAG_INSET_X).gap(INLINE_GAP_TIGHT).items_center().min_w(0).max_w_full().rounded_full().border_1().border_color(t.border).text_size(META).text_color(t.muted).tooltip(note ? label.value + " · " + note : label.value).when(enabled, (el) => el.cursor_pointer().hover((s) => s.bg(t.selected).text_color(t.foreground))).child(mark).child(highlighted(t, label, ui.issues.match));
  return link.on_click((_, cx) => {
    cx.stop_propagation();
    open(target, ui, cx);
  });
};
var issueCard = (t, row, ui) => {
  const { issue, title, subtitle, chips, target } = row;
  const state = ui.issues;
  const board = ui.issueFilter.view === "board";
  const closed = isClosedIssue(issue.status);
  const editing = state.editing?.issueId === issue.issueId;
  const issueName = `I-${issue.number}`;
  const name = controlName(issueName, issue.title);
  const label = v_flex6().flex_1().min_w(0).justify_center().text_size(BODY).when(closed, (el) => el.text_color(t.muted)).child((target ? div6() : button("title", name).role("label").tab_stop(false)).when(closed, (el) => el.line_through()).child(highlighted(t, title, state.match))).when(!!subtitle, (el) => el.child(readable("subtitle", subtitle).text_size(META).text_color(t.muted).truncate()));
  const links = h_flex6().min_w(0).flex_wrap().gap(INLINE_GAP_TIGHT).when(!board, (el) => el.max_w_3_5().justify_end()).children(namedChips(row).map((link, i) => chip(t, "issue-chip-" + issue.issueId + "-" + i, link, ui)));
  const body = h_flex6().items_center().gap(INLINE_GAP_TIGHT).child(issueStatus(t, state, issue)).child(editing ? div6().flex_1().min_w(0).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(Input2.new(state.rename).accessibility_label(controlName("Rename", issueName)).h(HEADING_HEIGHT).text_size(BODY).text_color(t.foreground)) : label).when(!editing && !board && chips.length > 0, (el) => el.child(links));
  const id = "issue-" + issue.issueId;
  const rowControl = target && !editing ? button(id, name).flex_col().items_stretch().cursor_pointer().on_click((_, cx) => open(target, ui, cx)) : v_flex6().id(id).role("group");
  const card = rowControl.w_full().min_w(0).flex_none().justify_center().min_h(subtitle ? 58 : 42).gap(INLINE_GAP_TIGHT).px(CONTROL_INSET_X).py(CARD_INSET_Y).rounded(RADIUS).text_color(t.foreground).when(board, (el) => el.bg(t.background).border_1().border_color(t.border)).hover((el) => el.bg(board ? t.selected : t.hover)).tooltip("I-" + issue.number + " · " + issue.title + " · " + relativeTime(issue.updatedAt, ui.now)).child(body).when(board && !editing && chips.length > 0, (el) => el.child(links));
  return issueMenu(t, state, issue, card);
};
var heading = (t, g, ui) => {
  const board = ui.issueFilter.view === "board";
  return button("issues-" + g.key, "Toggle", issueLabel(g.status)).flex_none().h(CARD_ROW_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).when(!board || g.folded, (el) => el.bg(t.hover)).text_size(SECTION).hover((s) => s.bg(hoverFill(t))).cursor_pointer().on_click((_, cx) => ui.toggleGroup(g.key, cx)).when(!board, (el) => el.child(chevron(!g.folded).text_color(t.dim))).child(statusIcon(t, g.status)).child(div6().font_semibold().text_color(t.foreground).child(issueLabel(g.status))).child(readable("count", String(g.count)).text_size(META).text_color(t.dim)).when(board && !g.folded, (el) => el.child(div6().flex_1()).child(svg8("mods/vibest-agents/eye.svg").size(CHROME_ICON).text_color(t.muted)));
};
var list = (t, groups, ui, active) => {
  const children = [];
  for (const g of groups) {
    children.push(heading(t, g, ui));
    if (g.folded)
      continue;
    for (const row of g.rows) {
      if (active === row.issue.issueId)
        ui.issues.scroll.scroll_to_item(children.length);
      children.push(issueCard(t, row, ui));
    }
  }
  return v_flex6().id("issues-list").role("list").flex_1().min_h(0).gap(2).overflow_y_scrollbar().track_scroll(ui.issues.scroll).children(children);
};
var board = (t, groups, ui, active) => {
  const folded = groups.filter((g) => g.folded);
  const visible = groups.filter((g) => !g.folded);
  return h_flex6().id("issues-board").role("group").flex_1().min_h(0).min_w(0).overflow_scrollbar().track_scroll(ui.issues.scroll).gap(SECTION_GAP).items_start().children(visible.map((g, index) => {
    const scroll = ui.issues.columns.get(g.status);
    const at = g.rows.findIndex((r) => r.issue.issueId === active);
    if (at >= 0) {
      ui.issues.scroll.scroll_to_item(index);
      scroll.scroll_to_item(at);
    }
    return v_flex6().w(COLUMN_WIDTH + 48).flex_none().max_h_full().p(CARD_STACK_GAP).rounded(RADIUS).bg(t.hover).child(heading(t, g, ui)).child(v_flex6().id("issues-cards-" + g.status).min_h(0).gap(CARD_STACK_GAP).overflow_y_scrollbar().track_scroll(scroll).children(g.rows.map((r) => issueCard(t, r, ui))));
  })).when(folded.length > 0, (el) => el.child(v_flex6().w(COLUMN_WIDTH).flex_none().gap(CARD_STACK_GAP).children(folded.map((g) => heading(t, g, ui)))));
};
var toolbar = (t, ui) => {
  const state = ui.issues;
  return h_flex6().flex_none().h(CARD_ROW_HEIGHT).gap(INLINE_GAP_TIGHT).items_center().child(h_flex6().flex_1().max_w(320).min_w(0).h(HEADING_HEIGHT).px(PANEL_INSET).items_center().gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).text_size(META).text_color(t.muted).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(button("issues-search", "Search issues").size(INLINE_ICON).flex_none().on_click(() => state.search.focus()).child(svg8(icon("search")).size(INLINE_ICON))).child(Input2.new(state.search).accessibility_label("Search issues").flex_1().min_w(0).h_full().text_size(BODY).text_color(t.foreground)).when(state.search.value() !== "", (el) => el.child(readable("match-count", state.count ? state.match + 1 + " of " + state.count : "0 of 0").flex_none()).child(iconButton(t, "issues-clear", "x", "Clear issue search", (cx) => {
    state.search.set_value("");
    state.search.focus();
    cx.notify();
  })))).child(div6().flex_grow(1)).child(statusFilter(t, state)).child(iconButton(t, "issues-view", ui.issueFilter.view === "board" ? "mods/vibest-agents/view-list.svg" : "mods/vibest-agents/view-board.svg", ui.issueFilter.view === "board" ? "Show issue list" : "Show issue board", (cx) => ui.toggleIssuesView(cx)));
};
var issuesBody = (t, group, member, bundle, ui) => {
  if (!group || !member)
    return noProject(t);
  const state = ui.issues;
  const issues = bundle?.issues ?? [];
  const { groups, hits } = issueResults(issues, state.details, ui.issueFilter);
  state.count = hits.length;
  if (state.match >= state.count)
    state.match = 0;
  const active = state.reveal ? hits[state.match]?.issueId : undefined;
  state.reveal = false;
  const body = v_flex6().flex_1().min_h(0).p(PANEL_INSET).gap(CARD_STACK_GAP).text_size(BODY).text_color(t.muted).when(!!bundle?.loadFailed, (el) => el.child(readable("load-error", ISSUES_NOT_LOADED).text_size(META)));
  if (!issues.length) {
    if (bundle?.loadFailed)
      return body;
    if (!bundle?.loadedAt)
      return body.child(readable("loading", "Loading issues…"));
    return body.items_center().justify_center().child(readable("empty", "Nothing to track yet").font_semibold().text_color(t.foreground)).child(readable("empty-help", "Ask your agent to create an issue and track its progress here.").px(CARD_INSET_X).text_center());
  }
  body.child(toolbar(t, ui));
  if (!groups.some((g) => g.count))
    return body.child(readable("no-hits", "No matching issues"));
  return body.child(ui.issueFilter.view === "board" ? board(t, groups, ui, active) : list(t, groups, ui, active));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/notes-panel.ts
import { v_flex as v_flex7 } from "gpui-base";
var LOAD_FAILED = "Couldn't load notes";
var notesBody = (t, member, bundle) => {
  if (!member)
    return noProject(t);
  if (bundle?.notes) {
    return v_flex7().flex_1().min_h(0).when(bundle.loadFailed, (el) => el.child(readable("notes-failed", LOAD_FAILED).px(PANEL_INSET).pt(PANEL_INSET).text_size(META).text_color(t.dim))).child(button("notes", bundle.notes).role("label").tab_stop(false).size_full().child(markdownView(`notes-${bundle.memberKey}`, bundle.notes, t.foreground, BODY)));
  }
  if (bundle?.loadFailed)
    return paneText(t, LOAD_FAILED);
  if (!bundle || bundle.loadedAt === 0)
    return paneText(t, LOADING);
  return paneText(t, "No notes yet.");
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/overview-panel.ts
import { h_flex as h_flex7, v_flex as v_flex8 } from "gpui-base";
import { div as div7, svg as svg9 } from "gpui-kit";
var focusCard = (t, item, disconnected) => {
  const target = focusCardTarget(item);
  const unanswerable = disconnected && item.kind === "attention";
  const detail = [unanswerable ? "disconnected" : "", item.detail].filter((part) => part !== "").join(" · ");
  const open = target === null ? null : () => {
    if (target === "issues")
      showPanelTab(target);
    else
      peekSession(target);
  };
  const name = item.session && item.kind !== "issue" ? controlName(item.kind === "attention" ? item.title + " for" : "Open session", sessionName(item.session.session)) : item.title;
  return card(t, `focus-${item.id}`, name, open).gap(CARD_PART_GAP).child((target === null || item.kind === "session" ? readable("title", item.title) : div7().child(item.title)).text_size(BODY).text_color(unanswerable ? t.dim : t.foreground)).when(detail !== "", (el) => el.child(div7().truncate().text_size(META).text_color(t.dim).child(detail)));
};
var focusSection = (t, title, color, items, disconnected) => v_flex8().flex_none().gap(CARD_STACK_GAP).child(sectionLabel(title, color)).children(items.map((item) => focusCard(t, item, disconnected)));
var jump = (t, tab, label) => button(`overview-${tab}`, "Show", label).h(ROW_HEIGHT).items_center().text_size(META).text_color(t.dim).hover((el) => el.text_color(t.foreground)).cursor_pointer().on_click(() => showPanelTab(tab)).child(label);
var elsewhere = (t, working, openIssues) => h_flex7().flex_none().px(CARD_INSET_X).gap(INLINE_GAP).items_center().when(working > 0, (el) => el.child(jump(t, "agents", `${working} working`))).when(working > 0 && openIssues > 0, (el) => el.child(div7().text_size(META).text_color(t.dim).child("·"))).when(openIssues > 0, (el) => el.child(jump(t, "issues", openIssues === 1 ? "1 open issue" : `${openIssues} open issues`)));
var DETAIL_ROW = 28;
var detailRow = (t, id, iconName, value, detail, open) => {
  const row = open === null ? h_flex7().id(`context-${id}`) : button(`context-${id}`, "Show", value).cursor_pointer().hover((el) => el.bg(t.hover)).on_click(open);
  return row.flex_none().h(DETAIL_ROW).px(CARD_INSET_X - CARD_PART_GAP).rounded(RADIUS_SMALL).gap(INLINE_GAP).items_center().child(svg9(icon(iconName)).size(INLINE_ICON).flex_none().text_color(t.dim)).child(readable(`context-${id}-value`, value).flex_1().min_w(0).truncate().text_size(BODY).text_color(t.foreground)).child(detail);
};
var dimText = (t, text) => div7().flex_none().text_size(META).text_color(t.muted).child(text);
var lineCounts = (t, add, del) => h_flex7().flex_none().gap(INLINE_GAP_TIGHT).text_size(META).when(add > 0, (el) => el.child(div7().text_color(t.ansi2).child(`+${add}`))).when(del > 0, (el) => el.child(div7().text_color(t.ansi1).child(`−${del}`)));
var contextSection = (t, member, work, disconnected) => {
  const root = member.project.project.directory;
  const directory = work.where?.directory ?? root;
  const c = work.context;
  const pending = disconnected || member.machine === undefined ? "Folder unavailable" : work.failed ? "Not a git checkout" : "Loading…";
  return raisedSurface(t, v_flex8().flex_none().p(CARD_PART_GAP)).child(detailRow(t, "machine", member.machine === null ? "monitor" : "server", member.label ?? "This machine", dimText(t, ""), null)).child(detailRow(t, "folder", "folder", shortFolder(directory, root), dimText(t, directory === root ? "" : "worktree"), null)).when(hasRepositories(member), (el) => el.child(detailRow(t, "branch", "git-branch", c ? branchLabel(c) : pending, dimText(t, c ? syncLabel(c) : ""), null))).when(c !== null, (el) => el.child(detailRow(t, "changes", "git-compare", changesLabel(c), lineCounts(t, c.add, c.del), () => showPanelTab("changes"))));
};
var overviewBody = (t, shown, member, bundle, state, attention, work) => {
  const unknown = overviewUnknown(member, bundle);
  if (unknown !== "")
    return paneText(t, unknown);
  const disconnected = member !== null && isDisconnected(state, member.environmentId);
  const group = shown?.group;
  const issues = bundle?.issues ?? [];
  const cards = agentCards(projectRows(group), issues);
  const focus = focusOf(cards, issues, attention);
  return v_flex8().id("overview").flex_1().min_h(0).p(PANEL_INSET).gap(SECTION_GAP).overflow_y_scrollbar().when(member !== null, (el) => el.child(contextSection(t, member, work, disconnected))).when(!!bundle?.loadFailed, (el) => el.child(readable("load-error", ISSUES_NOT_LOADED).text_size(META).text_color(t.muted))).when(waitsForYou(focus.status), (el) => el.child(readable("attention", focus.headline).text_size(BODY).font_medium().text_color(t.foreground))).when(focus.needsYou.length > 0, (el) => el.child(focusSection(t, "Waiting for you", t.blocked, focus.needsYou, disconnected))).when(focus.toReview.length > 0, (el) => el.child(focusSection(t, "Ready to review", t.done, focus.toReview, disconnected))).child(elsewhere(t, focus.working.length, openIssueCount(issues)));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/view.ts
var inspectorBody = (t, shown, member, bundle, state, now, ui) => {
  switch (ui.tab) {
    case "overview":
      return overviewBody(t, shown, member, bundle, state, ui.attention, ui.work);
    case "agents":
      return agentsBody(t, shown, bundle, state, now);
    case "issues":
      return issuesBody(t, shown?.group, member, bundle, ui);
    case "library":
      return ui.library.body(t, shown?.group.label, member, bundle, ui.flipped, ui.toggleGroup);
    case "notes":
      return notesBody(t, member, bundle);
  }
};
var panelNote = (t, note) => div8().h(ROW_HEIGHT).px(PANEL_INSET).flex_none().truncate().text_size(META).text_color(t.dim).child(note);
var inspectorView = (t, shown, member, bundle, state, now, ui) => {
  return v_flex9().id("agents").size_full().min_h(0).bg(t.background).overflow_hidden().track_focus(ui.handle).on_mouse_down("left", (_e, cx) => ui.focusPanel(cx)).on_key_down((e, cx) => ui.onKeyDown(e, cx)).child(inspectorBody(t, shown, member, bundle, state, now, ui)).when(ui.tab === "agents" && state.note !== "", (el) => el.child(panelNote(t, state.note)));
};
var inspectorBadges = (shown, bundle) => ({
  agents: shown ? groupAgents(shown.group, shown.top).length : 0,
  issues: bundle ? openIssueCount(bundle.issues) : 0
});

// apps/vibest-herdr-app-layout/src/mods/vibest-agents/index.ts
var CLOCK_MS = 30000;
var WORK_MS = 1e4;
var emptyBundle = (member) => ({
  memberKey: memberKeyOf(member),
  directory: member.project.project.directory,
  environmentId: member.environmentId,
  loading: true,
  issues: [],
  loadFailed: false,
  info: null,
  notes: null,
  loadedAt: 0
});

class Agents extends View {
  now;
  feed;
  cx;
  tab;
  library;
  work;
  issues;
  handle;
  bundles;
  inFlight;
  again;
  activeMember;
  seenChange;
  seenShown;
  init(_props, cx) {
    this.now = Date.now();
    this.feed = new SharedVibestState;
    this.cx = cx;
    this.handle = cx.focus_handle();
    this.tab = "overview";
    this.library = new Library;
    this.work = new WorkContextState;
    this.issues = new IssueState(cx);
    this.bundles = new Map;
    this.inFlight = new Set;
    this.again = new Set;
    this.activeMember = null;
    this.seenChange = 0;
    this.seenShown = 0;
    if (checking2())
      return;
    cx.spawn(async () => {
      for (;; ) {
        if (await nextCommand() === "focus") {
          this.handle.focus();
          setPanelFocus("agents", true);
        }
      }
    });
    cx.timer.every(WORK_MS, (ticked) => {
      if (this.tab === "overview" && panelShows("agents"))
        ticked.notify();
    });
    cx.timer.every(CLOCK_MS, (ticked) => {
      this.now = Date.now();
      ticked.notify();
    });
  }
  refreshMember(member) {
    const key = memberKeyOf(member);
    if (this.inFlight.has(key)) {
      this.again.add(key);
      return;
    }
    this.inFlight.add(key);
    this.bundles.set(key, { ...this.bundles.get(key) ?? emptyBundle(member), loading: true });
    this.cx.spawn(async (task) => {
      const next = await projectSnapshot(member.project.project.projectId, member.environmentId, member.machine).then((snap) => loadedBundle(this.bundles.get(key), snap, Date.now()), () => failedBundle(this.bundles.get(key)));
      this.bundles.set(key, next);
      this.inFlight.delete(key);
      if (this.again.delete(key) && mayRead(this.feed.state, this.feed.harnesses, member))
        this.refreshMember(member);
      task.notify();
    });
  }
  close() {
    setPanelFocus("agents", false);
    this.issues.close();
    this.handle.release();
  }
  onKeyDown(e, cx) {
    if (e.key === "escape" && this.issues.editing) {
      this.issues.editing = null;
      this.handle.focus();
      cx.stop_propagation();
      cx.notify();
      return;
    }
    if (e.keystroke !== "cmd-w")
      return;
    cx.stop_propagation();
    if (closeActivePanelTab()) {
      markPanelClosedNow();
      this.handle.focus();
      cx.notify();
    }
  }
  render() {
    const state = this.feed.state;
    const { chosen, member, key: nextKey, groups, sessions } = panelProject(state);
    const panel = readPanel(nextKey);
    const tab = panel.active;
    const previousKey = this.activeMember ? memberKeyOf(this.activeMember) : null;
    const inspector = isInspectorTab(tab) ? tab : this.tab;
    const shownAt = panelShownAt();
    const opened = this.tab !== inspector || shownAt !== this.seenShown;
    this.tab = inspector;
    this.seenShown = shownAt;
    this.activeMember = member;
    const canRead = !checking2() && member !== null && mayRead(state, this.feed.harnesses, member);
    if (canRead) {
      const existing = this.bundles.get(nextKey);
      if (!existing || opened || nextKey !== previousKey || member.project.changedAt !== this.seenChange) {
        this.refreshMember(member);
      }
      this.seenChange = member.project.changedAt;
    }
    const projectId = member?.project.project.projectId;
    const bundle = withFeedIssues(this.bundles.get(nextKey) ?? null, projectId, this.feed.issues);
    if (bundle !== null)
      this.bundles.set(nextKey, bundle);
    const query = this.tab === "issues" ? this.issues.search.value().trim() : "";
    const flipped = query ? this.issues.searchFolds : new Set(panel.flipped);
    const issueFilter = { query, flipped, view: panel.issuesView, statuses: this.issues.statuses };
    if (!checking2()) {
      const focused = this.handle.is_focused() || this.issues.inputFocused;
      const showing = this.tab === "issues" && panelShows("agents");
      if (showing && bundle && member) {
        this.issues.sync(member, bundle, state, canRead, issueFilter, focused);
      }
      setPanelFocus("agents", focused);
      const badges = inspectorBadges(chosen, bundle);
      if (panel.badges.agents !== badges.agents || panel.badges.issues !== badges.issues)
        updatePanel({ badges }, nextKey);
    }
    if (this.tab === "overview" && panelShows("agents")) {
      const focus = focusedVibestSession(groups, sessions, panes3());
      const session = focus !== null && focus.group.key === chosen?.group.key ? focus.session : chosen?.top ?? null;
      const directory = session !== null && session.session.environmentId === member?.environmentId ? session.session.directory : member?.project.project.directory;
      this.work.follow(member && member.machine !== undefined && directory ? { directory, on: member.machine, git: hasRepositories(member) } : null, this.cx);
    }
    this.library.follow(tab === "library" ? bundle?.info?.directory : undefined, member?.machine, this.cx);
    const ui = {
      tab: this.tab,
      now: this.now,
      flipped,
      library: this.library,
      work: this.work,
      attention: viewState.attention.get().filter((item) => item.projectId === projectId && item.environmentId === member?.environmentId),
      issueFilter,
      issues: this.issues,
      toggleIssuesView: (cx) => {
        updatePanel({ issuesView: panel.issuesView === "board" ? "list" : "board" });
        cx.notify();
      },
      handle: this.handle,
      focusPanel: (cx) => {
        this.handle.focus();
        setPanelFocus("agents", true);
        cx.notify();
      },
      onKeyDown: (e, cx) => this.onKeyDown(e, cx),
      toggleGroup: (status, cx) => {
        if (!flipped.delete(status))
          flipped.add(status);
        if (!query)
          updatePanel({ flipped: [...flipped] });
        cx.notify();
      },
      openArtifact: (rel) => {
        const folder = bundle?.info;
        if (folder && chosen && member && member.machine !== undefined)
          showPanelFile({ ...artifactFile(folder, rel, member.machine, chosen.group.label), shownAt: Date.now() }, true);
      }
    };
    return inspectorView(themeColors(), chosen, member, bundle, state, this.now, ui);
  }
}
export {
  Agents as default
};
