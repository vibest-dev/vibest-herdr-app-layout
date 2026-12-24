// packages/schema/src/text.ts
var MARK = "…";
var clusterStart = (text, index) => new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text.slice(0, index + 2)).containing(index)?.index ?? index;
var cut = (text, max, mark = MARK) => text.length <= max ? text : `${text.slice(0, clusterStart(text, Math.max(0, max - mark.length)))}${mark}`;
var cap = (items, max) => ({
  shown: items.slice(0, max),
  more: Math.max(0, items.length - max)
});

// packages/state/src/github-pull.ts
var GITHUB = "github.com/";
var githubRepositories = (repositories) => repositories.flatMap(({ path, identity }) => identity?.startsWith(GITHUB) ? [{ path, name: identity.slice(GITHUB.length) }] : []);

// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "The vibest layout needs updating to match vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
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

// packages/state/src/worktrees.ts
var trimmed = (path) => path.length > 1 ? path.replace(/\/+$/, "") : path;
var samePath = (a, b) => trimmed(a) === trimmed(b);
var parentOf = (path) => trimmed(path).replace(/\/[^/]*$/, "") || "/";
var ownsWorktree = (directory, worktree) => samePath(directory, worktree) || samePath(directory, parentOf(worktree));
var parseWorktrees = (porcelain) => porcelain.split(`

`).flatMap((block) => {
  const lines = block.split(`
`).filter(Boolean);
  const field = (name) => lines.find((line) => line.startsWith(`${name} `))?.slice(name.length + 1) ?? null;
  const path = field("worktree");
  if (path === null || lines.some((line) => line === "bare" || line.startsWith("prunable")))
    return [];
  return [{ path, branch: field("branch")?.replace(/^refs\/heads\//, "") ?? null, head: field("HEAD") ?? "" }];
});
var repositoriesOf = (paths) => paths.map((path) => ({ path, label: paths.length > 1 ? trimmed(path).split("/").at(-1) ?? path : null }));
var placeIn = (chosen, focus, page) => {
  const session = focus?.group.key === chosen.group.key ? focus.session : chosen.top;
  const member = page ? chosen.group.members.find((m) => m.environmentId === page.environmentId && m.project.project.projectId === page.projectId) : activeProjectMember(chosen.group, session);
  if (!member || member.machine === undefined)
    return null;
  const { directory: root, repositories } = member.project.project;
  const wanted = session?.session.directory ?? root;
  const owners = chosen.group.sessions.filter((s) => s.session.environmentId === member.environmentId && s.session.projectId === member.project.project.projectId).map((s) => ({ directory: s.session.directory, title: s.session.title }));
  const project = JSON.stringify([member.environmentId, root, member.machine]);
  return {
    session: session?.session,
    projectId: member.project.project.projectId,
    environmentId: member.environmentId,
    project,
    key: JSON.stringify([project, wanted]),
    root,
    repositories: repositoriesOf(repositories.map((r) => r.path)),
    github: githubRepositories(repositories),
    on: member.machine,
    wanted,
    owners
  };
};

// packages/state/src/changes.ts
var branchOptions = (worktrees, owners, repository) => worktrees.map((w) => {
  const branch = w.branch ?? `detached ${w.head.slice(0, 7)}`;
  const folder = trimmed(w.path).split("/");
  const leaf = folder.at(-1);
  const detachedTitle = leaf === repository ? folder.slice(-2).join("/") : leaf;
  return {
    key: w.path,
    path: w.path,
    ref: null,
    name: repository === null ? branch : `${repository} · ${branch}`,
    title: owners.find((s) => ownsWorktree(s.directory, w.path))?.title || (w.branch === null ? detachedTitle || w.path : null)
  };
});
var repositoryOptions = (list, owners) => {
  const checkedOut = new Set(list.worktrees.map((w) => w.branch));
  return [
    ...branchOptions(list.worktrees, owners, list.label),
    ...list.branches.filter((branch) => !checkedOut.has(branch)).map((branch) => ({
      key: `${list.path}#${branch}`,
      path: list.path,
      ref: branch,
      name: list.label === null ? branch : `${list.label} · ${branch}`,
      title: null
    }))
  ];
};
var shownBranch = (options, wanted, picked) => options.find((o) => o.key === picked) ?? options.find((o) => wanted !== null && ownsWorktree(wanted, o.path)) ?? options[0] ?? null;
var nextTarget = (previous, place, picks) => {
  if (place === null)
    return null;
  const picked = picks.get(place.project) ?? null;
  const key = picked === null ? place.key : JSON.stringify(["picked", place.project, picked]);
  if (previous?.key !== key)
    return { key, place, picked };
  previous.place = place;
  return previous;
};
var fileGroups = (staged, unstaged, commits) => [
  { kind: "staged", title: "Staged", files: staged },
  { kind: "unstaged", title: "Unstaged", files: unstaged },
  ...commits === null ? [] : [
    {
      kind: "commits",
      title: `${commits.count} commit${commits.count === 1 ? "" : "s"} ahead of ${commits.base}`,
      files: commits.files
    }
  ]
].filter((group) => group.files.length > 0);
var keptSelection = (groups, previous) => {
  const holds = (group) => group.files.some((f) => f.path === previous?.path);
  const home = groups.find((g) => g.kind === previous?.group && holds(g)) ?? groups.find(holds);
  const first = groups[0];
  if (previous !== null && home !== undefined)
    return { group: home.kind, path: previous.path };
  return first === undefined ? null : { group: first.kind, path: first.files[0].path };
};
var countLines = (text) => text ? text.split(`
`).length - Number(text.endsWith(`
`)) : 0;
var WIDE = /[\p{Ideographic}\p{Emoji_Presentation}\p{Extended_Pictographic}\u{1100}-\u{115f}\u{2e80}-\u{a4cf}\u{ac00}-\u{d7a3}\u{fe10}-\u{fe19}\u{fe30}-\u{fe6f}\u{ff01}-\u{ff60}\u{ffe0}-\u{ffe6}]/gu;
var displayColumns = (text) => text.length + (text.match(WIDE) ?? []).filter((glyph) => glyph.length === 1).length;
var untab = (text) => text.replace(/[^\t]*\t/g, (s) => s.slice(0, -1).padEnd(s.length - 1 - (s.length - 1) % 4 + 4));
var diffRows = (lines) => {
  let old = 0;
  let next = 0;
  return lines.map((line) => {
    const hunk = /^@@ -(\d+)(?:,\d+)? \+(\d+)/.exec(line);
    if (hunk) {
      old = Number(hunk[1]);
      next = Number(hunk[2]);
      return { kind: "@", text: line };
    }
    const text = untab(line.slice(1)) || " ";
    if (line.startsWith("-"))
      return { kind: "-", before: old++, text };
    if (line.startsWith("+"))
      return { kind: "+", after: next++, text };
    if (line.startsWith(" "))
      return { kind: " ", before: old++, after: next++, text };
    return { kind: "", text: line };
  });
};
var MAX_LINES = 1500;
var MAX_LINE = 4000;
var hunkLines = (diff, binary) => {
  const all = diff.replace(/\n$/, "").split(`
`);
  const first = all.findIndex((line) => line.startsWith("@@"));
  return first < 0 ? [binary ? "Binary file changed" : "No text diff available"] : all.slice(first);
};
var newFileLines = (text) => {
  if (text === null)
    return ["Cannot preview this file (binary, too large, or unreadable)"];
  if (text.includes("\x00"))
    return ["Binary file · no text diff"];
  const body = text.replace(/\n$/, "").split(`
`);
  return [`@@ -0,0 +1,${countLines(text)} @@`, ...body.map((line) => `+${line}`)];
};
var shownLines = (lines) => {
  const { shown, more } = cap(lines, MAX_LINES);
  return [...shown.map((line) => cut(line, MAX_LINE)), ...more > 0 ? [`… ${more} more lines`] : []];
};

// packages/state/src/git-refs.ts
var BASE_REFS = ["refs/heads/main", "refs/remotes/origin/HEAD", "refs/remotes/origin/main"];
var shortRef = (ref) => ref.replace(/^refs\/(heads|remotes)\//, "");
var compareBase = (forEachRef) => {
  const refs = new Map(forEachRef.split(`
`).filter(Boolean).map((line) => {
    const [name = "", target = ""] = line.split("\t");
    return [name, target];
  }));
  if (refs.has(BASE_REFS[0]))
    return shortRef(BASE_REFS[0]);
  const remoteDefault = refs.get(BASE_REFS[1]);
  if (remoteDefault)
    return shortRef(remoteDefault);
  return refs.has(BASE_REFS[2]) ? shortRef(BASE_REFS[2]) : null;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/index.ts
import { ScrollHandle } from "gpui-base";
import { View } from "gpui-kit";
import { checking as checking2, exec as exec2, readTextFile as readTextFile2, watchFolder } from "herdr";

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
import { run, setShared as setShared5, shared as shared6, window as window2 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window } from "herdr";
var liveLayout = () => {
  const raw = layout();
  if (!raw)
    return;
  return JSON.parse(JSON.stringify(raw));
};

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared, shared } from "herdr";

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
var worktreeOwners = async (projectId, environmentId) => {
  const page = await call("worktree.list", { projectId, environmentId });
  return page?.data.flatMap((project) => project.worktrees.flatMap((tree) => tree.sessions.map((s) => ({ directory: tree.path, title: s.title })))) ?? [];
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
var panelOpen = (child) => {
  const root = liveLayout();
  return findNode(root, WORKSPACE)?.active === "project-view" && findNode(root, RIGHT_PANEL)?.hidden !== true && findNode(root, RIGHT_STACK)?.active === child;
};
var panelShows = (child) => Boolean(window2()?.visible) && panelOpen(child);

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

// apps/vibest-herdr-app-layout/src/shared/worktree-place.ts
import { panes as panes2 } from "herdr";
var worktreePlace = (state) => {
  const { chosen, groups } = panelProject(state);
  if (chosen === null)
    return null;
  const page = pagePlace(() => groups);
  const focus = page ? null : focusedVibestSession(groups, state.sessions, panes2());
  return placeIn(chosen, focus, page);
};

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/view.ts
import { Checkbox, h_flex as h_flex2, Popover, Scrollbar, v_flex, v_virtual_list } from "gpui-base";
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
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);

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
var PANEL_INSET = 6;
var CONTROL_INSET_X = 8;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;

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
var INLINE_ICON = 14;
var icon = (name) => name.endsWith(".svg") ? name : `mods/workspace-chrome/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.selected)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_SIZE = 14;
var HERDR_TERMINAL_FONT = "JetBrains Mono";
var terminalFont = () => String(settings().font ?? "");
var monoFont = () => terminalFont() || HERDR_TERMINAL_FONT;
var terminalFontSize = () => Number(settings().font_size ?? HERDR_TERMINAL_SIZE);
var BODY = 14;
var META = 12;

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/view.ts
var HEADER_H = 36;
var NO_BASE = "No main or origin/main to compare this branch's commits against";
var FILE_ROW_H = 26;
var PICKER_W = 320;
var PICKER_MAX_H = 360;
var rowHeight = (size) => Math.ceil(size * 1.8);
var charWidth = (size) => size * 0.64;
var statusColor = (t, status) => ({ A: t.ansi2, D: t.ansi1, U: t.ansi1, M: t.blocked })[status];
var branchLabel = (t, option) => v_flex().min_w(0).child(div2().truncate().text_size(BODY).text_color(t.foreground).child(option.title ?? option.name)).when(option.title !== null, (el) => el.child(div2().truncate().text_size(META).text_color(t.dim).child(option.name)));
var picker = (t, ui) => {
  const shown = ui.shown;
  const trigger = button("changes-branch", "Choose branch or worktree").h(HIT_BOX).min_w(0).px(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => ui.setPickerOpen(!ui.pickerOpen, cx)).child(svg3(icon("git-branch")).size(INLINE_ICON).flex_none().text_color(t.muted)).child(div2().min_w(0).truncate().text_size(BODY).font_medium().child(shown === null ? "Branch" : shown.title ?? shown.name)).when(shown?.title != null, (el) => el.child(div2().min_w(0).truncate().text_size(META).text_color(t.dim).child(shown.name))).child(svg3(icon("chevron-down")).size(INLINE_ICON).flex_none().text_color(t.dim));
  const list = v_flex().id("changes-branches").role("menu").w(PICKER_W).max_h(PICKER_MAX_H).overflow_y_scroll().p(INLINE_GAP_TIGHT).gap(2).rounded(RADIUS).border_1().border_color(t.border).bg(t.popover).shadow_lg().children(ui.options.map((option) => Checkbox.new(`changes-branch-${option.key}`).role("menu_item_radio").checked(option.key === shown?.key).accessibility_label([option.title, option.name].filter(Boolean).join(", ")).px(CONTROL_INSET_X).py(INLINE_GAP_TIGHT).rounded(RADIUS).cursor_pointer().when(option.key === shown?.key, (el) => el.bg(t.selected)).hover((s) => s.bg(t.hover)).on_change((_checked, cx) => ui.pickBranch(option.key, cx)).child(branchLabel(t, option))));
  return Popover.new("changes-branch-picker").anchor("top_left").open(ui.pickerOpen).on_open_change((open, cx) => ui.setPickerOpen(open, cx)).trigger(trigger).content(list);
};
var emptyNote = (ui) => {
  if (!ui.hasProject)
    return "Open a project to see its changes";
  if (ui.error !== null)
    return ui.error;
  if (ui.loading || ui.shown === null)
    return "Loading changes…";
  if (ui.noBase)
    return NO_BASE;
  return "No changes on this branch";
};
var lineCounts = (t, el, add, del) => el.when(add > 0, (row) => row.child(div2().flex_none().text_size(META).text_color(t.ansi2).child(`+${add}`))).when(del > 0, (row) => row.child(div2().flex_none().text_size(META).text_color(t.ansi1).child(`−${del}`)));
var groupHeader = (t, group) => lineCounts(t, h_flex2().h(FILE_ROW_H).flex_none().px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().text_size(META).child(div2().min_w(0).truncate().font_medium().text_color(t.muted).child(group.title)).child(div2().flex_none().text_color(t.dim).child(String(group.files.length))).child(div2().flex_1()), group.files.reduce((n, f) => n + f.add, 0), group.files.reduce((n, f) => n + f.del, 0));
var fileRow = (t, ui, group, f) => {
  const parts = f.path.split("/");
  const name = parts.pop() ?? f.path;
  const open = ui.open?.group === group.kind && ui.open.path === f.path;
  const row = button(`change-${group.kind}-${f.path}`, "Show diff for", f.path).h(FILE_ROW_H).flex_none().px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().tooltip(f.path).selected(open).when(open, (el) => el.bg(t.border)).when(!open, (el) => el.hover((s) => s.bg(t.hover))).on_click((_e, cx) => ui.pickFile({ group: group.kind, path: f.path }, cx)).child(div2().w(INLINE_ICON).flex_none().text_size(META).text_color(statusColor(t, f.status)).child(f.status)).child(h_flex2().flex_1().min_w(0).child(div2().min_w(0).text_color(t.dim).truncate().child(parts.length > 0 ? `${parts.join("/")}/` : "")).child(div2().flex_shrink_0().max_w_full().truncate().child(name)));
  return lineCounts(t, row, f.add, f.del);
};
var GUTTER_GAP = 10;
var lineNumber = (t, value, width) => div2().w(width).flex_none().text_right().text_color(t.dim).child(value === undefined ? "" : String(value));
var tint = (t, kind) => {
  const tints = { "+": `${t.ansi2}18`, "-": `${t.ansi1}18` };
  return tints[kind] ?? null;
};
var diffRow = (t, row, size, column, scrolled) => {
  const height = rowHeight(size);
  const gutter = column * 2 + GUTTER_GAP * 2;
  const shade = tint(t, row.kind);
  if (row.kind === "@")
    return readable("hunk", row.text).w_full().pl(gutter).h(height).flex_none().truncate().bg(t.raised).text_color(t.dim);
  return div2().relative().w_full().h(height).flex_none().when(shade !== null, (el) => el.bg(shade)).child(readable("line", row.text, `${row.kind} ${row.text}`).size_full().pl(gutter).truncate()).child(div2().absolute().top(0).left(scrolled).h_full().bg(t.background).child(h_flex2().h_full().gap(GUTTER_GAP).pr(GUTTER_GAP).when(shade !== null, (el) => el.bg(shade)).child(lineNumber(t, row.before, column)).child(lineNumber(t, row.after, column))));
};
var statusName = { A: "Added", M: "Modified", D: "Deleted", U: "Unmerged" };
var fileHeader = (t, file) => h_flex2().h(FILE_ROW_H).flex_none().px(PANEL_INSET + CONTROL_INSET_X).gap(INLINE_GAP).items_center().border_b(1).border_color(t.border).text_size(META).tooltip(file.path).child(div2().flex_none().text_color(statusColor(t, file.status)).child(statusName[file.status])).child(div2().min_w(0).truncate().font_medium().text_color(t.foreground).child(file.path));
var changesView = (t, ui) => {
  const size = terminalFontSize();
  const column = Math.ceil(ui.gutterChars * charWidth(size)) + 2;
  const gutter = column * 2 + GUTTER_GAP * 2;
  const openFile = ui.groups.find((g) => g.kind === ui.open?.group)?.files.find((f) => f.path === ui.open?.path) ?? null;
  const rows = ui.groups.reduce((n, g) => n + 1 + g.files.length, 0);
  const baseNote = ui.noBase ? [
    readable("changes-no-base", NO_BASE).h(FILE_ROW_H).flex_none().px(CONTROL_INSET_X).items_center().text_size(META).text_color(t.dim)
  ] : [];
  const font = monoFont();
  return v_flex().id("changes").size_full().min_h(0).overflow_hidden().bg(t.background).text_color(t.foreground).text_size(BODY).child(h_flex2().h(HEADER_H).flex_none().px(PANEL_INSET).gap(INLINE_GAP).items_center().border_b(1).border_color(t.border).when(ui.hasProject, (el) => el.child(picker(t, ui))).child(div2().flex_1()).when(ui.hasProject, (el) => el.child(iconButton(t, "changes-refresh", "mods/vibest-agents/refresh-cw.svg", "Refresh changes", ui.refresh).tooltip("Refresh changes")))).when(rows === 0, (el) => el.child(readable("changes-note", emptyNote(ui)).px(PANEL_INSET + INLINE_GAP).py(10).text_color(t.dim))).when(rows > 0, (el) => el.child(div2().flex_1().min_h(44).max_h((rows + baseNote.length) * FILE_ROW_H + 12).relative().border_b(1).border_color(t.border).child(v_flex().id("changes-list").absolute().inset_0().overflow_y_scroll().p(PANEL_INSET).children(ui.groups.flatMap((group) => [
    groupHeader(t, group),
    ...group.files.map((f) => fileRow(t, ui, group, f))
  ])).children(baseNote)).child(Scrollbar.vertical("changes-list").absolute().inset_0())).when(openFile !== null, (row) => row.child(fileHeader(t, openFile))).child(div2().flex_1().min_h(0).relative().font_family(font).text_size(size).child(div2().id("changes-diff-x").size_full().overflow_x_scrollbar().track_scroll(ui.diffX).child(div2().w_full().min_w(Math.max(300, ui.longest * charWidth(size) + gutter + 20)).h_full().child(v_virtual_list("changes-diff", ui.rows.length, rowHeight(size), (i) => String(i), (range) => {
    const scrolled = ui.diffX.offset().x;
    return ui.rows.slice(range.start, range.end).map((row) => diffRow(t, row, size, column, scrolled));
  }).size_full()))).child(Scrollbar.vertical("changes-diff").viewport_from_layout().absolute().inset_0())));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-changes/index.ts
var CHILD = "changes";
var REFRESH_MS = 1e4;
var TICK_MS = 1000;
var WATCH_MS = 2000;

class Changes extends View {
  cx;
  feed;
  target = null;
  picks = new Map;
  pickerOpen = false;
  history = null;
  lists = [];
  shown = null;
  groups = [];
  open = null;
  base = null;
  rows = [];
  longest = 0;
  gutterChars = 4;
  loading = false;
  error = null;
  at = 0;
  touched = false;
  watched = null;
  diffX;
  init(_props, cx) {
    this.cx = cx;
    this.feed = new SharedVibestState;
    this.diffX = ScrollHandle.new();
    if (checking2())
      return;
    cx.timer.every(TICK_MS, (tick) => {
      if (this.target !== null && panelShows(CHILD) && !this.loading && this.due())
        tick.notify();
    });
  }
  close() {
    this.unwatch();
  }
  due() {
    return this.at === 0 || Date.now() - this.at > (this.touched ? WATCH_MS : REFRESH_MS);
  }
  follow(place) {
    const before = this.target;
    const owners = new Set(before?.place.owners.map((o) => o.directory));
    const next = nextTarget(before, place, this.picks);
    this.target = next;
    if (next !== null && next === before) {
      if (next.place.owners.some((o) => !owners.has(o.directory)))
        this.at = 0;
      return;
    }
    this.unwatch();
    this.lists = [];
    this.shown = null;
    this.groups = [];
    this.open = null;
    this.setLines([]);
    this.loading = false;
    this.error = null;
    this.at = 0;
  }
  refresh() {
    const target = this.target;
    if (target === null || this.loading)
      return;
    this.loading = true;
    this.at = Date.now();
    this.touched = false;
    this.cx.spawn(async (task) => {
      try {
        const { place, picked } = target;
        const lists = await Promise.all(place.repositories.map(async ({ path, label }) => {
          const [porcelain, heads] = await Promise.all([
            git(path, place.on, ["worktree", "list", "--porcelain"]),
            git(path, place.on, ["for-each-ref", "--format=%(refname:short)", "refs/heads"])
          ]);
          return { path, label, worktrees: parseWorktrees(porcelain), branches: heads.split(`
`).filter(Boolean) };
        }));
        const branch = shownBranch(lists.flatMap((list) => repositoryOptions(list, [])), place.wanted, picked);
        if (branch === null)
          throw new Error("no worktree");
        const where = { path: branch.path, on: place.on };
        const base = compareBase(await git(branch.path, place.on, ["for-each-ref", "--format=%(refname)%09%(symref)", ...BASE_REFS]));
        const commits = base === null ? null : await this.commitRange(where, base, branch.ref ?? "HEAD");
        const working = branch.ref === null;
        const [staged, unstaged, committed] = await Promise.all([
          working ? readChanged(where.path, where.on, ["--cached"], false) : [],
          working ? readChanged(where.path, where.on, [], true) : [],
          commits === null ? [] : readChanged(where.path, where.on, commits.range, false)
        ]);
        if (this.target !== target)
          return;
        this.lists = lists;
        this.shown = { key: branch.key, ...where, commits: commits?.range ?? null };
        this.groups = fileGroups(staged, unstaged, commits === null || base === null ? null : { count: commits.count, base, files: committed });
        this.base = base;
        this.open = keptSelection(this.groups, this.open);
        if (this.open === null)
          this.setLines([]);
        else
          await this.load(this.open, target);
        this.error = null;
        this.watch(branch.path, place.on);
      } catch {
        if (this.target === target)
          this.error = "Can't read this branch's changes";
      } finally {
        if (this.target === target)
          this.loading = false;
        task.notify();
      }
    });
  }
  async commitRange({ path, on }, compared, tip) {
    const merged = await exec2("git", [...READ, "merge-base", compared, tip], { cwd: path, on });
    if (merged.code !== 0)
      return null;
    const base = merged.stdout.trim();
    const count = Number(await git(path, on, ["rev-list", "--count", `${base}..${tip}`, "--"]));
    return count > 0 ? { count, range: [base, tip] } : null;
  }
  against(group) {
    if (group === "staged")
      return ["--cached"];
    return group === "commits" ? this.shown?.commits ?? [] : [];
  }
  async load(open, target) {
    const shown = this.shown;
    const file = this.groups.find((g) => g.kind === open.group)?.files.find((f) => f.path === open.path);
    if (shown === null || file === undefined)
      return;
    const lines = file.fresh ? newFileLines(await readTextFile2(`${shown.path}/${file.path}`, { on: shown.on }).catch(() => null)) : hunkLines(await git(shown.path, shown.on, [
      "diff",
      ...this.against(open.group),
      "--no-ext-diff",
      "--no-textconv",
      "--no-color",
      "--",
      file.path
    ]), file.binary);
    if (this.target === target && this.open === open)
      this.setLines(shownLines(lines));
  }
  watch(path, on) {
    if (on !== null || this.watched?.path === path)
      return;
    this.unwatch();
    const watched = { path, pending: null };
    this.watched = watched;
    this.cx.spawn(async () => {
      try {
        while (this.watched === watched) {
          watched.pending = watchFolder(path);
          const changed = await watched.pending;
          if (changed.length > 0)
            this.touched = true;
        }
      } catch {
        if (this.watched === watched)
          this.watched = null;
      }
    });
  }
  unwatch() {
    this.watched?.pending?.cancel();
    this.watched = null;
  }
  setLines(lines) {
    this.rows = diffRows(lines);
    this.longest = Math.max(0, ...this.rows.map((row) => displayColumns(row.text)));
    this.gutterChars = Math.max(3, String(Math.max(0, ...this.rows.map((row) => Math.max(row.before ?? 0, row.after ?? 0)))).length);
  }
  loadOwners(place) {
    const detached = this.lists.flatMap(({ worktrees }) => worktrees.filter((w) => w.branch === null).map((w) => w.path));
    const key = JSON.stringify([place.project, ...detached]);
    if (detached.length === 0 || this.history?.key === key)
      return;
    this.history = { project: place.project, key, owners: [] };
    this.cx.spawn(async (task) => {
      const owners = await worktreeOwners(place.projectId, place.environmentId).catch(() => []);
      if (this.history?.key === key)
        this.history.owners = owners;
      task.notify();
    });
  }
  pickBranch(key, cx) {
    const target = this.target;
    this.pickerOpen = false;
    if (target !== null)
      this.picks.set(target.place.project, key);
    cx.notify();
  }
  pickFile(open, cx) {
    const target = this.target;
    if (target === null || this.open?.group === open.group && this.open.path === open.path)
      return;
    this.open = open;
    this.setLines([]);
    this.cx.spawn(async (task) => {
      await this.load(open, target).catch(() => {
        if (this.target === target && this.open === open)
          this.setLines(["Cannot preview this diff (too large or unreadable)"]);
      });
      task.notify();
    });
    cx.notify();
  }
  render() {
    if (!checking2()) {
      this.follow(worktreePlace(this.feed.state));
      if (this.target !== null && panelShows(CHILD) && this.due())
        this.refresh();
    }
    const place = this.target?.place;
    if (this.pickerOpen && place)
      this.loadOwners(place);
    const owners = place?.owners ?? [];
    const known = this.history && this.history.project === place?.project ? [...owners, ...this.history.owners] : owners;
    const options = this.lists.flatMap((list) => repositoryOptions(list, known));
    return changesView(themeColors(), {
      hasProject: this.target !== null,
      options,
      shown: options.find((o) => o.key === this.shown?.key) ?? null,
      groups: this.groups,
      noBase: this.shown !== null && this.base === null,
      open: this.open,
      rows: this.rows,
      longest: this.longest,
      gutterChars: this.gutterChars,
      diffX: this.diffX,
      loading: this.loading,
      error: this.error,
      pickerOpen: this.pickerOpen,
      setPickerOpen: (open, cx) => {
        this.pickerOpen = open;
        cx.notify();
      },
      pickBranch: (key, cx) => this.pickBranch(key, cx),
      pickFile: (open, cx) => this.pickFile(open, cx),
      refresh: (cx) => {
        this.refresh();
        cx.notify();
      }
    });
  }
}
export {
  Changes as default
};
