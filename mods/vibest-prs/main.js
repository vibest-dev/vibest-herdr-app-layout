// packages/state/src/github-pull.ts
var githubPull = (url) => {
  const match = /^https?:\/\/github\.com\/([^/]+\/[^/]+)\/pull\/(\d+)(?:[/?#]|$)/i.exec(url);
  return match ? { repository: match[1].toLowerCase(), number: match[2] } : null;
};
var PULL_STATES = ["open", "draft", "merged", "closed"];
var PULL_LABELS = {
  open: "Open",
  draft: "Draft",
  merged: "Merged",
  closed: "Closed"
};
var pullColor = (t, state) => ({ open: t.ansi2, draft: t.muted, merged: t.ansi5, closed: t.ansi1 })[state];
var GITHUB = "github.com/";
var githubRepositories = (repositories) => repositories.flatMap(({ path, identity }) => identity?.startsWith(GITHUB) ? [{ path, name: identity.slice(GITHUB.length) }] : []);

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
var withPullStates = (state, states) => {
  const update = (file) => {
    const next = file.pull ? states.get(file.path) : undefined;
    return file.pull && next && next !== file.pull.state ? { ...file, pull: { ...file.pull, state: next } } : file;
  };
  const files = state.files.map(update);
  if (files.every((file, i) => file === state.files[i]))
    return state;
  return {
    ...state,
    files,
    preview: state.preview && update(state.preview),
    active: isPanelTab(state.active) ? state.active : update(state.active)
  };
};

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

// packages/state/src/pulls.ts
var BLOCKERS = ["checks", "conflicts", "changes"];
var BLOCKER_LABELS = {
  checks: "Failing checks",
  conflicts: "Merge conflicts",
  changes: "Changes requested"
};
var ROW = `fragment Row on PullRequest {
  number title url state isDraft additions deletions updatedAt headRefName mergeable reviewDecision
  commits(last: 1) { nodes { commit { statusCheckRollup { state } } } }
}`;
var repository = (name, index, fields) => {
  const [owner, repo] = name.split("/");
  return `r${index}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(repo)}) { ${fields} }`;
};
var connection = (state) => `${state.toLowerCase()}: pullRequests(first: 100, states: ${state}, orderBy: {field: UPDATED_AT, direction: DESC}) { totalCount nodes { ...Row } }`;
var listQuery = (names) => `query { ${names.map((name, i) => repository(name, i, ["OPEN", "MERGED", "CLOSED"].map(connection).join(" "))).join(" ")} } ${ROW}`;
var pullState = (state, draft) => state === "MERGED" ? "merged" : state === "CLOSED" ? "closed" : draft ? "draft" : "open";
var blockers = (pull) => {
  const checks = pull.commits.nodes[0]?.commit.statusCheckRollup?.state;
  return [
    ...checks === "FAILURE" || checks === "ERROR" ? ["checks"] : [],
    ...pull.mergeable === "CONFLICTING" ? ["conflicts"] : [],
    ...pull.reviewDecision === "CHANGES_REQUESTED" ? ["changes"] : []
  ];
};
var reply = (json) => {
  const parsed = JSON.parse(json);
  if (parsed.errors?.length)
    throw new Error(parsed.errors[0].message);
  return parsed.data;
};
var CONNECTIONS = ["open", "merged", "closed"];
var pullRows = (json, repos, owners) => {
  const data = reply(json);
  const page = (index, c) => data[`r${index}`][c];
  const sum = (c) => ({
    loaded: repos.reduce((n, _, i) => n + page(i, c).nodes.length, 0),
    total: repos.reduce((n, _, i) => n + page(i, c).totalCount, 0)
  });
  const rows = repos.flatMap(({ name, worktrees }, index) => {
    const agent = (branch) => {
      const tree = worktrees.find((w) => w.branch === branch);
      return tree && owners.find((owner) => ownsWorktree(owner.directory, tree.path))?.title || null;
    };
    const { open, merged, closed } = data[`r${index}`];
    return [...open.nodes, ...merged.nodes, ...closed.nodes].map((pull) => ({
      url: pull.url,
      repository: name,
      number: pull.number,
      title: pull.title,
      state: pullState(pull.state, pull.isDraft),
      additions: pull.additions,
      deletions: pull.deletions,
      updatedAt: Date.parse(pull.updatedAt),
      blockers: blockers(pull),
      agent: agent(pull.headRefName)
    }));
  });
  return { rows, totals: { open: sum("open"), merged: sum("merged"), closed: sum("closed") } };
};
var filtering = ({ query, states, blockers, agents }) => query.trim() !== "" || states.size + blockers.size + agents.size > 0;
var connectionOf = (state) => state === "draft" ? "open" : state;
var truncated = ({ loaded, total }) => loaded < total;
var groupCount = (state, shown, totals, filtered) => {
  const page = totals[connectionOf(state)];
  if (filtered || !truncated(page))
    return String(shown);
  return state === "open" || state === "draft" ? `${shown}+` : `${shown} of ${page.total}`;
};
var searchedNote = (totals) => {
  const cut = CONNECTIONS.flatMap((c) => truncated(totals[c]) ? [`${totals[c].loaded} ${c}`] : []);
  return cut.length ? `Only the newest ${cut.join(", ")} pull requests were searched.` : "";
};
var toggleFold = (folds, searching, state) => {
  const set = searching ? folds.search : folds.expanded;
  if (!set.delete(state))
    set.add(state);
};
var keepAvailable = (selected, available) => {
  for (const value of selected)
    if (!available.includes(value))
      selected.delete(value);
};
var matches = (row, { query, states, blockers, agents }) => {
  const text = query.trim().toLowerCase().replace(/^#/, "");
  return (!text || row.title.toLowerCase().includes(text) || String(row.number).startsWith(text)) && (!states.size || states.has(row.state)) && (!blockers.size || row.blockers.some((b) => blockers.has(b))) && (!agents.size || row.agent !== null && agents.has(row.agent));
};
var pullGroups = (list, filter, folds) => {
  const shown = list.rows.filter((row) => matches(row, filter)).sort((a, b) => b.updatedAt - a.updatedAt);
  const searching = filter.query.trim() !== "";
  const filtered = filtering(filter);
  return PULL_STATES.flatMap((state) => {
    const rows = shown.filter((row) => row.state === state);
    const folded = searching ? folds.search.has(state) : !folds.expanded.has(state);
    return rows.length ? [{ state, rows, count: groupCount(state, rows.length, list.totals, filtered), folded }] : [];
  });
};
var shownOf = (shown, total, noun) => shown < total ? `Showing the first ${shown} of ${total} ${noun}.` : "";
var pullAgents = (rows) => [...new Set(rows.flatMap((row) => row.agent === null ? [] : [row.agent]))].sort();
var checkState = (node) => {
  const value = node.__typename === "CheckRun" ? node.conclusion : node.state;
  if (value === "SUCCESS" || value === "NEUTRAL" || value === "SKIPPED")
    return "pass";
  if (!value || value === "PENDING" || value === "EXPECTED")
    return "pending";
  return "fail";
};
var detailQuery = (name, number) => `query { ${repository(name, 0, `pullRequest(number: ${number}) {
      number title url state isDraft body author { login } headRefName baseRefName additions deletions
      files(first: 100) { totalCount nodes { path additions deletions } }
      commits(first: 100) { totalCount nodes { commit { abbreviatedOid messageHeadline committedDate author { name user { login } } } } }
      tip: commits(last: 1) { nodes { commit { statusCheckRollup { contexts(first: 100) { totalCount nodes {
        __typename ... on CheckRun { name conclusion } ... on StatusContext { context state }
      } } } } } }
      reviews(first: 100) { totalCount nodes { author { login } state body submittedAt } }
    }`)} }`;
var REVIEW_LABELS = new Map([
  ["APPROVED", "Approved"],
  ["CHANGES_REQUESTED", "Requested changes"],
  ["COMMENTED", "Commented"],
  ["DISMISSED", "Dismissed"],
  ["PENDING", "Pending"]
]);
var pullDetail = (json) => {
  const pull = reply(json).r0.pullRequest;
  if (!pull)
    throw new Error("Pull request not found");
  const contexts = pull.tip.nodes[0]?.commit.statusCheckRollup?.contexts;
  const checks = (contexts?.nodes ?? []).map((node) => ({
    name: (node.__typename === "CheckRun" ? node.name : node.context) ?? "",
    state: checkState(node)
  }));
  return {
    number: pull.number,
    title: pull.title,
    url: pull.url,
    state: pullState(pull.state, pull.isDraft),
    body: pull.body,
    author: pull.author?.login ?? null,
    head: pull.headRefName,
    base: pull.baseRefName,
    additions: pull.additions,
    deletions: pull.deletions,
    files: pull.files.nodes,
    fileCount: pull.files.totalCount,
    commitCount: pull.commits.totalCount,
    commits: pull.commits.nodes.map(({ commit }) => ({
      oid: commit.abbreviatedOid,
      headline: commit.messageHeadline,
      at: Date.parse(commit.committedDate),
      author: commit.author?.user?.login ?? commit.author?.name ?? null
    })),
    checks,
    checkCount: contexts?.totalCount ?? 0,
    passed: checks.filter((check) => check.state === "pass").length,
    reviewCount: pull.reviews.totalCount,
    reviews: pull.reviews.nodes.map((review) => ({
      author: review.author?.login ?? null,
      state: REVIEW_LABELS.get(review.state) ?? review.state,
      body: review.body,
      at: review.submittedAt === null ? null : Date.parse(review.submittedAt)
    }))
  };
};
var OFFLINE = "Offline";
var install = (machine) => `Install the GitHub CLI on ${machine ?? "this machine"}`;
var ghNotStarted = (error, machine) => /no such file|not found|not installed|enoent/i.test(error) ? install(machine) : OFFLINE;
var ghFailed = (code, stderr, machine) => {
  if (code === 127)
    return install(machine);
  return code === 4 || /gh auth login|HTTP 401|bad credentials/i.test(stderr) ? `Run gh auth login on ${machine ?? "this machine"}` : OFFLINE;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/index.ts
import { InputState } from "gpui-base";
import { View } from "gpui-kit";
import { exec } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared5, shared as shared6, window as window2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/live-layout.ts
import { layout, window } from "herdr";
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
var updatePanel = (patch, key = panelProject().key) => {
  viewState.panels.setIfChanged(patchPanel(viewState.panels.get(), key, patch));
};
var panelOpen = (child) => {
  const root = liveLayout();
  return findNode(root, WORKSPACE)?.active === "project-view" && findNode(root, RIGHT_PANEL)?.hidden !== true && findNode(root, RIGHT_STACK)?.active === child;
};
var panelShows = (child) => Boolean(window2()?.visible) && panelOpen(child);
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
var showPanelFile = (file, keep = false) => showItem(file, keep);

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

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/github.ts
class GitHubNotice extends Error {
}
var TIMEOUT = 15000;

class GitHub {
  run;
  constructor(run) {
    this.run = run;
  }
  async exec(place, command, args, cwd = place.cwd) {
    try {
      return await this.run(command, args, { cwd, on: place.on, timeout: TIMEOUT });
    } catch (error) {
      throw new GitHubNotice(ghNotStarted(String(error), place.on));
    }
  }
  async graphql(place, query) {
    const result = await this.exec(place, "gh", ["api", "graphql", "--hostname", "github.com", "-f", `query=${query}`]);
    if (result.code === 0)
      return result.stdout;
    throw new GitHubNotice(ghFailed(result.code, result.stderr, place.on));
  }
  async list(place) {
    const repos = await Promise.all(place.repositories.map(async ({ path, name }) => {
      const trees = await this.exec(place, "git", ["worktree", "list", "--porcelain"], path).catch(() => null);
      return { name, worktrees: trees?.code === 0 ? parseWorktrees(trees.stdout) : [] };
    }));
    return pullRows(await this.graphql(place, listQuery(repos.map((r) => r.name))), repos, place.owners);
  }
  async detail(place, repository, number) {
    return pullDetail(await this.graphql(place, detailQuery(repository, number)));
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/pull-view.ts
import { h_flex as h_flex4, HoverCard, TextView, v_flex as v_flex3 } from "gpui-base";
import { div as div4, svg as svg5 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var tabItem = (id, name, selected) => Tab.new(id).accessibility_label(name).selected(selected).justify_start().line_height(GPUI_LINE_HEIGHT);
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
var CARD_INSET_X = 12;
var CARD_INSET_Y = 6;
var CONTROL_INSET_X = 8;
var SECTION_GAP = 8;
var CARD_STACK_GAP = 4;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var HEADING_HEIGHT = 28;
var CARD_ROW_HEIGHT = 36;
var hoverFill = (t) => `${t.border}80`;
var cardTab = (t, el, on) => el.rounded(RADIUS).when(on, (s) => s.bg(t.selected).border(1).border_color(t.border).text_color(t.foreground)).when(!on, (s) => s.text_color(t.muted).hover((h) => h.bg(t.hover).text_color(t.foreground)));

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
var TITLE = 18;
var SECTION = 13;
var BODY = 14;
var META = 12;

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/view.ts
import { Checkbox, h_flex as h_flex3, Input, Popover, v_flex as v_flex2 } from "gpui-base";
import { div as div3, svg as svg4 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/card.ts
import { h_flex as h_flex2, v_flex } from "gpui-base";
import { div as div2, svg as svg3 } from "gpui-kit";
var chevron = (shown) => svg3(icon(shown ? "chevron-down" : "chevron-right")).size(INLINE_ICON).flex_none();

// apps/vibest-herdr-app-layout/src/shared/panel-icons.ts
var PULL_ICONS = {
  open: "mods/vibest-agents/pull-request.svg",
  draft: "mods/vibest-prs/pull-request-draft.svg",
  merged: "mods/vibest-prs/git-merge.svg",
  closed: "mods/vibest-prs/pull-request-closed.svg"
};

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/view.ts
var pullIcon = (t, state) => svg4(PULL_ICONS[state]).size(INLINE_ICON).flex_none().text_color(pullColor(t, state));
var lineCounts = (t, additions, deletions, size = BODY) => h_flex3().flex_none().gap(INLINE_GAP_TIGHT).text_size(size).child(div3().text_color(t.ansi2).child(`+${additions}`)).child(div3().text_color(t.ansi1).child(`-${deletions}`));
var row = (t, ui, pull) => {
  const done = pull.state === "merged" || pull.state === "closed";
  const number = ui.manyRepositories ? `${pull.repository} #${pull.number}` : String(pull.number);
  return button("pull-" + pull.url, controlName(`#${pull.number}`, pull.title)).w_full().min_w(0).flex_none().min_h(58).px(CONTROL_INSET_X).py(CARD_INSET_Y).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().hover((el) => el.bg(t.hover)).tooltip(`#${pull.number} · ${pull.title}`).on_click((event, cx) => {
    ui.open(pull, event.click_count === 2);
    cx.notify();
  }).child(div3().w(CHROME_ICON).flex_none().child(pullIcon(t, pull.state))).child(v_flex2().flex_1().min_w(0).child(div3().min_w(0).truncate().text_size(BODY).text_color(done ? t.muted : t.foreground).when(done, (el) => el.line_through()).child(pull.title)).child(div3().min_w(0).truncate().text_size(META).text_color(t.dim).child(number))).child(lineCounts(t, pull.additions, pull.deletions)).child(div3().flex_none().min_w(36).text_size(BODY).text_color(t.dim).text_right().child(relativeTime(pull.updatedAt, ui.now)));
};
var heading = (t, ui, group) => button("prs-group-" + group.state, group.folded ? "Expand" : "Collapse", PULL_LABELS[group.state]).flex_none().h(CARD_ROW_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).bg(t.hover).text_size(SECTION).hover((s) => s.bg(hoverFill(t))).cursor_pointer().on_click((_, cx) => ui.toggleGroup(group.state, cx)).child(chevron(!group.folded).text_color(t.dim)).child(pullIcon(t, group.state)).child(div3().font_semibold().text_color(t.foreground).child(PULL_LABELS[group.state])).child(readable("count", group.count).text_size(META).text_color(t.dim));
var menuBox = (t) => v_flex2().w(208).p(PANEL_INSET).rounded(RADIUS).border_1().border_color(t.border).shadow_md().bg(t.popover).text_color(t.foreground).text_size(BODY).on_mouse_down("left", (_, cx) => cx.stop_propagation());
var menuItem = (t, el) => el.h(32).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover));
var choices = (t, ui, kind, options) => menuBox(t).id("prs-filter-" + kind).role("menu").child(menuItem(t, button("prs-filter-back", "Back to filters").role("menu_item")).text_color(t.muted).on_click((_, cx) => ui.setMenu("filter", cx)).child(svg4(icon("chevron-left")).size(INLINE_ICON)).child("Filter")).when(!options.length, (el) => el.child(readable("prs-filter-none", "No agents").px(CONTROL_INSET_X).text_color(t.muted))).children(options.map(({ value, label, mark }) => {
  const on = ui[kind].has(value);
  return menuItem(t, Checkbox.new(`prs-choice-${kind}-${value}`).h_flex().role("menu_item_check_box").checked(on).accessibility_label(controlName("Filter by", label))).on_change((_, cx) => {
    cx.stop_propagation();
    ui.toggleFilter(kind, value, cx);
  }).when(!!mark, (el) => el.child(mark)).child(div3().flex_1().min_w(0).truncate().child(label)).child(div3().size(INLINE_ICON).rounded(3).border_1().border_color(t.border).when(on, (el) => el.child(svg4(icon("check")).size_full().text_color(t.foreground))));
}));
var filterMenu = (t, ui) => {
  if (ui.menu === "status")
    return choices(t, ui, "states", PULL_STATES.map((state) => ({ value: state, label: PULL_LABELS[state], mark: pullIcon(t, state) })));
  if (ui.menu === "blockers")
    return choices(t, ui, "blockers", BLOCKERS.map((b) => ({ value: b, label: BLOCKER_LABELS[b] })));
  if (ui.menu === "agent")
    return choices(t, ui, "agents", ui.agentNames.map((name) => ({ value: name, label: name })));
  const section = (menu, label, count) => menuItem(t, button("prs-filter-" + menu, label).role("menu_item")).on_click((_, cx) => ui.setMenu(menu, cx)).child(div3().flex_1().child(label)).when(count > 0, (el) => el.child(div3().text_size(META).text_color(t.muted).child(String(count)))).child(svg4(icon("chevron-right")).size(INLINE_ICON).text_color(t.muted));
  return menuBox(t).id("prs-filter").role("menu").child(readable("prs-filter-title", "Filter").px(CONTROL_INSET_X).py(CARD_INSET_Y).text_size(META).text_color(t.muted)).child(section("status", "Status", ui.states.size)).child(section("blockers", "Blockers", ui.blockers.size)).child(section("agent", "Agent", ui.agents.size));
};
var toolbar = (t, ui) => {
  const filtered = ui.states.size + ui.blockers.size + ui.agents.size > 0;
  const open = ui.menu !== "";
  const trigger = button("prs-filter-button", "Filter pull requests").size(HIT_BOX).flex_none().items_center().justify_center().cursor_pointer().rounded(RADIUS).tooltip("Filter").when(filtered, (el) => el.bg(t.selected)).hover((el) => el.bg(t.selected)).on_mouse_down("left", (_, cx) => cx.stop_propagation()).on_click((_, cx) => {
    cx.stop_propagation();
    ui.setMenu(open ? "" : "filter", cx);
  }).child(svg4("mods/vibest-agents/filter.svg").size(CHROME_ICON).text_color(filtered ? t.accent : t.muted));
  return h_flex3().flex_none().h(CARD_ROW_HEIGHT).gap(INLINE_GAP_TIGHT).items_center().child(h_flex3().flex_1().max_w(320).min_w(0).h(HEADING_HEIGHT).px(PANEL_INSET).items_center().gap(INLINE_GAP_TIGHT).rounded(RADIUS).border_1().border_color(t.border).text_size(META).text_color(t.muted).on_mouse_down("left", (_, cx) => cx.stop_propagation()).child(button("prs-search-icon", "Search pull requests").size(INLINE_ICON).flex_none().on_click(() => ui.search.focus()).child(svg4(icon("search")).size(INLINE_ICON))).child(Input.new(ui.search).accessibility_label("Search pull requests").flex_1().min_w(0).h_full().text_size(BODY).text_color(t.foreground))).child(div3().flex_grow(1)).child(Popover.new("prs-filter-popover").anchor("top_right").open(open).on_open_change((next, cx) => {
    if (!next && open)
      ui.setMenu("", cx);
  }).trigger(trigger).when(open, (el) => el.content(filterMenu(t, ui))));
};
var pullListView = (t, ui) => {
  const body = v_flex2().id("prs").size_full().min_h(0).p(PANEL_INSET).gap(CARD_STACK_GAP).bg(t.background).text_size(BODY).text_color(t.muted);
  if (!ui.total) {
    if (ui.notice)
      return body.child(readable("prs-note", ui.notice).px(CONTROL_INSET_X));
    if (ui.loading)
      return body.child(readable("prs-loading", "Loading pull requests…").px(CONTROL_INSET_X));
    return body.items_center().justify_center().child(readable("prs-empty", "No pull requests yet").font_semibold().text_color(t.foreground)).child(readable("prs-empty-help", "Pull requests opened on GitHub for this project show up here.").px(CARD_INSET_X).text_center());
  }
  const rows = [];
  for (const group of ui.groups) {
    rows.push(heading(t, ui, group));
    if (!group.folded)
      rows.push(...group.rows.map((pull) => row(t, ui, pull)));
  }
  return body.child(toolbar(t, ui)).when(!!ui.notice, (el) => el.child(readable("prs-note", ui.notice).px(CONTROL_INSET_X).text_size(META))).child(rows.length ? v_flex2().id("prs-list").role("list").flex_1().min_h(0).gap(2).overflow_y_scrollbar().children(rows) : readable("prs-no-hits", "No matching pull requests").px(CONTROL_INSET_X)).when(!!ui.searched, (el) => el.child(readable("prs-searched", ui.searched).px(CONTROL_INSET_X).text_size(META).text_color(t.dim)));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/pull-view.ts
var CARD_DELAY = 300;
var copy = (t, id, label, text, color = t.muted) => button(id, controlName("Copy", label)).flex_none().min_w(0).px(INLINE_GAP_TIGHT).rounded(RADIUS).text_color(color).cursor_pointer().hover((el) => el.bg(t.hover).text_color(t.foreground)).tooltip("Copy " + label).on_click((_, cx) => cx.write_to_clipboard(text)).child(div4().truncate().child(text));
var partial = (t, id, text) => (el) => text ? el.child(readable(id, text).px(CONTROL_INSET_X).text_size(META).text_color(t.dim)) : el;
var fileRows = (t, detail, id) => detail.files.map((file) => h_flex4().id(`${id}-${file.path}`).min_w(0).h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center().child(svg5(icon("file-text")).size(INLINE_ICON).flex_none().text_color(t.muted)).child(div4().flex_1().min_w(0).truncate().text_color(t.foreground).child(file.path)).child(lineCounts(t, file.additions, file.deletions, META)));
var changedFilesCard = (t, detail) => v_flex3().w(360).max_h(320).p(PANEL_INSET).rounded(RADIUS).border_1().border_color(t.border).shadow_md().bg(t.popover).text_size(BODY).child(readable("pull-files-title", "Changed Files").px(CONTROL_INSET_X).py(CARD_INSET_Y).text_size(META).text_color(t.muted)).child(v_flex3().id("pull-files-card").min_h(0).overflow_y_scrollbar().children(fileRows(t, detail, "pull-card-file"))).map(partial(t, "pull-card-more", shownOf(detail.files.length, detail.fileCount, "files")));
var sectionTab = (t, ui, section, label, extra) => tabItem("pull-section-" + section, label, ui.section === section).flex_none().on_click((_, cx) => ui.select(section, cx)).child(h_flex4().h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).items_center().text_size(BODY).map((el) => cardTab(t, el, ui.section === section)).cursor_pointer().child(label).when(!!extra, (el) => el.child(extra)));
var sections = (t, ui, detail) => {
  const count = (text) => div4().text_color(t.dim).child(text);
  const changes = sectionTab(t, ui, "changes", "Changes", lineCounts(t, detail.additions, detail.deletions));
  return h_flex4().id("pull-sections").flex_none().gap(INLINE_GAP_TIGHT).items_center().overflow_x_scroll().child(sectionTab(t, ui, "description", "Description")).child(detail.files.length ? HoverCard.new("pull-changes-card").anchor("bottom_left").open_delay(CARD_DELAY).close_delay(0).trigger(changes).content(changedFilesCard(t, detail)) : changes).child(sectionTab(t, ui, "commits", "Commits", count(String(detail.commitCount)))).child(sectionTab(t, ui, "checks", "Checks", count(`${detail.passed}/${detail.checkCount}`))).child(sectionTab(t, ui, "reviews", "Reviews", detail.reviewCount ? count(String(detail.reviewCount)) : undefined));
};
var markdown = (id, text) => TextView.markdown(id, text).selectable(true);
var listRow = (t, id) => h_flex4().id(id).min_w(0).min_h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP).items_center();
var empty = (t, text) => readable("pull-empty", text).px(CONTROL_INSET_X).text_color(t.muted);
var CHECK_MARKS = {
  pass: { name: "check", tone: "ansi2" },
  fail: { name: "x", tone: "ansi1" },
  pending: { name: "minus", tone: "ansi3" }
};
var sectionNote = (section, detail) => {
  if (section === "changes")
    return shownOf(detail.files.length, detail.fileCount, "files");
  if (section === "commits")
    return shownOf(detail.commits.length, detail.commitCount, "commits");
  if (section === "checks")
    return shownOf(detail.checks.length, detail.checkCount, "checks");
  return section === "reviews" ? shownOf(detail.reviews.length, detail.reviewCount, "reviews") : "";
};
var sectionBody = (t, ui, detail) => {
  switch (ui.section) {
    case "description":
      return [detail.body.trim() ? markdown("pull-body", detail.body) : empty(t, "No description provided.")];
    case "changes":
      return detail.files.length ? fileRows(t, detail, "pull-file") : [empty(t, "No changed files.")];
    case "commits":
      return detail.commits.length ? detail.commits.map((commit) => listRow(t, "pull-commit-" + commit.oid).child(div4().flex_none().text_size(META).text_color(t.dim).child(commit.oid)).child(div4().flex_1().min_w(0).truncate().text_color(t.foreground).child(commit.headline)).when(!!commit.author, (el) => el.child(div4().flex_none().text_size(META).text_color(t.muted).child(commit.author))).child(div4().flex_none().text_size(META).text_color(t.dim).child(relativeTime(commit.at, ui.now)))) : [empty(t, "No commits.")];
    case "checks":
      return detail.checks.length ? detail.checks.map((check, i) => listRow(t, "pull-check-" + i).child(svg5(icon(CHECK_MARKS[check.state].name)).size(INLINE_ICON).flex_none().text_color(t[CHECK_MARKS[check.state].tone])).child(div4().flex_1().min_w(0).truncate().text_color(t.foreground).child(check.name))) : [empty(t, "No checks.")];
    case "reviews":
      return detail.reviews.length ? detail.reviews.map((review, i) => v_flex3().id("pull-review-" + i).gap(INLINE_GAP_TIGHT).px(CONTROL_INSET_X).py(CARD_INSET_Y).child(h_flex4().gap(INLINE_GAP).items_center().child(div4().font_semibold().text_color(t.foreground).child(review.author ?? "ghost")).child(div4().text_color(t.muted).child(review.state)).child(div4().text_size(META).text_color(t.dim).child(relativeTime(review.at, ui.now)))).when(!!review.body.trim(), (el) => el.child(markdown("pull-review-body-" + i, review.body)))) : [empty(t, "No reviews yet.")];
  }
};
var pullView = (t, ui) => {
  const { detail } = ui;
  const state = detail?.state ?? ui.state;
  const color = pullColor(t, state);
  const header = h_flex4().flex_none().h(HEADING_HEIGHT + PANEL_INSET).gap(INLINE_GAP).items_center().child(h_flex4().flex_none().h(HEADING_HEIGHT).px(CONTROL_INSET_X).gap(INLINE_GAP_TIGHT).items_center().rounded_full().bg(`${color}26`).text_color(color).child(pullIcon(t, state)).child(readable("pull-state", PULL_LABELS[state]))).child(readable("pull-number", `#${ui.number}`).text_color(t.muted)).child(div4().flex_1()).child(iconButton(t, "pull-copy-link", "mods/vibest-prs/link.svg", "Copy link", (cx) => cx.write_to_clipboard(ui.url)).tooltip("Copy link")).child(iconButton(t, "pull-open", "mods/vibest-prs/external-link.svg", "Open on GitHub", (cx) => cx.open_url(ui.url)).tooltip("Open on GitHub")).child(iconButton(t, "pull-refresh", "mods/vibest-agents/refresh-cw.svg", "Refresh", ui.refresh).tooltip("Refresh"));
  const page = v_flex3().id("pull").size_full().min_h(0).p(PANEL_INSET).gap(SECTION_GAP).bg(t.background).text_size(BODY).text_color(t.foreground).child(header);
  if (!detail)
    return page.child(readable("pull-note", ui.notice || "Loading pull request…").px(CONTROL_INSET_X).text_color(t.muted));
  return page.child(readable("pull-title", detail.title).px(CONTROL_INSET_X).text_size(TITLE).font_semibold()).child(h_flex4().flex_none().min_w(0).px(CARD_INSET_X - INLINE_GAP_TIGHT).gap(INLINE_GAP_TIGHT).items_center().text_size(BODY).when(!!detail.author, (el) => el.child(copy(t, "pull-author", "author", detail.author, t.foreground))).child(copy(t, "pull-head", "head branch", detail.head)).child(div4().flex_none().text_color(t.dim).child("→")).child(copy(t, "pull-base", "base branch", detail.base))).when(!!ui.notice, (el) => el.child(readable("pull-note", ui.notice).px(CONTROL_INSET_X).text_size(META).text_color(t.muted))).child(sections(t, ui, detail)).child(v_flex3().id("pull-section-body").flex_1().min_h(0).gap(INLINE_GAP_TIGHT).px(CONTROL_INSET_X).overflow_y_scrollbar().children(sectionBody(t, ui, detail)).map(partial(t, "pull-more", sectionNote(ui.section, detail))));
};

// apps/vibest-herdr-app-layout/src/mods/vibest-prs/index.ts
var CHILD = "prs";
var REFRESH = 60000;
var NONE = { loaded: 0, total: 0 };
var EMPTY = { open: NONE, merged: NONE, closed: NONE };

class Feed {
  value = null;
  loading = false;
  next = 0;
  notice = "";
  load(cx, read, loaded) {
    if (this.loading || Date.now() < this.next || !panelShows(CHILD))
      return;
    this.loading = true;
    this.next = Date.now() + REFRESH;
    cx.spawn(async (task) => {
      let fresh = null;
      try {
        fresh = await read();
        this.value = fresh;
        this.notice = "";
      } catch (error) {
        this.notice = error instanceof GitHubNotice ? error.message : "Unable to read pull requests";
      }
      this.loading = false;
      loaded(fresh);
      task.notify();
    });
  }
  refresh(cx) {
    this.next = 0;
    cx.notify();
  }
}

class ProjectPulls {
  list = new Feed;
  expanded = new Set;
  states = new Set;
  blockers = new Set;
  agents = new Set;
}

class PullPage {
  feed = new Feed;
  section = "description";
}
var toggle = (set, value) => {
  if (!set.delete(value))
    set.add(value);
};

class PullRequests extends View {
  cx;
  feed = new SharedVibestState;
  github = new GitHub(exec);
  projects = new Map;
  pages = new Map;
  search = InputState.new({ placeholder: "Search pull requests" });
  searchFolds = new Set;
  menu = "";
  timer;
  init(_props, cx) {
    this.cx = cx;
    this.search.on("change", (_, changed) => {
      this.searchFolds.clear();
      changed.notify();
    });
    this.search.on("focus", () => setPanelFocus("prs", true));
    this.search.on("blur", () => setPanelFocus("prs", false));
  }
  close() {
    this.timer?.cancel();
    this.search.release();
    setPanelFocus("prs", false);
  }
  schedule() {
    this.timer?.cancel();
    this.timer = this.cx.timer.after(REFRESH, (tick) => {
      if (panelShows(CHILD))
        tick.notify();
    });
  }
  setMenu(menu, cx) {
    this.menu = menu;
    cx.notify();
  }
  render() {
    const t = themeColors();
    const now = Date.now();
    const place = panelOpen(CHILD) ? worktreePlace(this.feed.state) : null;
    if (!place?.github.length)
      return pullListView(t, {
        ...this.listUi(new ProjectPulls, null, now),
        notice: "Select a GitHub project to see pull requests"
      });
    const github = { on: place.on, cwd: place.root, owners: place.owners, repositories: place.github };
    const doc = visibleDoc(readPanel());
    const ref = doc?.pull ? githubPull(doc.path) : null;
    if (doc?.pull && ref) {
      const page = this.pages.get(doc.path) ?? new PullPage;
      this.pages.set(doc.path, page);
      page.feed.load(this.cx, () => this.github.detail(github, ref.repository, doc.pull.number), (detail) => {
        if (detail)
          updatePanel(withPullStates(readPanel(), new Map([[detail.url, detail.state]])));
        this.schedule();
      });
      return pullView(t, {
        now,
        url: doc.path,
        number: doc.pull.number,
        state: doc.pull.state,
        detail: page.feed.value,
        notice: page.feed.notice,
        section: page.section,
        select: (section, cx) => {
          page.section = section;
          cx.notify();
        },
        refresh: (cx) => page.feed.refresh(cx)
      });
    }
    const project = this.projects.get(place.project) ?? new ProjectPulls;
    this.projects.set(place.project, project);
    project.list.load(this.cx, () => this.github.list(github), (list) => {
      if (list) {
        keepAvailable(project.agents, pullAgents(list.rows));
        updatePanel(withPullStates(readPanel(), new Map(list.rows.map((row) => [row.url, row.state]))));
      }
      this.schedule();
    });
    return pullListView(t, {
      ...this.listUi(project, project.list.value, now),
      manyRepositories: place.github.length > 1,
      open: (row, keep) => showPanelFile({ path: row.url, on: place.on, pull: { number: row.number, state: row.state } }, keep)
    });
  }
  listUi(project, list, now) {
    const loaded = list ?? { rows: [], totals: EMPTY };
    const filter = {
      query: this.search.value(),
      states: project.states,
      blockers: project.blockers,
      agents: project.agents
    };
    return {
      now,
      groups: pullGroups(loaded, filter, { expanded: project.expanded, search: this.searchFolds }),
      total: loaded.rows.length,
      searched: filtering(filter) ? searchedNote(loaded.totals) : "",
      notice: project.list.notice,
      loading: project.list.loading,
      manyRepositories: false,
      search: this.search,
      menu: this.menu,
      states: project.states,
      blockers: project.blockers,
      agents: project.agents,
      agentNames: pullAgents(loaded.rows),
      setMenu: (menu, cx) => this.setMenu(menu, cx),
      toggleFilter: (kind, value, cx) => {
        toggle(project[kind], value);
        cx.notify();
      },
      toggleGroup: (state, cx) => {
        toggleFold({ expanded: project.expanded, search: this.searchFolds }, filter.query.trim() !== "", state);
        cx.notify();
      },
      open: () => {}
    };
  }
}
export {
  PullRequests as default
};
