# src/parked — 暂停模块的待恢复源文件

这里存放**不参与构建、不被任何页面引用**的待恢复资产，仅作留档，等待后续需要时再恢复。

## posts/（文章模块路由，v1.5 T2.11）

- `posts/index.astro`：原 `src/pages/posts/index.astro`（文章列表页）。
- `posts/[id].astro`：原 `src/pages/posts/[id].astro`（文章详情页）。

2026-12-25 按主人指示「暂时关闭文章界面」，文章模块暂停：`/posts/`、`/posts/<slug>/` 不再生成，线上由 Nginx 返回自定义 404。为保留实现，原路由源文件从 `src/pages/posts/` 移出到此目录（文件内容与 v1.4 提交 `89cdd1d` 一致）。

文章模块的其它源文件仍在原位保留且未删除：

- `src/content/posts/hello-world.md`（文章内容）
- `src/content.config.ts`（posts 集合 / schema）
- `src/lib/posts.ts`（文章数据读取、链接与摘要工具）
- `src/lib/format.ts`（日期格式化）
- `src/components/PostCard.astro`（文章卡片）

### 恢复步骤

完整步骤见 `docs/plan.md` §13。概要：

1. 将本目录的 `posts/*.astro` 移回 `src/pages/posts/`（保持文件名不变）。
2. 在 `src/config/site.ts` 的 `nav` 中恢复「文章 /posts/」入口，并按需恢复 `homeLatestCount`。
3. 按 `docs/design.md` 恢复首页「最近写作」区块与 `SiteHeader` 的 `/posts/` 当前项归属逻辑。
4. 若需 RSS / 标签 / 归档，再按 plan 恢复对应路由与链接。
5. 运行 `pnpm check`、`pnpm build`，确认 `dist/` 重新生成 `posts/` 并对站内链接做扫描。
