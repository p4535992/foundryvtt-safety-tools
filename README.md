# Safety Tools

> [!NOTE]
> Please [report any issues or feature requests here](https://github.com/p4535992/foundryvtt-safety-tools/issues)!

![Latest Release Download Count](https://img.shields.io/github/downloads/p4535992/foundryvtt-safety-tools/latest/module.zip?color=2b82fc&label=DOWNLOADS&style=for-the-badge)
[![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Fsafety-tools&colorB=006400&style=for-the-badge)](https://forge-vtt.com/bazaar#package=safety-tools)
![Foundry Core Compatible Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-safety-tools%2Fmain%2Fsrc%2Fmodule.json&label=Foundry%20Version&query=$.compatibility.verified&colorB=orange&style=for-the-badge)
![Latest Version](https://img.shields.io/badge/dynamic/json.svg?url=https%3A%2F%2Fraw.githubusercontent.com%2Fp4535992%2Ffoundryvtt-safety-tools%2Fmain%2Fsrc%2Fmodule.json&label=Latest%20Release&prefix=v&query=$.version&colorB=red&style=for-the-badge)
[![Foundry Hub Endorsements](https://img.shields.io/endpoint?logoColor=white&url=https%3A%2F%2Fwww.foundryvtt-hub.com%2Fwp-json%2Fhubapi%2Fv1%2Fpackage%2Fsafety-tools%2Fshield%2Fendorsements&style=for-the-badge)](https://www.foundryvtt-hub.com/package/safety-tools/)
![GitHub all releases](https://img.shields.io/github/downloads/p4535992/foundryvtt-safety-tools/total?style=for-the-badge)

[![JavaScript](https://img.shields.io/badge/source-JavaScript-f7df1e)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Vite](https://img.shields.io/badge/build-Vite-646cff)](https://vite.dev/guide/)
[![License: BSD 3-Clause](https://img.shields.io/badge/license-BSD%203--Clause-blue)](LICENSE)

<!--
Maintainers and AI assistants, keep this README focused on using the module.
Follow wiki/development.md#readme-guidelines for all projects based on this template.
-->

## Summary

Safety Tools gives a Foundry VTT 14 table the full set of safety tools described in the [TTRPG Safety Toolkit](https://drive.google.com/drive/folders/114jRmhzBpdqkAlhmveis0nmW73qkAZCj). Every player can raise a card from the scene controls, and the card appears on every connected client.

[Development guide](wiki/development.md) · [Browse the guides](wiki/README.md) · [Explore the API](wiki/api/api.md)

## Features

- Seven cards are available from the **Safety Tools** scene control group: X, O, F (fade to black), Pause, Resume, Fast Forward and Rewind.
- Each card can be shown as an icon or as text, or disabled completely, from the module settings.
- Each card plays a configurable sound when it is displayed. Leave the field empty for silence.
- Each card can be raised from a keybinding in **Configure Controls → Keybindings**. X, O, F and Pause ship with `Alt+X`, `Alt+O`, `Alt+N` and `Alt+P`; every binding stays editable and the other cards start unbound, so each user can pick keys and modifiers without colliding with other modules.
- A GM can restrict every card to the GM with the **GM Only?** world setting.
- Cards are delivered with Foundry's native user queries. No socket library dependency is required.
- Macros and integrations can display a card locally, or request it from the other clients, through the public API.

![Screen shot of the X card using icons](wiki/screenshot-icons.png)

![Screen shot of the X card using text](wiki/screenshot-text.png)

## Installation

Use Foundry’s add-on browser when the module is listed there. You can also install it manually.

1. Copy the [manifest URL](https://raw.githubusercontent.com/p4535992/foundryvtt-safety-tools/main/src/module.json). For a specific release, use the link to its `module.json` asset.
2. Open **Setup → Add-on Modules → Install Module** in Foundry.
3. Paste the link into **Manifest URL** and select **Install**.
4. Open your world and enable the module under **Manage Modules**.

For an offline installation, extract the release’s `module.zip` into `Data/modules/` and enable the module in your world.

## Issues

To report a bug or request a feature, visit the project’s [GitHub Issues page](https://github.com/p4535992/foundryvtt-safety-tools/issues) and search for similar issues. If you don’t find a match, select **New issue**.

## License

See **[Third-party notices](THIRD_PARTY_NOTICES.md)** for the template tooling’s MIT notice, the shim’s MIT notice, the optional module’s LGPLv3 license, and Foundry’s platform terms.

- **Safety Tools** — BSD 3-Clause License. Copyright © 2021 Magdalena Cerrina and Daniel Solano. See the [project license](LICENSE).
- **Foundry VTT Module Template** — MIT License. Copyright (c) 2025 p4535992 and Derek Fredrickson. The build and release tooling in `build/` is derived from that template.
- **Bundled libWrapper shim** — MIT License. Copyright © 2021 fvtt-lib-wrapper Rui Pinheiro. See the [upstream shim license](https://github.com/ruipin/fvtt-lib-wrapper/blob/master/shim/LICENSE).
- **Optional libWrapper module** — the separately installed library uses the GNU Lesser General Public License, version 3. See the [libWrapper project](https://github.com/ruipin/fvtt-lib-wrapper) and its [license](https://github.com/ruipin/fvtt-lib-wrapper/blob/master/LICENSE).
- **Foundry Virtual Tabletop** — the platform has its own [End User License Agreement](https://foundryvtt.com/article/license/), including the Limited License for Package Development.

Keep the licenses and attribution notices with any copy you distribute.

### Credits

- This module is a fork of [Raise My Hand](https://github.com/cswendrowski/FoundryVTT-Raise-My-Hand).
- [X-Card by John Stavropoulos](https://docs.google.com/document/d/1SB0jsx34bWHZWbnNIVVuMjhDkrdFGo1_hSC2BWPlI3A/edit)
- [Script Change by Beau Jágr Sheldon](https://thoughty.itch.io/script-change)
- X Card Designer: [Matheus Moreno Mota](https://www.instagram.com/matheus_mesmo/)
- [@Dakayl](https://github.com/Dakayl) for the French translation
- [@neovatar](https://github.com/neovatar) for the update to Foundry VTT 9
- [@Dewniel41](https://github.com/Dewniel41) for the Foundry VTT 13 update
