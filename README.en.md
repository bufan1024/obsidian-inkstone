# Inkstone · 墨读

[简体中文](README.md) · English

A light Obsidian theme for long reading sessions, with an optional plugin for highlights, underlines, thoughts, and Markdown excerpts. Designed with Chinese text and e-ink reading in mind.

**[Marketplace installation and updates (recommended)](#install-or-update)** · **[Theme listing](https://community.obsidian.md/themes/inkstone)** · **[Plugin listing](https://community.obsidian.md/plugins/inkstone-annotations)** · **[Annotation guide](annotations/README.en.md)** · **[☆ Star on GitHub](https://github.com/bufan1024/obsidian-inkstone)**

Theme **1.5.0** is published on [GitHub Releases](https://github.com/bufan1024/obsidian-inkstone/releases/tag/1.5.0); check the [theme marketplace page](https://community.obsidian.md/themes/inkstone) for its sync and review status. Annotation plugin **1.2.0** is published in the [standalone distribution repository](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.2.0); check the plugin marketplace page for this version's synchronization and review status. Requires Obsidian **1.10.6 or later**. Choose Chinese (the default) or English in plugin settings, then restart the plugin to refresh command names. Install the theme and plugin separately from Obsidian's community directory; GitHub Releases and the install script are alternatives.

The theme uses a white background, dark gray text, a default line height of 1.75, and a reading width of 40em. Font and font size follow Obsidian's native Appearance settings. The theme is plain CSS and works without the plugin.

## Try the source build

The features in this section are in the source build. Earlier published packages may not have these commands.

- **Long articles** — Use the light theme. In Reading view, add `inkstone-focus` to a note's `cssclasses` to hide properties. With readable line length enabled, `inkstone-wide-images` and `inkstone-wide-tables` give media more room while keeping the prose column narrow.
- **Thoughts and review** — Enable Inkstone Annotations. Select a sentence and save a thought. Open the [chapter sidebar](preview-sidebar.png), filter by thoughts and export the matches. Use the **⋯** menu on one entry to copy a quote or create a linked note. The screenshot shows the actual component with a simulated host and sample text.
- **Resume later** — Enable **Remember reading progress**, scroll and pause, then use **Recent reading**. To temporarily hide navigation, run **Toggle focused reading**. Press Esc to return.
- **Comics** — Use the theme for display. The plugin can create a chapter from a local image folder, including a single cover and paired pages. For spreads use `inkstone-comic-rtl` to start on the right. Add `inkstone-comic-fit` for whole-page fitting. A reading index can link to chapters across subfolders.

See [review and export options](annotations/README.en.md#review-and-reuse-excerpts).

## Two short demos

Earlier interaction recordings from a separate sample vault on macOS with Obsidian 1.14.4; labels may differ. Click a GIF to view it at full size.

### Select text and write a thought

![Select text, write a thought, choose a style, save, and manage an existing annotation](assets/annotate.gif)

1. Select plain text and click **「写想法」 (Write a thought)** in the floating toolbar.
2. Type a thought, choose one of four highlight colors or an underline, then click **「保存想法」 (Save thought)** or press `Cmd+Enter` / `Ctrl+Enter`. Changing styles keeps your draft. The text and style are saved together; **「取消」 (Cancel)** writes nothing.
3. Click an existing annotation to open its small menu. Selecting a color or underline on the menu's first screen applies it immediately. **「写想法」 / 「编辑想法」 (Write / Edit thought)** opens a composer within the same popover, where style and note changes wait until Save.

If the animation does not play, see the [thought composer](preview-selection-idea.png) and [existing annotation menu](preview-annotation-menu.png).

### Edit from the sidebar and export excerpts

![Edit annotations from the sidebar, change colors, write thoughts, filter, and export](assets/review-export.gif)

1. Choose **「更多 → 打开标注侧栏」 (More → Open annotation sidebar)** or run the matching command. Click **「编辑」 (Edit)** to change a mark or thought.
2. Search excerpt or thought text, then combine color, underline, and **「仅有想法」 (Thoughts only)** filters. All conditions must match; switching notes resets them.
3. Click **「导出全部」 (Export all)**. A new Markdown file beside the original includes **all** annotations and thoughts, regardless of filters, with source links, a snapshot time, and heading paths. Existing files are kept, with a number added to the new filename.

See the [sidebar screenshot](preview-workspace.png) or the [sidebar and export guide](annotations/README.en.md#sidebar-and-excerpt-export).

Use Previous / Next annotation to review the current note without wrapping at either end; neither command has a default hotkey. Collect excerpts from a note or folder through the command palette, or select multiple items in the file explorer and use its context menu. These are manual snapshots with no automatic synchronization. The [full guide](annotations/README.en.md#commands-and-undo) lists all 25 commands and their stable IDs.

## Install or update

### Recommended: install from Obsidian's community directory

Open the vault you want to use in Obsidian first. Community installation requires no Git, Python, or build tools. The theme and annotation plugin are separate components:

- **Theme:** Open **Settings → Appearance → Themes → Manage**, search for **Inkstone**, and choose **Install and use**. Inkstone supports **Light only**; set the color scheme to light.
- **Plugin:** Open **Settings → Community plugins** and turn off **Restricted mode** if needed on first use. Choose **Browse**, search for **Inkstone Annotations** (plugin ID: `inkstone-annotations`), then select **Install → Enable**. You can also turn on its switch under **Installed plugins** after installation. The plugin can be used without the theme.
- **Check the result:** In a note, select plain text within one source line. The floating toolbar should offer **「划线」 (Mark)** and **「写想法」 (Write a thought)**. Search the command palette for **「墨读：打开标注侧栏」** to open the annotation sidebar.

You can also open the [theme page](https://community.obsidian.md/themes/inkstone) or [plugin page](https://community.obsidian.md/plugins/inkstone-annotations) and choose **Add to Obsidian**, then finish in the target vault. Installing the theme does not install or enable the plugin.

### Update only the theme or plugin

- **Plugin:** Open **Settings → Community plugins → Current plugins → Check for updates**. Under **Installed plugins**, choose **Update** beside **Inkstone Annotations** only, then confirm its switch is still enabled.
- **Theme:** Open **Settings → Appearance → Themes → Manage** and select **Inkstone**. If **Check for updates** is shown, use it first, then choose **Update** when available. Confirm that Inkstone and the Light color scheme remain selected.

New theme and plugin versions are not installed automatically. Update them separately; you do not need **Update all** to update only Inkstone. Try a highlight or thought afterward. If you previously installed from GitHub using `themes/Inkstone/` and `plugins/inkstone-annotations/` with the original plugin ID, check for marketplace updates without uninstalling first; keep plugin `data.json`, saved annotations, and your preferences. See the official [community plugin](https://obsidian.md/help/community-plugins) and [theme](https://obsidian.md/help/themes) guides for the app's installation and update controls.

### Alternative: GitHub Release or install script

Use this method if the marketplace is temporarily unavailable.

<details>
<summary>Expand script and manual installation steps</summary>

Download and extract the [published reading kit](https://github.com/bufan1024/obsidian-inkstone/releases/tag/1.5.0), `Inkstone-Reading-Kit-1.5.0.zip`, or clone this repository. This kit contains theme **1.5.0** and plugin **1.2.0**. The plugin is also available from its [standalone release](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.2.0). Open the target vault in Obsidian at least once so its configuration folder exists, then **quit Obsidian before installing or updating**.

Run these commands from the extracted kit or repository directory. Python 3 is required; Node.js is not required to install the built files.

```sh
# Preview a first installation without writing files
python3 scripts/install.py --vault "/absolute/path/to/your/vault" --dry-run

# First installation: theme and plugin
python3 scripts/install.py --vault "/absolute/path/to/your/vault"

# Update runtime files while keeping your current reading preferences
python3 scripts/install.py --vault "/absolute/path/to/your/vault" --update

# Update only the annotation plugin
python3 scripts/install.py --vault "/absolute/path/to/your/vault" --update --plugin-only
```

On Windows, replace `python3` with `py -3`, for example:

```powershell
py -3 scripts/install.py --vault "D:\Notes" --update
```

| Option | Behavior |
| --- | --- |
| `--vault "/absolute/path"` | Target one existing vault. Keep paths containing spaces in quotes. |
| `--config-dir "folder-name"` | Use a custom configuration folder instead of `.obsidian`. It must be a single folder name inside the vault. |
| `--dry-run` | Validate and show the plan without writing files. |
| `--update` | Replace runtime files without reading or changing `appearance.json` or `app.json`. |
| `--theme-only` | Install only the theme. Combine with `--update` to preserve reading preferences. |
| `--plugin-only` | Install only the plugin; preserve theme, color scheme, and readable-line-width preferences, with or without `--update`. |

`--theme-only` and `--plugin-only` cannot be combined. A first full installation, or a first `--theme-only` installation, selects Inkstone, light mode, and readable line width. Existing users should use `--update`; repeating the first-install command resets those three preferences.

The installer backs up files that differ under `<config-folder>/inkstone-backups/` and prints the actual location. It keeps notes, plugin `data.json`, other plugin settings, and the enabled-plugin list. It does not enable plugins or change Restricted mode.

#### Enable the plugin after script installation

After a first script installation, reopen Obsidian. Confirm Inkstone and light mode under **Settings → Appearance**, then open **Settings → Community plugins**, turn off Restricted mode if needed, and manually enable **Inkstone Annotations**. A successful script run does not mean the plugin is enabled. Skip this step when using only the theme.

### Manual installation

This is another alternative to marketplace installation.

Copy the kit's `themes/Inkstone/` and `plugins/inkstone-annotations/` folders into your vault's configuration folder:

```text
Your vault/
└── .obsidian/
    ├── themes/
    │   └── Inkstone/
    │       ├── theme.css
    │       └── manifest.json
    └── plugins/
        └── inkstone-annotations/
            ├── main.js
            ├── styles.css
            └── manifest.json
```

Replace `.obsidian` if you use a custom configuration folder. Avoid an extra nested folder with the same name. In the source repository, the theme files are at the root and the plugin files are in `annotations/`. Separate theme and plugin ZIPs are also available.

For a first manual installation, select Inkstone and light mode under Appearance, enable **Readable line length** under Editor, and enable the plugin as described above. For an update, quit Obsidian, back up the old runtime files, and replace only the two theme files or three plugin files shown above. Keep plugin `data.json` and your preferences. To restore an installation, quit Obsidian and copy the backed-up files to their original paths; see the [backup and restore reference](INSTALL.md) for details.

</details>

## Install with Codex or another AI assistant

Prefer [marketplace installation](#install-or-update). For an AI-assisted script installation, use an assistant that can access local files and run commands. Replace the vault path before sending this prompt. With a chat-only assistant, follow the marketplace steps yourself or use [manual installation](#manual-installation).

<details>
<summary>Copy the installation prompt</summary>

```text
Install or update the Inkstone theme and its annotation plugin in this Obsidian vault:
/replace/with/the/absolute/path/to/my/vault
Configuration folder: .obsidian (replace this if the vault uses a custom folder)

Repository: https://github.com/bufan1024/obsidian-inkstone

Please perform the installation:
1. Clone the repository into a temporary directory and read README.en.md and INSTALL.md.
2. Verify that the specified vault and configuration folder exist. Check only this vault.
   Ask me if the path is missing or the configuration folder is unclear; do not guess
   or scan other vaults. Ask me to quit the target vault before writing files if needed.
3. Check themes/Inkstone/ and plugins/inkstone-annotations/ inside that configuration folder.
   If either component is already installed, use --update to preserve my theme,
   color scheme, and readable-line-width preferences. Otherwise use first installation.
4. Run python3 scripts/install.py --vault "the absolute path above" --dry-run first,
   then run the same command without --dry-run. Add --update to both commands when
   updating, and --config-dir "folder-name" to both when using a custom folder.
   On Windows, use py -3 instead of python3 if appropriate.
5. Do not modify notes, delete files, overwrite plugin data.json, or change other plugins.
   Use the installer's backups rather than bypassing it to overwrite configuration.
6. Check the installed runtime files. Report the result and actual backup location,
   and remind me to restart Obsidian. On first installation, remind me to turn off
   Restricted mode and manually enable “Inkstone Annotations” in Community
   plugins. Do not report the plugin as enabled merely because the script succeeded.

If Git or Python 3 is unavailable, explain what is missing and use the Release kit's
manual installation method. Do not install into any unspecified vault or stop at
giving me instructions without carrying out the authorized installation.
```

</details>

The installer does not call an AI API or require an API key.

## Try it with one note

<details>
<summary>Expand the sample note and practice steps</summary>

Copy the [annotation example](examples/划线与备注示例.md) into your vault, or create a note with these separate paragraphs:

```markdown
# Reading practice

A useful annotation helps the next reading session pick up the thought.

After a chapter, write down one small thing to try today.
```

Select a phrase in the first paragraph, choose **「写想法」**, select yellow, type a note, and save. Underline a phrase in the second paragraph using **「划线样式 → 下划线」 (Annotation style → Underline)**. Click the first annotation to try its menu, then open the sidebar and use **「定位原文」 (Locate source)** or **「编辑」 (Edit)**. Export the excerpts to a new file.

After you edit thought text or its draft style, incidental outside clicks, scrolling, and reactivating the same source keep the draft open. For an existing annotation, **「取消」 (Cancel)** returns to the parent menu and retains local input; closing the whole menu, `Esc`, or canceling a new selection's composer discards the draft without writing. Unchanged menus still dismiss on outside click or scroll. Switching notes or changing the source prevents stale saves and temporarily keeps the thought's plain text and quote in this session. Run Restore session thought draft to copy it, then reselect the current source text before saving. At most 10 files are retained, one draft per file; restarting the plugin clears them. See [draft recovery](annotations/README.en.md#recover-a-thought-draft-from-this-session).

The **「墨读：写想法」 (Write a thought)** command uses the same small composer. **「墨读：标注与想法」 (Annotation and thought)**, the ribbon icon, and the full context-menu entry open the larger panel. Existing command IDs and shortcut bindings are retained.

Use Return to source note in the newly opened export to continue managing annotations. Exports are snapshots and do not synchronize with later edits.

</details>

## Reading settings

Use Obsidian **Settings → Appearance** for font and font size. Inkstone uses fonts already installed on your device and downloads no resources. The plugin offers line heights of **1.5 / 1.6 / 1.75 / 1.85 / 1.9 / 2.0** and widths of **32em / 36em / 40em / 48em**. Enable **Settings → Editor → Readable line length**. Resetting the presets follows the theme or CSS while keeping native font settings.

Enable **「墨水屏显示」 (E-ink display)** to show all four colors as light gray, distinguished by solid, double, dotted, and dashed underlines. This changes the display without changing colors saved in the note. With the plugin disabled, Inkstone still renders saved annotation markup and native footnotes.

Plugin settings offer an explicit Chinese / English choice and custom display names for the four colors. Aliases such as “Key idea” change menu, sidebar, and export labels without changing saved colors, HTML, or footnotes. See the [plugin settings guide](annotations/README.en.md#toolbar-reading-settings-and-paging).

Reading view, Live Preview, and source mode adjust margins to the Markdown pane width, leaving room for text in narrow splits. Resolved internal links use dotted decoration to distinguish them from solid annotation underlines. Images keep explicitly specified heights; automatic proportional sizing applies only when no height is specified. Native notices retain readable text and actions, and loading indicators remain visible without animation.

<details>
<summary>CSS customization and static screenshots</summary>

For CSS customization, create `.obsidian/snippets/inkstone-reading.css` and enable it under Appearance → CSS snippets:

```css
body.theme-light {
  --inkstone-line-height: 1.75;
  --inkstone-line-width: 40em;
  /* Optional. Remove this variable to restore native font-size control. */
  --inkstone-font-size: 20px;
}
```

When controlling width or line height through CSS, set the plugin presets to **「跟随主题 / CSS」 (Follow theme / CSS)**. Narrow windows still limit the reading width; wide tables and code blocks scroll independently.

[Reading and sidebar](preview-workspace.png) · [Live Preview](preview-live-preview.png) · [Reading settings](preview-reading-settings.png) · [Selection toolbar](preview-toolbar.png) · [Full annotation panel](preview-annotations.png)

| Color highlights | E-ink grayscale |
| --- | --- |
| ![Four highlight colors](preview-highlights.png) | ![Grayscale highlights with distinct line patterns](preview-monochrome.png) |

Reading and interaction screenshots use macOS Obsidian 1.14.4. Color, grayscale, and [typography detail](preview-details.png) screenshots were captured with 1.12.4. All content comes from project examples.

</details>

## Comic shelves, details, and continuous reading

Enable the Inkstone **light theme**; the annotation plugin is optional. Copy the [shelf example](examples/漫画书架示例.md), the [work details example](examples/漫画作品详情示例.md), the [reading example](examples/漫画连续阅读示例.md), the [two-page example](examples/漫画双页阅读示例.md), and the entire [`comics/` image folder](examples/comics/) into the same folder in your vault. The original SVG covers and comic pages use the repository's MIT license and load no external images.

![Inkstone comic shelf with covers, descriptions, and chapter links](preview-comics.png)

Screenshot captured in an isolated demo vault on macOS Obsidian 1.14.5. See also the [work details and chapter directory screenshot](preview-comic-detail.png) the [continuous reading and chapter navigation screenshot](preview-comic-reading.png), and the [two-page comparison screenshot](preview-comic-spread.png).

The shelf takes its cues from an independent bookshop catalog: full covers sit on pale paper mats, with distinct typography for titles, chapter information, descriptions, and reading links. Chapter pages use a narrower reading column and clear navigation, retaining Inkstone's white background, grayscale palette, and device fonts.

**Cover shelf.** Add `cssclasses: [inkstone-comic-shelf]` at the top of a note. Use a `[!comic-shelf]` callout containing `[!comic]` cards for covers, descriptions, and chapter links. The grid uses fewer columns in narrow panes. Keep each cover, description, and link in a separate paragraph: place the cover first, chapter information next, and the reading link last:

```markdown
---
cssclasses: [inkstone-comic-shelf]
---

> [!comic-shelf] My shelf
>
> > [!comic] Comic title
> > ![[cover.jpg]]
> >
> > Chapter 01 · A short description
> >
> > [[Comic chapter 1|Start reading →]]
```

**Work details and chapter directory.** Create a collected-edition note with `cssclasses: [inkstone-comic-detail]`. In a `[!comic-info]` callout, place the cover in the first paragraph, then nest a native `[!summary]` callout for the description and reading links. Cover and description sit side by side in wide panes and stack in narrow panes. Use `[!comic-chapters]` with a native ordered list to group chapter links by volume:

```markdown
---
cssclasses: [inkstone-comic-detail]
---

# Collected edition

> [!comic-info] About this work
> ![[cover.jpg|240]]
>
> > [!summary] A short introduction
> > Two chapters · A short description
> >
> > [[Comic chapter 1|Start reading →]] [[Comic shelf|Back to shelf]]

> [!comic-chapters] Volume 1
> 1. [[Comic chapter 1|Chapter 1]]
> 2. [[Comic chapter 2|Chapter 2]]
```

The collected edition on the example shelf opens the details page; the first two cards still open their chapters directly. The reading page's “作品目录” link returns to the details page. For more volumes, copy the chapter callout and update its title and links. You maintain the directory yourself.

**Continuous reading.** Add `inkstone-comic` to a chapter note and embed local images in page order, one per paragraph. Reading view centers images in a column suited to comics, preserving full images and explicit image dimensions:

```markdown
---
cssclasses: [inkstone-comic]
---

# Chapter 1

> [!comic-nav] Chapter navigation
> [[Comic shelf|← Back to shelf]] [[Comic chapter 2|Next chapter →]]

![[comic/001.jpg]]

![[comic/002.jpg]]

```

Use `[!comic-nav]` at the beginning or end of a chapter for native links to the contents, adjacent chapters, or the shelf. Separate links with spaces; they wrap in narrow panes.

For a seamless vertical strip, use `cssclasses: [inkstone-comic, inkstone-comic-strip]` to remove the gaps between image paragraphs in Reading view. CSS snippets can customize reading width with `--inkstone-comic-width` (default `52rem`), shelf width with `--inkstone-comic-shelf-width` (default `68rem`), and page spacing with `--inkstone-comic-page-gap` (default `16px`).

**Two-page comparison.** Use `cssclasses: [inkstone-comic-spread]` and place two page images in each `[!comic-spread]` callout, in reading order, one image per paragraph:

```markdown
---
cssclasses: [inkstone-comic-spread]
---

> [!comic-spread] A pair of pages
> ![[comic/001.jpg]]
>
> ![[comic/002.jpg]]
```

A callout uses two columns when its own available width reaches **960px**, and one column below that width. A narrow split pane stays in one column even inside a wide window. Images remain uncropped and explicit dimensions are preserved. The note uses `--inkstone-comic-shelf-width` (default `68rem`) as its maximum width. You arrange each pair yourself; the theme does not turn pages or reorder images. Open the local example through “双页对照” on the work details page; the continuous reading links remain available.

Shelf cards, work details, chapter directories, and two-page comparisons work in Reading view and rendered Live Preview callouts. Editing a callout still follows Obsidian's native behavior. Continuous image layouts and seamless strips apply to **Reading view**; Live Preview and source mode retain native image editing. You arrange covers, descriptions, and chapter links yourself. The theme does not import comic archives, scan folders, or track reading progress. The syntax uses Obsidian [properties](https://obsidian.md/help/properties), [callouts](https://obsidian.md/help/callouts), and [image embeds](https://obsidian.md/help/embeds).

## Compatibility and verification

Inkstone primarily targets light mode. Local verification used macOS Obsidian **1.12.4 and 1.14.4**, covering reading view, Live Preview, source mode, annotation interactions, installation, updates, and packaging. See the [validation record](VALIDATION.md). Narrow-window and synthetic touch tests do not establish support on native mobile apps or physical e-ink devices; neither has been tested. Other Obsidian versions and third-party interfaces may need adjustments. Screen refresh and ghosting depend on the device and operating system.

Annotations are processed locally and stored as HTML with native footnotes. Select plain text within a single source line; visual wrapping is fine. Reading view supports simple paragraphs, including adding more annotations beside existing Inkstone marks. Plain text beside simple links and emphasis can be annotated when mapping is exact. Switch to the editor for complex selections. HTML tags and attributes, link targets, code, math, frontmatter, and cross-line selections are protected. If the note changes or you switch files while a menu is open, reselect the text before saving.

In Live Preview, moving the cursor or selection into an annotation reveals its HTML source; moving away restores the rendered mark. Source mode always shows the saved content. Removing an annotation keeps its text and any footnotes still referenced elsewhere.

Use native undo and redo in the editor. **「墨读：撤销上次标注」 (Undo last annotation)** remembers only the last annotation action since the plugin was loaded, in the same unchanged note. It is not a multi-step history and does not remove exported files. **「墨读：上一屏／下一屏」 (Previous / Next screen)** and status-bar ↑ / ↓ scroll one viewport with some overlap. Commands have no default dedicated shortcuts; bind them in Settings → Hotkeys. See the [full command guide](annotations/README.en.md#commands-and-undo).

## Development and packaging

<details>
<summary>Expand build, test, and packaging commands</summary>

Built files require no Node.js installation. To change the source, use Node.js **22 or later**:

```sh
node annotations/build.mjs
node --test annotations/tests/*.test.cjs
python3 -m unittest discover -s scripts -p 'test_*.py'
python3 scripts/package.py
```

The build and installer have no third-party package dependencies and make no network requests. The plugin uses the [public Obsidian API](https://github.com/obsidianmd/obsidian-api) and CodeMirror modules bundled with Obsidian. Packaging writes standalone theme, standalone plugin, and reading-kit ZIPs under `dist/`. Generated QA files and release ZIPs are excluded from the source repository.

</details>

## Obsidian community directory

The [Inkstone theme](https://community.obsidian.md/themes/inkstone) and [Inkstone Annotations plugin](https://community.obsidian.md/plugins/inkstone-annotations) have separate community pages. Plugin releases use the public [obsidian-inkstone-annotations repository](https://github.com/bufan1024/obsidian-inkstone-annotations). See the [submission and release guide](SUBMITTING.md) for repository layout and release details.

## Design references and license

Typography and spacing draw on OpenDesign's [Paper](https://github.com/nexu-io/open-design/blob/main/design-systems/paper/DESIGN.md), [Editorial](https://github.com/nexu-io/open-design/blob/main/design-systems/editorial/DESIGN.md), and [Minimal](https://github.com/nexu-io/open-design/blob/main/design-systems/minimal/DESIGN.md) systems. Whitespace establishes hierarchy, shared spacing organizes menus and the sidebar, and annotation text scales with interface font size. Comic shelves use an editorial grid, serif titles, and restrained rules, retaining Inkstone's device fonts and grayscale palette. Structure is informed by the [official Obsidian theme documentation](https://docs.obsidian.md/Themes/App+themes/Build+a+theme). The compact text-action toolbar takes cues from the [WeRead reading interface](https://weread.qq.com/web/reader/33332bf05cbba0333b1efb4) and is adapted to Obsidian.

[MIT License](LICENSE). For bug reports, include your Obsidian version, operating system, view mode, a minimal note example, and any CSS snippets in use.
