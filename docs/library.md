# 墨读阅读与编排

## 按笔记选择阅读样式

只需启用 Inkstone 浅色主题。在笔记属性 `cssclasses` 中添加需要的类名，再切换到阅读视图。删除对应类名即可恢复。

| 类名 | 用途 |
| --- | --- |
| `inkstone-focus` | 隐藏笔记属性。正文已有一级标题时也隐藏文件标题。编辑视图保留原有控件。 |
| `inkstone-wide-images` | 开启可读行宽后，让单独成段的图片使用更宽的区域，正文行宽不变。 |
| `inkstone-wide-tables` | 开启可读行宽后，让顶层宽表格使用更多横向空间，超宽内容仍可在表格内滚动。 |

宽图和宽表的扩展宽度默认上限为 `64rem`，通过 CSS 变量 `--inkstone-wide-width` 调整。嵌套引用、列表和 Callout 中的内容保留自己的排版。

## 漫画整页阅读

把 `inkstone-comic-fit` 与 `inkstone-comic` 或 `inkstone-comic-spread` 组合使用。阅读视图会按当前窗格的可用高度等比缩小未指定尺寸的图片。明确指定宽度或高度的图片、无缝条漫和打印页面保留原有设置。

## 漫画从右向左读

在双页笔记中同时使用 `inkstone-comic-spread` 和 `inkstone-comic-rtl`。每组两张图，第一张排在右侧。宽度低于 960px 的分栏按原文顺序上下排列。封面和奇数尾页可以各占一个独立的 `[!comic-spread]` 组。
