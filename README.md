# Copy with Absolute Path and Lines (VSCode)

VSCode 版的 [Clion-Copy-With-Path-Line](https://github.com/znzryb/Clion-Copy-With-Path-Line)。复制选中代码的「绝对路径 + 行号区间」到剪贴板，方便贴给 Claude / ChatGPT 时让 AI 一眼知道这段代码来自哪个文件的哪几行。

## 使用

1. 在编辑器里**选中一段代码**（没有选中时菜单项不会出现）
2. **右键** → 菜单里找到 **"Copy with Absolute Path and Lines"**
3. 点一下，剪贴板里就是：

```
@/Users/you/project/src/main.cpp#L42-50
```

- 选一行 → `@/Users/you/project/src/main.cpp#L42`
- 选多行 → `@/Users/you/project/src/main.cpp#L42-50`

## 快捷键

默认 **`⌃⌥⌘C`**（control + option + command + C），仅在 editor focus 时生效（`editorTextFocus`），不抢全局/终端/侧边栏的输入。

要改键：`Cmd+K Cmd+S` 打开 Keyboard Shortcuts，搜 **"Copy with Absolute Path and Lines"**，右键 → `Change Keybinding`。

## 从源码构建

```bash
npm install
npm run compile
# 打 vsix
npx @vscode/vsce package
```

产物：`vsc-copy-with-lineno-<version>.vsix`，VSCode 里 `Extensions` 面板右上角 `···` → `Install from VSIX…` 安装。
