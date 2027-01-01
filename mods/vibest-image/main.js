// packages/state/src/zoom.ts
var FIT = { zoom: 1, x: 0, y: 0 };
var MAX_ZOOM = 10;
var within = (value, limit) => Math.max(-limit, Math.min(limit, value));
var fitIn = (box, natural) => {
  if (natural.width === 0 || natural.height === 0)
    return { box, fitted: box };
  const scale = Math.min(box.width / natural.width, box.height / natural.height);
  return { box, fitted: { width: natural.width * scale, height: natural.height * scale } };
};
var overflow = (fitted, zoom, visible) => Math.max(0, (fitted * zoom - visible) / 2);
var panTo = (view, x, y, { box, fitted }) => ({
  zoom: view.zoom,
  x: within(x, overflow(fitted.width, view.zoom, box.width)),
  y: within(y, overflow(fitted.height, view.zoom, box.height))
});
var zoomBy = (view, factor, canvas, at) => {
  const { box } = canvas;
  const zoom = Math.max(1, Math.min(MAX_ZOOM, view.zoom * factor));
  const px = at ? at.x - box.width / 2 : 0;
  const py = at ? at.y - box.height / 2 : 0;
  const grown = zoom / view.zoom;
  return panTo({ ...view, zoom }, px - (px - view.x) * grown, py - (py - view.y) * grown, canvas);
};

// apps/vibest-herdr-app-layout/src/mods/vibest-image/index.ts
import { h_flex as h_flex3, v_flex } from "gpui-base";
import {
  div as div3,
  image as image2,
  View
} from "gpui-kit";
import { closeOverlay, props, settings as settings2 } from "herdr";

// apps/vibest-herdr-app-layout/src/shared/controls.ts
import { Button, Tab } from "gpui-base";
import { div } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/control-name.ts
var controlName = (action, target, environment) => {
  const name = target ? `${action.replace(/…$/u, "")} ${target}` : action;
  return environment ? `${name} on ${environment}` : name;
};

// apps/vibest-herdr-app-layout/src/shared/controls.ts
var GPUI_LINE_HEIGHT = (1 + Math.sqrt(5)) / 2;
var button = (id, ...name) => Button.new(id).accessibility_label(controlName(...name)).justify_start().line_height(GPUI_LINE_HEIGHT);

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
import { h_flex as h_flex2 } from "gpui-base";
import { svg as svg2 } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
import { theme } from "herdr";

// packages/state/src/vibest-model.ts
var NOT_CONNECTED = "Not connected to vibest";
var LAYOUT_TOO_OLD = "This layout is too old";
var VIBEST_TOO_OLD = "Vibest is too old";
var REFUSED = "vibest refused the connection";
var CANNOT_WATCH = new Set([NOT_CONNECTED, LAYOUT_TOO_OLD, VIBEST_TOO_OLD, REFUSED]);

// apps/vibest-herdr-app-layout/src/shared/chosen-color.ts
var PRESSED_LIGHT = "#00000010";
var PRESSED_DARK = "#ffffff0d";
var isLight = (t) => Number.parseInt(t.background.slice(1, 3), 16) > 127;
var chosenColor = (background, selected, light) => {
  if (selected.toLowerCase() !== background.toLowerCase())
    return selected;
  return light ? "#0000000f" : "#ffffff14";
};
var pressedColor = (t) => isLight(t) ? PRESSED_LIGHT : PRESSED_DARK;

// apps/vibest-herdr-app-layout/src/shared/theme-colors.ts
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
  return { ...colors, selected: chosenColor(colors.background, colors.selected, isLight(colors)) };
};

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
var CARD_RADIUS = 10;
var CLEAR = "#00000000";
var BUTTON_ICON_SM = 28;
var DIALOG_FOOTER_RADIUS = RADIUS - 1;
var PANE_GAP = 6;
var PANE_DIVIDER = 2;
var PANE_SPLIT = {
  gap: PANE_GAP - PANE_DIVIDER,
  divider: { width: PANE_DIVIDER, color: CLEAR, hover: "muted" }
};

// apps/vibest-herdr-app-layout/src/shared/tool-tile.ts
import { h_flex } from "gpui-base";
import { div as div2, image, svg } from "gpui-kit";

// apps/vibest-herdr-app-layout/src/shared/icons.ts
var FILE_NAMES = new Map([
  [".zshrc", "bash"],
  [".zprofile", "bash"],
  [".zshenv", "bash"],
  [".bashrc", "bash"],
  [".bash_profile", "bash"],
  [".profile", "bash"],
  ["dockerfile", "docker"]
]);
var FILE_EXTENSIONS = new Map([
  ["png", "picture"],
  ["jpg", "picture"],
  ["jpeg", "picture"],
  ["gif", "picture"],
  ["webp", "picture"],
  ["svg", "picture"],
  ["md", "markdown"],
  ["markdown", "markdown"],
  ["mdx", "markdown"],
  ["html", "html"],
  ["htm", "html"],
  ["css", "css"],
  ["scss", "css"],
  ["sass", "css"],
  ["less", "css"],
  ["ts", "typescript"],
  ["tsx", "typescript"],
  ["mts", "typescript"],
  ["cts", "typescript"],
  ["js", "javascript"],
  ["jsx", "javascript"],
  ["mjs", "javascript"],
  ["cjs", "javascript"],
  ["json", "json"],
  ["jsonc", "json"],
  ["json5", "json"],
  ["py", "python"],
  ["pyi", "python"],
  ["rs", "rust"],
  ["go", "go"],
  ["swift", "swift"],
  ["sh", "bash"],
  ["zsh", "bash"],
  ["bash", "bash"],
  ["fish", "bash"],
  ["rb", "ruby"],
  ["zig", "zig"],
  ["java", "java"],
  ["kt", "kotlin"],
  ["kts", "kotlin"],
  ["dart", "dart"],
  ["php", "php"],
  ["lua", "lua"],
  ["pl", "perl"],
  ["pm", "perl"],
  ["scala", "scala"],
  ["jl", "julia"],
  ["ml", "ocaml"],
  ["mli", "ocaml"],
  ["ex", "elixir"],
  ["exs", "elixir"],
  ["erl", "erlang"],
  ["hrl", "erlang"],
  ["hs", "haskell"],
  ["r", "r"],
  ["nix", "nix"],
  ["astro", "astro"]
]);

// apps/vibest-herdr-app-layout/src/shared/icon-button.ts
var CHROME_ICON = 16;
var icon = (name) => `mods/vibest-sidebar/${name}.svg`;
var makeIconButton = (t, id, name, label, action, size, radius, glyph, on) => button(id, label).size(size).flex_none().flex().items_center().justify_center().rounded(radius).when(on, (el) => el.bg(pressedColor(t))).text_color(on ? t.foreground : t.muted).hover((s) => s.bg(t.hover).text_color(t.foreground)).cursor_pointer().on_mouse_down("left", (_e, cx) => cx.stop_propagation()).on_click((_e, cx) => {
  cx.stop_propagation();
  action(cx);
}).child(svg2(icon(name)).size(glyph));
var iconButton = (t, id, name, label, action, { on = false } = {}) => makeIconButton(t, id, name, label, action, BUTTON_ICON_SM, CARD_RADIUS, CHROME_ICON, on);

// apps/vibest-herdr-app-layout/src/shared/text-size.ts
import { settings } from "herdr";
var BODY = 14;

// apps/vibest-herdr-app-layout/src/mods/vibest-image/index.ts
var STEP = 1.5;
var DOUBLE_CLICK = 2.5;
var WHEEL = 0.005;
var TOOLBAR_H = 44;
var given = () => props() ?? {};
var scaled = ({ x, y }) => {
  const scale = Number(settings2().zoom ?? 1);
  return { x: x / scale, y: y / scale };
};
var EMPTY = { width: 0, height: 0 };

class ImageView extends View {
  view = FIT;
  box = EMPTY;
  natural = EMPTY;
  drag = null;
  init(_props, _cx) {
    this.view = FIT;
    this.box = EMPTY;
    this.natural = EMPTY;
    this.drag = null;
  }
  canvas() {
    return fitIn(this.box, this.natural);
  }
  show(view, cx) {
    this.view = view;
    cx.notify();
  }
  zoom(factor, cx, at) {
    this.show(zoomBy(this.view, factor, this.canvas(), at ? scaled(at) : undefined), cx);
  }
  resize(size, cx) {
    const { x, y } = scaled({ x: size.width, y: size.height });
    this.box = { width: x, height: y };
    this.show(panTo(this.view, this.view.x, this.view.y, this.canvas()), cx);
  }
  measured(natural, cx) {
    this.natural = natural;
    this.show(panTo(this.view, this.view.x, this.view.y, this.canvas()), cx);
  }
  wheel(e, cx) {
    const delta = scaled(e.delta);
    if (e.modifiers.platform || e.modifiers.control)
      return this.zoom(Math.exp(delta.y * WHEEL), cx, e.local_position);
    this.show(panTo(this.view, this.view.x + delta.x, this.view.y + delta.y, this.canvas()), cx);
  }
  press(e, cx) {
    if (e.click_count === 2) {
      this.drag = null;
      if (this.view.zoom > 1)
        return this.show(FIT, cx);
      return this.zoom(DOUBLE_CLICK, cx, e.local_position);
    }
    this.drag = { from: scaled(e.position), view: this.view };
  }
  move(e, cx) {
    if (this.drag === null)
      return;
    if (e.pressed_button !== "left") {
      this.drag = null;
      return;
    }
    const { from, view } = this.drag;
    const to = scaled(e.position);
    this.show(panTo(view, view.x + to.x - from.x, view.y + to.y - from.y, this.canvas()), cx);
  }
  toolbar(title, overlay) {
    const t = themeColors();
    return h_flex3().h(TOOLBAR_H).w_full().flex_none().px(12).gap(4).items_center().border_b(1).border_color(t.border).child(div3().flex_1().min_w(0).truncate().text_size(BODY).text_color(t.foreground).child(title)).child(iconButton(t, "image-zoom-out", "minus", "Zoom out", (cx) => this.zoom(1 / STEP, cx))).child(button("image-fit", "Fit the window").w(60).flex_none().justify_center().rounded(RADIUS_SMALL).text_size(BODY).font_medium().text_color(t.muted).cursor_pointer().hover((s) => s.bg(t.hover).text_color(t.foreground)).on_click((_e, cx) => this.show(FIT, cx)).child(`${Math.round(this.view.zoom * 100)}%`)).child(iconButton(t, "image-zoom-in", "plus", "Zoom in", (cx) => this.zoom(STEP, cx))).child(iconButton(t, "image-close", "x", "Close", () => {
      if (overlay)
        closeOverlay(overlay);
    }));
  }
  render() {
    const { overlay, image: path, title = "" } = given();
    const { zoom, x, y } = this.view;
    const { fitted } = this.canvas();
    const width = fitted.width * zoom;
    const height = fitted.height * zoom;
    return v_flex().size_full().child(this.toolbar(title, overlay)).child(div3().id("image-canvas").relative().flex_1().min_h(0).w_full().overflow_hidden().when(zoom > 1, (el) => el.cursor_grab()).on_size_change((size, cx) => this.resize(size, cx)).on_scroll_wheel((e, cx) => this.wheel(e, cx)).on_pinch((e, cx) => this.zoom(1 + e.delta, cx, e.local_position)).on_mouse_down("left", (e, cx) => this.press(e, cx)).on_window_mouse_move((e, cx) => this.move(e, cx)).when(Boolean(path) && width > 0, (el) => el.child(div3().id("image-natural-size").absolute().invisible().on_size_change((size, cx) => this.measured(size, cx)).child(image2(path ?? ""))).child(image2(path ?? "").absolute().left((this.box.width - width) / 2 + x).top((this.box.height - height) / 2 + y).w(width).h(height))));
  }
}
export {
  ImageView as default
};
