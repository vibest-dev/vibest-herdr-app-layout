// packages/state/src/vibest-model.ts
var sessionKey = ({ environmentId, sessionId }) => `${environmentId}:${sessionId}`;
var sameSession = (a, b) => a.environmentId === b.environmentId && a.sessionId === b.sessionId;
var NOT_CONNECTED = "Not connected to vibest";
var MODS_OUTDATED = "The vibest layout needs updating to match vibest";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, MODS_OUTDATED, REFUSED]);
var refusalNote = (tag) => tag === "ProtocolRejected" ? MODS_OUTDATED : REFUSED;
var runningInHc = (s) => s.session.terminal?.runtime === "hc";
var hcMachine = (environment) => environment.here?.find((item) => item.runtime === "hc")?.as;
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

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/index.ts
import { h_flex as h_flex5, TextView as TextView2, v_flex as v_flex3 } from "gpui-base";
import { div as div5, View } from "gpui-kit";
import { checking as checking2, notify as notify2, run as run4, window as window2 } from "herdr";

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
var placeLabel = (environmentId, label) => label === environmentId ? undefined : label?.replace(` (${environmentId})`, "");
var environmentName = (place, local) => place.label === null ? local : placeLabel(place.environmentId, place.label) ?? "Remote environment";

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
var RADIUS_SMALL = 4;
var CLEAR = "#00000000";
var CARD_INSET_X = 12;
var CONTROL_INSET_X = 8;
var SECTION_GAP = 8;
var INLINE_GAP = 8;
var INLINE_GAP_TIGHT = 4;
var ROW_HEIGHT = 24;
var raisedSurface = (t, el) => el.rounded(RADIUS).border(1).border_color(t.border).bg(t.selected);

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

// apps/vibest-herdr-app-layout/src/shared/card.ts
var actionPill = (t, id, name, label, primary, disabled, onClick) => button(id, name).disabled(disabled).h(ROW_HEIGHT).px(CONTROL_INSET_X).items_center().justify_center().rounded(RADIUS).flex_none().border(1).border_color(primary && !disabled ? t.solid : t.border).bg(primary && !disabled ? t.solid : t.background).text_size(META).text_color(disabled ? t.dim : primary ? t.solid_foreground : t.foreground).when(!disabled, (el) => el.cursor_pointer().when(!primary, (s) => s.hover((h) => h.bg(t.selected))).on_click((_e, cx) => {
  cx.stop_propagation();
  onClick(cx);
})).child(label);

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

// apps/vibest-herdr-app-layout/src/shared/hub-feed.ts
import { shared } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/hub-feed.ts
class HubFeed {
  raw = "";
  value = null;
  get data() {
    const raw = String(shared(CACHE.hub) ?? "");
    if (raw !== this.raw) {
      this.raw = raw;
      this.value = raw === "" ? null : JSON.parse(raw);
    }
    return this.value;
  }
}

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
import { appHome, exec } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/mark-style.ts
import * as herdr from "herdr";
var olderHerdrApp = herdr;
var lettersOn = () => olderHerdrApp.layoutOptions?.().space_marks === "letter";

// apps/vibest-herdr-app-layout/src/shared/mark-tile.ts
import { h_flex as h_flex3 } from "gpui-base";
import { div as div3, image as image2 } from "gpui-kit";
var TILE = 22;
var BADGE = 10;
var DOT = 9;
var DOT_BOX = 14;
var badged = (size, body, badge, ring, name) => div3().relative().size(size).flex_none().child(body).when(badge !== null, (el) => el.child(div3().absolute().right(-3).bottom(-3).size(BADGE).rounded_full().bg(badge).border(2).border_color(ring).when(name !== undefined, (dot) => dot.id("status").role("label").accessibility_label(name))));
var appTile = (mark, picture, badge, ring, name) => badged(TILE, picture === null ? tile(TILE, mark.color, div3().text_size(META).font_bold().text_color("#ffffff").child(mark.text)) : tile(TILE, "#ffffff", image2(picture).size(TILE - 2).rounded(tileRadius(TILE) - 1)), badge, ring, name);
var markDot = (color, badge, ring, name) => badged(DOT_BOX, h_flex3().size_full().items_center().justify_center().child(div3().size(DOT).rounded(3).bg(color)), badge, ring, name);

// apps/vibest-herdr-app-layout/src/shared/view-state.ts
import { setShared, shared as shared2 } from "herdr";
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
      setShared(slot.key, slot.serialize(value));
    },
    setIfChanged: (value) => {
      const next = slot.serialize(value);
      if (next !== storedAt(slot.key))
        setShared(slot.key, next);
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

// apps/vibest-herdr-app-layout/src/shared/project-tile.ts
var ICONS = "cache/vibest-icons";
var COPY_FIRST = 'to=$1; shift; for f in "$@"; do [ -f "$f" ] || continue; ext=${f##*.}; mkdir -p "${to%/*}"; cmp -s "$f" "$to.$ext" || cp "$f" "$to.$ext"; printf %s "$ext"; exit 0; done';
var favicon = async (directory) => {
  const name = `${ICONS}/${directory.replaceAll(/[^A-Za-z0-9]+/g, "_")}`;
  const candidates = FAVICONS.map((file) => `${directory}/${file}`);
  const copied = await exec("sh", ["-c", COPY_FIRST, "favicon", `${appHome()}/${name}`, ...candidates]);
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

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
import { hc, notify, panes as panes2, run as run2, setShared as setShared7, shared as shared9, spaces as spaces2 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/menu-overlay.ts
import { openOverlay, setShared as setShared2, shared as shared3 } from "herdr";
var OPEN_MENU_KEY = SIGNAL.openMenu;

// apps/vibest-herdr-app-layout/src/shared/panel-focus.ts
import { setShared as setShared3, shared as shared4 } from "herdr";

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
var FOCUS_KEY = SIGNAL.panelFocus;
var CLOSED_AT_KEY = SIGNAL.panelClosedAt;
var readFocusMap = () => parsePanelFocus(String(shared4(FOCUS_KEY) ?? ""));
var isPanelFocused = () => anyPanelFocused(readFocusMap());
var clearPanelFocus = () => {
  if (!isPanelFocused())
    return;
  setShared3(FOCUS_KEY, "");
};

// apps/vibest-herdr-app-layout/src/shared/panel-tabs.ts
import { run, setShared as setShared6, shared as shared8 } from "herdr";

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

// apps/vibest-herdr-app-layout/src/shared/panel-state.ts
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

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
import { checking, panes, shared as shared7 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/project-tabs-store.ts
import { focused, setShared as setShared4, shared as shared5, spaces } from "herdr";
var SYNC_KEY = SIGNAL.projectTabsSync;
var PENDING_MS = 1000;
var fullKeyOf = (projectKey, tabKey) => `${projectKey}\x00${tabKey}`;
var writeSyncState = (next) => {
  const raw = JSON.stringify(next);
  if (String(shared5(SYNC_KEY) ?? "") !== raw)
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
import { appHome as appHome2, home, readTextFile, setShared as setShared5, shared as shared6, terminals } from "herdr";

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
  const text = await readTextFile(`${appHome2()}/vibest.json`);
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
var replyAttention = async (projectId, environmentId, attentionId, message) => {
  await call("attention.resolve", { payload: { attentionId, message }, projectId, environmentId });
};
var resolveAttention = async (projectId, environmentId, attentionId) => {
  await call("attention.resolve", { payload: { attentionId }, projectId, environmentId });
};
var attentionUi = async (projectId, environmentId, attentionId) => call("experimental.attention.ui", { params: { attentionId }, projectId, environmentId });
var everyPage = async (page, cursor) => {
  const current = await page(cursor);
  const rest = current?.cursor.next === undefined ? [] : await everyPage(page, current.cursor.next);
  return [...current?.data ?? [], ...rest];
};
var sessionResult = async ({ sessionId, environmentId }) => call("session.get", { params: { sessionId }, environmentId });
var issueOf = async (projectId, environmentId, issueId) => (await call("issue.get", { params: { issueId }, projectId, environmentId }))?.issue ?? null;
var LIMIT = "500";
var stepAutomation = async (step, { automationId, environmentId }) => {
  const request = { params: { automationId }, environmentId };
  if (step === "pause")
    await call("automation.pause", request);
  else if (step === "resume")
    await call("automation.resume", request);
  else
    await call("automation.runNow", request);
};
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
  read: (key) => String(shared6(key) ?? ""),
  write: setShared5,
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
    const raw = String(shared6(STATE) ?? "");
    if (raw !== this.raw) {
      this.raw = raw;
      this.value = viewOf(raw, CONNECTING);
    }
    return placed(this.value, sessionTerminals());
  }
  get harnesses() {
    const raw = String(shared6(HARNESSES) ?? "");
    if (raw !== this.listsRaw) {
      this.listsRaw = raw;
      this.lists = harnessListsOf(raw);
    }
    return this.lists;
  }
  get issues() {
    const raw = String(shared6(ISSUES) ?? "");
    if (raw !== this.issuesRaw) {
      this.issuesRaw = raw;
      this.issueList = issuesOf(raw);
    }
    return this.issueList;
  }
  get replies() {
    const raw = String(shared6(REPLIES) ?? "");
    if (raw !== this.repliesRaw) {
      this.repliesRaw = raw;
      this.replyList = repliesOf(raw);
    }
    return this.replyList;
  }
  get lease() {
    return parseLease(String(shared6(LEASE) ?? ""));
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
    setShared5(LEASE, "");
  }
  renew() {
    if (this.owning)
      setShared5(LEASE, JSON.stringify({ owner: this.id, at: Date.now() }));
  }
  step(cx) {
    const now = Date.now();
    const step = leaseStep(parseLease(String(shared6(LEASE) ?? "")), this.id, this.owning, now);
    if (step === "yield") {
      this.owning = false;
      this.feed.stop();
    }
    if (step === "take" || step === "keep")
      setShared5(LEASE, JSON.stringify({ owner: this.id, at: now }));
    if (step === "take" && !this.owning) {
      this.owning = true;
      this.feed.start(cx);
    }
  }
}

// apps/vibest-herdr-app-layout/src/shared/project-selection.ts
var startRequest = () => {
  const value = shared7(SIGNAL.starting);
  if (!value)
    return null;
  const request = JSON.parse(String(value));
  return request;
};
var projectHomeKey = () => findNode(liveLayout(), MAIN)?.active === PROJECT_HOME ? viewState.recentProjects.get()[0] ?? null : null;
var projectPageKey = () => startRequest()?.key ?? projectHomeKey();
var startPlaces = (group) => group.members.map(({ project, ...place }) => ({
  ...place,
  projectId: project.project.projectId,
  directory: project.project.directory
}));
var feed = new SharedVibestState;

// apps/vibest-herdr-app-layout/src/shared/project-space.ts
var TAB_PREFIX = "vibest-";
var local = (id) => id.slice(id.indexOf("/") + 1);
var projectSpace = (projectId) => `${TAB_PREFIX}${projectId}`;
var isProjectSpace = (id) => local(id).startsWith(TAB_PREFIX);
var moveCommand = (space, terminal) => !isProjectSpace(space.id) && space.tabs.length === 1 && space.tabs[0]?.panes === 1 ? ["tab.new", { space: space.id, folder: space.folder, focus: false }] : ["terminal.park", { terminal }];
var opensByPeek = (pane, spaceId, s) => pane === undefined || s.parent !== null && local(spaceId ?? "") === projectSpace(s.projectId) && local(pane.tab) === `${TAB_PREFIX}${s.sessionId}`;

// apps/vibest-herdr-app-layout/src/shared/session-ui.ts
var RECENT_KEEP = 8;
var FOCUS_TRIES = 30;
var FOCUS_MS = 100;
var PENDING_LAUNCH_KEY = SIGNAL.pendingLaunch;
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
var START = SIGNAL.starting;
var activeTab = (allSpaces) => allSpaces.find((s) => s.active)?.tabs.find((t) => t.active)?.id ?? null;
var VIEW_CHILD = new Map([
  ["project", "project-view"],
  ["space", "space-view"],
  ["hub", "hub-view"]
]);
var hubPage = () => HUB_PAGES.find((page) => page === shared9(SIGNAL.hubPage)) ?? null;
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
var setStart = (request) => setShared7(START, request ? JSON.stringify(request) : null);
var showStart = (request) => {
  leaveHub();
  setStart(request);
  run2("layout.select", { stack: MAIN, child: request ? "start" : "terminals" });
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
var openSessionOrStart = (group, { session, environmentId, fresh }, cx) => {
  clearPanelFocus();
  if (session === null)
    newTop(group, fresh, environmentId);
  else if (session.parent === null && group.tops.includes(session))
    openTop(group, session, cx);
  else
    showSession(session, group);
};

// apps/vibest-herdr-app-layout/src/shared/sidebar-toggle.ts
import { run as run3 } from "herdr";
var BAR_HEIGHT = 34;
var BAR_PAD = BAR_TOP - EDGE - CARD_BORDER;
var SHOW_SIDEBAR_ICON = "mods/vibest-topbar/panel-left-open.svg";
var barInset = (sidebarHidden) => lightsShown() && sidebarHidden ? LIGHTS_INSET - CARD_BORDER : 0;
var showSidebarButton = (t, id) => iconButton(t, id, SHOW_SIDEBAR_ICON, "Show sidebar", () => run3("layout.toggle", { id: "sidebar" }));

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

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/attention-card.ts
import { h_flex as h_flex4, Input, InputState, Textarea, TextareaState, TextView, v_flex as v_flex2 } from "gpui-base";
import { div as div4 } from "gpui-kit";

// packages/a2ui/src/components.ts
var FUNCTIONS = ["formatString", "required", "and", "or", "not"];

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/attention-ui.ts
var isText = (value) => typeof value === "string";
var isList = (value) => Array.isArray(value);
var isData = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isScalar = (value) => value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean";
var FUNCTION_NAMES = new Set(FUNCTIONS);
var isFunction = (name) => FUNCTION_NAMES.has(name);
var isParsed = (item) => item !== null;
var allParsed = (items) => items.every(isParsed) ? items.filter(isParsed) : null;
var PATH_IN_TEXT = /\$\{(\/[^}]*)\}/g;
var NOTHING = { kind: "literal", value: null };
var dynamicOf = (value) => {
  if (value === undefined)
    return NOTHING;
  if (isScalar(value))
    return { kind: "literal", value };
  if (isList(value)) {
    const items = allParsed(value.map(dynamicOf));
    return items === null ? null : { kind: "list", items };
  }
  if (isText(value["@path"]))
    return { kind: "path", path: value["@path"] };
  const name = value["@call"];
  const args = value.args;
  if (!isText(name) || !isFunction(name) || !isData(args))
    return null;
  const parsed = allParsed(Object.entries(args).map(([key, arg]) => {
    const each = dynamicOf(arg);
    return each === null ? null : [key, each];
  }));
  return parsed === null ? null : { kind: "call", name, args: new Map(parsed) };
};
var textOr = (value, fallback) => isText(value) ? value : fallback;
var replyOf = (action) => {
  if (action === undefined)
    return null;
  const event = isData(action) && Object.keys(action).length === 1 ? action.event : undefined;
  return isData(event) && event.name === "reply" && event.userMessage !== undefined ? dynamicOf(event.userMessage) ?? "refused" : "refused";
};
var checkOf = (check) => {
  const condition = isData(check) ? dynamicOf(check.condition) : null;
  return condition === null || !isData(check) ? null : { condition, message: textOr(check.message, "") };
};
var checksOf = (raw) => isList(raw["@checks"]) ? allParsed(raw["@checks"].map(checkOf)) : raw["@checks"] === undefined ? [] : null;
var optionOf = (option) => {
  const label = isData(option) && isText(option.value) ? dynamicOf(option.label) : null;
  return label === null || !isData(option) || !isText(option.value) ? null : { label, value: option.value };
};
var componentOf = (raw) => {
  if (!isData(raw) || !isText(raw.id))
    return null;
  const laid = { id: raw.id, grow: raw.weight !== undefined };
  switch (raw.component) {
    case "Column":
    case "Row": {
      const children = isList(raw.children) ? allParsed(raw.children.map((child) => textOr(child, null))) : null;
      return children === null ? null : {
        ...laid,
        type: raw.component,
        children,
        align: textOr(raw.align, null),
        justify: textOr(raw.justify, null)
      };
    }
    case "Card":
      return isText(raw.child) ? { ...laid, type: "Card", child: raw.child } : null;
    case "Divider":
      return { ...laid, type: "Divider" };
    case "Text": {
      const text = dynamicOf(raw.text);
      return text === null ? null : { ...laid, type: "Text", text, caption: raw.variant === "caption" };
    }
    case "Button": {
      const reply = replyOf(raw.action);
      const checks = checksOf(raw);
      return reply === "refused" || checks === null || !isText(raw.child) ? null : { ...laid, type: "Button", child: raw.child, primary: raw.variant === "primary", reply, checks };
    }
    case "TextField": {
      const label = dynamicOf(raw.label);
      const value = dynamicOf(raw.value);
      const placeholder = dynamicOf(raw.placeholder);
      const checks = checksOf(raw);
      return label === null || value === null || placeholder === null || checks === null ? null : { ...laid, type: "TextField", label, value, placeholder, long: raw.variant === "longText", checks };
    }
    case "CheckBox": {
      const label = dynamicOf(raw.label);
      const value = dynamicOf(raw.value);
      const checks = checksOf(raw);
      return label === null || value === null || checks === null ? null : { ...laid, type: "CheckBox", label, value, checks };
    }
    case "ChoicePicker": {
      const label = dynamicOf(raw.label);
      const value = dynamicOf(raw.value);
      const options = isList(raw.options) ? allParsed(raw.options.map(optionOf)) : null;
      const checks = checksOf(raw);
      return label === null || value === null || options === null || checks === null ? null : {
        ...laid,
        type: "ChoicePicker",
        label,
        value,
        many: raw.variant === "multipleSelection",
        chips: raw.displayStyle === "chips",
        options,
        checks
      };
    }
    default:
      return null;
  }
};
var MARKDOWN_IMAGE = "![";
var childIds = (component) => "children" in component ? component.children : "child" in component ? [component.child] : [];
var isTree = (components) => {
  const seen = new Set;
  const visit = (id) => {
    const component = components.get(id);
    if (component === undefined || seen.has(id))
      return false;
    seen.add(id);
    return childIds(component).every(visit);
  };
  return visit("root");
};
var SURFACE_MESSAGE_KEYS = new Set(["version", "createSurface"]);
var surfaceOf = (messages) => {
  const [message, ...rest] = messages;
  if (rest.length > 0 || !isData(message) || !Object.keys(message).every((key) => SURFACE_MESSAGE_KEYS.has(key)))
    return null;
  const surface = message.createSurface;
  const model = isData(surface) ? surface.dataModel ?? {} : null;
  const parts = isData(surface) && isList(surface.components) ? allParsed(surface.components.map(componentOf)) : null;
  if (parts === null || !isData(model))
    return null;
  const data = copyData(model);
  const components = new Map(parts.map((component) => [component.id, component]));
  const drawable = { components, data };
  return components.size === parts.length && isTree(components) && layout2(drawable, data) !== null ? drawable : null;
};
var keysOf = (path) => path.split("/").slice(1).filter((key) => key !== "").map((key) => key.replaceAll("~1", "/").replaceAll("~0", "~"));
var emptyTable = () => Object.create(null);
var tableOf = (value) => {
  if (isList(value))
    return value.map(tableOf);
  if (!isData(value))
    return value;
  const table = emptyTable();
  for (const [key, each] of Object.entries(value))
    table[key] = tableOf(each);
  return table;
};
var copyData = (data) => {
  const table = emptyTable();
  for (const [key, each] of Object.entries(data))
    table[key] = tableOf(each);
  return table;
};
var ownAt = (at, key) => !(isData(at) || isList(at)) || !Object.hasOwn(at, key) ? null : isList(at) ? at[Number(key)] : at[key];
var valueAt = (data, path) => keysOf(path).reduce(ownAt, data);
var setAt = (data, path, value) => {
  const keys = keysOf(path);
  const last = keys.pop();
  if (last === undefined)
    return;
  const parent = keys.reduce((at, key) => {
    const next = ownAt(at, key);
    if (isData(next))
      return next;
    const made = emptyTable();
    at[key] = made;
    return made;
  }, data);
  parent[last] = value;
};
var shown2 = (value) => value === null ? "" : isList(value) ? value.map(shown2).join(", ") : isData(value) ? JSON.stringify(value) : String(value);
var filled = (value) => value !== null && value !== "" && !(isList(value) && value.length === 0);
var resolve = (value, data) => {
  switch (value.kind) {
    case "literal":
      return value.value;
    case "path":
      return valueAt(data, value.path);
    case "list":
      return value.items.map((each) => resolve(each, data));
    case "call":
      return called(value.name, value.args, data);
  }
};
var called = (name, given, data) => {
  const arg = (key) => {
    const each = given.get(key);
    return each === undefined ? null : resolve(each, data);
  };
  const values = arg("values");
  const all = isList(values) ? values : [];
  switch (name) {
    case "formatString":
      return shown2(arg("value")).replace(PATH_IN_TEXT, (_all, path) => shown2(valueAt(data, path)));
    case "required":
      return filled(arg("value"));
    case "and":
      return all.every(Boolean);
    case "or":
      return all.some(Boolean);
    case "not":
      return !arg("value");
  }
};
var unmet = (checks, data) => checks.find((check) => !resolve(check.condition, data))?.message ?? null;
var textOf = (value, data) => shown2(resolve(value, data));
var pathOf = (value) => value.kind === "path" ? value.path : null;
var showsImage = (node) => node.kind === "text" ? node.text.includes(MARKDOWN_IMAGE) : node.kind === "card" ? showsImage(node.child) : node.kind === "column" || node.kind === "row" ? node.children.some(showsImage) : false;
var layout2 = (surface, data) => {
  const draw = (id) => {
    const c = surface.components.get(id);
    switch (c.type) {
      case "Column":
      case "Row":
        return {
          kind: c.type === "Column" ? "column" : "row",
          grow: c.grow,
          align: c.align,
          justify: c.justify,
          children: c.children.map(draw)
        };
      case "Card":
        return { kind: "card", grow: c.grow, child: draw(c.child) };
      case "Divider":
        return { kind: "divider" };
      case "Text":
        return { kind: "text", id, grow: c.grow, caption: c.caption, text: textOf(c.text, data) };
      case "Button": {
        const child = surface.components.get(c.child);
        return {
          kind: "button",
          id,
          label: child.type === "Text" ? textOf(child.text, data) : "",
          primary: c.primary,
          blocked: unmet(c.checks, data),
          reply: c.reply === null ? null : textOf(c.reply, data)
        };
      }
      case "TextField":
        return {
          kind: "field",
          id,
          grow: c.grow,
          label: textOf(c.label, data),
          long: c.long,
          value: textOf(c.value, data),
          placeholder: textOf(c.placeholder, data),
          path: pathOf(c.value),
          error: unmet(c.checks, data)
        };
      case "CheckBox":
        return {
          kind: "check",
          id,
          label: textOf(c.label, data),
          on: resolve(c.value, data) === true,
          path: pathOf(c.value),
          error: unmet(c.checks, data)
        };
      case "ChoicePicker": {
        const picked = [resolve(c.value, data)].flat().map(shown2);
        return {
          kind: "choice",
          id,
          grow: c.grow,
          label: textOf(c.label, data),
          many: c.many,
          chips: c.chips,
          path: pathOf(c.value),
          options: c.options.map((option) => ({
            label: textOf(option.label, data),
            value: option.value,
            on: picked.includes(option.value)
          })),
          error: unmet(c.checks, data)
        };
      }
    }
  };
  const root = draw("root");
  return showsImage(root) ? null : root;
};
var fieldsOf = (node) => node === null ? [] : node.kind === "field" ? [node] : node.kind === "card" ? fieldsOf(node.child) : node.kind === "column" || node.kind === "row" ? node.children.flatMap(fieldsOf) : [];
var chosen = (choice, value) => {
  const on = choice.options.filter((option) => option.on).map((option) => option.value);
  return !choice.many ? [value] : on.includes(value) ? on.filter((each) => each !== value) : [...on, value];
};

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/attention-card.ts
var UI_GAP = 8;
var UI_INSET = 12;
var MARK = 16;
var FIELD_HEIGHT = 32;
var LONG_FIELD_HEIGHT = 112;
var mountUi = (surface) => {
  const data = copyData(surface.data);
  const fields = new Map(fieldsOf(layout2(surface, data)).map((drawn) => {
    const options = { value: drawn.value, placeholder: drawn.placeholder };
    const follow = (state) => {
      state.on("change", (_e, cx) => {
        if (drawn.path !== null)
          setAt(data, drawn.path, state.value());
        cx.notify();
      });
    };
    const field = drawn.long ? { area: TextareaState.new(options) } : { input: InputState.new(options) };
    follow("area" in field ? field.area : field.input);
    return [drawn.id, field];
  }));
  return { state: "drawn", surface, data, fields, answered: false };
};
var releaseUi = (shown) => {
  if (shown.state === "drawn")
    for (const field of shown.fields.values())
      ("area" in field ? field.area : field.input).release();
};
var mark = (t, round, on) => h_flex4().size(MARK).flex_none().items_center().justify_center().rounded(round ? MARK / 2 : RADIUS_SMALL).border(1).border_color(on ? t.accent : t.input).bg(on ? t.accent : t.background).text_size(META).text_color(t.accent_foreground).child(on ? round ? "•" : "✓" : "");
var pressable = (el, onPress) => el.cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  onPress(cx);
});
var drawnUi = (t, item, shown, tree, ui) => {
  const at = (id) => `att-${item.attentionId}-${id}`;
  const small = (text) => div4().text_size(META).text_color(t.muted).child(text);
  const grown = (el, grow) => el.when(grow, (it) => it.flex_1().min_w(0));
  const put = (path, value, cx) => {
    if (path !== null)
      setAt(shown.data, path, value);
    cx.notify();
  };
  const node = (d) => {
    switch (d.kind) {
      case "column":
      case "row":
        return grown(d.kind === "column" ? v_flex2() : h_flex4().flex_wrap(), d.grow).gap(UI_GAP).when(d.align === "start", (it) => it.items_start()).when(d.align === "center", (it) => it.items_center()).when(d.align === "end", (it) => it.items_end()).when(d.justify === "center", (it) => it.justify_center()).when(d.justify === "end", (it) => it.justify_end()).when(d.justify === "spaceBetween", (it) => it.justify_between()).children(d.children.map(node));
      case "card":
        return grown(v_flex2(), d.grow).p(UI_INSET).rounded(RADIUS).border(1).border_color(t.border).bg(t.background).child(node(d.child));
      case "divider":
        return div4().h(1).flex_none().bg(t.border);
      case "text":
        return d.caption ? grown(small(d.text), d.grow) : grown(div4(), d.grow).text_size(BODY).text_color(t.foreground).child(TextView.markdown(at(d.id), d.text).raw_html(false).selectable(true).on_link_click((url, cx) => cx.open_url(url)));
      case "button": {
        const reply = d.reply;
        return h_flex4().gap(INLINE_GAP).items_center().child(actionPill(t, at(d.id), d.label, d.label, d.primary, d.blocked !== null || reply === null || ui.sending || shown.answered, (cx) => ui.answer(reply, cx))).when(d.blocked !== null && d.blocked !== "", (it) => it.child(small(d.blocked)));
      }
      case "field": {
        const field = shown.fields.get(d.id);
        const frame = div4().px(CONTROL_INSET_X).rounded(RADIUS).border(1).border_color(t.input).bg(t.background).text_size(BODY).text_color(t.foreground).on_mouse_down("left", (_e, cx) => cx.stop_propagation());
        return grown(v_flex2(), d.grow).gap(INLINE_GAP_TIGHT).when(d.label !== "", (it) => it.child(small(d.label))).child("area" in field ? frame.py(INLINE_GAP).h(LONG_FIELD_HEIGHT).child(Textarea.new(field.area).size_full()) : frame.h(FIELD_HEIGHT).flex().items_center().child(Input.new(field.input).h_full())).when(d.error !== null && d.error !== "", (it) => it.child(small(d.error)));
      }
      case "check":
        return v_flex2().gap(INLINE_GAP_TIGHT).child(pressable(h_flex4().id(at(d.id)).gap(UI_GAP).items_center(), (cx) => put(d.path, !d.on, cx)).child(mark(t, false, d.on)).child(div4().text_size(BODY).child(d.label))).when(d.error !== null && d.error !== "", (it) => it.child(small(d.error)));
      case "choice": {
        const option = (each, i) => d.chips ? actionPill(t, at(`${d.id}-${i}`), each.label, each.label, each.on, false, (cx) => put(d.path, chosen(d, each.value), cx)) : pressable(h_flex4().id(at(`${d.id}-${i}`)).gap(UI_GAP).items_center(), (cx) => put(d.path, chosen(d, each.value), cx)).child(mark(t, !d.many, each.on)).child(div4().flex_1().min_w(0).text_size(BODY).child(each.label));
        return grown(v_flex2(), d.grow).gap(UI_GAP).when(d.label !== "", (it) => it.child(small(d.label))).child((d.chips ? h_flex4().flex_wrap() : v_flex2()).gap(UI_GAP).children(d.options.map(option))).when(d.error !== null && d.error !== "", (it) => it.child(small(d.error)));
      }
    }
  };
  return node(tree);
};

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/hub-format.ts
var UNITS = new Map([
  ["ms", "millisecond"],
  ["s", "second"],
  ["m", "minute"],
  ["h", "hour"],
  ["d", "day"]
]);
var durationText = (every) => {
  const match = /^\s*(\d+(?:\.\d+)?)\s*(ms|s|m|h|d)\s*$/i.exec(every);
  const unit = match ? UNITS.get(match[2].toLowerCase()) : undefined;
  if (!match || unit === undefined)
    return every.trim();
  return `${match[1]} ${unit}${match[1] === "1" ? "" : "s"}`;
};
var triggerLabel = (trigger) => {
  if (trigger.type === "every")
    return `Every ${durationText(trigger.every)}`;
  if (trigger.type === "cron")
    return `Cron ${trigger.cron}`;
  if (trigger.type === "at")
    return `At ${trigger.at.replace("T", " ")}`;
  return `On ${trigger.server} ${trigger.event}`;
};
var STATUS_TEXT = new Map([
  ["active", "Active"],
  ["paused", "Paused"],
  ["done", "Done"]
]);
var nextRun = (automation, now) => {
  if (automation.status !== "active" || automation.nextDueAt === undefined)
    return "—";
  const left = relativeTime(now, automation.nextDueAt);
  return left === "now" ? "Now" : `in ${left}`;
};
var oneLine = (text) => text.replace(/\s+/g, " ").trim();
var actionText = ({ action }) => action.type === "prompt" ? oneLine(action.prompt) : action.codeFile ?? "Code";
var placeKey = (environmentId, projectId) => `${environmentId}:${projectId}`;
var groupAttention = (items, groups) => {
  const groupOf = new Map(groups.flatMap((g) => g.members.map((m) => [placeKey(m.environmentId, m.project.project.projectId), g])));
  const byKey = new Map;
  for (const item of items) {
    const group = groupOf.get(placeKey(item.environmentId, item.projectId)) ?? null;
    const key = group?.key ?? placeKey(item.environmentId, item.projectId);
    const found = byKey.get(key);
    if (found)
      found.items.push(item);
    else
      byKey.set(key, { group, items: [item] });
  }
  return [...byKey].map(([key, value]) => ({ key, ...value }));
};
var attentionTarget = (group, item) => {
  const here = group.sessions.filter((s) => s.session.environmentId === item.environmentId && s.session.projectId === item.projectId && s.address !== null);
  const session = item.sessionId === null ? mainSession(group.tops.filter((s) => here.includes(s))) : here.find((s) => s.session.sessionId === item.sessionId) ?? null;
  return { session, environmentId: item.environmentId, fresh: true };
};
var projectLabel = (projectId, environmentId, groups) => groups.find((g) => g.members.some((m) => m.environmentId === environmentId && m.project.project.projectId === projectId))?.label ?? projectId;
var chosenAttention = (keys, selected) => selected !== null && keys.includes(selected) ? selected : keys[0] ?? null;
var lastReplyId = (replies, ref) => {
  const mine = replies.filter((r) => sameSession(r, ref));
  return mine.length === 0 ? null : mine[mine.length - 1].reply.id;
};
var issueUpdate = (updates, item) => updates.find((u) => u.environmentId === item.environmentId && u.issueId === item.issueId) ?? null;

// apps/vibest-herdr-app-layout/src/mods/vibest-hub/index.ts
var PAGE_TOP = 2;
var PAGE_X = 16;
var TABLE_ROW = 52;
var TABLE_HEAD = 32;
var COLUMN_GAP = 12;
var TRIGGER_WIDTH = 168;
var STATUS_WIDTH = 64;
var NEXT_WIDTH = 80;
var ACTIONS_WIDTH = 148;
var LIST_WIDTH = 320;
var LIST_ROW_Y = 8;
var LIST_TITLE_MAX = 40;
var REPLY_MAX = 240;
var askKey = (item) => `${item.environmentId}:${item.attentionId}`;
var PAGE_COPY = new Map([
  [
    "attention",
    {
      title: "Attention",
      description: "Decisions, reviews and blockers your agents are waiting on, in every project."
    }
  ],
  [
    "automation",
    { title: "Automation", description: "Scheduled and event-driven runs your agents set up, in every project." }
  ]
]);
var STEP_VERB = new Map([
  ["pause", "pause"],
  ["resume", "resume"],
  ["run", "run"]
]);
var ago = (at, now) => {
  const text = relativeTime(at, now);
  return text === "now" ? text : `${text} ago`;
};

class Hub extends View {
  watch;
  hub;
  busy;
  tiles;
  cx;
  uis;
  asked;
  issue;
  selected;
  hovered;
  init(_props, cx) {
    this.watch = new WatchOwner;
    this.hub = new HubFeed;
    this.busy = new Set;
    this.cx = cx;
    this.tiles = new ProjectTiles(cx);
    this.uis = new Map;
    this.asked = null;
    this.issue = null;
    this.selected = null;
    this.hovered = null;
    if (!checking2())
      this.watch.start(cx);
  }
  close() {
    this.watch.release();
    for (const shown of this.uis.values())
      releaseUi(shown);
  }
  step(step, automation, cx) {
    const key = `${automation.environmentId}:${automation.automationId}`;
    if (this.busy.has(key))
      return;
    this.busy.add(key);
    cx.notify();
    this.cx.spawn(async (task) => {
      await stepAutomation(step, automation).catch(() => {
        notify2({ title: `Couldn't ${STEP_VERB.get(step)} ${automation.name}`, level: "error" });
      });
      this.busy.delete(key);
      task.notify();
    });
  }
  uiOf(item) {
    if (item.ui?.type !== "a2ui" || checking2())
      return null;
    const key = `${item.environmentId}:${item.attentionId}`;
    const known = this.uis.get(key);
    if (known)
      return known;
    const loading = { state: "loading" };
    this.uis.set(key, loading);
    this.cx.spawn(async (task) => {
      const surface = await attentionUi(item.projectId, item.environmentId, item.attentionId).then((answer) => answer === null ? null : surfaceOf(answer.messages), () => null);
      if (this.uis.get(key) !== loading)
        return;
      this.uis.set(key, surface === null ? { state: "summary" } : mountUi(surface));
      task.notify();
    });
    return loading;
  }
  forgetUis(open) {
    const kept = new Set(open.map((item) => `${item.environmentId}:${item.attentionId}`));
    for (const [key, shown] of this.uis) {
      if (kept.has(key))
        continue;
      releaseUi(shown);
      this.uis.delete(key);
    }
  }
  answer(item, message, cx) {
    const key = `${item.environmentId}:${item.attentionId}`;
    if (this.busy.has(key))
      return;
    this.busy.add(key);
    cx.notify();
    this.cx.spawn(async (task) => {
      await replyAttention(item.projectId, item.environmentId, item.attentionId, message).then(() => {
        const shown = this.uis.get(key);
        if (shown?.state === "drawn")
          this.uis.set(key, { ...shown, answered: true });
      }, () => notify2({ title: `Couldn't answer ${oneLine(item.summary)}`, level: "error" }));
      this.busy.delete(key);
      task.notify();
    });
  }
  quiet(t, text) {
    return readable("hub-quiet", text).py(24).text_size(BODY).text_color(t.dim);
  }
  contextOf(item) {
    if (item.sessionId === null || checking2())
      return null;
    const key = askKey(item);
    const replyId = lastReplyId(this.watch.seen.replies, {
      sessionId: item.sessionId,
      environmentId: item.environmentId
    });
    const known = this.asked?.key === key ? this.asked : null;
    if (known?.replyId === replyId)
      return known.context;
    const asked = { key, replyId, context: known === null ? "loading" : known.context };
    this.asked = asked;
    this.cx.spawn(async (task) => {
      const found = await sessionResult({ sessionId: item.sessionId, environmentId: item.environmentId }).then((result) => result === null ? null : {
        title: result.session.title,
        harness: result.session.harness,
        task: result.session.task,
        reply: result.reply?.text ?? null
      }, () => null);
      if (this.asked !== asked)
        return;
      asked.context = found;
      task.notify();
    });
    return asked.context;
  }
  issueOfItem(item) {
    if (item.issueId === null || checking2())
      return null;
    const update = issueUpdate(this.watch.seen.issues, item);
    if (update !== null)
      return { number: update.number, title: update.title, status: update.status };
    const key = askKey(item);
    if (this.issue?.key === key)
      return this.issue.value;
    const pending = { key, value: "loading" };
    this.issue = pending;
    this.cx.spawn(async (task) => {
      const found = await issueOf(item.projectId, item.environmentId, item.issueId).then((issue) => issue === null ? null : { number: issue.number, title: issue.title, status: issue.status }, () => null);
      if (this.issue !== pending)
        return;
      pending.value = found;
      task.notify();
    });
    return "loading";
  }
  listRow(t, item, on) {
    const key = askKey(item);
    const busy = this.busy.has(key);
    return button(`attention-${item.attentionId}`, controlName("Show", item.summary)).flex_row().items_start().gap(INLINE_GAP).px(CARD_INSET_X).py(LIST_ROW_Y).rounded(RADIUS).border(1).border_color(on ? t.border : CLEAR).when(on, (el) => el.bg(t.selected)).when(!on, (el) => el.cursor_pointer().hover((s) => s.bg(t.hover))).on_hover((hovered, cx) => {
      this.hovered = hovered ? key : this.hovered === key ? null : this.hovered;
      cx.notify();
    }).on_click((_e, cx) => {
      this.selected = key;
      cx.notify();
    }).child(v_flex3().flex_1().min_w(0).gap(2).child(div5().max_h(LIST_TITLE_MAX).overflow_hidden().text_size(BODY).text_color(t.foreground).child(oneLine(item.summary))).child(div5().truncate().text_size(META).text_color(t.dim).child(item.ui ? `Form · ${ago(item.updatedAt, Date.now())}` : ago(item.updatedAt, Date.now())))).when((on || this.hovered === key) && !busy, (el) => el.child(iconButton(t, `attention-resolve-${item.attentionId}`, "check", controlName("Resolve", item.summary), (cx) => this.resolve(item, cx))));
  }
  resolve(item, cx) {
    const key = askKey(item);
    if (this.busy.has(key))
      return;
    this.busy.add(key);
    cx.notify();
    this.cx.spawn(async (task) => {
      await resolveAttention(item.projectId, item.environmentId, item.attentionId).catch(() => {
        notify2({ title: `Couldn't resolve ${oneLine(item.summary)}`, level: "error" });
      });
      this.busy.delete(key);
      task.notify();
    });
  }
  askList(t, sections, selected) {
    return v_flex3().w(LIST_WIDTH).flex_none().gap(SECTION_GAP).children(sections.map((section) => v_flex3().gap(2).child(h_flex5().gap(INLINE_GAP).items_center().px(INLINE_GAP_TIGHT).pb(INLINE_GAP_TIGHT).when(section.group !== null, (el) => el.child(this.tiles.tile(section.group, null, t.background))).child(div5().flex_1().min_w(0).truncate().text_size(SECTION).font_semibold().text_color(t.muted).child(section.group?.label ?? "Unknown project")).child(div5().text_size(META).text_color(t.dim).child(String(section.items.length)))).children(section.items.map((item) => this.listRow(t, item, askKey(item) === selected)))));
  }
  part(t, label, body) {
    return v_flex3().gap(INLINE_GAP).child(div5().text_size(META).font_semibold().text_color(t.dim).child(label)).child(body);
  }
  askerPart(t, item, context, open, prose) {
    if (context === null)
      return null;
    if (context === "loading")
      return div5().text_size(META).text_color(t.dim).child("Loading the session…");
    return v_flex3().gap(SECTION_GAP).child(this.part(t, "Asked by", h_flex5().gap(INLINE_GAP).items_center().child(div5().flex_1().min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(`${harnessVisual(context.harness, []).label} · ${context.title}`)).when(open !== null, (el) => el.child(open)))).when(context.task !== "", (el) => el.child(this.part(t, "Working on", prose(`attention-task-${item.attentionId}`, context.task)))).when(context.reply !== null && context.reply !== "", (el) => el.child(this.part(t, "Last message", v_flex3().id(`attention-reply-${item.attentionId}`).max_h(REPLY_MAX).overflow_y_scroll().child(prose(`attention-reply-text-${item.attentionId}`, context.reply)))));
  }
  askDetail(t, state, group, item) {
    const machine = environmentName(environmentPlace(state, item.environmentId), "This machine");
    const context = this.contextOf(item);
    const issue = this.issueOfItem(item);
    const issueLine = issue === null || issue === "loading" ? null : `I-${issue.number} · ${issue.title} · ${issue.status.replaceAll("_", " ")}`;
    const shown = this.uiOf(item);
    const tree = shown?.state === "drawn" ? layout2(shown.surface, shown.data) : null;
    const sending = this.busy.has(askKey(item));
    const prose = (id, text) => div5().text_size(BODY).text_color(t.foreground).child(TextView2.markdown(id, text).raw_html(false).selectable(true));
    const open = group === null ? null : actionPill(t, `attention-open-${item.attentionId}`, controlName("Open session for", item.summary), "Open session", false, false, (cx) => openSessionOrStart(group, attentionTarget(group, item), cx));
    const asker = this.askerPart(t, item, context, open, prose);
    const answer = shown?.state === "drawn" && tree !== null ? drawnUi(t, item, shown, tree, { sending, answer: (message, cx) => this.answer(item, message, cx) }) : shown?.state === "loading" ? div5().text_size(META).text_color(t.dim).child("Loading the form…") : h_flex5().gap(INLINE_GAP).items_center().child(div5().flex_1().text_size(BODY).text_color(t.muted).child("No form for this one. Answer in the session, in your own words.")).when(open !== null && context === null, (el) => el.child(open));
    return raisedSurface(t, v_flex3().flex_1().min_w(0)).p(CARD_INSET_X * 2).gap(SECTION_GAP * 2).child(v_flex3().gap(INLINE_GAP).child(h_flex5().gap(INLINE_GAP).items_center().text_size(META).text_color(t.dim).when(group !== null, (el) => el.child(this.tiles.tile(group, null, t.background))).child(`${group?.label ?? "Unknown project"} · ${machine} · ${ago(item.updatedAt, Date.now())}`)).child(div5().text_size(SECTION).font_semibold().text_color(t.foreground).child(item.summary))).when(issueLine !== null, (el) => el.child(this.part(t, "Issue", div5().text_size(BODY).text_color(t.foreground).child(issueLine)))).when(asker !== null, (el) => el.child(asker)).child(this.part(t, "Your answer", answer));
  }
  attention(t, data, state, groups) {
    const sections = groupAttention(data.attention, groups);
    if (!checking2())
      this.forgetUis(data.attention);
    if (sections.length === 0)
      return [this.quiet(t, "Nothing needs you right now.")];
    const items = sections.flatMap((section) => section.items.map((item) => ({ item, group: section.group })));
    this.selected = chosenAttention(items.map(({ item }) => askKey(item)), this.selected);
    const chosen = items.find(({ item }) => askKey(item) === this.selected);
    return [
      h_flex5().w_full().flex_1().min_h(0).items_start().gap(SECTION_GAP * 2).child(v_flex3().id("attention-list").w(LIST_WIDTH).flex_none().h_full().overflow_y_scroll().pb(PAGE_X).child(this.askList(t, sections, askKey(chosen.item)))).child(v_flex3().id("attention-detail").flex_1().min_w(0).h_full().overflow_y_scroll().pb(PAGE_X).child(this.askDetail(t, state, chosen.group, chosen.item)))
    ];
  }
  automationRow(t, automation, groups, index) {
    const id = `${automation.environmentId}-${automation.automationId}`;
    const busy = this.busy.has(`${automation.environmentId}:${automation.automationId}`);
    const paused = automation.status === "paused";
    const toggle = paused ? { label: "Resume", step: "resume" } : { label: "Pause", step: "pause" };
    const project = projectLabel(automation.projectId, automation.environmentId, groups);
    return h_flex5().id(`automation-${id}`).h(TABLE_ROW).px(CARD_INSET_X).gap(COLUMN_GAP).items_center().text_size(META).when(index > 0, (el) => el.border_t(1).border_color(t.border)).child(v_flex3().flex_1().min_w(0).gap(2).child(div5().truncate().text_size(BODY).text_color(t.foreground).child(automation.name)).child(div5().truncate().text_color(t.dim).child(`${project} · ${actionText(automation)}`))).child(div5().w(TRIGGER_WIDTH).flex_none().truncate().text_color(t.muted).child(triggerLabel(automation.trigger))).child(div5().w(STATUS_WIDTH).flex_none().text_color(automation.status === "active" ? t.foreground : t.dim).child(STATUS_TEXT.get(automation.status) ?? automation.status)).child(div5().w(NEXT_WIDTH).flex_none().text_color(t.muted).child(nextRun(automation, Date.now()))).child(h_flex5().w(ACTIONS_WIDTH).flex_none().gap(INLINE_GAP_TIGHT).justify_end().when(automation.status !== "done", (el) => el.child(actionPill(t, `automation-toggle-${id}`, controlName(toggle.label, automation.name), toggle.label, false, busy, (cx) => this.step(toggle.step, automation, cx)))).child(actionPill(t, `automation-run-${id}`, controlName("Run now", automation.name), "Run now", false, busy || automation.status === "done", (cx) => this.step("run", automation, cx))));
  }
  automation(t, data, groups) {
    if (data.automations.length === 0)
      return [this.quiet(t, "No automations yet. Agents create them with vibest automation.")];
    const head = h_flex5().h(TABLE_HEAD).px(CARD_INSET_X).gap(COLUMN_GAP).items_center().text_size(META).text_color(t.dim).border_b(1).border_color(t.border).child(div5().flex_1().min_w(0).child("Title")).child(div5().w(TRIGGER_WIDTH).flex_none().child("Trigger")).child(div5().w(STATUS_WIDTH).flex_none().child("Status")).child(div5().w(NEXT_WIDTH).flex_none().child("Next run")).child(div5().w(ACTIONS_WIDTH).flex_none());
    return [
      raisedSurface(t, v_flex3().overflow_hidden()).child(head).children(data.automations.map((automation, index) => this.automationRow(t, automation, groups, index)))
    ];
  }
  content(t, page, data, state) {
    if (data === null)
      return [this.quiet(t, "Loading…")];
    const groups = projectGroups(state);
    if (!checking2())
      this.tiles.find(groups);
    if (page === "attention")
      return this.attention(t, data, state, groups);
    return this.automation(t, data, groups);
  }
  render() {
    const t = themeColors();
    const page = hubPage() ?? "attention";
    const copy = PAGE_COPY.get(page);
    const state = this.watch.state;
    if (!checking2())
      followView();
    const heading = div5().flex_1().min_w(0).truncate().text_size(TITLE).font_semibold().text_color(t.foreground).child(copy.title);
    const blurb = div5().flex_none().text_size(BODY).text_color(t.dim).child(copy.description);
    const body = page === "attention" ? h_flex5().flex_1().min_h(0).justify_center().px(PAGE_X).pt(PAGE_TOP).child(v_flex3().w_full().h_full().gap(SECTION_GAP * 2).child(blurb).children(this.content(t, page, this.hub.data, state))) : v_flex3().id("hub-page").flex_1().min_h(0).overflow_y_scroll().child(h_flex5().w_full().flex_none().justify_center().px(PAGE_X).pt(PAGE_TOP).pb(PAGE_TOP).child(v_flex3().w_full().gap(SECTION_GAP * 2).child(blurb).children(this.content(t, page, this.hub.data, state))));
    const sidebarHidden = Boolean(findNode(liveLayout(), "sidebar")?.hidden);
    const inset = barInset(sidebarHidden);
    return v_flex3().size_full().bg(t.background).child(h_flex5().flex_none().h(BAR_HEIGHT).pl(inset > 0 ? inset : PAGE_X).pr(EDGE).pt(BAR_PAD).items_center().gap(INLINE_GAP * 2).when(sidebarHidden, (el) => el.child(showSidebarButton(t, "hub-toggle-sidebar"))).child(heading).when(Boolean(window2()?.buttons), (el) => el.child(iconButton(t, "hub-minimize", "minus", "Minimize window", () => run4("window.minimize"))).child(iconButton(t, "hub-maximize", "square", "Maximize window", () => run4("window.maximize"))).child(iconButton(t, "hub-close-window", "x", "Close window", () => run4("window.close"))))).child(body);
  }
}
export {
  Hub as default
};
