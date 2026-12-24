# Vibest

The Vibest interface for the Herdr app. Your projects are on the left. In the middle is the conversation with one coding agent, in its own terminal. On the right is what belongs to it: the agents it started and how each one is doing, the project's issues, its notes and its changed files. Click any agent to open its terminal and step in. It needs [Vibest](https://github.com/vibest-dev/vibest) on the machine.

![Vibest](preview.png)

## What you see

Three columns on the theme's `chrome` colour, 4 px apart. The middle and the right one are cards: 8 px corners and a 1 px `border`. The dividers are 2 px and invisible until the mouse is on them. The window has no title bar; the traffic lights sit at 15, 19.

- **Sidebar**, 256 px (208 to 400). A 41 px header holds the button that hides the sidebar. **Attention** and **Automation** come first, then **Projects**, then **Spaces**, which are plain Herdr spaces. Rows are 32 px high with 14 px text. A project row has a coloured dot and the name, and at the right its state in 12 px text. The 32 px footer holds Settings.
- **The conversation**, at least 320 px. A 34 px bar has one tab of 152 px for each running conversation, with the icon of its coding agent, and **+** for a new one. The terminal below has 6 px of space around it.
- **The start page**, shown in the middle for a project without a conversation. It has the project's name, a text field of up to 720 px that asks "What should the agent do?", the Send button in it, and a button under it for the coding agent.
- **The right panel**, 1.4 times as wide as the conversation, at least 364 px. It opens with three tabs. **Overview** has the machine, the folder, the branch, the changes, and what waits for you. **Agents** has a card for each agent the conversation started: its name, its state, when it last did something, its branch and its issue. **Issues** has the project's work items by status, as a list or a board. **+** adds Notes, Library, Files, Changes and PRs. A file you click opens in a tab of its own.
- **Attention and Automation** take the place of the two cards. Attention has the questions your agents ask you, from every project, and you answer them there. Automation has the scheduled runs your agents set up.

The layout brings two themes and uses them by itself. `vibest-dark` is `#0c0e11` around cards of `#0d1117`, with `#e6edf3` text and `#2f81f7` as accent. `vibest-light` is `#f7f7f7` around white cards, with `#1f2328` text and `#0969da`. Your fonts and text sizes stay as they are in Settings.

## How it behaves

| State | A project row says | In a tab | Dark | Light |
| --- | --- | --- | --- | --- |
| working | Working | a dot on the icon | `#51a2ff` | `#1447e6` |
| blocked | Needs you | a dot on the icon | `#ffb86a` | `#f54900` |
| done, not seen yet | Done | a dot on the icon | `#00d492` | `#007a55` |
| stopped with an error | Error | a dot on the icon | `#ffb86a` | `#f54900` |
| idle | nothing | no dot | | |

- **Clicks.** A project opens its last conversation, or its start page. An agent's card opens that agent's terminal in the middle. The menu of a right click has more, such as Stop session and Archive project.
- **Hover.** A project row shows a **+** for a new session and, after half a second, a card with its machine, its folder and its agents. A tab you can close shows its close button.
- **Keys** on macOS, only while this layout shows: `ctrl-tab` the project switcher, `cmd-t` or `cmd-n` a new session, `cmd-1` to `cmd-9` a tab, `ctrl-1` to `ctrl-9` a project, `cmd-w` closes the start page or a tab at the right, `cmd-shift-w` closes a pane, `cmd-shift-b` the right panel. `cmd-d` and `cmd-shift-d` go to the program in the terminal.
- **Closing.** A running conversation has to be stopped before its tab goes away. When an agent stops, its tab closes. Closing the window stops nothing.
- **Motion.** Only the project switcher moves: its row slides in 160 ms and the picked card grows from 200 by 140 to 236 by 164 px in 120 ms.

## Built from

- **Tree.** `layouts/vibest.json` is a row: the `sidebar` column, then a column with the `workspace` stack. The stack shows `project-view` (the card `workspace-main` and the card `right-panel`), `space-view` for a plain space, or `hub-view` for Attention and Automation. `workspace-main` holds the stack `main`: `terminals`, which is Herdr's own block for the active tab, `start` and `project-home`. `right-panel` holds the stack `changes`, `prs`, `files` and `agents`.
- **Mods**, 17, none of them Herdr's own. In the tree: `vibest-sidebar-header`, `vibest-sidebar`, `vibest-sidebar-footer`, `vibest-topbar`, `vibest-space-tabs`, `vibest-start`, `vibest-panel-tabs`, `vibest-agents` (Overview, Agents, Issues, Notes, Library), `vibest-changes`, `vibest-prs`, `vibest-files`, `vibest-hub`. As overlays: `vibest-switcher`, `vibest-new-menu`, `vibest-context-menu`, `vibest-panel-menu`, `vibest-image`.
- **Props.** `{ "keys": true }` on `sidebar-keys` and `topbar-keys`, two copies without height that stay shown, because Herdr sends a key only to a mod that shows. `{ "home": true }` on `project-home`, the start page without its text field.
- **Herdr.** `panes`, `spaces`, `terminals`, `focused`, `machines`, `settings`, `shared`, `layout`, `window`, `exec`, `hc`, `readTextFile`, `writeTextFile`, `watchFolder`, `pickFolder`, `openOverlay`, `notify`, `updates`, and commands such as `pane.focus`, `terminal.peek`, `tab.new`, `layout.select` and `app.settings`.
- **Also** `keys.json` with one section, `layout:vibest`, and `themes/vibest-dark.json` and `themes/vibest-light.json`.

What the mods reach:

- **Network.** The Vibest server on this machine, at 127.0.0.1. GitHub in two cases: `gh` reads pull requests while the PRs tab is on screen, and **Update layout** downloads one archive and its checksums from the releases of vibest-dev/vibest.
- **Programs.** `git` and `hc`. `gh` for the PRs tab. `sh` with `find`, `ls` and `cp` for files and project icons, and with `curl`, `tar`, `shasum`, `mv` and `rm` for **Update layout**. `open`, `pbcopy`, `wl-copy` or `xclip` for the menus.
- **Files.** They read `vibestd.json` in `~/.vibest`, the project folders there, and the files of your repositories. They write in the Herdr folder only: project icons to `cache/vibest-icons`, and the `vibest` files and `keys.json` when you click **Update layout**.

## Watch out

- **Do not build it from this recipe.** Copy the files, with `themes/`, and merge `keys.json`. The source is [apps/vibest-herdr-app-layout](https://github.com/vibest-dev/vibest/tree/main/apps/vibest-herdr-app-layout).
- **Do not rename anything that starts with `vibest`.** The layout, the keys and the mods name each other. If a `vibest` layout is already there, it is this one: switch to it.
- **Update it in its footer.** When Vibest is newer than the layout, the sidebar's footer shows **Update layout**. It replaces everything that starts with `vibest` and leaves the rest alone. So give your own copy of a mod another name.
- **The first conversation needs three things**: a Git repository with at least one commit, a coding agent that is signed in, and Vibest's server. `vibest doctor` starts the server and says what is missing.
- **"Not connected to vibest"** beside Projects means that the server does not run. `vibest server start` starts it.
- The PRs tab is there only for repositories on GitHub, and needs `gh`, signed in.
- Herdr's list of keys shows its global key even where this layout has its own; the layout's key wins.
- Written for the Herdr app 0.1.21 and Vibest 0.0.5.

## Done when

- `herdr-app check` passes for each folder `mods/vibest-*`.
- `herdr-app do layout.switch --name vibest` shows the sidebar with Attention, Automation, Projects and Spaces, and nothing beside Projects says "Not connected to vibest".
- `vibest project add` in a repository makes a row for it appear. A click on the row opens the start page.
- A task sent from the start page opens a tab with the coding agent, and the agent is at work on the task.
- When that agent starts another one, a card for it appears under Agents, and a click on the card opens its terminal.
- Settings, the gear at the bottom of the sidebar, lists every layout under Look. A click on your own brings it back as it was.
