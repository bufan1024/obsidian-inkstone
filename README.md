# Inkstone · 墨读

简体中文 · [English](README.en.md)

在 Obsidian 里读长文、看漫画。读到想记下的一句，随手划线，把想法留在原文旁。下次打开笔记，可以接着读，也可以把几篇笔记里关于同一个问题的摘录放在一起看。

**[安装与更新](#安装与更新)** · [阅读设置](#阅读设置) · [跨笔记回顾](#跨笔记回顾) · [漫画书架](#漫画书架作品详情与连续阅读) · [☆ 在 GitHub 上支持墨读](https://github.com/bufan1024/obsidian-inkstone)

![墨读浅色阅读版面，《江南漫行记》中的划线](preview.png)

| 组件 | 用途 | 安装 |
| --- | --- | --- |
| [Inkstone 1.6.0](https://github.com/bufan1024/obsidian-inkstone/releases/tag/1.6.0) | 用浅色版面读长文，给图表留出更多空间，展示漫画书架与双页 | [主题市场](https://community.obsidian.md/themes/inkstone) |
| [Inkstone Annotations 1.3.0](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.3.0) | 划线、写想法、续读、跨篇回顾，从本地文件夹生成漫画章节和阅读目录 | [插件市场](https://community.obsidian.md/plugins/inkstone-annotations) |

两个组件都可独立使用，最低要求 **Obsidian 1.10.6**。主题是纯 CSS，只支持浅色。插件在本地处理笔记，标记和脚注保存在 Markdown 原文中。

## 手机预览

以下用示例笔记模拟手机上的阅读排版。点按图片可查看大图，也可[查看标注插件的手机预览](annotations/README.md#手机预览)。

| 长文 | 笔记 | 书架 | 漫画 |
| :---: | :---: | :---: | :---: |
| [![《江南漫行记》的章节标题与正文](assets/mobile-reading.png)](assets/mobile-reading.png) | [![行旅笔记中的引文、表格和清单](assets/mobile-details.png)](assets/mobile-details.png) | [![夜路书架上的《末班列车》封面](assets/mobile-shelf.png)](assets/mobile-shelf.png) | [![《末班列车》第一话和下一话链接](assets/mobile-comic.png)](assets/mobile-comic.png) |

## 安装与更新

### 从 Obsidian 市场安装（推荐）

打开目标笔记库，按需安装一个或两个组件。

1. **主题**　在「设置 → 外观 → 主题 → 管理」搜索 **Inkstone**，点击「安装并使用」。选择浅色配色，在「设置 → 编辑器」开启「可读行宽」。
2. **插件**　在「设置 → 第三方插件」按提示关闭受限模式，点击「浏览」，搜索 **Inkstone Annotations**，安装并启用。选中一段普通文字，试试「划线」或「写想法」。
3. **找命令**　按 `Cmd+P` 或 `Ctrl+P`，搜索「墨读」。常用命令可以在「设置 → 快捷键」自行绑定。插件默认中文，切换到 English 后请重新启用插件以刷新命令名。

<details>
<summary>首次启用时的欢迎提示</summary>

![墨读欢迎提示，提供开始阅读和支持墨读两个选项](preview-welcome.png)

在没有插件设置的笔记库中首次手动启用时，点击「开始阅读」或关闭提示即可。「☆ 支持墨读」只会打开 GitHub 项目页，是否点 Star 由你决定。插件设置底部也有这个入口。

</details>

### 从市场更新主题和插件

在「外观 → 主题 → 管理」找到 Inkstone，在「第三方插件 → 检查更新」找到 Inkstone Annotations，分别更新所需组件。保留原有安装目录、插件 `data.json` 和阅读偏好，无需卸载。市场同步和审核进度请分别查看[主题页面](https://community.obsidian.md/themes/inkstone)与[插件页面](https://community.obsidian.md/plugins/inkstone-annotations)。

### GitHub、脚本与手动安装（备选）

要直接安装本版，可下载 [Inkstone-Reading-Kit-1.6.0.zip](https://github.com/bufan1024/obsidian-inkstone/releases/download/1.6.0/Inkstone-Reading-Kit-1.6.0.zip)，内含主题 **1.6.0** 和插件 **1.3.0**。只需要插件时也可下载[插件发行文件](https://github.com/bufan1024/obsidian-inkstone-annotations/releases/tag/1.3.0)。

<details>
<summary>用 Python 3 安装或更新</summary>

先用 Obsidian 打开目标库一次，再关闭 Obsidian。解压合集，在包含 `scripts/` 的目录执行与你的情况对应的命令。Windows 可将 `python3` 换成 `py -3`。

```sh
# 首次安装前预览，确认后去掉 --dry-run
python3 scripts/install.py --vault "/你的笔记库绝对路径" --dry-run

# 已安装过任一组件时，更新两者并保留个人偏好
python3 scripts/install.py --vault "/你的笔记库绝对路径" --update
```

只装一个组件时加 `--theme-only` 或 `--plugin-only`。首次完整安装和仅安装主题会选用 Inkstone、浅色配色和可读行宽。脚本会备份被替换的文件，安装插件后仍需在 Obsidian 中手动启用。

</details>

[手动安装、备份与恢复](INSTALL.md) · [用 Codex 或 AI 助手安装](#用-codex--ai-安装)

## 阅读设置

墨读默认使用白底、深灰正文、1.75 倍行高和 40em 行宽。字体与字号跟随「设置 → 外观」，使用设备已有字体。正文按窗格宽度调整页边距，长代码与宽表格可在内容区域内横向滚动。

如果已安装 [Style Settings](https://community.obsidian.md/plugins/obsidian-style-settings)，可在其中的「墨读」调整宽图与宽表上限、漫画正文宽度、书架与双页宽度、漫画页间距。无需安装标注插件。无缝条漫始终保持零间距。

在笔记属性 `cssclasses` 中添加以下类名，可单独调整一篇笔记的阅读视图。删除类名即可恢复。

| 类名 | 阅读效果 |
| --- | --- |
| `inkstone-focus` | 隐藏笔记属性。正文已有一级标题时，也隐藏重复的文件标题。 |
| `inkstone-wide-images` | 让独立成段的图片比正文更宽。 |
| `inkstone-wide-tables` | 给顶层表格更多横向空间，保持正文行宽。 |

安装插件后，在「快速应用排版」中选择「标准阅读」「舒适长文」「紧凑文档」或「墨水屏阅读」。读小说可先试试 **36em 行宽、1.9 倍行高**的「舒适长文」。墨水屏预设会开启灰阶，用四种底线区分高亮，原文里保存的颜色保持不变。

| 彩色标注 | 墨水屏灰阶 |
| --- | --- |
| ![四色高亮和下划线](preview-highlights.png) | ![灰阶下用实线、双线、点线和虚线辨认高亮](preview-monochrome.png) |

[阅读设置](preview-reading-settings.png) · [排版细节](preview-details.png) · [阅读与排版示例](examples/阅读与排版示例.md) · [宽图与宽表](docs/library.md)

<details>
<summary>用 CSS 片段调整行高、行宽与字号</summary>

将以下内容保存为 `.obsidian/snippets/inkstone-reading.css`，在「设置 → 外观 → CSS 代码片段」启用。使用插件时，将对应的排版选项设为「跟随主题 / CSS」。

```css
body.theme-light {
  --inkstone-line-height: 1.75;
  --inkstone-line-width: 40em;
  /* 如需覆盖原生字号，取消下一行注释 */
  /* --inkstone-font-size: 20px; */
}
```

</details>

## 专注阅读与续读

临时收起界面用「墨读：切换专注阅读」。按 `Esc`、点「退出专注」或切换窗格即可恢复。这个命令不改笔记属性。

| 阅读时想做什么 | 在命令面板搜索「墨读」 |
| --- | --- |
| 翻一屏，保留几行上下文 | 上一屏 / 下一屏，也可点状态栏 ↑ / ↓ |
| 看各章有几条标注，直接跳到其中一节 | 章节与标注分布 |
| 跳到标注或章节后回到刚才的位置 | 返回阅读位置 |
| 接着读当前笔记，或找回上次读的文章 | 从上次位置续读 / 最近阅读 |

**进度默认关闭。** 启用「记住阅读进度」后，滚动或翻页并停留片刻，插件会在设置中保存最近 60 篇笔记的路径和位置。续读时优先查找原来的段落或图片，再尝试章节和滚动比例。直接点击章节链接仍会跳到指定章节。可逐条移除记录或清空历史，关闭开关会暂停记录。详见[阅读进度与返回位置](docs/reading.md)。

## 用一篇示例走完标注、侧栏和导出

将[划线与备注示例](examples/划线与备注示例.md)复制到笔记库，找到「试着添加自己的标注」。也可以直接用自己的笔记。

### 选中文字，写想法

![从选中文字到保存想法](assets/annotate.gif)

1. 选中「真正需要回答的问题」，点「写想法」。给这句话加黄色高亮，写下自己的问题。
2. 点「保存想法」或按 `Cmd+Enter` / `Ctrl+Enter`。样式与脚注一起写入原文。只想划线时，直接点「划线」，用旁边的箭头换样式。
3. 点击已有标记即可改色、编辑想法或删除标记。删除标记会留下原文。切换笔记后，可用「墨读：恢复会话想法草稿」找回暂存的文字，重新选区后再保存。

[选区工具条](preview-toolbar.png) · [写想法](preview-selection-idea.png) · [标注菜单](preview-annotation-menu.png) · [完整标注面板](preview-annotations.png) · [实时预览](preview-live-preview.png)

### 在侧栏编辑标注，再导出摘录

![侧栏筛选与导出 Markdown 摘录](assets/review-export.gif)

执行「墨读：打开标注侧栏」，搜索摘录或想法，勾选「仅有想法」，再按颜色筛选。标注达到 12 条且分布在多个章节时，侧栏会按章节分组。

- **导出筛选结果** 只收录符合条件的条目。筛选时，从侧栏顶部「⋯」选择**导出全部**，可保留当前笔记的每一条标注，包括被筛选隐藏的条目。
- 新摘录与原笔记放在同一目录，带来源链接、章节和生成时间。文件重名时自动加编号。点侧栏「返回原笔记」继续阅读。
- 在插件设置打开「显示原生高亮」，已有的简单单行 `==文字==` 也能在侧栏检索、复制、定位和导出，保留原来的 Markdown 写法。

[阅读与侧栏](preview-workspace.png) · [按章节分组的侧栏](preview-sidebar.png) · [侧栏与导出说明](annotations/README.md#当前笔记侧栏与摘录导出)

## 跨笔记回顾

![跨笔记回顾，按来源汇集搜索和筛选结果](preview-review.png)

例如，读完几篇访谈后，想找出所有标成「待核实」的问题。可以先给一种颜色起这个别名，再按该颜色筛选。

1. 执行「墨读：跨笔记回顾」选择笔记或文件夹，或在文件树中多选后右键「回顾墨读标注」。
2. 搜索路径、摘录或想法，按颜色和「仅有想法」缩小范围。点击「定位原文」查看上下文。
3. 点「导出专题」将匹配条目存为新的 Markdown。单条摘录的「⋯」菜单还可复制原文链接、新建关联笔记或追加到已有笔记。写入前可以核对目标与内容。

摘录是生成时的快照。要调整每条摘录的格式，在「摘录模板」中保留 `{location}`、`{quote}`、`{thought}`，可加 `{index}` 和 `{label}`。详见[回顾和复用摘录](annotations/README.md#回顾和复用摘录)与[全部 25 个命令](annotations/README.md#完整命令与撤销)。

## 漫画书架、作品详情与连续阅读

![漫画书架上的封面、作品简介和章节入口](preview-comics.png)

只用主题就能打开手工编排的书架。将[书架](examples/漫画书架示例.md)、[作品详情](examples/漫画作品详情示例.md)、[连续阅读](examples/漫画连续阅读示例.md)、[双页对照](examples/漫画双页阅读示例.md)和整个 [comics 图片目录](examples/comics/)一起复制到笔记库同一目录，打开书架，即可从封面进入章节。

![右起双页，右侧为第一话《末班列车》，左侧为第二话《一盏灯》](preview-comic-spread.png)

上图启用了右起双页与整页适高。从右边的第 01 话《末班列车》开始，再读左边的第 02 话《一盏灯》。

**已有本地图片时**，启用插件，执行「墨读：从图片文件夹生成漫画章节」。每话放一个文件夹，图片按文件名自然排序，`2.jpg` 排在 `10.jpg` 前。选择分页连读、无缝条漫、双页左起或双页右起。封面可以单独成页，开启整页适高后可在阅读视图中看全未指定尺寸的页面。核对数量、首尾文件和输出路径再创建，原图保持不变。

**已有章节笔记时**，执行「墨读：从文件夹生成阅读目录」。按卷存放时可包含子文件夹。生成的目录使用普通 Markdown 链接。开启进度后，阅读视图会在匹配的书架或目录链接旁提供「续读」。

<details>
<summary>手工编排双页、条漫与章节导航</summary>

```markdown
---
cssclasses: [inkstone-comic-spread, inkstone-comic-rtl, inkstone-comic-fit]
---

> [!comic-spread] 第一组对页
> ![[漫画/001.jpg]]
>
> ![[漫画/002.jpg]]
```

对页区域达到 960px 时两图并排，窄分栏按原文顺序上下显示。移除 `inkstone-comic-rtl` 可切换为左起。连续排图用 `inkstone-comic`，无缝条漫再加 `inkstone-comic-strip`。用 `[!comic-nav]` 放置原生章节链接。

连续排图与无缝条漫样式在阅读视图中生效。书架、作品详情和双页布局也支持实时预览中已渲染的 Callout。

</details>

[作品详情与目录](preview-comic-detail.png) · [连续阅读与章节导航](preview-comic-reading.png) · [漫画编排指南](docs/library.md)

## 用 Codex / AI 安装

优先使用上面的[市场安装](#从-obsidian-市场安装推荐)。需要 AI 执行脚本安装时，将以下提示词复制给**能执行命令、访问本机文件**的 Codex 或 AI 编程助手，先替换笔记库绝对路径。在线聊天用户可直接使用市场安装，或按[手动安装教程](INSTALL.md#手动安装)操作。

<details>
<summary>展开完整安装提示词</summary>

```text
请将 Inkstone 墨读主题和配套标注插件安装或更新到我的 Obsidian 笔记库：
/替换为你的笔记库绝对路径
配置文件夹：.obsidian（如已自定义，请先替换为实际名称）

仓库：https://github.com/bufan1024/obsidian-inkstone

请直接执行：
1. 将上述仓库的 1.6.0 标签克隆到临时目录，读取 README.md 和 INSTALL.md。
2. 检查上述路径和指定的配置文件夹存在，只检查我指定的笔记库。
   如果路径缺失或配置文件夹不明确，请先向我确认，不要猜测或扫描其他笔记库。
3. 检查指定配置目录中的 themes/Inkstone/ 和 plugins/inkstone-annotations/。
   如果已安装其中任一组件，运行安装脚本时加 --update，保留我的主题、配色和行宽偏好。
   如果两者都未安装，使用首次安装命令。写入前请确保已关闭目标库。
4. 先运行 python3 scripts/install.py --vault "上述绝对路径" --dry-run，
   再以相同参数去掉 --dry-run 执行。已安装时两次都加 --update。
   自定义配置目录时两次都加 --config-dir "文件夹名"。Windows 可用 py -3 代替 python3。
5. 不要修改笔记正文、删除文件、覆盖插件 data.json 或改动其他插件设置。
   脚本会备份被替换的文件，不要绕过它直接覆盖已有配置。
6. 检查主题和插件运行文件，告诉我安装或更新结果及实际备份位置，并提醒我重启 Obsidian。
   首次安装还需我在「设置 → 第三方插件」关闭受限模式并手动启用
   「Inkstone Annotations」。不要将脚本完成说成插件已经启用。

如果缺少 Git 或 Python 3，请说明缺少什么，并改用 1.6.0 阅读合集的手动安装方式。
不要安装到没有指定的笔记库，也不要只给我操作步骤。
```

</details>

## 兼容与验证

标注时请选择同一源代码行内的普通文字，屏幕自动折行不影响使用。阅读视图可以选择简单链接、加粗或斜体旁的正文。跨格式时请切换到编辑视图重新选择。代码、公式、属性区和链接目标等位置受保护。

本页效果图和动图使用本版组件、样式和示例内容，在隔离的无头 Chromium 中模拟 Obsidian 界面渲染，未使用个人笔记。各项测试范围见[验证记录](VALIDATION.md)。移动端原生应用和实体墨水屏仍待实测。

<details>
<summary>开发与打包</summary>

运行已安装的组件无需 Node.js。开发使用 Node.js 22 或更新版本与 Python 3。

```sh
node annotations/build.mjs
node --test annotations/tests/*.test.cjs tests/native/*.test.cjs
python3 -m unittest discover -s scripts -p 'test_*.py'
python3 scripts/package.py
```

`dist/` 包含主题、插件和阅读合集三个 ZIP。插件在本仓库的 `annotations/` 中维护，独立发行流程见[发布说明](SUBMITTING.md)。

</details>

## 设计参考与许可

排版与留白参考 OpenDesign 的 [Paper](https://github.com/nexu-io/open-design/blob/main/design-systems/paper/DESIGN.md)、[Editorial](https://github.com/nexu-io/open-design/blob/main/design-systems/editorial/DESIGN.md)、[Minimal](https://github.com/nexu-io/open-design/blob/main/design-systems/minimal/DESIGN.md)，以留白分层、统一间距和随界面字号缩放的标注文字整理正文、菜单与侧栏。漫画书架沿用杂志目录的栅格、衬线作品名与克制的细线，保留 Inkstone 的设备字体与灰阶配色。结构参考 [Obsidian 官方主题文档](https://docs.obsidian.md/Themes/App+themes/Build+a+theme)。工具条文字动作参考[微信读书官方阅读页](https://weread.qq.com/web/reader/33332bf05cbba0333b1efb4)，按 Obsidian 功能适配。

[MIT License](LICENSE)。反馈问题请附 Obsidian、Inkstone 主题及标注插件的版本、系统、使用视图、最小笔记片段及其他 CSS 代码片段情况。
