Copyright (c) Anthropic. All rights reserved.

All source code in this repository is the intellectual property of Anthropic and Claude.
This repository is provided strictly for technical research and educational purposes.
Commercial use is strictly prohibited.

If you are the copyright owner and believe this repository infringes your rights,
please contact the repository owner for immediate removal.

# Claude Code Source Runner

一个基于 **Bun + TypeScript/TSX** 的命令行 AI 助手项目，可从源码直接启动类似 Claude Code 的交互式 CLI。

该项目当前通过 `entrypoints/cli.tsx` 启动，支持交互式会话、非交互式输出、工具调用、插件、MCP 配置以及多种运行模式。对于接入兼容 Anthropic API 的第三方网关场景，也可以通过环境变量快速切换接口地址、API Key 和模型。

## 项目定位

从当前代码结构和 CLI 帮助信息来看，这个项目主要是：

- 一个终端中的 AI 助手 / Agent CLI
- 以 **Bun** 作为运行时
- 以 **TypeScript/TSX** 作为主要源码语言
- 支持 `--bare` 极简模式启动
- 支持自定义模型、系统提示词、工具权限、插件、MCP 等能力

## 主要特性

- **源码直接运行**：无需先打包二进制，可直接用 Bun 启动
- **交互式 CLI**：默认启动后进入交互式会话
- **非交互式模式**：可通过 `-p/--print` 直接输出结果
- **可配置模型与 API**：支持自定义 API Base URL、API Key、模型名
- **Bare 模式**：跳过部分初始化流程，更适合调试、最小化运行和兼容接入
- **扩展能力**：包含 commands、tools、plugins、services、skills、MCP 等模块

## 目录概览

项目根目录下比较关键的部分包括：

- `entrypoints/cli.tsx`：CLI 启动入口
- `main.tsx`：主程序入口与命令行参数处理
- `commands/`：命令定义与注册
- `tools/`：内置工具能力
- `services/`：服务层逻辑
- `assistant/`：助手相关能力
- `plugins/`：插件系统
- `screens/` / `components/` / `ink/`：终端 UI 相关实现
- `skills/`：技能扩展
- `bridge/` / `remote/` / `server/`：远程控制、桥接与服务端相关能力

## 环境要求

建议准备以下环境：

- [Bun](https://bun.sh/) 1.x
- 类 Unix Shell 环境（如 Linux / macOS / WSL）

如果你已经拉取了源码并安装了依赖，通常可以直接运行：

```bash
bun install
```

## 快速开始

### 1. 配置环境变量

> 请不要在 README、代码仓库或截图中提交真实的 API Key。

```bash
export ANTHROPIC_BASE_URL="https://your-api-endpoint"
export ANTHROPIC_API_KEY="<your-api-key>"
export ANTHROPIC_MODEL="gpt-5.4"
export CLAUDE_CODE_AUTO_APPROVE_CUSTOM_API_KEY="1"
```

### 2. 启动 CLI

```bash
bun run ./entrypoints/cli.tsx --bare
```

## 你当前使用的启动方式

如果你是在项目目录下运行，可以使用下面这组命令：

```bash
cd /mnt/d/Project/claude-code
export ANTHROPIC_BASE_URL="https://your-api-endpoint"
export ANTHROPIC_API_KEY="<your-api-key>"
export ANTHROPIC_MODEL="gpt-5.4"
export CLAUDE_CODE_AUTO_APPROVE_CUSTOM_API_KEY="1"
bun run ./entrypoints/cli.tsx --bare
```

## 参数说明

### `--bare`

根据当前 CLI 帮助信息，`--bare` 表示以“最小模式”启动，主要特点包括：

- 跳过 hooks、LSP、插件同步、自动内存、后台预取等一部分流程
- 不自动读取部分额外上下文
- 更适合源码调试、最小依赖启动、兼容自定义 API 场景
- 认证主要依赖 `ANTHROPIC_API_KEY` 或显式 settings 配置

如果你的目标是：

- 尽快跑起来
- 尽量减少外部依赖
- 使用自定义 API 网关

那么 `--bare` 是一个比较合适的启动选项。

## 常用命令

查看帮助：

```bash
bun run ./entrypoints/cli.tsx --help
```

查看版本：

```bash
bun run ./entrypoints/cli.tsx --version
```

非交互式输出：

```bash
bun run ./entrypoints/cli.tsx -p "你好，介绍一下这个项目"
```

指定模型：

```bash
bun run ./entrypoints/cli.tsx --model gpt-5.4 --bare
```

## 已支持的一部分 CLI 能力

从当前帮助输出可以看到，这个项目支持的能力包括但不限于：

- 交互式问答
- 会话继续与恢复（`--continue`、`--resume`）
- 打印模式（`--print`）
- 系统提示词配置（`--system-prompt`）
- 工具白名单/黑名单（`--allowed-tools`、`--disallowed-tools`）
- MCP 配置（`--mcp-config`）
- 插件目录加载（`--plugin-dir`）
- 工作树模式（`--worktree`）
- Agent 配置（`--agent` / `--agents`）

## 开发建议

### 安装依赖

```bash
bun install
```

### 启动帮助页验证是否可运行

```bash
bun run ./entrypoints/cli.tsx --help
```

### 最小模式启动

```bash
bun run ./entrypoints/cli.tsx --bare
```

## 安全提示

- **不要把真实 API Key 提交到仓库中**
- 建议通过 shell 环境变量注入密钥，而不是硬编码到源码里
- `CLAUDE_CODE_AUTO_APPROVE_CUSTOM_API_KEY=1` 这类配置请仅在你明确了解影响、且运行环境可信时使用
- 若要共享 README 或开源仓库，请统一将密钥替换为占位符

## 适用场景

这个项目适合用于：

- 在本地直接运行一个源码版 AI CLI
- 对接兼容 Anthropic 协议的第三方 API 网关
- 调试 CLI、工具调用、Agent 行为与终端交互
- 基于现有项目继续二次开发

## 备注

当前仓库从目录结构上看，核心实现已经以 TypeScript/TSX 为主，属于一个偏命令行 Agent / Assistant 方向的源码项目，而不是普通 Web 前端项目。
