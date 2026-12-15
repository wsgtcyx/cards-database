---
name: sync-pocket-set
description: 按一个 Set ID 添加、预检或修复 Pokémon TCG Pocket 扩充包及 Promo Pack。支持“添加 C2”“预检 C2”“修复 C2”。默认协调 cards-database 和 tcgp 双仓发布，含多语言卡图、R2、API、同址预告升级与 IndexNow。仅翻译或裁决单个来源冲突时使用对应专项技能。
---

# Sync Pocket Set

在 `cards-database` 启动。用户只需给一个 Set ID。下表中的 C2 是示例，支持后缀和 Promo ID。多个候选无法唯一定位时只问缺失的身份信息。

| 口令 | 默认行为 |
| --- | --- |
| `$sync-pocket-set 添加 C2` | 只读识别集合，规划上游与 `tcgp` 双仓发布。未开放或 T0 未核实时仅预检。已部分发布转增量修复，全部验收通过则报告无需变更。 |
| `$sync-pocket-set 预检 C2` | 无论是否开放，只读报告准备情况。禁止修改仓库、安装依赖、付费、上传、发 PR、改调度或提交 IndexNow。 |
| `$sync-pocket-set 修复 C2` | 对照现有清单、发布回执和线上版本，仅修复证实的缺口。未发现该集合或无法确认原发布时先报告，不能直接新增整包。 |

显式范围优先。“仅上游”排除 `tcgp`、文章及其 IndexNow。“只检查”“不要修改”优先于发布和修复。禁止上传、禁止付费等限制分别生效。预告文章不代表卡表已发布。

**口令指定目标，授权决定可执行的动作。** 先查公开资料和本地非敏感状态，按[单次授权流程](references/day0-launch-playbook.md#1-单次授权)一次列出实际缺少的权限。首次消息或本次任务后续明确答复均有效。获准后从断点继续，不重复索取已有授权。仅预检时不索要发布授权。

## 路由

开始前完整读取：

- [端到端门禁](references/end-to-end-playbook.md)：阶段顺序、pilot、来源、OCR、R2、API 与审计；
- [Day-0 发布与 T−24h 预检](references/day0-launch-playbook.md)：三种模式共用的发现、授权、环境准备及双仓发布顺序；
- [manifest](references/manifest.md)：事实字段、配置驱动 importer 和动态对象数；
- [数据契约](references/data-contract.md)：Card/Set/booster/image/rarity 语义。

范围含 `tcgp` 时还必须读取 [下游契约](references/tcgp-downstream.md) 和下游 `doc/agent-guides/new-set-day0-launch-sop.md`。单一来源不能覆盖
全部字段或来源冲突时调用 `$merge-pocket-card-sources`；补多语言时调用
`$add-pocket-translations`；实时浏览器和卡图转录分别按 `$ego-browser`、`$paddleocr-text-recognition` 与本次授权执行。收到同一任务的后续授权后，将已授权的项目和限制传给专项技能，不传密钥。
修改触发描述或职责边界后，用 [路由用例](evals/trigger_cases.json) 回归近邻分流。

## 执行骨架

1. 检查 `AGENTS.md`、本仓库的 branch/status/diff；仅在下游纳入范围时检查下游仓库，记录既有 preflight/source registry 的
   SHA-256；未经授权不 commit、push、deploy 或覆盖 R2。
2. 只读模式按[预检清单](references/day0-launch-playbook.md#3-t24h-战前只读预检模式可选)核查并返回。进入发布或修复后，用 `scripts/discover-pocket-set.mjs --set-id <ID> --source-root <已核实的素材仓> --output <本次独立清单路径>` 生成 manifest；固定官方 set facts、真实 release asset、
   完整 commit/HTTP metadata/body hash/license。先跑十张分层 pilot，再扩大到连续 `001..total`。
3. 用显式 `--set-config` 合并 canonical/localizations；新 set 禁止新增或改写 B4/B4a 常量和
   卡号特判，历史默认只能作为回归兼容。必须达到
   missing/unresolved/TODO/fallback 为 0，并生成 provenance、localization audit 与 final audit。
4. 动态生成图片对象和 image evidence；按 manifest 执行 prepare → collision preflight → upload
   → 验证。按[图片语言与 R2](references/end-to-end-playbook.md#3-图片语言与-r2)逐对象读回全部字节与元数据。只上传新增对象，禁止覆盖，完全相同且证据齐全才复用。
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
