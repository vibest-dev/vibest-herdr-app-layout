// packages/schema/src/text.ts
var MARK = "…";
var clusterStart = (text, index) => new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text.slice(0, index + 2)).containing(index)?.index ?? index;
var cut = (text, max, mark = MARK) => text.length <= max ? text : `${text.slice(0, clusterStart(text, Math.max(0, max - mark.length)))}${mark}`;
var cap = (items, max) => ({
  shown: items.slice(0, max),
  more: Math.max(0, items.length - max)
});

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

// packages/state/src/file-meta.ts
var libraryRoots = [
  ProjectFolder.notes,
  ProjectFolder.preferences,
  ProjectFolder.artifacts,
  ProjectFolder.memory
];
var treeRoot = (file, repo) => file?.project ? {
  key: JSON.stringify(["project", file.project.directory, file.on]),
  cwd: file.project.directory,
  on: file.on,
  project: file.project
} : repo();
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
var isImageFile = (path) => IMAGE_EXTS.has(extensionOf(path));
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
var trimTrailingSlash = (value) => value.length > 1 ? value.replace(/\/+$/, "") : value;
var relativeFilePath = (file, cwd) => {
  const directory = file.project?.directory ?? cwd;
  if (!directory)
    return null;
  const prefix = directory.endsWith("/") ? directory : directory + "/";
  return file.path.startsWith(prefix) ? file.path.slice(prefix.length) : null;
};
var fileBreadcrumb = (filePath, rootCwd) => {
  const cleanFile = trimTrailingSlash(filePath);
  if (!cleanFile)
    return [];
  const cleanRoot = rootCwd ? trimTrailingSlash(rootCwd) : "";
  if (cleanRoot && (cleanFile === cleanRoot || cleanFile.startsWith(`${cleanRoot}/`))) {
    const rootLabel = cleanRoot.split("/").filter(Boolean).pop() ?? cleanRoot;
    const rel = cleanFile === cleanRoot ? "" : cleanFile.slice(cleanRoot.length + 1);
    const parts = rel ? rel.split("/").filter(Boolean) : [];
    const segments = [{ label: rootLabel, relPath: "", isFile: false }];
    for (let i = 0;i < parts.length; i++) {
      segments.push({
        label: parts[i] ?? "",
        relPath: parts.slice(0, i + 1).join("/"),
        isFile: i === parts.length - 1
      });
    }
    return segments;
  }
  const parts = cleanFile.split("/").filter(Boolean);
  const shown = parts.slice(-3);
  return shown.map((label, i) => ({
    label,
    relPath: "",
    isFile: i === shown.length - 1
  }));
};
var breadcrumbMenus = (file, cwd) => {
  const root = file.project?.directory ?? cwd;
  const parts = fileBreadcrumb(file.path, root);
  const paths = file.path.split("/");
  return parts.map(({ label, isFile }, i) => {
    const path = paths.slice(0, paths.length - parts.length + i + 1).join("/");
    return {
      label: i === 0 && file.project ? file.project.label : label,
      path,
      isFile,
      directory: isFile ? path.slice(0, path.lastIndexOf("/")) || "/" : path
    };
  });
};
var MARK_PRIORITY = new Map([
  ["U", 4],
  ["D", 3],
  ["M", 2],
  ["A", 1]
]);
var markRank = (mark) => mark ? MARK_PRIORITY.get(mark) ?? 0 : 0;
var dirtyFolderMarks = (marks, rootCwd) => {
  const out = {};
  if (!rootCwd)
    return out;
  const cleanRoot = trimTrailingSlash(rootCwd);
  const prefix = `${cleanRoot}/`;
  for (const [fullPath, mark] of Object.entries(marks)) {
    if (!fullPath.startsWith(prefix))
      continue;
    const parts = fullPath.slice(prefix.length).split("/").filter(Boolean);
    for (let i = 1;i < parts.length; i++) {
      const folder = parts.slice(0, i).join("/");
      if (markRank(mark) > markRank(out[folder]))
        out[folder] = mark;
    }
  }
  return out;
};
var MUTED_ENTRIES = new Set(["node_modules", "dist", "build", "target", ".turbo", ".next", ".cache", ".DS_Store"]);
var isMutedTreeEntry = (name) => MUTED_ENTRIES.has(name);
var subsequenceSpan = (haystack, needle) => {
  let first = -1;
  let cursor = 0;
  for (let i = 0;i < needle.length; i++) {
    const found = haystack.indexOf(needle[i] ?? "", cursor);
    if (found < 0)
      return -1;
    if (first < 0)
      first = found;
    cursor = found + 1;
  }
  return cursor - first;
};
var filterRepoFiles = (paths, query, limit = 80) => {
  const q = query.trim().toLowerCase();
  if (q === "")
    return paths.slice(0, limit);
  const ranked = [];
  for (const path of paths) {
    const lower = path.toLowerCase();
    const slash = lower.lastIndexOf("/");
    const name = slash >= 0 ? lower.slice(slash + 1) : lower;
    if (name.startsWith(q)) {
      ranked.push({ path, tier: 0, secondary: name.length, tie: path.length });
      continue;
    }
    const nameAt = name.indexOf(q);
    if (nameAt >= 0) {
      ranked.push({ path, tier: 1, secondary: nameAt, tie: name.length });
      continue;
    }
    const pathAt = lower.indexOf(q);
    if (pathAt >= 0) {
      ranked.push({ path, tier: 2, secondary: pathAt, tie: path.length });
      continue;
    }
    const span = subsequenceSpan(lower, q);
    if (span >= 0) {
      ranked.push({ path, tier: 3, secondary: span, tie: path.length });
    }
  }
  ranked.sort((a, b) => a.tier - b.tier || a.secondary - b.secondary || a.tie - b.tie || a.path.length - b.path.length || a.path.localeCompare(b.path));
  return ranked.slice(0, limit).map((item) => item.path);
};

// packages/state/src/file-tree.ts
var PER_FOLDER = 500;
var TOTAL = 5000;
var REPO_FILES_LIMIT = 4000;
var folderEntries = (listing) => {
  const fields = listing.split("\x00");
  const out = [];
  for (let i = 0;i + 1 < fields.length; i += 2)
    out.push({ name: fields[i + 1], dir: fields[i] === "d" });
  return out;
};
var fileMarks = (top, status) => {
  const marks = {};
  const { shown, more } = cap(status.split("\x00").filter(Boolean), TOTAL);
  for (const entry of shown) {
    const xy = entry.slice(0, 2);
    marks[`${top.trim()}/${entry.slice(3)}`] = xy === "??" || xy.includes("A") ? "A" : xy.includes("U") ? "U" : xy.includes("D") ? "D" : "M";
  }
  return { marks, more };
};
var listed = (files) => {
  const { shown, more } = cap(files, REPO_FILES_LIMIT);
  return { files: shown, more };
};
var trackedFiles = (listing) => listed(listing.split("\x00").filter(Boolean));
var foundFiles = (listing) => listed(listing.split(`
`).map((line) => line.trim()).filter(Boolean));

// packages/state/src/markdown.ts
var markdownDocument = (text) => {
  const header = /^---[ \t]*\r?\n([\s\S]*?\n)---[ \t]*(?:\r?\n|$)/.exec(text);
  const body = header ? text.slice(header[0].length) : text;
  const title = /^title:[ \t]*(.+)$/im.exec(header?.[1] ?? "")?.[1]?.trim().replace(/^(["'])(.*)\1$/, "$2");
  const heading = /^ {0,3}#{1,6}[ \t]+(.+)$/m.exec(body)?.[1]?.replace(/[ \t]+#+[ \t]*$/, "").trim();
  return { body, title: title || heading };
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
var visibleFile = (state) => {
  const doc = visibleDoc(state);
  return doc?.pull ? null : doc;
};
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
var hasRepositories = (member) => member === null || member.project.project.repositories.length > 0;

// apps/vibest-herdr-app-layout/src/mods/vibest-files/index.ts
import { Editor, h_flex as h_flex4, h_resizable, Input, InputState, resizable_panel, v_flex as v_flex3 } from "gpui-base";
import {
  div as div3,
  image as image2,
  svg as svg5,
  View
} from "gpui-kit";
import { appHome as appHome2, checking as checking2, exec as exec4, nextCommand, openOverlay as openOverlay3, readTextFile as readTextFile2 } from "herdr";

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
var MENU_ROW_H = 30;
var panelDivider = (t, el, edge = "bottom") => (edge === "left" ? el.border_l(1) : el.border_b(1)).border_color(t.border);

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
var fileTreeContextItems = (input) => {
  const { file, relPath, isDir, isMac } = input;
  const { path: fullPath, on } = file;
  const items = [];
  if (!isDir) {
    items.push({
      kind: "action",
      id: "file-tree-open",
      label: "Open",
      icon: "file-text",
      action: { kind: "open-file", file }
    }, { kind: "separator" });
  }
  items.push({
    kind: "action",
    id: "file-tree-copy-rel",
    label: "Copy relative path",
    icon: "files",
    action: { kind: "copy-text", text: relPath }
  }, {
    kind: "action",
    id: "file-tree-copy-full",
    label: "Copy full path",
    icon: "file-text",
    action: { kind: "copy-text", text: fullPath }
  });
  if (isMac && on === null) {
    items.push({
      kind: "action",
      id: "file-tree-reveal-finder",
      label: "Reveal in Finder",
      icon: "folder",
      action: { kind: "open-finder", path: fullPath, reveal: !isDir }
    });
  }
  return items;
};
var fileToolbarContextItems = (input) => {
  const { fullPath, relPath, on, isMarkdown, mdSource, hasEditor, softWrap, git, isMac } = input;
  const top = [];
  if (isMarkdown) {
    top.push({
      kind: "action",
      id: "file-toolbar-toggle-md",
      label: mdSource ? "Preview Markdown" : "View source",
      icon: "file-text",
      action: { kind: "files-toggle-md" }
    });
  }
  if (hasEditor) {
    top.push({
      kind: "action",
      id: "file-toolbar-toggle-wrap",
      label: softWrap ? "Disable soft wrap" : "Enable soft wrap",
      icon: "layers",
      action: { kind: "files-toggle-wrap" }
    });
  }
  if (git) {
    top.push({
      kind: "action",
      id: "file-toolbar-show-changes",
      label: "Show changes",
      icon: "git-compare",
      action: { kind: "show-panel-tab", tab: "changes" }
    });
  }
  const bottom = [];
  if (relPath !== null && relPath !== "") {
    bottom.push({
      kind: "action",
      id: "file-toolbar-copy-rel",
      label: "Copy relative path",
      icon: "files",
      action: { kind: "copy-text", text: relPath }
    });
  }
  bottom.push({
    kind: "action",
    id: "file-toolbar-copy-path",
    label: "Copy path",
    icon: "file-text",
    action: { kind: "copy-text", text: fullPath }
  });
  if (isMac && on === null) {
    bottom.push({
      kind: "action",
      id: "file-toolbar-reveal-finder",
      label: "Reveal in Finder",
      icon: "folder",
      action: { kind: "open-finder", path: fullPath, reveal: true }
    });
  }
  return top.length > 0 ? [...top, { kind: "separator" }, ...bottom] : bottom;
};

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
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

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared7, window as window2 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared as setShared2, shared as shared2 } from "herdr";
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared2(FOCUS_KEY) ?? ""));
var setPanelFocus = (mod, focused) => {
  const current = readFocusMap();
  const { next, changed } = updatePanelFocus(current, mod, focused);
  if (!changed)
    return;
  setShared2(FOCUS_KEY, anyPanelFocused(next) ? JSON.stringify(next) : "");
};
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared2(FOCUS_KEY, "");
};
var markPanelClosedNow = () => {
  setShared2(CLOSED_AT_KEY, String(Date.now()));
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
var FILE_CHILD = "files";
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
    setShared6(SIGNAL.panelShownAt, String(Date.now()));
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

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import { hc, notify, panes as panes2, run as run2, setShared as setShared7, shared as shared8, spaces as spaces2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);
var readable = (id, text, name = text) => button(id, name).role("label").tab_stop(false).items_stretch().child(text);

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

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var HERDR_TERMINAL_SIZE = 14;
var terminalFont = () => String(settings().font ?? "");
var terminalFontSize = () => Number(settings().font_size ?? HERDR_TERMINAL_SIZE);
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
var openFileTreeContextMenu = (input) => {
  const isMac = window3()?.platform === "macos";
  openContextMenu(fileTreeContextItems({ ...input, isMac }), input.relPath);
};
var openFileToolbarContextMenu = (input) => {
  const isMac = window3()?.platform === "macos";
  openContextMenu(fileToolbarContextItems({ ...input, isMac }), input.relPath ?? input.fullPath);
};
var consumeFilesAction = () => {
  const raw = shared9(FILES_ACTION_KEY);
  if (raw !== "files-toggle-md" && raw !== "files-toggle-wrap")
    return null;
  setShared8(FILES_ACTION_KEY, null);
  return raw;
};

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
import { h_flex as h_flex2 } from "gpui-base";
import { svg as svg3 } from "gpui-kit";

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
var INLINE_ICON = 14;
var EMPTY_STATE_ICON = 20;
var icon = (name) => name.endsWith(".svg") ? name : `mods/workspace-chrome/${name}.svg`;
var iconButton = (t, id, name, label, action, { on = false } = {}) => button(id, label).size(HIT_BOX).flex_none().flex().items_center().justify_center().rounded(RADIUS).when(on, (el) => el.bg(t.selected)).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(CHROME_ICON));

// apps/vibest-herdr-app-layout/src/shared/file-badge.ts
var fileGlyph = (t, path) => {
  const visual = fileVisual(path);
  if (visual.kind === "file")
    return svg3("mods/files/file.svg").size(INLINE_ICON).flex_none().text_color(t.muted);
  const mark = visual.badge === "CFG" ? "≡" : visual.badge ?? "▧";
  return h_flex2().w(INLINE_ICON).flex_none().justify_center().text_size(META).font_medium().text_color(t[visual.color]).child(mark);
};

// apps/vibest-herdr-app-layout/src/shared/file-editor.ts
import { EditorState, TextView, v_flex } from "gpui-base";
import { theme } from "herdr";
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
var MAX_CHARS = 400000;
var editorState = (path, text, options) => {
  const t = theme();
  const ext = (path.includes(".") ? path.split(".").pop() ?? "txt" : "txt").toLowerCase();
  const language = options?.languageOverride ?? LANG.get(ext) ?? ext;
  return EditorState.new({
    language,
    readonly: true,
    font_family: terminalFont(),
    font_size: terminalFontSize(),
    value: cut(text, MAX_CHARS, `
… (file truncated)`),
    soft_wrap: options?.softWrap ?? true,
    syntax: {
      keyword: t.ansi5,
      string: t.ansi2,
      comment: t.dim,
      function: t.ansi4,
      type: t.ansi3,
      number: t.ansi1,
      constant: t.ansi6,
      variable: t.foreground,
      operator: t.ansi6,
      punctuation: t.muted,
      boolean: t.ansi1,
      "string.escape": t.ansi6,
      heading: t.ansi4,
      strong: t.foreground,
      emphasis: t.ansi5,
      code: t.ansi2,
      quote: t.muted,
      list: t.ansi6,
      link: t.accent ?? t.ansi4
    }
  });
};

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme as theme2 } from "herdr";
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
  for (const [key, value] of Object.entries(theme2())) {
    if (isColor(value))
      colors[key] = value;
  }
  for (const key of THEME_COLORS)
    colors[key] ??= colors["foreground"] ?? "#808080";
  if (!isTheme(colors))
    throw new Error("unreachable: every theme color was filled");
  return colors;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/breadcrumbs.ts
import { h_flex as h_flex3, Popover, v_flex as v_flex2 } from "gpui-base";
import { div as div2, svg as svg4 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/mods/vibest-files/tree.ts
import { exec as exec2 } from "herdr";
var LIST = 'n=0; for p in "$1"/* "$1"/.[!.]* "$1"/..?*; do [ -e "$p" ] || [ -L "$p" ] || continue; name=${p##*/}; [ "$name" = .git ] && continue; if [ -d "$p" ]; then kind=d; else kind=f; fi; printf "%s\\0%s\\0" "$kind" "$name"; n=$((n+1)); [ "$n" -gt 500 ] && break; done; test -d "$1"';
var directory = async (path, on) => {
  const r = await exec2("sh", ["-c", LIST, "files", path], { on });
  if (r.code !== 0)
    throw new Error(r.stderr || "Cannot list this folder");
  return folderEntries(r.stdout);
};
var gitMarks = async (cwd, on) => {
  const none = { marks: {}, more: 0 };
  const top = await exec2("git", ["rev-parse", "--show-toplevel"], { cwd, on }).catch(() => null);
  if (top?.code !== 0)
    return none;
  const status = await exec2("git", [
    "--no-optional-locks",
    "-c",
    "core.fsmonitor=false",
    "status",
    "--porcelain=v1",
    "-z",
    "--no-renames",
    "--untracked-files=all"
  ], { cwd, on }).catch(() => null);
  return status?.code === 0 ? fileMarks(top.stdout, status.stdout) : none;
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/breadcrumbs.ts
class Breadcrumbs {
  menu = null;
  browse(file, trigger, path, cx) {
    const menu = { trigger, path, entries: [], message: "Loading…" };
    this.menu = menu;
    cx.notify();
    cx.spawn(async (task) => {
      try {
        const entries = await directory(path, file.on);
        menu.entries = entries.filter((e) => path !== file.project?.directory || libraryRoots.includes(e.name)).sort((a, b) => Number(b.dir) - Number(a.dir) || a.name.localeCompare(b.name));
        menu.message = menu.entries.length > 0 ? "" : "Empty folder";
      } catch {
        menu.message = "Can't read this folder";
      }
      task.notify();
    });
  }
  list(t, file, menu, root) {
    const { path, trigger } = menu;
    return v_flex2().id("siblings-" + path).w(300).max_h(320).overflow_y_scroll().p(4).rounded(RADIUS).bg(t.popover).shadow_lg().text_size(BODY).when(path !== root, (el) => el.child(button("crumb-up", "Up one folder").gap(6).items_center().h(28).px(8).rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click((_e, cx) => this.browse(file, trigger, path.slice(0, path.lastIndexOf("/")) || "/", cx)).child(svg4(icon("chevron-left")).size(INLINE_ICON)).child(fileName(path)))).when(menu.message !== "", (el) => el.child(div2().p(8).text_color(t.muted).child(menu.message))).children(menu.entries.map((entry) => {
      const full = (path === "/" ? "" : path) + "/" + entry.name;
      return button("sibling-" + full, entry.name).role("menu_item").h(28).flex_none().gap(8).px(8).items_center().rounded(RADIUS).cursor_pointer().when(full === trigger, (el) => el.bg(t.border)).hover((s) => s.bg(t.hover)).on_click((_e, cx) => {
        if (entry.dir)
          return this.browse(file, trigger, full, cx);
        this.menu = null;
        showPanelFile({ ...file, path: full });
        cx.notify();
      }).child(entry.dir ? svg4(icon("folder")).size(INLINE_ICON).text_color(t.muted) : fileGlyph(t, entry.name)).child(div2().flex_1().min_w(0).truncate().child(entry.name));
    }));
  }
  view(t, file, cwd) {
    const crumbs = breadcrumbMenus(file, cwd);
    const root = crumbs[0]?.directory ?? "/";
    return h_flex3().id("file-breadcrumbs").flex_1().min_w(0).items_center().overflow_x_scroll().children(crumbs.map(({ path, label, directory: parent, isFile }, index) => {
      const menu = this.menu?.trigger === path ? this.menu : null;
      const change = (open, cx) => {
        if (open)
          return this.browse(file, path, parent, cx);
        if (this.menu?.trigger === path)
          this.menu = null;
        cx.notify();
      };
      const trigger = button("crumb-" + index, label).px(3).py(4).min_w(0).rounded(RADIUS).cursor_pointer().tooltip(path).text_size(isFile ? BODY : META).text_color(isFile ? t.foreground : t.muted).hover((s) => s.bg(t.hover)).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => change(!menu, cx)).child(div2().flex_initial().min_w(0).max_w(isFile ? 176 : 106).truncate().child(label));
      return h_flex3().flex_none().items_center().when(index > 0, (el) => el.child(svg4(icon("chevron-right")).size(INLINE_ICON).text_color(t.dim))).child(Popover.new("crumb-popup-" + index).anchor("top_left").open(menu !== null).on_open_change(change).trigger(trigger).content(menu ? this.list(t, file, menu, root) : div2()));
    }));
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-files/folder.ts
import { exec as exec3, focused as focused2, panes as panes3, spaces as spaces4, watchFolder } from "herdr";

// apps/vibest-herdr-app-layout/src/mods/vibest-files/file-index.ts
var FILES_UNDER = "\\( -name .git -o -name node_modules -o -name dist -o -name build -o -name target -o -name .turbo -o -name .next -o -name .cache \\) -prune -o -type f -print";
var FIND_FILES = `find . ${FILES_UNDER} | sed "s|^\\./||" | head -n 4001`;
var FIND_IN_ROOTS = `for root do [ -e "$root" ] || continue; find "$root" ${FILES_UNDER}; done | head -n 4001`;
var fileIndex = async (run, cwd, on, roots) => {
  if (roots) {
    const found = await run("sh", ["-c", FIND_IN_ROOTS, "files", ...roots], { cwd, on }).catch(() => null);
    return found?.code === 0 ? foundFiles(found.stdout) : { files: [], more: 0 };
  }
  const git = await run("git", [
    "--no-optional-locks",
    "-c",
    "core.fsmonitor=false",
    "ls-files",
    "--cached",
    "--others",
    "--exclude-standard",
    "-z"
  ], { cwd, on }).catch(() => null);
  if (git?.code === 0)
    return trackedFiles(git.stdout);
  const found = await run("sh", ["-c", FIND_FILES, "files"], { cwd, on }).catch(() => null);
  return found?.code === 0 ? foundFiles(found.stdout) : { files: [], more: 0 };
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/folder.ts
var REFRESH_MS = 1e4;
var WATCH_MS = 2000;

class Folder {
  feed = new SharedVibestState;
  where = { key: "", cwd: null, on: null };
  repo = this.where;
  saved = new Map;
  entries = new Map;
  open = new Set;
  pending = new Set;
  marks = {};
  marksMore = 0;
  allFiles = [];
  allFilesMore = 0;
  allFilesLoaded = false;
  allFilesLoading = false;
  watched = null;
  loading = false;
  limited = false;
  error = null;
  at = 0;
  touched = false;
  locate() {
    return treeRoot(visibleFile(readPanel()), () => this.locateRepo());
  }
  file(path) {
    const { on, project } = this.where;
    return project ? { path, on, project } : { path, on };
  }
  locateRepo() {
    const place = pagePlace(() => projectGroups2(this.feed.state));
    if (place) {
      const on = place.machine;
      return {
        key: JSON.stringify([place.environmentId, place.directory, on, place.projectId]),
        cwd: on === undefined ? null : place.directory || null,
        on: on ?? null
      };
    }
    const f = focused2();
    const pane = f?.pane ? panes3().find((p) => p.pane === f.pane) : null;
    if (pane?.mod)
      return this.repo;
    const space = spaces4().find((s) => s.active);
    const on = space?.machine ?? null;
    const cwd = pane?.cwd || f?.cwd || space?.folder || null;
    return { key: JSON.stringify([cwd, on, space?.id]), cwd, on };
  }
  index(where) {
    return fileIndex(exec3, where.cwd, where.on, where.project ? libraryRoots : undefined);
  }
  due() {
    return Date.now() - this.at > (this.touched ? WATCH_MS : REFRESH_MS);
  }
  moved() {
    return this.locate().key !== this.where.key;
  }
  current(where) {
    return this.where === where && this.locate().key === where.key;
  }
  async loadFolder(path, where) {
    const listed = await directory(path ? `${where.cwd}/${path}` : where.cwd, where.on);
    const entries = where.project && !path ? listed.filter((e) => libraryRoots.includes(e.name)) : listed;
    if (!this.current(where) || path && !this.open.has(path))
      return;
    const used = [...this.entries].filter(([p]) => p !== path).reduce((n, [, e]) => n + e.length, 0);
    this.entries.set(path, entries.slice(0, Math.max(0, Math.min(PER_FOLDER, TOTAL - used))).sort((a, b) => Number(b.dir) - Number(a.dir) || a.name.localeCompare(b.name)));
    if (entries.length > PER_FOLDER || used + entries.length > TOTAL)
      this.limited = true;
  }
  watch(where, cx) {
    if (where.on || this.watched === where.cwd)
      return;
    this.watched = where.cwd;
    cx.spawn(async (spawned) => {
      try {
        while (this.where === where) {
          await watchFolder(where.cwd);
          this.touched = true;
          if (this.current(where) && this.due() && panelShows(FILE_CHILD))
            this.refresh(spawned);
        }
      } catch {
        if (this.where === where)
          this.watched = null;
      }
    });
  }
  refresh(cx) {
    const next = this.locate();
    if (next.key !== this.where.key) {
      if (this.where.key)
        this.saved.set(this.where.key, this.open);
      this.where = next;
      if (!next.project)
        this.repo = next;
      this.entries = new Map;
      this.open = new Set(this.saved.get(next.key));
      this.pending = new Set;
      this.marks = {};
      this.marksMore = 0;
      this.allFiles = [];
      this.allFilesMore = 0;
      this.allFilesLoaded = false;
      this.allFilesLoading = false;
      this.watched = null;
      this.error = null;
      this.limited = false;
      this.loading = false;
    }
    const where = this.where;
    if (!where.cwd || this.loading)
      return;
    this.at = Date.now();
    this.touched = false;
    this.loading = true;
    this.limited = false;
    const reloadIndex = this.allFilesLoaded;
    cx.spawn(async (spawned) => {
      try {
        for (const path of ["", ...this.open]) {
          if (!this.current(where))
            return;
          await this.loadFolder(path, where);
        }
        const { marks, more } = await gitMarks(where.cwd, where.on);
        if (!this.current(where))
          return;
        this.marks = marks;
        this.marksMore = more;
        if (reloadIndex) {
          const { files, more: filesMore } = await this.index(where);
          if (!this.current(where))
            return;
          this.allFiles = files;
          this.allFilesMore = filesMore;
          this.allFilesLoaded = true;
        }
        this.error = null;
        this.watch(where, spawned);
      } catch {
        if (this.current(where))
          this.error = "Can't read this folder";
      } finally {
        if (this.where === where)
          this.loading = false;
        spawned.notify();
      }
    });
  }
  ensureAllFiles(cx) {
    const where = this.where;
    if (!where.cwd || this.allFilesLoaded || this.allFilesLoading)
      return;
    this.allFilesLoading = true;
    cx.spawn(async (spawned) => {
      try {
        const { files, more } = await this.index(where);
        if (!this.current(where))
          return;
        this.allFiles = files;
        this.allFilesMore = more;
        this.allFilesLoaded = true;
      } finally {
        if (this.where === where)
          this.allFilesLoading = false;
        spawned.notify();
      }
    });
  }
  revealFolder(relFolder, cx) {
    const where = this.where;
    if (!where.cwd || !relFolder)
      return;
    const parts = relFolder.split("/").filter(Boolean);
    const missing = [];
    for (let i = 1;i <= parts.length; i++) {
      const folder = parts.slice(0, i).join("/");
      this.open.add(folder);
      if (!this.entries.has(folder) && !this.pending.has(folder))
        missing.push(folder);
    }
    if (missing.length === 0)
      return;
    for (const folder of missing)
      this.pending.add(folder);
    cx.spawn(async (spawned) => {
      try {
        for (const folder of missing) {
          if (!this.current(where))
            return;
          await this.loadFolder(folder, where);
        }
      } catch {
        if (this.current(where))
          this.error = "Can't read this folder";
      } finally {
        if (this.where === where) {
          for (const folder of missing)
            this.pending.delete(folder);
        }
        spawned.notify();
      }
    });
  }
  reveal(filePath, cx) {
    const cwd = this.where.cwd;
    if (!cwd)
      return;
    const root = cwd.length > 1 ? cwd.replace(/\/+$/, "") : cwd;
    if (!filePath.startsWith(`${root}/`))
      return;
    const parts = filePath.slice(root.length + 1).split("/").filter(Boolean);
    if (parts.length < 2)
      return;
    this.revealFolder(parts.slice(0, -1).join("/"), cx);
  }
  collapseAll(cx) {
    for (const folder of this.open)
      this.entries.delete(folder);
    this.open.clear();
    cx.notify();
  }
  toggle(path, cx) {
    if (this.open.has(path)) {
      for (const folder of this.open)
        if (folder === path || folder.startsWith(`${path}/`)) {
          this.open.delete(folder);
          this.entries.delete(folder);
        }
    } else {
      this.open.add(path);
      if (!this.entries.has(path) && !this.pending.has(path)) {
        const where = this.where;
        this.pending.add(path);
        cx.spawn(async (spawned) => {
          try {
            await this.loadFolder(path, where);
          } catch {
            if (this.current(where))
              this.error = "Can't read this folder";
          } finally {
            if (this.where === where)
              this.pending.delete(path);
            spawned.notify();
          }
        });
      }
    }
    cx.notify();
  }
}

// apps/vibest-herdr-app-layout/src/mods/vibest-files/image-preview.ts
var PREVIEW_DIR = "cache/vibest-file-preview";
var COPY_LOCAL = 'src=$1; dst=$2; [ -f "$src" ] || exit 1; mkdir -p "${dst%/*}"; cmp -s "$src" "$dst" || cp "$src" "$dst"';
var COPY_REMOTE = 'src=$1; dst=$2; tmp=$dst.$$; mkdir -p "${dst%/*}"; hc exec --on "$3" cat "$src" > "$tmp" || { rm -f "$tmp"; exit 1; }; [ "$(wc -c < "$tmp")" -lt "$4" ] || { rm -f "$tmp"; exit 2; }; mv "$tmp" "$dst"';
var REMOTE_TIMEOUT_MS = 60000;
var HC_EXEC_BYTES = 8 * 1024 * 1024;
var FAILURES = new Map([
  [0, ""],
  [2, "This image is too large to preview from another machine (8 MB or more)"]
]);
var safeName = (text) => text.replaceAll(/[^A-Za-z0-9]+/g, "_");
var previewCachePath = ({ path, on }) => {
  const ext = (path.split(".").pop() ?? "img").toLowerCase().replace(/[^a-z0-9]/g, "");
  const folder = on === null ? PREVIEW_DIR : `${PREVIEW_DIR}/on-${safeName(on)}`;
  return `${folder}/${safeName(path).slice(-80)}.${ext || "img"}`;
};
var copyPreview = async (run, { path, on }, dest) => {
  const copied = on === null ? await run("sh", ["-c", COPY_LOCAL, "preview", path, dest]) : await run("sh", ["-c", COPY_REMOTE, "preview", path, dest, on, String(HC_EXEC_BYTES)], {
    timeout: REMOTE_TIMEOUT_MS
  });
  return FAILURES.get(copied.code) ?? "Unable to load image preview";
};

// apps/vibest-herdr-app-layout/src/mods/vibest-files/index.ts
var TOOLBAR_H = 44;
var TREE_ROW_H = 29;
var TREE_INDENT = 16;
var FILTER_LIMIT = 80;
var CHANGED_LIMIT = 60;
var emptyLoaded = (message = "") => ({
  state: null,
  markdown: null,
  rawText: null,
  imagePath: null,
  message
});
var dirOf = (relPath) => {
  const slash = relPath.lastIndexOf("/");
  return slash > 0 ? relPath.slice(0, slash) : "";
};
var rootLabelOf = (cwd) => {
  if (!cwd)
    return "Files";
  const clean = cwd.length > 1 ? cwd.replace(/\/+$/, "") : cwd;
  return clean.split("/").filter(Boolean).pop() ?? clean;
};
var markColor = (t, mark) => mark === "A" ? t.ansi2 : mark === "D" || mark === "U" ? t.ansi1 : t.ansi3 ?? t.blocked;
var tool = (t, id, name, label, click, on = false) => iconButton(t, id, name, label, click, { on }).size(28).tooltip(label);

class Files extends View {
  folder;
  handle;
  filterInput;
  inputFocused = false;
  editorFocused = false;
  filter = "";
  searching = false;
  crumbs = new Breadcrumbs;
  mdSource = false;
  softWrap = true;
  key = "";
  loaded = emptyLoaded();
  init(_props, cx) {
    this.folder = new Folder;
    this.handle = cx.focus_handle();
    this.inputFocused = false;
    this.editorFocused = false;
    this.filter = "";
    this.mdSource = false;
    this.softWrap = true;
    this.key = "";
    this.loaded = emptyLoaded();
    this.filterInput = InputState.new({ placeholder: "Filter files…" });
    this.filterInput.on("focus", (_e, focused) => {
      this.inputFocused = true;
      setPanelFocus("files", true);
      focused.notify();
    });
    this.filterInput.on("blur", (_e, blurred) => {
      this.inputFocused = false;
      setPanelFocus("files", this.handle.is_focused() || this.editorFocused);
      blurred.notify();
    });
    this.filterInput.on("change", (_e, changed) => {
      this.filter = this.filterInput.value();
      changed.notify();
    });
    this.filterInput.on("submit", () => {
      const cwd = this.folder.where.cwd;
      if (!cwd || this.filter.trim() === "")
        return;
      const first = filterRepoFiles(this.folder.allFiles, this.filter, 1)[0];
      if (!first)
        return;
      const root = cwd.length > 1 ? cwd.replace(/\/+$/, "") : cwd;
      showPanelFile(this.folder.file(`${root}/${first}`));
    });
    if (checking2())
      return;
    cx.spawn(async () => {
      for (;; ) {
        if (await nextCommand() === "focus") {
          this.handle.focus();
          setPanelFocus("files", true);
        }
      }
    });
    cx.timer.every(REFRESH_MS, (ticked) => {
      if (panelShows(FILE_CHILD))
        this.folder.refresh(ticked);
    });
  }
  close() {
    this.inputFocused = false;
    this.editorFocused = false;
    setPanelFocus("files", false);
    this.loaded.state?.release();
    this.filterInput.release();
    this.handle.release();
  }
  attachEditor(state) {
    state.on("focus", (_e, focused) => {
      this.editorFocused = true;
      setPanelFocus("files", true);
      focused.notify();
    });
    state.on("blur", (_e, blurred) => {
      this.editorFocused = false;
      setPanelFocus("files", this.handle.is_focused() || this.inputFocused);
      blurred.notify();
    });
    return state;
  }
  setTreeOpen(open, cx) {
    updatePanel({ filesTreeOpen: open });
    cx.notify();
  }
  toggleMarkdownMode(file, cx) {
    this.mdSource = !this.mdSource;
    updatePanel({ mdSource: this.mdSource });
    if (this.mdSource && this.loaded.state === null && this.loaded.rawText !== null) {
      this.loaded.state = this.attachEditor(editorState(file.path, this.loaded.rawText, {
        softWrap: this.softWrap,
        languageOverride: "markdown"
      }));
    }
    cx.notify();
  }
  toggleSoftWrap(cx) {
    this.softWrap = !this.softWrap;
    this.loaded.state?.set_soft_wrap(this.softWrap);
    cx.notify();
  }
  follow(file, cx) {
    const key = file ? `${file.on ?? ""}:${file.path}:${file.shownAt ?? ""}` : "";
    if (key === this.key || checking2())
      return;
    this.key = key;
    this.crumbs.menu = null;
    this.editorFocused = false;
    this.loaded.state?.release();
    if (file === null) {
      this.loaded = emptyLoaded();
      return;
    }
    this.folder.reveal(file.path, cx);
    if (isImageFile(file.path)) {
      const loaded = emptyLoaded("Loading image…");
      this.loaded = loaded;
      const relCache = previewCachePath(file);
      const dest = `${appHome2()}/${relCache}`;
      cx.spawn(async (spawned) => {
        try {
          const failure = await copyPreview(exec4, file, dest);
          if (this.loaded !== loaded)
            return;
          loaded.message = failure;
          if (failure === "")
            loaded.imagePath = relCache;
        } catch {
          if (this.loaded === loaded)
            loaded.message = "Unable to load image preview";
        } finally {
          spawned.notify();
        }
      });
      return;
    }
    const loaded = emptyLoaded("Loading file…");
    this.loaded = loaded;
    cx.spawn(async (spawned) => {
      try {
        const text = await readTextFile2(file.path, { on: file.on });
        if (this.loaded !== loaded)
          return;
        if (text === null) {
          loaded.message = "This file is no longer available";
        } else if (text.includes("\x00")) {
          loaded.message = "Binary file · no text preview";
        } else if (isMarkdown(file.path)) {
          loaded.rawText = text;
          loaded.markdown = markdownDocument(text).body;
          loaded.message = "";
          if (this.mdSource) {
            loaded.state = this.attachEditor(editorState(file.path, text, {
              softWrap: this.softWrap,
              languageOverride: "markdown"
            }));
          }
        } else {
          loaded.rawText = text;
          loaded.message = "";
          loaded.state = this.attachEditor(editorState(file.path, text, { softWrap: this.softWrap }));
        }
      } catch {
        if (this.loaded === loaded)
          loaded.message = "Cannot preview this file (binary, too large, or unreadable)";
      } finally {
        spawned.notify();
      }
    });
  }
  toolbar(file, treeVisible, t) {
    const folder = this.folder;
    const isMd = file !== null && isMarkdown(file.path) && this.loaded.rawText !== null;
    const hasEditor = this.loaded.state !== null && (!isMd || this.mdSource);
    const machine = file ? file.on : folder.where.on;
    const git = hasRepositories(panelProject().member);
    return h_flex4().id("files-toolbar").h(TOOLBAR_H).w_full().flex_none().px(10).gap(4).items_center().bg(t.background).map((el) => panelDivider(t, el)).child(file ? this.crumbs.view(t, file, folder.where.cwd) : h_flex4().flex_1().min_w(0).gap(6).items_center().child(svg5(icon("folder")).size(CHROME_ICON).text_color(t.muted)).child(div3().truncate().font_medium().child(rootLabelOf(folder.where.cwd)))).when(machine !== null, (el) => el.child(div3().max_w(80).truncate().text_size(META).text_color(t.muted).child(machine ?? ""))).when(isMd, (el) => el.child(h_flex4().flex_none().items_center().children(["Preview", "Source"].map((label) => {
      const active = this.mdSource === (label === "Source");
      return button("files-md-" + label, label).selected(active).h(26).px(8).rounded_full().items_center().text_size(BODY).cursor_pointer().when(active, (row) => row.bg(t.border)).when(!active, (row) => row.text_color(t.muted).hover((s) => s.bg(t.hover))).on_click((_e, cx) => {
        if (file && !active)
          this.toggleMarkdownMode(file, cx);
      }).child(label);
    })))).when(file !== null || git, (el) => el.child(file ? tool(t, "files-more-actions", "mods/vibest-files/ellipsis.svg", "File actions", () => openFileToolbarContextMenu({
      fullPath: file.path,
      relPath: relativeFilePath(file, folder.where.cwd),
      on: file.on,
      isMarkdown: isMd,
      mdSource: this.mdSource,
      hasEditor,
      softWrap: this.softWrap,
      git
    })) : tool(t, "files-show-changes", "git-compare", "Show changes", () => showPanelTab("changes")))).child(tool(t, "files-search", "search", "Search files", (cx) => {
      this.setTreeOpen(true, cx);
      this.searching = true;
      this.filterInput.focus();
    })).when(file !== null, (el) => el.child(tool(t, "files-toggle-tree", "sidebar", treeVisible ? "Hide files" : "Show files", (cx) => this.setTreeOpen(!treeVisible, cx), treeVisible)));
  }
  rows(prefix, depth, out, t, shown, folderMarks) {
    if (out.length >= TOTAL || depth > 40)
      return out;
    const folder = this.folder;
    const cwd = folder.where.cwd ?? "";
    const root = cwd.length > 1 ? cwd.replace(/\/+$/, "") : cwd;
    for (const entry of folder.entries.get(prefix) ?? []) {
      if (out.length >= TOTAL)
        break;
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      const open = folder.open.has(path);
      const full = `${root}/${path}`;
      const mark = folder.marks[full];
      const dirMark = entry.dir ? folderMarks[path] : undefined;
      const on = !entry.dir && shown?.path === full && shown.on === folder.where.on;
      const muted = !on && isMutedTreeEntry(entry.name);
      out.push(button(`file-${path}`, path).selected(on).h(TREE_ROW_H).flex_none().pl(10 + depth * TREE_INDENT).pr(ROW_X).gap(8).items_center().rounded(RADIUS).cursor_pointer().when(on, (el) => el.bg(t.border).text_color(t.foreground)).when(!on, (el) => el.text_color(muted ? t.dim : t.foreground).hover((s) => s.bg(t.hover))).on_mouse_down("right", (_e, cx) => {
        cx.stop_propagation();
        openFileTreeContextMenu({ file: folder.file(full), relPath: path, isDir: entry.dir });
      }).on_click((event, cx) => entry.dir ? folder.toggle(path, cx) : showPanelFile(folder.file(full), event.click_count === 2)).child(entry.dir ? svg5(icon(open ? "chevron-down" : "folder")).size(INLINE_ICON).flex_none().text_color(muted ? t.dim : t.muted) : fileGlyph(t, entry.name)).child(div3().flex_1().min_w(0).truncate().child(entry.name)).when(Boolean(mark), (el) => el.child(div3().flex_none().text_size(META).font_semibold().text_color(markColor(t, mark ?? "")).child(mark ?? ""))).when(!mark && Boolean(dirMark), (el) => el.child(div3().size(6).flex_none().rounded_full().bg(markColor(t, dirMark ?? "")))));
      if (entry.dir && open)
        this.rows(path, depth + 1, out, t, shown, folderMarks);
    }
    return out;
  }
  filteredRows(t, shown) {
    const folder = this.folder;
    const cwd = folder.where.cwd ?? "";
    const root = cwd.length > 1 ? cwd.replace(/\/+$/, "") : cwd;
    const { shown: matches, more } = cap(filterRepoFiles(folder.allFiles, this.filter, FILTER_LIMIT + 1), FILTER_LIMIT);
    const notes = [
      ...more > 0 ? [`Showing the first ${FILTER_LIMIT} matches; type more to narrow them`] : [],
      ...folder.allFilesMore > 0 ? [`Search covers the first ${REPO_FILES_LIMIT.toLocaleString("en-US")} files of this folder`] : []
    ].map((note) => div3().px(ROW_X).py(ROW_Y).text_size(META).text_color(t.dim).child(note));
    if (folder.allFilesLoading && folder.allFiles.length === 0) {
      return [div3().px(ROW_X).py(ROW_Y).text_size(META).text_color(t.dim).child("Indexing files…")];
    }
    if (matches.length === 0) {
      return [
        readable("files-no-match", "No matching files").px(ROW_X).py(ROW_Y).text_size(META).text_color(t.dim),
        ...notes
      ];
    }
    const rows = matches.map((relPath) => {
      const full = `${root}/${relPath}`;
      const parent = dirOf(relPath);
      const mark = folder.marks[full];
      const on = shown?.path === full && shown.on === folder.where.on;
      return button(`filter-${relPath}`, relPath).selected(on).h(TREE_ROW_H).flex_none().px(ROW_X).gap(6).items_center().rounded(RADIUS).cursor_pointer().tooltip(relPath).when(on, (el) => el.bg(t.border).text_color(t.foreground)).when(!on, (el) => el.text_color(t.foreground).hover((s) => s.bg(t.hover))).on_mouse_down("right", (_e, cx) => {
        cx.stop_propagation();
        openFileTreeContextMenu({ file: folder.file(full), relPath, isDir: false });
      }).on_click((event) => showPanelFile(folder.file(full), event.click_count === 2)).child(fileGlyph(t, relPath)).child(div3().flex_none().child(fileName(relPath))).when(parent !== "", (el) => el.child(div3().flex_1().min_w(0).truncate().text_size(META).text_color(t.dim).child(parent))).when(parent === "", (el) => el.child(div3().flex_1().min_w(0))).when(Boolean(mark), (el) => el.child(div3().flex_none().text_size(META).font_semibold().text_color(markColor(t, mark ?? "")).child(mark ?? "")));
    });
    return [...rows, ...notes];
  }
  treePanel(t, file) {
    const folder = this.folder;
    const filtering = this.filter.trim() !== "";
    const folderMarks = filtering ? {} : dirtyFolderMarks(folder.marks, folder.where.cwd);
    const empty = folder.error || (folder.loading ? "Loading files…" : folder.where.cwd ? "No files" : "No folder");
    const listChildren = filtering ? this.filteredRows(t, file) : this.rows("", 0, [], t, file, folderMarks);
    return v_flex3().size_full().min_h(0).map((el) => panelDivider(t, el, "left")).child(h_flex4().px(8).h(36).gap(4).flex_none().items_center().when(!this.searching, (el) => el.child(div3().flex_1().min_w(0).truncate().text_size(META).text_color(t.muted).child("workspace"))).when(this.searching, (el) => el.child(h_flex4().flex_1().min_w(0).h(28).pl(6).items_center().rounded(RADIUS).bg(t.hover).on_mouse_down("left", (_e, cx) => cx.stop_propagation()).child(Input.new(this.filterInput).accessibility_label("Search files").flex_1().min_w(0).h_full().text_size(META).text_color(t.foreground)).child(tool(t, "files-filter-clear", "x", "Close search", (cx) => {
      this.filterInput.set_value("");
      this.filter = "";
      this.searching = false;
      cx.notify();
    })))).when(!filtering && folder.open.size > 0, (el) => el.child(tool(t, "files-collapse-all", "minus", "Collapse all folders", (cx) => folder.collapseAll(cx)))).child(tool(t, "files-refresh", "mods/vibest-agents/refresh-cw.svg", "Refresh files", (cx) => folder.refresh(cx)))).child(v_flex3().id("files-tree").role("list").flex_1().min_h(0).overflow_y_scrollbar().p(PANE_INSET).children(listChildren).when(!filtering && (Boolean(folder.error) || !folder.entries.get("")?.length), (el) => el.child(readable("files-empty", empty).px(ROW_X).py(ROW_Y).text_size(BODY).text_color(t.dim))).when(!filtering && folder.limited, (el) => el.child(div3().px(ROW_X).py(ROW_Y).text_size(META).text_color(t.dim).child(`File list limited to ${PER_FOLDER} entries per folder and ${TOTAL.toLocaleString("en-US")} total`))));
  }
  emptyViewer(t) {
    const folder = this.folder;
    const cwd = folder.where.cwd;
    const root = cwd ? cwd.length > 1 ? cwd.replace(/\/+$/, "") : cwd : "";
    const prefix = root ? `${root}/` : "";
    const { shown: changed, more } = cap(root ? Object.entries(folder.marks).filter(([full]) => full.startsWith(prefix)).map(([full, mark]) => ({ full, rel: full.slice(prefix.length), mark })).sort((a, b) => a.rel.localeCompare(b.rel)) : [], CHANGED_LIMIT);
    const total = changed.length + more;
    const counted = folder.marksMore > 0 ? `${total}+` : `${total}`;
    if (changed.length > 0) {
      return v_flex3().id("files-empty-changed").size_full().min_h(0).overflow_y_scrollbar().p(20).gap(10).child(h_flex4().items_center().justify_between().gap(8).child(h_flex4().gap(6).items_center().child(svg5(icon("git-compare")).size(CHROME_ICON).flex_none().text_color(t.muted)).child(div3().font_semibold().text_size(BODY).text_color(t.foreground).child(`Uncommitted changes (${counted})`))).child(button("files-empty-open-changes", "Open diff").text_size(META).text_color(t.accent ?? t.ansi4).hover((s) => s.text_color(t.foreground)).cursor_pointer().on_click(() => showPanelTab("changes")).child("Open diff →"))).child(v_flex3().gap(2).children(changed.map((item) => {
        const parent = dirOf(item.rel);
        return button(`changed-${item.rel}`, "Open changed file", item.rel).h(TREE_ROW_H).px(8).gap(6).items_center().rounded(RADIUS).cursor_pointer().hover((s) => s.bg(t.hover)).on_click(() => showPanelFile(folder.file(item.full))).child(fileGlyph(t, item.rel)).child(div3().min_w(0).truncate().text_color(t.foreground).child(fileName(item.rel))).when(parent !== "", (el) => el.child(div3().flex_1().min_w(0).truncate().text_size(META).text_color(t.dim).child(parent))).when(parent === "", (el) => el.child(div3().flex_1().min_w(0))).child(div3().flex_none().text_size(META).font_semibold().text_color(markColor(t, item.mark)).child(item.mark));
      }))).when(more > 0 || folder.marksMore > 0, (el) => el.child(div3().px(8).text_size(META).text_color(t.dim).child(`Showing ${changed.length} of ${counted}; Open diff shows them all`)));
    }
    return v_flex3().size_full().gap(8).items_center().justify_center().px(20).text_color(t.dim).child(svg5("mods/files/folder.svg").size(EMPTY_STATE_ICON).text_color(t.muted)).child(div3().font_semibold().text_size(BODY).text_color(t.foreground).child(rootLabelOf(cwd))).child(readable("file-hint", "Pick or filter a file on the right").text_size(META));
  }
  viewer(file, t) {
    if (file === null)
      return this.emptyViewer(t);
    const shown = this.loaded.imagePath;
    if (shown !== null) {
      return button(`image-${this.key}`, "Open image").size_full().p(12).flex().items_center().justify_center().cursor_pointer().on_click(() => openOverlay3({
        mod: "vibest-image",
        kind: "dialog",
        width: 0.92,
        height: 0.92,
        props: { image: shown, title: fileName(file.path) }
      })).child(image2(shown).max_w_full().max_h_full());
    }
    if (this.loaded.markdown !== null && !this.mdSource) {
      return markdownView(`file-${this.key}`, this.loaded.markdown, t.foreground, terminalFontSize());
    }
    if (this.loaded.state !== null) {
      return div3().size_full().on_mouse_down("left", (_e, clicked) => clicked.stop_propagation()).child(Editor.new(this.loaded.state).font_family(terminalFont() || "JetBrains Mono").text_size(terminalFontSize()).size_full());
    }
    return div3().size_full().px(PANE_TEXT_X).py(PANE_TEXT_Y).text_color(t.dim).child(this.loaded.message);
  }
  render(cx) {
    const folder = this.folder;
    if (!checking2() && panelShows(FILE_CHILD)) {
      if (folder.moved() || folder.due())
        folder.refresh(cx);
      if (this.filter.trim() !== "")
        folder.ensureAllFiles(cx);
    }
    const t = themeColors();
    const panel = readPanel();
    const file = visibleFile(panel);
    this.mdSource = panel.mdSource;
    this.follow(file, cx);
    if (!checking2()) {
      setPanelFocus("files", this.handle.is_focused() || this.inputFocused || this.editorFocused);
      const action = consumeFilesAction();
      if (action === "files-toggle-md" && file !== null)
        this.toggleMarkdownMode(file, cx);
      else if (action === "files-toggle-wrap")
        this.toggleSoftWrap(cx);
    }
    const treeVisible = panel.filesTreeOpen || file === null;
    return v_flex3().id("files").size_full().min_h(0).overflow_hidden().bg(t.background).text_color(t.foreground).text_size(BODY).track_focus(this.handle).on_mouse_down("left", (_e, clicked) => {
      this.handle.focus();
      setPanelFocus("files", true);
      clicked.notify();
    }).on_key_down((e, keyed) => {
      if (e.keystroke !== "cmd-w")
        return;
      keyed.stop_propagation();
      if (closeActivePanelTab()) {
        markPanelClosedNow();
        this.handle.focus();
        keyed.notify();
      }
    }).child(this.toolbar(file, treeVisible, t)).when(treeVisible, (el) => el.child(h_resizable("vibest-files-body").flex_1().min_h(0).child(resizable_panel().child(this.viewer(file, t))).child(resizable_panel().size(211).size_range(176, 420).child(this.treePanel(t, file))))).when(!treeVisible, (el) => el.child(div3().flex_1().min_h(0).size_full().child(this.viewer(file, t))));
  }
}
export {
  Files as default
};
