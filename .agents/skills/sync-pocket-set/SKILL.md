---
name: sync-pocket-set
description: Prepare and publish one Pokémon TCG Pocket set from only its set ID in this cards-database fork, including PokeOS and RaenonX localized metadata/image sources, auditable provenance, R2 assets, API verification, and optional tcgp downstream synchronization. Use when adding a new Pocket set end to end or repairing an incomplete set release.
---

# Sync Pocket Set

在仓库根目录执行。输入只需要 set ID；先保护工作树和现有审计产物，再把来源、metadata、
locale、图片、R2、API 和下游作为同一条 fail-closed 流水线处理。

## 路由

开始前完整读取：

- [端到端门禁](references/end-to-end-playbook.md)：阶段顺序、pilot、来源、OCR、R2、API 与审计；
- [Day-0 发布与 T−24h 预检](references/day0-launch-playbook.md)：新包/Promo 首发极简点火契约、T−24h 只读预检、时间检查点与双仓发布闭环（用户要求 Day-0 首发或 T−24h 预检时读取）；
- [manifest](references/manifest.md)：事实字段、配置驱动 importer 和动态对象数；
- [数据契约](references/data-contract.md)：Card/Set/booster/image/rarity 语义。

若用户要求同步 `tcgp`，还必须读取 [下游契约](references/tcgp-downstream.md)。单一来源不能覆盖
全部字段或来源冲突时调用 `$merge-pocket-card-sources`；补多语言时调用
`$add-pocket-translations`；直接请求 PokeOS/RaenonX/官方网页遇 403 或 Cloudflare 时，若用户当次任务已明确预授权使用 `ego-browser`，可切换 `ego-browser` 抓取实时源并固定时间、URL 与响应体 SHA-256；卡图转录时遵循 `$paddleocr-text-recognition`（若遇沙箱限制、空输出、限流或某语种字典错误，且用户首条任务已明确预授权复用 OpenAI API key，可直接切换至已授权多模态图像模型转录 + 跨源交叉核验）。
修改触发描述或职责边界后，用 [路由用例](evals/trigger_cases.json) 回归近邻分流。

## 执行骨架

1. 检查 `AGENTS.md`、本仓库的 branch/status/diff；仅在下游纳入范围时检查下游仓库，记录既有 preflight/source registry 的
   SHA-256；未经授权不 commit、push、deploy 或覆盖 R2。
2. 用 `scripts/discover-pocket-set.mjs` 生成 manifest；固定官方 set facts、真实 release asset、
   完整 commit/HTTP metadata/body hash/license。先跑十张分层 pilot，再扩大到连续 `001..total`。
3. 用显式 `--set-config` 合并 canonical/localizations；新 set 禁止新增或改写 B4/B4a 常量和
   卡号特判，历史默认只能作为回归兼容。必须达到
   missing/unresolved/TODO/fallback 为 0，并生成 provenance、localization audit 与 final audit。
4. 动态生成图片对象和 image evidence；按 manifest 执行 prepare → collision preflight → upload
   → 验证。全量数千对象使用 **S3 API `GetObject` 逐对象读回全部字节流式计算真实 SHA-256**，核对字节数、SHA-256、`Content-Type`、WebP magic 与 `Cache-Control` 并保存不含凭据的台账（**绝不把 `ETag` 直接当作内容 hash**；绕过数千并发公网 `curl` 触发 Cloudflare Challenge，现有 `verify-r2.mjs` 仅用于少量代表卡和 booster 的公网抽检），再配合浏览器对每语种代表卡做公网 CDN 抽检。无本次 receipt 的既有 key 不覆盖；完全相同且证据齐全才复用。
5. 运行 set audit、仓库 validate/test/diff check，并本地验证全部名称 locale、完整规则 locale、
   代表卡与 search 精确总数。生产 API 404 是部署边界，不能被下游 fallback 掩盖。
6. 若包含 `tcgp`，原子同步目标语言 JSON（含已启用的 `ja/ko`）、逐卡 rarity、set/pack、`lib/config/pack-odds.ts`（`PACK_ODDS_PROFILE_IDS` 必填）、entity/filter、QR mapping digest
   和静态素材；若 `tcgp` 已存在同 slug 预告文章（如 `locales/post/<set-slug>/`），按 `tcgp` 侧 `$optimize-tcgp-post` 原地升级为发售日攻略（保留已发布 URL，不新造重复 slug）；运行 `scripts/check-set-species.mjs`、真实五卡抽包、全量测试/build、桌面/移动端视觉 smoke，并在部署上线后按 [下游契约](references/tcgp-downstream.md#4-强制断言) 与 [Day-0 发布与 T−24h 预检](references/day0-launch-playbook.md) 运行 `tcgp` 侧 `scripts/verify-set-release-production.mjs` 验收及分层推送 IndexNow（遵守 `429` 与 `UNKNOWN` 止损规则）。在 API CI/Docker 等待窗口可在 `tcgp` 隔离 worktree 预起草十语配置与文章升级稿，并避开每日 `deck-meta` 活跃合入窗口（先合新包，再跑当日 Meta）。竞技 Deck 快照仍由独立自动化维护。

## 完成门禁

只有 ID 连续、所有审计通过、R2 receipts/public verify 数量精确、API/下游 key 集一致、视觉素材
清晰且实际渲染正常时才声明完成。分别报告 name/full-rule/image locale、对象数、测试、未解决项、
两个仓库最终 status，以及 commit/push/deploy 是否执行。

涉及韩语时，读取 [韩语契约](../add-pocket-translations/references/korean.md)，新 set 同时声明 `nameLocales/ruleLocales` 的 `ko`，审计、原图和 R2 必须一起覆盖。API 支持韩语不代表下游已启用；不因新增韩语修改未授权的 tcgp。

已授权的 TCGP 韩语同步另按[下游韩语契约](references/tcgp-downstream.md#5-韩语下游契约)检查：韩语卡表、自然文案、原生卡图和真实抽包同时覆盖，保留占位符并禁止英语回退；`tcgp` Post 已按构建期真实 MDX 生成 `data/posts/publication.json` 发布清单（支持原生 `ja`/`ko` 高意图攻略，未译旧文仍返回真实 404 且不生成 `hreflang`），不能凭空批量回译历史文章。`data/pokemon-decks/` 物种页数量按目标仓库实际目录动态读取，完整韩语 species guides 独立存在，但新 set 同步不授权擅自改写既有 guides 或每日 Meta。

涉及日语时，读取 [日语契约](../add-pocket-translations/references/japanese.md)。图片按现有其他语言规格生成，不新增未经用户要求的分辨率门槛。
