# Styled Switch

By **[Betim Beja](https://github.com/BetimBeja)** ([AlbanianXrm](https://github.com/albanian-xrm)). Version 2.0 rebuilds the control on Fluent UI v9; see [What's new in 2.0](#whats-new-in-20) and the [Changelog](#changelog).

Shows a Yes/No (two options) field as a switch. Out of the box it looks exactly like the toggles in modern Power Apps and follows the app's theme; when you want something more playful you can colour the track and handle, put an icon or image in the handle, and choose the text next to it.

![Preview](docs/preview.png)

## Works with
- [x] Model-driven apps
- [x] Canvas apps
- [ ] Power Pages (not tested)

## What's new in 2.0

| | 1.0.1 | 2.0.0 |
|---|---|---|
| Look | Material UI switch, purple by default | Fluent UI v9 switch, the same as modern Power Apps |
| Theme | Fixed colours | Follows the app's modern theme; custom colours are optional |
| Text next to the switch | None | The field's own labels (Yes/No, Active/Inactive...) or your own text, after, before or above |
| Icons in the handle | Sun and moon by default, or your SVG | None, check and cross, or the 1.x sun and moon; your SVG or image still works |
| Size | Fixed | Medium or small |
| Read-only and field security | Disabled only | Read-only forms, disabled controls and field security (masked as ****) |
| Accessibility | | Keyboard and screen reader support from Fluent; the text is the switch's label |
| Size of the bundle | Material UI and Emotion bundled in | 20 KB; React and Fluent come from the platform |

## Install
1. Download `StyledSwitch_managed.zip` from the latest release.
2. In [make.powerapps.com](https://make.powerapps.com): **Solutions → Import solution**, then pick the zip.

To build it yourself, see [Build](#build).

## Set up

### Model-driven app
1. Open the form in the form designer and select a **Yes/No** field.
2. **Components → + Component → Styled Switch**.
3. That's it: with no other settings it shows the field's own labels in the theme colours. Change any of the properties below if you like.
4. Save and publish.

### Canvas app
1. **Insert → Get more components → Code → Styled Switch** (code components must be allowed in the environment).
2. Set **Yes/No field**, for example `ThisItem.'Is Active'`, and the other properties in the right-hand pane.
3. Read the value back with `StyledSwitch1.Value`.

## Properties

| Property | Type | Default | Description |
|---|---|---|---|
| Yes/No field | Two options | | The field to show and edit (required) |
| Text when on | Text | The field's label for Yes | Text next to the switch when on |
| Text when off | Text | The field's label for No | Text next to the switch when off |
| Text position | After / Before / Above / No text | After | With *No text*, the text is still read out by screen readers |
| Size | Medium / Small | Medium | |
| Icons in the handle | None / Check and cross / Sun and moon | None | A small icon in the round handle. Handle images replace it |
| Track colour when on (`TrueTrackFill`) | Colour | Theme | e.g. `#107c10`, `rgb(16,124,16)` or `green` |
| Handle colour when on (`TrueHandleFill`) | Colour | Theme | |
| Handle image when on (`TrueHandleImage`) | SVG markup or image URL | | Shown inside the handle when on |
| Track colour when off (`FalseTrackFill`) | Colour | Theme (outlined) | Setting it fills the track |
| Handle colour when off (`FalseHandleFill`) | Colour | Theme | |
| Handle image when off (`FalseHandleImage`) | SVG markup or image URL | | Shown inside the handle when off |

Colours that can't be read (a typo, for example) fall back to the theme colour. Images can be SVG markup such as `<svg viewBox="0 0 20 20">...</svg>`, an `https://` URL or a `data:image/...` URL; they're drawn as images, so scripts inside an SVG never run.

### Recipe: the 1.x look
To get the day and night switch from 1.x, set:

| Property | Value |
|---|---|
| Icons in the handle | Sun and moon |
| Track colour when off | `#7051fe` |
| Handle colour when off | `#1d00a3` |
| Track colour when on | `#bcc5c7` |
| Handle colour when on | `#86969b` |

## Upgrading from 1.x
The colour and image properties keep their names, so their values carry across. Version 1.x used its purple and grey colours when a colour was left empty; 2.0 uses the theme instead (see the recipe above to get the old look back).

> The manifest namespace is currently `PcfRevamp`, which installs 2.0 as a separate control next to 1.x. Switching it back to `AlbanianXrm` would make 2.0 an in-place upgrade instead; this is still to be decided.

As a separate control:
1. Import this solution.
2. On each form, open the field's **Components**, add **Styled Switch** and copy any colour or image values across.
3. Remove the old control from the field, save and publish.
4. When no form uses the old control, you can delete the 1.x solution.

## Testing notes
- Unit tests cover colour and image parsing and the label rules (`npm test`).
- Storybook (`npm run storybook`) has stories for the default look, the temperature example from 1.x, check icons and the day and night look.
- The local test harness (`npm start`) ships Fluent UI 9.4, which predates the switch's **Size** property, so *Small* only shows in Power Apps itself.

## Build

Needs Node.js 18 or later. To package a solution you also need the [Power Platform CLI](https://learn.microsoft.com/power-platform/developer/cli/introduction).

```bash
npm install
npm run build      # build the control
npm start          # open the test harness at http://localhost:8181
npm test           # unit tests
npm run storybook  # stories at http://localhost:6006
```

Package a solution:
```bash
pac solution init --publisher-name PcfRevamp --publisher-prefix pcfr --outputDirectory solution
cd solution
pac solution add-reference --path ..
dotnet build -c Release   # bin/Release/solution.zip (managed: set SolutionPackageType to Managed in the .cdsproj)
```

## Changelog
- **2.0.0** (2026): rebuilt on Fluent UI v9.
  - React virtual control on the Fluent UI v9 Switch; Material UI and Emotion removed (React and Fluent come from the platform).
  - Empty colour properties follow the app's theme instead of fixed colours; colours that can't be read fall back to the theme.
  - New properties: Text when on, Text when off, Text position, Size, Icons in the handle (none, check and cross, sun and moon).
  - Handle images accept SVG markup, as before, or `https://` and `data:` image URLs.
  - Read-only forms, disabled controls and field security (masked as ****).
  - Unit tests, ESLint 9, and the Storybook stories updated for the new properties.
- 1.0.1 and earlier: see the git history.

## License
Apache License 2.0. © 2022 Betim Beja, AlbanianXrm. See [LICENSE](LICENSE).
