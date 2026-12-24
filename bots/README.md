# Orca Bot 模板（个人博客 my-blog）

四个角色的 `SOUL.md` / `MEMORY.md` 模板，配合 Orca Bot 使用。

| 角色 | 模板目录 | 建议 Bot 名 | 建议 Agent | 建议模型 | Effort |
|---|---|---|---|---|---|
| 管理者（项目经理） | `pm/` | `pm` | OpenCode | `opencode-go/deepseek-v4.1-flash-fast` | default |
| 方案规划（架构/策划） | `architect/` | `architect`（Orca 中可叫“策划者”） | OpenCode | `opencode-go/deepseek-v4.1-flash` | high / max |
| 美术策划（视觉/体验） | `designer/` | `designer` | OpenCode | `opencode-go/gpt-6-luna`（备选 `claude-haiku-5-5`、`qwen4-max`、`glm-5.4` 或省钱的 `deepseek-v4.1-flash`） | default |
| 执行者（开发/实现） | `builder/` | `builder` | OpenCode 或 CodeBuddy | `opencode-go/deepseek-v4.1-flash-fast` 或 CodeBuddy `hy4.1-flash` | default |

## 怎么用

1. 在 Orca 里新建对应 Bot（文件夹、Agent、模型按上表配置）。
2. 把对应目录里的 `SOUL.md` 内容贴到 Bot 的 `SOUL.md`，`MEMORY.md` 贴到 Bot 的 `MEMORY.md`。
   - Orca Bot 文件位置：Orca 数据目录下的 Bot 主文件夹（`<Orca 数据目录>/bots/<Bot 文件夹>/`，具体位置以 Orca 界面显示为准）
   - 也可以直接编辑 Orca 里 Bot 的 `SOUL.md` / `MEMORY.md` 文件。
3. `MEMORY.md` 按“一行一条事实”维护：日期开头，长内容放到 `memory/<topic>.md`。
4. 产出文档约定：
   - 方案规划：`docs/plan.md`
   - 美术策划：`docs/design.md`
   - 执行者：代码分支 + 构建/测试结果

## 协作流程

```
主人 → pm（管理者）
          ├─ architect（方案规划）→ docs/plan.md
          ├─ designer（美术策划）→ docs/design.md → 实现后验收截图
          └─ builder（执行者）→ worktree 实现 → 构建/测试 → 提交分支
                └─ pm + designer 验收 → 主人确认 → 合并/部署
```

## 原则

- 合并、部署、域名、DNS、服务器变更必须由主人确认。
- 各 Bot 的 `MEMORY.md` 不存密钥、密码、token 或隐私信息。
- 先用基础版流程跑通，再考虑自动化和更多 Bot。
