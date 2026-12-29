# 安装与更新 Inkstone 墨读

适用于 **Obsidian 1.10.6 或更新版本**。选择 [Inkstone 主题 1.7.0](https://github.com/bufan1024/obsidian-inkstone/releases/tag/1.7.0) 阅读长文、展示漫画，选择 [Inkstone Annotations 插件 1.4.1](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.4.1) 划线、续读、回顾或生成漫画章节。两个组件可以独立安装。

## 在 Obsidian 市场安装与更新

先打开要使用的笔记库。使用市场安装无需 Git 或 Python。

1. 在「设置 → 外观 → 主题 → 管理」搜索 **Inkstone**，点击「安装并使用」，选择浅色配色。在「设置 → 编辑器」开启「可读行宽」。
2. 在「设置 → 第三方插件」按提示关闭受限模式，点击「浏览」，搜索 **Inkstone Annotations**，安装后启用。首次启用时可以直接点「开始阅读」或关闭欢迎提示。
3. 更新主题时，在主题管理中选择 Inkstone 并检查更新。更新插件时，在「第三方插件 → 检查更新」中找到 Inkstone Annotations，单独点击更新。保留现有配置目录及插件 `data.json`。

版本同步与审核状态请分别查看[主题市场页面](https://community.obsidian.md/themes/inkstone)和[插件市场页面](https://community.obsidian.md/plugins/inkstone-annotations)。需要立即使用指定版本时，可选择下方的脚本或手动安装。

**脚本或手动安装前**，先用 Obsidian 打开目标库一次，让应用创建配置目录，再关闭目标库或退出 Obsidian。脚本参数 `--vault` 需要笔记库根目录的绝对路径。

## 用 Codex 或其他 AI 安装

在能访问本机文件和运行命令的 AI 编程助手中，复制 [README 中的完整安装提示词](README.zh-CN.md#用-codex--ai-安装)，将笔记库路径替换为自己的绝对路径。提示词会先检查是否已有安装：已有主题或插件时使用 `--update`，保留当前主题、配色和行宽偏好。首次安装才选择 Inkstone、浅色配色并开启可读行宽。

安装脚本不调用 AI API，也不要求 API Key。克隆仓库需要 Git，运行安装脚本需要 Python 3。下载合集并手动复制文件时，两者都可以省去。**首次启用第三方插件仍需在 Obsidian 中手动完成。**

## 脚本安装

### 1. 获取文件

下载[已发布 Release](https://github.com/bufan1024/obsidian-inkstone/releases/tag/1.7.0) 中的主题与标注合集，文件名为 `Inkstone-Reading-Kit-1.7.0.zip`，包含主题 **1.7.0** 和插件 **1.4.0**。只更新插件也可从[独立插件 Release](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.4.1)获取三个运行文件，按下文手动更新。使用合集时，解压后进入其中含有 `scripts/` 的目录。

也可以克隆源码：

```sh
git clone --branch 1.7.0 --depth 1 https://github.com/bufan1024/obsidian-inkstone.git
cd obsidian-inkstone
```

运行已构建的主题与插件不需要 Node.js。插件使用 Obsidian 自带的 CodeMirror，无需用户安装其他依赖。

### 2. 确定笔记库和配置目录

例如，笔记保存在 `/Users/你的名字/Documents/笔记库`，就将这个完整路径作为 `--vault`。Windows 示例为 `D:\笔记库`。路径含空格或中文时保留引号。

默认配置目录是笔记库内的隐藏文件夹 `.obsidian`。可在「设置 → 文件与链接 → 覆盖配置文件夹（Override config folder）」确认实际名称。自定义目录时，在下面所有命令中加 `--config-dir "实际文件夹名"`。它必须是笔记库内的单个文件夹名。

### 3. 首次安装

在源码或合集目录中运行：

```sh
# 校验并显示计划，不写入文件
python3 scripts/install.py --vault "/你的笔记库路径" --dry-run

# 安装主题、插件并选用 Inkstone 浅色主题与可读行宽
python3 scripts/install.py --vault "/你的笔记库路径"
```

Windows 可将 `python3` 换成 `py -3`：

```powershell
py -3 scripts/install.py --vault "D:\笔记库"
```

首次安装还可选择范围：

```sh
# 只安装主题，并选用 Inkstone 浅色主题与可读行宽
python3 scripts/install.py --vault "/你的笔记库路径" --theme-only

# 只安装插件，保留当前主题、配色和行宽偏好
python3 scripts/install.py --vault "/你的笔记库路径" --plugin-only
```

脚本安装主题的 `theme.css`、`manifest.json`，以及插件的 `main.js`、`styles.css`、`manifest.json`。首次完整安装及 `--theme-only` 安装会在 `appearance.json` 中选用 Inkstone 和浅色配色，在 `app.json` 中开启可读行宽，保留其他设置项。`--plugin-only` 不读取或修改这两个偏好文件。

内容不同的旧文件会先备份到配置目录中的 `inkstone-backups/时间标识/`，脚本会打印实际位置。相同内容不重复写入或备份。脚本不修改笔记正文，不删除旧文件，不覆盖插件 `data.json`，不改第三方插件启用列表或受限模式。首次安装遇到无效的配置 JSON 会停止，不会以默认值覆盖。

### 4. 启用插件

重新打开 Obsidian：

1. 首次完整安装后，在「设置 → 外观」确认主题为 `Inkstone`、基础配色为浅色。
2. 如安装了标注插件，进入「设置 → 第三方插件」，关闭「受限模式」，手动启用「Inkstone Annotations」。只使用主题时不需要此步骤。
3. 选中普通文字，使用快捷标注条或命令「墨读：写想法」。需要完整面板时，使用右键「墨读：标注与想法…」或同名命令。

首次安装成功后，终端会显示一行可选的 [GitHub Star 邀请](https://github.com/bufan1024/obsidian-inkstone)。安装脚本不联网，也不会打开浏览器。欢迎提示和插件设置中的支持按钮只在点击后打开项目页。

## 更新已有安装

先获取新版本并关闭 Obsidian，运行：

```sh
# 先预览更新
python3 scripts/install.py --vault "/你的笔记库路径" --update --dry-run

# 更新主题与插件运行文件
python3 scripts/install.py --vault "/你的笔记库路径" --update

# 只更新插件
python3 scripts/install.py --vault "/你的笔记库路径" --update --plugin-only

# 只更新主题
python3 scripts/install.py --vault "/你的笔记库路径" --update --theme-only
```

`--update` **不改 `appearance.json` 或 `app.json`**，保留当前主题、配色和可读行宽偏好。`--plugin-only` 无论是否配合 `--update` 都保留这些偏好。插件 `data.json`、已有 CSS 代码片段及其他插件设置也会保留。更新仍会先备份内容不同的旧运行文件，重启 Obsidian 后生效。

已有用户请使用更新命令。再次运行不带 `--update` 的完整安装命令会重新选用 Inkstone、浅色配色并开启可读行宽。`--theme-only` 和 `--plugin-only` 不能同时使用。

## 手动安装

下载并解压 [1.7.0 阅读合集](https://github.com/bufan1024/obsidian-inkstone/releases/download/1.7.0/Inkstone-Reading-Kit-1.7.0.zip)，按下方结构将需要的运行文件复制到笔记库。

```text
你的笔记库/
└── .obsidian/
    ├── themes/
    │   └── Inkstone/
    │       ├── manifest.json
    │       └── theme.css
    └── plugins/
        └── inkstone-annotations/
            ├── manifest.json
            ├── main.js
            └── styles.css
```

合集的 `themes/Inkstone/` 对应 `.obsidian/themes/Inkstone/`，`plugins/inkstone-annotations/` 对应 `.obsidian/plugins/inkstone-annotations/`，不要再嵌套一层同名目录。自定义配置文件夹时，将 `.obsidian` 替换为实际名称。

也可下载独立主题 ZIP 或插件 ZIP。独立主题的运行文件只有 CSS 和清单。使用源码 ZIP 时，主题文件在根目录，插件文件在 `annotations/`，无需先构建。

首次安装后，在「设置 → 外观」选择 `Inkstone`、浅色配色，在「设置 → 编辑器」开启「可读行宽」，需要标注时按前文手动启用插件。

手动更新前备份同名文件，然后仅替换主题的两个运行文件或插件的三个运行文件，保留插件 `data.json`。更新文件无需重新选择主题或更改阅读偏好。

## 检查效果

可将[阅读与排版示例](examples/阅读与排版示例.md)和[划线与备注示例](examples/划线与备注示例.md)复制到笔记库普通文件夹。安装脚本不会自动添加示例。

| 要检查的功能 | 如何确认 |
| --- | --- |
| 长文排版 | 在「设置 → 外观」调整字号，正文应一起变化。给笔记的 `cssclasses` 添加 `inkstone-focus`，阅读视图应隐藏属性。 |
| 标注 | 选中同一源代码行内的普通文字，点击「写想法」，输入备注并选择样式。保存后应看到标记和脚注。 |
| 筛选与摘录 | 运行「墨读：打开标注侧栏」，勾选「仅有想法」。核对筛选条数，分别试用「导出筛选结果」和顶部「⋯」里的「导出全部」。新文件保留来源链接。 |
| 专注与续读 | 在长文中运行「墨读：切换专注阅读」，点「阅读」展开翻屏和章节控件。使用墨读主题时可以从「更多」试读排版，点「取消」还原。若启用了「记住阅读进度」，滚动后停留片刻，再从「墨读：最近阅读」找到该文。 |
| 漫画与书目 | 在命令面板搜索「墨读：从图片文件夹生成漫画章节」或「墨读：从文件夹生成阅读目录」。可在预览中核对范围，取消时不创建笔记。 |

更多操作见[插件说明](annotations/README.md)，平台与设备测试范围见[验证记录](VALIDATION.md)。

## 恢复与卸载

关闭 Obsidian，找到脚本打印的备份目录。备份路径相对于配置目录，例如：

```text
.obsidian/inkstone-backups/某次安装/
├── appearance.json
├── app.json
├── themes/Inkstone/theme.css
└── plugins/inkstone-annotations/main.js
```

只会备份实际被替换且内容不同的旧文件。把需要恢复的文件复制回配置目录原位置即可。更新不修改偏好文件，因此更新备份可能没有 `appearance.json` 或 `app.json`。恢复配置 JSON 会回到备份时的设置，如果之后已调整其他设置，请先比较文件。

写入中途失败时，脚本会返回失败状态，列出已写入的文件，并在旧文件已完整备份时打印实际备份位置及手动恢复指引。首次安装可能没有旧文件备份，请检查列出的已写入文件，解决错误后重新运行相同命令。若提示「旧文件备份未完成」，则尚未替换任何安装文件，请解决错误后重试。该次备份可能不完整。

如果想保留阅读进度、专题条件和插件偏好，请在卸载前备份插件目录中的 `data.json`。卸载时，在外观中换回其他主题、在第三方插件中禁用墨读标注，再删除 `.obsidian/themes/Inkstone/` 和 `.obsidian/plugins/inkstone-annotations/`。笔记中已保存的标记、脚注和已导出的摘录都会保留。其他主题未必显示相同的颜色。

## 常见问题

**找不到 `.obsidian`？** 它是隐藏目录。macOS Finder 可按 `Cmd+Shift+.` 显示。Windows 文件资源管理器可开启「显示隐藏的项目」。也请确认选择的是笔记库目录，并曾用 Obsidian 打开过。

**主题或插件没有出现在设置中？** 重启 Obsidian，检查目录是否多嵌套一层、文件名是否正确，以及是否安装到当前库实际使用的配置目录。

**没有标注入口？** 只安装主题不会添加菜单。确认插件已手动启用、Obsidian 版本至少为 1.10.6，再选择同一源代码行内的普通正文。关闭快捷条后仍可使用右键菜单和命令面板。

**调整原生字号没有变化？** 检查 CSS 代码片段是否设置了 `--inkstone-font-size`。保留该变量会显式覆盖原生字号。删除后恢复原生控制。

**找不到 Python？** 使用 Python 3，或按手动步骤复制文件。主题和插件运行本身不需要 Python。手机可按手动目录放置文件，但手机原生应用尚未实测。

**首次安装报告配置 JSON 损坏？** 先修复错误或从自己的备份恢复后再安装。脚本不会删除配置文件来绕过错误。更新和仅安装插件会保留原偏好文件。

官方说明：[配置文件夹](https://obsidian.md/help/configuration-folder)、[手动部署主题与插件](https://obsidian.md/help/teams/deploy)、[本地数据存储](https://obsidian.md/help/data-storage)。
