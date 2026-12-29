# Inkstone releases and the Obsidian community directory

[简体中文项目说明](README.zh-CN.md) · [English project guide](README.en.md)

The theme and plugin have separate GitHub releases and community listings. Both require Obsidian **1.10.6 or later**. Check the public listings for the version available through Obsidian and its review status.

| Component | GitHub release | Direct runtime attachments | Community listing |
| --- | --- | --- | --- |
| Inkstone, light theme | [1.7.0](https://github.com/bufan1024/obsidian-inkstone/releases/tag/1.7.0) | `theme.css`, `manifest.json` | [Inkstone](https://community.obsidian.md/themes/inkstone) |
| Inkstone Annotations | [1.4.2](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.4.2) | `main.js`, `manifest.json`, `styles.css` | [Inkstone Annotations](https://community.obsidian.md/plugins/inkstone-annotations) |

The [reading kit](https://github.com/bufan1024/obsidian-inkstone/releases/download/1.7.0/Inkstone-Reading-Kit-1.7.0.zip) combines theme **1.7.0** and plugin **1.4.0** for manual or scripted installation. The theme entry uses `preview.png` and supports **Light only**. The plugin retains the ID `inkstone-annotations` and can run independently.

## Repository and release

Maintain the theme and the plugin’s [source files](https://github.com/bufan1024/obsidian-inkstone/tree/main/annotations) in this repository. Export the plugin for [standalone distribution](https://github.com/bufan1024/obsidian-inkstone-annotations). Its root contains the plugin manifest, English `README.md`, Chinese `README.zh-CN.md`, MIT license, source, tests, and a standalone build.

From a clean release checkout, use Node.js 22 or later and Python 3. Choose a new or empty directory for the plugin export.

```sh
node annotations/build.mjs
node --test annotations/tests/*.test.cjs tests/native/*.test.cjs
python3 -m unittest discover -s scripts -p 'test_*.py'
python3 scripts/package.py
python3 scripts/export_plugin.py --output-dir "/absolute/path/to/empty/plugin-export"
```

1. In the exported directory, run `npm run build` and `npm test`. Compare `main.js` and `styles.css` byte for byte with the upstream build. Make any fixes in the upstream `annotations/` directory and export again.
2. Check each repository’s `manifest.json`. Use its version as the exact release tag, without a `v` prefix. Publish the runtime attachments in the table above as individual files. The theme release also carries separate theme and plugin archives and the combined kit.
3. Check the published downloads against the verified files. Keep previous releases and their attachments intact.
4. Use the existing directory entries for updates. Track the versions shown on the public pages separately from the GitHub tags. If review requires a code change, update the affected component’s version and publish a new release.

## Review notes

The plugin stores annotations as HTML and native footnotes in Markdown. Progress tracking is optional and off by default. Saved progress and named review filters live in the plugin’s `data.json`. Saving a collection stores the name, source paths and filter criteria. Reopening it reads the selected files again. The welcome dialog can be dismissed immediately. The support button opens the GitHub project only when clicked. Starring the project is optional.

The release previews use sample notes, this release’s components and styles, and a simulated host in isolated headless Chromium. See the [validation record](VALIDATION.md) for the scope of each check, including which tests used a native Obsidian instance.

## Official references

- [Submit a plugin](https://docs.obsidian.md/plugins/releasing/submit-plugin)
- [Account setup and repository ownership](https://docs.obsidian.md/community-directory/set-up-and-claim)
- [Plugin submission requirements](https://docs.obsidian.md/community-directory/submission-requirements-for-plugins)
- [Manifest reference](https://docs.obsidian.md/Reference/Manifest)
- [Developer policies](https://docs.obsidian.md/community-directory/developer-policies)
- [Directory FAQ and automated review](https://docs.obsidian.md/community-directory/faq)
- [Submit a theme](https://docs.obsidian.md/themes/app-themes/submit-theme)
