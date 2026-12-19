# Changelog

Notable changes to Safety Tools are recorded here. Entries are curated by maintainers, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Every safety card registers an editable keybinding (`safety-tools.card<Name>`) in Configure Controls → Keybindings. X, O, F and Pause default to `Alt+X`, `Alt+O`, `Alt+N` and `Alt+P`, the other cards start unbound, a disabled card ignores its key, and each user can change or remove any binding.
- The per-card sound settings open Foundry's audio file picker.
- The manifest opts in to Foundry 14 hot reload for styles, templates and translations.

### Changed

- Scene controls follow the Foundry 14 contract: the safety cards group is ordered after the core groups, its tools are ordered buttons with `fa-solid` icons, activating the group activates the module canvas layer, and a settings change rebuilds the control list with a reset render. The placeholder tool is gone, and the group stays registered when every card is disabled.
- The card window no longer passes the unsupported `focus` render option, and a card sound that cannot be played is logged instead of leaving an unhandled rejection.

## [14.1.0] - 2026-12-18

### Added

- The module now targets Foundry VTT 14 only and is built with the JavaScript module template toolchain: Node.js 24, Vite 8, ESLint 10, Prettier, TypeDoc and the built-in Node test runner.
- `npm run check` validates identity, translations, formatting, types, documentation, tests and the production build.
- GMs can restore the module’s visible settings to their registered defaults from Configure Settings after confirming the reset.
- The module settings window shows the installed version, the client debug switch and a link to the issue tracker.

### Changed

- Cards are delivered with Foundry’s native user queries. The `socketlib` module dependency is no longer required.
- The card window uses Foundry’s ApplicationV2 with the Handlebars application mixin, and the card styles are scoped to the module.
- Translation files moved to `src/lang/` and use the manifest ID as their only root key.
- The `showCard` query action and the `api.showCard()` and `api.showCardArr()` methods replace the socketlib registration.
- The scene control group is registered for Foundry 14 controls, and the canvas layer is created during the setup hook.

### Removed

- Removed the legacy Rollup configuration, the `utils/` scripts and the old GitHub release workflow.

## Earlier releases

### 14.0.0 (BETA)

- Just updated manifest

### 13.0.0

- Update for fvtt 13 ty to @Dewniel41 and the PR https://github.com/p4535992/foundryvtt-safety-tools/pull/9

### 12.0.0

- tested on fvtt12

### 0.6.1

- Update manifest for v12

### 0.5.3

- BUg fix: https://github.com/p4535992/foundryvtt-safety-tools/issues/3 ty to @wlonk

### 0.5.2

- Remove "N Card" Label witg "Fade Card" label for US users

### 0.5.1

- Update for fvtt10

### 0.4.0 - 2022-01-16

- Added: Support for Foundry 9
- Removed: Support for Foundry 0.7

### 0.3.0 - 2021-09-10

- Added: Setting to toggle whether or not cards are shown to the GM only

### 0.2.2 - 2021-07-01

- Added: French translations (thanks to Nicolas Brouet)
- Changed: Declare support for Foundry 0.8.8

### 0.2.1 - 2021-06-15

- Changed: Declare support for Foundry 0.8.7

### 0.2.0 - 2021-06-04

- Added: Add support for Foundry VTT 0.7.x

### 0.1.0 - 2021-06-02

- Initial release!
