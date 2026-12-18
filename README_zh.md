# dsh-explorer

[![Listed on dsh-plugin.org](https://dsh-plugin.org/badges/listed.svg)](https://dsh-plugin.org/plugins/wwwroot/dsh-explorer)
[![npm version](https://img.shields.io/npm/v/dsh-explorer.svg)](https://www.npmjs.com/package/dsh-explorer)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

<p align="center">
  <a href="./README.md">English</a> · <a href="./README_zh.md"><b>简体中文</b></a>
</p>

专为 DeepSeek Harness (DSH) 深度定制的原生工作区文件资源管理器插件。无缝打通本地工作区文件浏览与 AI 辅助对话工作流，提供精准光标拖拽引用、平滑折叠动画、Git 状态提示与多标签页联动。

<p align="center">
  <img src="./assets/preview.png" alt="dsh-explorer 预览" width="850" />
</p>

---

## 核心特性

### 1. 对话与聊天无缝集成
* **精准拖拽插入**：将文件或文件夹拖拽至 DSH 聊天输入框的任意精确光标位置，不会覆盖已有文本，保留当前文字排版。
* **智能引用标签**：拖拽或插入的文件显示为 `@path/to/file` 标签，目录自动附带尾部斜杠 `@path/to/folder/`。
* **快捷代码片段嵌入**：按住 **Alt** 或 **Shift** 拖拽文件时，可直接将其完整源码作为高亮 Markdown 代码块嵌入到提示词中。
* **一键引用**：点击任意行的 `@` 悬浮按钮，或在右键菜单中选择 *插入引用到聊天*，即可在当前光标处插入相对路径。

### 2. 标签页联动与工作区查看
* **双击打开文件**：双击任意文件即可在 DSH 编辑器的新标签页中打开（无缝兼容 `betterSidebar`、`sidebarRight` 或原生标签页）。
* **右键菜单“在新标签页打开”**：右键任意文件直接调出菜单打开。
* **实时极速检索**：顶部搜索栏支持工作区文件名与路径实时模糊搜索，自适应展开所有包含匹配项的父级目录。

### 3. 平滑折叠动画 (Motion Collapse)
* **流畅 Grid 动画**：展开与折叠文件夹时具备流畅的 CSS 网格手风琴展开动效。
* **同步旋转箭头**：折叠箭头动画与目录展开/关闭状态精准同步。
* **可自由切换**：可在偏好设置中随时关闭动效，切换至毫秒级无动画瞬时展开模式。

### 4. Git 状态指示器
* **多仓库与 Monorepo 兼容**：自动识别工作区根目录及嵌套工具/子项目的 Git 仓库状态。
* **父级目录状态冒泡**：子文件发生修改（`M`）、未跟踪（`U`）或删除（`D`）时，父级各层目录均会自动冒泡显示状态角标，无需层层展开即可全局感知代码变动。
* **精致胶囊角标**：右对齐的半透明色彩角标（暖琥珀 `M`、柔和绿 `U`、珊瑚红 `D`）。
* **随时隐藏**：可在设置中一键关闭所有 Git 颜色与角标。

### 5. 紧凑目录折叠 (Compact Folders)
* **单子目录链式合并**：单分支多层嵌套目录（如 `src/client/ui`）自动折叠为单行显示，精简视图层级。
* **即时切换**：在设置面板中可随时开启或关闭紧凑模式，视图瞬间无缝重绘。

### 6. 显示缩放与行高密度调节
* **三档行高预设**：提供 **紧凑**（20px）、**标准**（24px）与 **宽松**（28px）三种行高密度。
* **无级平滑缩放滑块**：支持 **75%** 至 **135%** 整体缩放比例，自动按比例重算行高、字体大小、图标尺寸与缩进对齐线。
* **配置持久化保存**：所有个性化选项均保存在本地存储中，重载后自动恢复。

### 7. 语言图标与层次结构
* **类型色彩图标**：针对 TypeScript、JavaScript、Python、Rust、Go、C/C++、HTML、CSS、JSON、Markdown、YAML、Docker、Git 及 Shell 脚本等内置精致色彩图标。
* **层级缩进辅助线**：清晰标示深层嵌套的缩进对齐参考线。
* **隐藏文件显隐开关**：支持一键切换点文件（`.` 开头）及系统隐藏配置文件的显示状态。

### 8. 完整文件管理操作
* **快捷悬浮操作**：单行悬浮即可触发：引用（@）、复制相对路径、重命名（F2）、删除。
* **键盘操作支持**：全键盘导航（方向键上下移动焦点、左右折叠/展开、Enter 展开或引用、F2 重命名）。
* **实时文件系统监听**：通过 SSE 推送真实的文件树变更（WebSocket 作为回退通道），并按时间窗口合并事件，空闲工作区不会重复重绘。
* **无闪烁刷新**：目录列表按内容比对合并，内容未变化的目录保持原有对象，避免整棵树无意义地重新渲染。
* **右键操作菜单**：在文件或文件夹上右键，可新建标签页打开、插入引用、插入代码片段、在文件资源管理器中显示，以及新建 / 重命名 / 删除。
* **在文件资源管理器中显示**：调用系统文件管理器并选中目标项（Windows 资源管理器 `/select`、macOS Finder `-R`、Linux `xdg-open`）。

### 9. 多语言支持
* **英文 / 简体中文**：所有标签、徽标、弹窗与提示均跟随 DeepSeek Harness 应用语言，并通过客户端语言服务实时切换。
* **空白区域右键菜单**：在文件列表空白区域点击右键，可快速新建文件、新建文件夹、展开/折叠全部、切换搜索与偏好设置。

---

## 安装方法

需要 DeepSeek Harness `0.3.0-rc.4` 或更高的 `0.3.x` 版本。

### 通过 DSH 插件 CLI (NPM)
```sh
dsh plugin --profile web add dsh-explorer
```
*(桌面版 Harness 请使用 `--profile desktop`)*

### 通过源码仓库 (GitHub)
```sh
dsh plugin --profile web add github:wwwroot/dsh-explorer
```

### 通过 cordis.patch.yml 配置
在配置文件的对应 profile 中加入 `dsh-explorer`：

```yaml
- insert:
    - id: dsh-explorer
      name: 'dsh-explorer'
```

---

## 本地开发与构建

构建独立客户端 bundle 与宿主 ESM 服务：

```sh
# 安装依赖
npm install

# 构建宿主 ESM (lib/index.js) 与客户端 bundle (lib/client.js)
npm run build

# TypeScript 类型校验
npm run typecheck
```

---

## 架构说明

* **宿主服务 (`src/index.ts`, `src/fs-tree.ts`, `src/git-status.ts`)**：运行在 DSH Cordis 容器中的 Node.js ESM 服务，提供安全的工作区目录遍历、WebSocket 文件变动监听以及并行 Git 状态汇总。
* **客户端交互 (`src/client/index.tsx`, `src/client/ExplorerView.tsx`)**：挂载在 DSH 右侧边栏槽位 (`sidebar.right.panel`) 的 React UI，管理响应式目录树、拖拽光标追踪及用户偏好设置。
* **独立分发机制**：通过 `esbuild` 打包编译输出到 `lib/`，CSS 模块自动内联，运行时无需外部客户端依赖。

---

## 开源协议

MIT
