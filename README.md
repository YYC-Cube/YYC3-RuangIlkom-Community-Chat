# RuangIlkom — YYC3-RuangIlkom-Community-Chat

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-RuangIlkom-Community-Chat/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-RuangIlkom-Community-Chat/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-50%25-yellow)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

RuangIlkom 是一个印尼语（Bahasa Indonesia）大学计算机系社区聊天室 UI 原型：类 Discord 三栏布局——服务器/空间列表（Ilkom 25、Tim Proyek、Komunitas Game）、频道侧栏（umum/pengumuman/tugas-kuliah/mabar）、消息主区，含回复、置顶、表情反应、投票、文件附件、任务板、语音房间与成员列表。全部数据为硬编码演示种子，纯前端无后端。React 19 + Vite 8 + Tailwind CSS 4。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **三栏社区布局**（`src/App.tsx`）：空间（含未读角标）→ 频道（带主题描述）→ 消息区，移动端可折叠侧栏，`lang="id"` 全印尼语界面。
- **富消息模型**：回复引用、编辑标记、置顶（pin）、附件（图片/文件）、表情反应（可切换撤销）、角色徽章与时间戳。
- **投票卡**（PollCard）：三选项单选投票、百分比进度条、可改票/取消，实时票数总计。
- **任务板**（TaskBoard）：添加/勾选任务、Semua/Selesai/Belum 过滤、进度条统计。
- **语音房间**：Ruang Diskusi / Santai Bareng 两房间成员展示与加入弹窗（纯 UI）。
- **程序化 SVG 头像**：11 位成员（Nadia、Dimas、Rayhan……）按发色/肤色/服饰参数生成像素头像，在线状态色点。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx 聊天状态"]
    B --> C["频道消息流（种子数据）"]
    B --> D["PollCard / TaskBoard"]
    B --> E["成员列表 + 语音房间"]
    B --> F["程序化 SVG Avatar"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`），标题 RuangIlkom — Ruang Komunitas，`lang="id"` |
| `src/main.tsx` | React 19 StrictMode 入口 |
| `src/App.tsx` | 空间/频道/消息数据模型、聊天交互（发送/回复/置顶/反应/投票/任务）、全部 UI 组件 |
| `src/index.css` | Tailwind CSS 4 样式与紫色主题 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 种子数据 UI 演示：无账号、无后端、无真实消息传递、无网络请求。
- 所有成员、消息、投票与任务均为硬编码虚构内容，不涉及真实个人数据。
- 状态仅存内存，无任何持久化，刷新即重置。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-ruangilkom-community-chat/README.md) · [架构说明](./docs/yyc3-ruangilkom-community-chat/yyc3-ruangilkom-community-chat-架构说明.md) · [快速开始与构建测试](./docs/yyc3-ruangilkom-community-chat/yyc3-ruangilkom-community-chat-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-ruangilkom-community-chat/yyc3-ruangilkom-community-chat-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [English](#english) | English README |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

RuangIlkom is an Indonesian (Bahasa Indonesia) university computer-science community chat UI prototype: a Discord-like three-pane layout — servers/spaces (Ilkom 25, Tim Proyek, Komunitas Game), channel sidebar (umum/pengumuman/tugas-kuliah/mabar), and a message area with replies, pins, reactions, polls, file attachments, a task board, voice rooms, and a member roster. All data is hardcoded demo seed — pure front-end, no backend. React 19 + Vite 8 + Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Three-pane community layout** (`src/App.tsx`): spaces (with unread badges) → channels (with topic descriptions) → message area; collapsible sidebar on mobile; a `lang="id"` fully Indonesian UI.
- **Rich message model**: reply quotes, edited flags, pins, attachments (image/file), emoji reactions (toggleable), role badges and timestamps.
- **Poll card** (PollCard): three-option single-choice polls with percentage bars, vote switching/cancellation, and a live vote total.
- **Task board** (TaskBoard): add/check tasks, Semua/Selesai/Belum filters, and a progress summary.
- **Voice rooms**: Ruang Diskusi / Santai Bareng member listings with a join modal (UI only).
- **Procedural SVG avatars**: 11 members (Nadia, Dimas, Rayhan, …) rendered from hair/skin/outfit parameters with status dots.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html #root → src/main.tsx"] --> B["src/App.tsx chat state"]
    B --> C["channel message feed (seeded)"]
    B --> D["PollCard / TaskBoard"]
    B --> E["member roster + voice rooms"]
    B --> F["procedural SVG avatars"]
```

### Security / Privacy

- A seeded UI demo: no accounts, no backend, no real messaging, no network requests.
- All members, messages, polls and tasks are hardcoded fictional content — no real personal data.
- State lives in memory only; nothing is persisted and everything resets on reload.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
