# Inkstone

English · [Simplified Chinese](README.zh-CN.md)

Read long articles and comics in Obsidian. Mark a passage across paragraphs, add a thought in a footnote, and pick up where you left off. When you start writing, choose excerpts from several notes and bring them together in Markdown.

**[Install or update](#install-or-update)** · [Reading settings](#reading-settings) · [Review across notes](#review-across-notes) · [Comics](#comic-shelves-details-and-continuous-reading) · [☆ Star on GitHub](https://github.com/bufan1024/obsidian-inkstone)

![A Walk Through Jiangnan with the sidebar filtered to two highlights with thoughts](assets/en/preview.png)

| Component | What it does | Install |
| --- | --- | --- |
| [Inkstone 1.7.0](https://github.com/bufan1024/obsidian-inkstone/releases/tag/1.7.0) | Sets the reading layout, gives pictures and tables more room, and displays comic shelves and two-page spreads | [Theme listing](https://community.obsidian.md/themes/inkstone) |
| [Inkstone Annotations 1.4.0](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.4.0) | Adds annotations, reading progress, cross-note review, and tools for creating chapters and indexes from local folders | [Plugin listing](https://community.obsidian.md/plugins/inkstone-annotations) |

Each component works independently and requires **Obsidian 1.10.6 or later**. The theme uses plain CSS and supports the light color scheme. The plugin processes notes locally and stores marks and footnotes in the original Markdown.

**New in this release** · The theme adds four optional [layout controls](#reading-settings). The companion plugin lets you [preview typography](#focus-and-resume), [mark across paragraphs](#mark-across-paragraphs) and [pick excerpts across notes](#review-across-notes). Update the two components separately.

## Mobile previews

These simulated phone views use English sample notes. Tap an image to enlarge it or [preview the annotation plugin on mobile](annotations/README.en.md#mobile-previews).

| Prose | Notes | Shelf | Comic |
| :---: | :---: | :---: | :---: |
| [![Chapter heading and paragraphs in a travel essay](assets/en/mobile-reading.png)](assets/en/mobile-reading.png) | [![A travel journal with a quotation, table and packing list](assets/en/mobile-details.png)](assets/en/mobile-details.png) | [![The cover of The Last Train on a comic shelf](assets/en/mobile-shelf.png)](assets/en/mobile-shelf.png) | [![The first page of The Last Train with a link to the next chapter](assets/en/mobile-comic.png)](assets/en/mobile-comic.png) |

## Install or update

### Install from Obsidian’s community directory

Open your target vault. Choose either or both components.

1. **Theme** — Go to **Settings → Appearance → Themes → Manage**. Search for **Inkstone** and select **Install and use**. Choose the light color scheme and enable **Settings → Editor → Readable line length**.
2. **Plugin** — Go to **Settings → Community plugins**. Turn off Restricted mode if prompted. Select **Browse**, search for **Inkstone Annotations**, then **Install → Enable**.
3. **Language and commands** — The plugin defaults to Chinese. In plugin settings, choose **English** under **Interface language**, then disable and re-enable the plugin to refresh command names. Press `Cmd+P` or `Ctrl+P` and search for **Inkstone**. Assign your own shortcuts under **Settings → Hotkeys**.

<details>
<summary>What you’ll see on first use</summary>

![Welcome dialog with Start reading and Support Inkstone buttons](assets/en/preview-welcome.png)

When you first enable the plugin in a vault without saved settings, choose **Start reading** or dismiss the dialog. **☆ Support Inkstone** opens the GitHub project page. Starring the project is optional. You can also find the link at the bottom of plugin settings.

</details>

### Update only the theme or plugin

Check **Settings → Appearance → Themes → Manage** for the theme and **Settings → Community plugins → Check for updates** for the plugin. Update each component separately. Keep the existing installation folders, plugin `data.json`, and reading preferences. See the [theme listing](https://community.obsidian.md/themes/inkstone) and [plugin listing](https://community.obsidian.md/plugins/inkstone-annotations) for each version’s availability and review status.

### GitHub releases and the install script

Download [Inkstone-Reading-Kit-1.7.0.zip](https://github.com/bufan1024/obsidian-inkstone/releases/download/1.7.0/Inkstone-Reading-Kit-1.7.0.zip) for theme **1.7.0** and plugin **1.4.0**, or get the [plugin release files](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.4.0) separately.

<details>
<summary>Install or update with Python 3</summary>

Open the vault at least once, then quit Obsidian. Extract the kit and run the appropriate command from the folder containing `scripts/`. On Windows, replace `python3` with `py -3`.

```sh
# Preview a first install. Remove --dry-run when ready.
python3 scripts/install.py --vault "/absolute/path/to/vault" --dry-run

# Update both components, keeping your existing preferences.
python3 scripts/install.py --vault "/absolute/path/to/vault" --update
```

Add `--theme-only` or `--plugin-only` to install one component. A first full or theme-only installation selects Inkstone, light mode, and readable line length. Use `--update` on subsequent runs to keep your preferences. For a custom configuration folder, add `--config-dir "folder-name"`.

The installer backs up files before replacing them and prints the backup location. After the first plugin installation, reopen Obsidian and enable the plugin manually.

</details>

### Manual installation

<details>
<summary>Copy the runtime files yourself</summary>

Quit Obsidian and copy the following files from the kit into your vault’s configuration folder. Replace `.obsidian` if you use a custom folder.

```text
.obsidian/
├── themes/Inkstone/
│   ├── theme.css
│   └── manifest.json
└── plugins/inkstone-annotations/
    ├── main.js
    ├── styles.css
    └── manifest.json
```

For updates, back up the existing files and replace just the two theme files or three plugin files shown above. Keep `data.json`. For a first installation, choose Inkstone and light mode, enable readable line length, and enable the plugin if installed. See the [backup and recovery guide in Chinese](INSTALL.md#恢复与卸载).

</details>

## Reading settings

Inkstone uses dark gray text on white, with a default line height of 1.75 and a reading width of 40em. Set the font and font size under **Settings → Appearance**. The theme uses the fonts on your device. Margins adapt to the width of each pane, and wide tables and code blocks scroll within their own areas.

With optional [Style Settings](https://community.obsidian.md/plugins/obsidian-style-settings), open **Inkstone** to tune the maximum width for wide images and tables, comic page width, shelf and spread width, and page gap. Seamless strips keep a zero gap. These controls work without the annotations plugin.

Add these names to an individual note’s `cssclasses` property to customize Reading view. Remove them to return to the defaults.

| Class | Effect |
| --- | --- |
| `inkstone-focus` | Hides note properties. If the note contains a top-level heading, it also hides the inline file title. |
| `inkstone-wide-images` | Gives images in their own paragraphs more room than the text column. |
| `inkstone-wide-tables` | Allows top-level tables to extend beyond the text column. |

In plugin settings, **Apply a reading preset** offers Standard reading, Long-form reading, Compact documents, and E-ink reading. Try **Long-form reading** for a 36em column with 1.9 line height. The e-ink preset switches to grayscale and distinguishes the four colors by underline pattern. The note retains its original colors.

| Color highlights | E-ink grayscale |
| --- | --- |
| ![Four highlight colors and an underline](assets/en/preview-highlights.png) | ![Solid, double, dotted, and dashed lines distinguish marks in grayscale](assets/en/preview-monochrome.png) |

[Reading settings](assets/en/preview-reading-settings.png) · [Typography details](assets/en/preview-details.png) · [Sample note in Chinese](examples/阅读与排版示例.md)

<details>
<summary>Customize the reading layout with CSS</summary>

Save this snippet as `.obsidian/snippets/inkstone-reading.css` and enable it under **Appearance → CSS snippets**. If you use the plugin, set the corresponding controls to **Follow theme / CSS**.

```css
body.theme-light {
  --inkstone-line-height: 1.75;
  --inkstone-line-width: 40em;
  /* Uncomment to override the font size from Appearance. */
  /* --inkstone-font-size: 20px; */
}
```

</details>

## Focus and resume

With the plugin enabled, open the note’s **⋯** menu and choose **Inkstone: Focused reading**. Tap **Reading** to show or hide paging and chapter controls. Select **Exit focus** or press `Esc` to bring navigation back.

![Focused reading with paging, chapter navigation and the More menu in the top bar](assets/en/preview-reading-focus.png)

**Try a layout as you read.** With the Inkstone theme active, choose **Reading → More → Long-form reading**. Adjust the width and line height against the text in this pane. **Apply to vault** saves the settings. **Cancel** takes you back to your original position and leaves saved progress untouched. [See a layout preview](assets/en/preview-layout.png)

Open **Chapters** to find your place. Parent headings distinguish sections with the same name. When only some sections contain marks, choose **Only sections with annotations** to narrow the list.

| Goal | Command |
| --- | --- |
| Turn a page with a little overlap | Previous screen / Next screen, or use ↑ / ↓ in the desktop status bar |
| See annotation counts and jump to a heading | Chapters and annotation counts |
| Go back after jumping to a mark or heading | Return to previous position |
| Continue in the current note or choose another recent note | Resume this note / Recent reading |

**Progress tracking is off by default.** Enable **Remember reading progress**, scroll or turn a page, and pause briefly. The plugin keeps the last 60 note paths and positions in its settings. When you resume, it looks for the original paragraph or image, then the chapter, then the scroll percentage. Regular links still take you to their intended destination. Remove one entry, clear the history, or turn off tracking to pause it.

## Try it with one note

Copy the [annotation example](examples/annotating-a-note.md) into your vault or open any note with a few paragraphs.

### Select text and write a thought

![Select text and save a thought beside the passage](assets/en/annotate.gif)

1. Select a phrase and choose **Thought** on the toolbar. Choose a highlight style and type a question.
2. Click **Save thought** or press `Cmd+Enter` / `Ctrl+Enter`. The style and footnote are saved together. For a quick underline or highlight, select **Mark** or use the adjacent arrow to choose a style.
3. Click an existing mark to recolor it, edit the thought, or remove the mark while keeping the text. If you switch notes mid-draft, **Recover session thought drafts** lets you copy the draft and save it after selecting the passage again.

[Selection toolbar](assets/en/preview-toolbar.png) · [Thought composer](assets/en/preview-selection-idea.png) · [Annotation menu](assets/en/preview-annotation-menu.png) · [Full panel](assets/en/preview-annotations.png) · [Live Preview](assets/en/preview-live-preview.png)

### Mark across paragraphs

Select from the middle of one paragraph into the next and choose **Mark**. The icon shows the current color or grayscale line style. Each paragraph gets a separate mark. One undo removes the entire set.

![A single selection leaves two yellow highlights across a paragraph break](assets/en/preview-paragraphs.png)

Use plain paragraphs separated by blank lines, each on one source line. Select a single paragraph to add a thought. If a selection crosses a heading, link or existing mark, use **Copy quote with source** in reading view to keep the passage without editing the note.

### Edit from the sidebar and export excerpts

![Filter annotations and export Markdown excerpts from the sidebar](assets/en/review-export.gif)

Run **Open annotation sidebar**. Choose **Without thoughts** to find marks you might want to revisit. Or choose **With thoughts only** and narrow them by color or keyword. With 12 or more annotations across multiple sections, the sidebar groups them by heading.

- **Export matches** saves only the filtered results. While filtering, choose **Export all** from the top **⋯** menu. It includes every annotation in the current note, even those hidden by the filters.
- A new Markdown file beside the original includes source links, heading paths, and the snapshot time. File names get a number if needed. Use **Return to source note** in the sidebar to continue reading.
- Enable **Show native highlights** to search, copy, locate, and export simple single-line `==highlights==` as read-only entries. Their Markdown stays intact.

[Reading workspace](assets/en/preview-workspace.png) · [Chapter sidebar](assets/en/preview-sidebar.png) · [Sidebar and export guide](annotations/README.en.md#sidebar-and-excerpt-export)

## Review across notes

To compare descriptions of bridges in several travel journals, try the following.

1. Run **Review across notes** and choose a note or folder. You can also select several items in the file explorer and choose **Review Inkstone annotations** from the context menu.
2. Search for **bridge** and check **With thoughts only**. Choose **Show context** to read the surrounding sentences in place. To repeat the search later, choose **Save filters**, name the collection and select **Save collection**.
3. Choose **Select** and pick the passages to copy as Markdown or plain text, or choose **Export selected**. To export every match, choose **Done** and then **Export collection**.

**Go to source** closes the review window and opens the original note. To rerun a saved search against the latest text, reopen the collection from **Review across notes**.

![Three journal entries match the search for bridges, with context expanded for the first quotation](assets/en/preview-review.png)

Exports are snapshots. To customize the layout, keep `{location}`, `{quote}`, and `{thought}` in the **Excerpt template**. You can add `{index}` and `{label}`. See [review and reuse](annotations/README.en.md#review-and-reuse-excerpts) and [all 25 commands](annotations/README.en.md#commands-and-undo).

## Comic shelves, details, and continuous reading

![Comic shelf with covers, descriptions, and chapter links](assets/en/preview-comics.png)

The theme can display a hand-built shelf on its own. Copy the [shelf](examples/漫画书架示例.md), [work details](examples/漫画作品详情示例.md), [continuous reading](examples/漫画连续阅读示例.md), [two-page example](examples/漫画双页阅读示例.md), and the entire [comics image folder](examples/comics/) into the same folder in your vault. The downloadable comic samples are in Chinese. Open the shelf and follow the reading link beneath the first cover.

![A right-to-left spread with episode 01 on the right and episode 02 on the left](assets/en/preview-comic-spread.png)

To match the screenshot, add `inkstone-comic-rtl` and `inkstone-comic-fit` to the two-page example’s `cssclasses`. Start with episode 01 on the right and continue to episode 02 on the left.

**If you have local images**, run **Create a comic chapter from images**. Choose a folder for one chapter. Files sort naturally, so `2.jpg` precedes `10.jpg`. Choose continuous pages, a seamless strip, or two-page spreads starting on the left or right. A cover can occupy its own page. Check the count, first and last files, and output path before creating the note. The original images stay in place.

**If you have chapter notes**, run **Create a reading index from a folder**. Include subfolders for multiple volumes. The index uses ordinary Markdown links. Follow a chapter link from the index in reading view. Open the note menu or **More** in focused reading to go to the previous or next chapter in that list, or return to the index.

With progress tracking enabled, the shortcut above an ordered book or comic chapter list shows the most recently read chapter. Choose **Continue** to resume. The percentage refers to that note alone.

<details>
<summary>Arrange a spread, strip, or chapter links by hand</summary>

```markdown
---
cssclasses: [inkstone-comic-spread, inkstone-comic-rtl, inkstone-comic-fit]
---

> [!comic-spread] Opening pages
> ![[comic/001.jpg]]
>
> ![[comic/002.jpg]]
```

The spread uses two columns when its available width reaches 960px. In a narrower pane, the pages stack in source order. Remove `inkstone-comic-rtl` to start on the left. For continuous reading, use `inkstone-comic`. Add `inkstone-comic-strip` to close the gaps. Put chapter links in a `[!comic-nav]` callout.

Continuous pages and seamless strips use Reading view. Shelves, work details, and spreads also work in rendered Live Preview callouts.

</details>

[Work details](assets/en/preview-comic-detail.png) · [Continuous reading and chapter links](assets/en/preview-comic-reading.png) · [Layout guide in Chinese](docs/library.md)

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
1. Clone the 1.7.0 tag into a temporary directory. Read README.en.md and INSTALL.md.
2. Verify that the specified vault and configuration folder exist. Check only this vault.
   Ask me if the path is missing or the configuration folder is unclear. Do not guess
   or scan other vaults. Ensure the target vault is closed before writing files.
3. Check themes/Inkstone/ and plugins/inkstone-annotations/ inside that configuration folder.
   If either component is already installed, use --update to preserve my theme,
   color scheme, and readable-line-width preferences. Otherwise use first installation.
4. Run python3 scripts/install.py --vault "the absolute path above" --dry-run first,
   then run the same command without --dry-run. Add --update to both commands when
   updating, and --config-dir "folder-name" to both when using a custom folder.
   On Windows, use py -3 instead of python3 if appropriate.
5. Do not modify notes, delete files, overwrite plugin data.json, or change other plugins.
   Use the installer so that any files it replaces are backed up.
6. Check the installed runtime files. Report the result and actual backup location,
   and remind me to restart Obsidian. On first installation, remind me to turn off
   Restricted mode and manually enable “Inkstone Annotations” in Community
   plugins. Do not report the plugin as enabled merely because the script succeeded.

If Git or Python 3 is unavailable, explain what is missing and use the 1.7.0 reading kit's
manual installation method. Do not install into any unspecified vault or stop at
giving me instructions without carrying out the authorized installation.
```

</details>

The installer runs offline and needs no API key.

## Compatibility and verification

To add a thought, select text within one source line. To mark across paragraphs, choose plain paragraphs separated by blank lines, one source line per paragraph. Visual wrapping is fine. In Reading view, you can select text next to simple links or emphasis when the source position is clear. Switch to the editor for complex passages. Code, math, frontmatter, and link destinations are protected.

The previews use sample notes and a simulated Obsidian interface. The reading controls and annotation workflows were captured again for this release. No personal notes were used. See the [validation record](VALIDATION.md) for test coverage. Native mobile apps and physical e-ink devices still need testing.

## Development and packaging

<details>
<summary>Build, test, and package the project</summary>

The installed theme and plugin run without Node.js. For development, use Node.js 22 or later and Python 3.

```sh
node annotations/build.mjs
node --test annotations/tests/*.test.cjs tests/native/*.test.cjs
python3 -m unittest discover -s scripts -p 'test_*.py'
python3 scripts/package.py
```

The `dist/` folder contains separate theme and plugin ZIPs and the combined reading kit. The plugin source lives in `annotations/`. See the [release guide](SUBMITTING.md) for its distribution workflow.

</details>

## Design references and license

Typography and spacing draw on OpenDesign's [Paper](https://github.com/nexu-io/open-design/blob/main/design-systems/paper/DESIGN.md), [Editorial](https://github.com/nexu-io/open-design/blob/main/design-systems/editorial/DESIGN.md), and [Minimal](https://github.com/nexu-io/open-design/blob/main/design-systems/minimal/DESIGN.md) systems. Whitespace establishes hierarchy, shared spacing organizes menus and the sidebar, and annotation text scales with interface font size. Comic shelves use an editorial grid, serif titles, and restrained rules, retaining Inkstone's device fonts and grayscale palette. Structure is informed by the [official Obsidian theme documentation](https://docs.obsidian.md/Themes/App+themes/Build+a+theme). The compact text-action toolbar takes cues from the [WeRead reading interface](https://weread.qq.com/web/reader/33332bf05cbba0333b1efb4) and is adapted to Obsidian.

[MIT License](LICENSE). For bug reports, include your Obsidian version, operating system, view mode, a minimal note example, and any CSS snippets in use.
