# Bot Skills 安装清单

安装位置：各 Bot 主目录下的 `skills/<skill名>/SKILL.md`（Bot 主目录位于 Orca 数据目录下，具体位置以 Orca 界面显示为准）
（Bot 目录下的 `.claude/skills` 和 `.agents/skills` 已指向 `skills`，Agent 会自动发现）

## 各 Bot 已安装

| Bot | 角色 | 已安装 Skill | 用途 |
|---|---|---|---|
| `pm`（bot） | 管理者 | `orca-cli`、`orchestration`、`brainstorming`、`writing-plans`、`verification-before-completion`、`dispatching-parallel-agents` | Orca 工作区/浏览器操作与 worker 编排；需求澄清；计划；验收；并行分发任务 |
| `策划者`（bot-2） | 方案规划 | `orca-cli`、`brainstorming`、`writing-plans`、`doc-coauthoring` | 需求澄清、输出实施计划、协作文档（PRD / docs/plan.md） |
| `美术策划`（bot-4） | 美术策划 | `orca-cli`、`frontend-design`、`theme-factory`、`better-design` | 非模板化的视觉方向、主题/配色/字体、DESIGN.md 与设计 token、可访问性、界面验收 |
| `执行者`（bot-3） | 执行者 | `orca-cli`、`test-driven-development`、`systematic-debugging`、`verification-before-completion`、`executing-plans`、`requesting-code-review`、`receiving-code-review`、`frontend-design` | 按计划实现、TDD、系统化排错、完成前验证、请求/处理代码评审、前端 UI 实现 |

## Skill 来源

| 来源 | 仓库 | 说明 |
|---|---|---|
| Anthropic 官方 Agent Skills | https://github.com/anthropics/skills | `frontend-design`、`theme-factory`、`doc-coauthoring`、`brand-guidelines`、`webapp-testing` 等 |
| Superpowers | https://github.com/obra/superpowers | 软件开发方法论技能集（MIT）：brainstorming、writing-plans、TDD、systematic-debugging、code review 等 |
| Better Design | https://github.com/Moddingflow/better-design | UI/UX 与前端设计技能（MIT）：art direction、DESIGN.md、design tokens、motion、accessibility、界面验证 |
| Orca 内置 | 本机 Orca 安装包 | `orca-cli`、`orchestration`（通过 `orca skills get <name>` 安装） |

## 可选增强（暂未安装）

- `nextlevelbuilder/ui-ux-pro-max-skill`（MIT，⭐16.8 万+）：更重的设计智能库，包含 `ui-ux-pro-max`、`design-system`、`ui-styling` 等 skill；需要更多上下文和脚本依赖，适合以后需要时再加。
- `anthropics/skills` 的 `webapp-testing`：基于 Python Playwright 的本地 Web 测试；目前美术策划/执行者可用 `orca-cli` 的 Orca 嵌入式浏览器截图/验收，若需要 Playwright 自动化测试可再安装。

## 重新安装/更新

技能文件已复制到各 Bot 的 `skills` 目录，更改后对 Bot 新的会话生效；如需更新，重新从对应 GitHub 仓库拉取并覆盖即可。
