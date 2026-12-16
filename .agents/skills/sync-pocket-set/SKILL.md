---
name: sync-pocket-set
description: 只给 Set ID 即可添加、预检或修复 Pokémon TCG Pocket 扩充包和 Promo Pack。先给整体计划并一次征求授权，再协调多源核验、原生卡图、R2、API、tcgp 数据与攻略、双仓发布、玩家回测和 IndexNow。仅翻译或裁决单个来源冲突时使用对应专项技能。
---

# Sync Pocket Set

在 `cards-database` 发起。`$sync-pocket-set 添加 C3` 即表示规划 `cards-database` 和 `tcgp` 的完整交付。只需一个可唯一识别的集合，名称、别名、子包、时间、路径和来源自行查证。确认有多个候选且无法消歧才追问身份。

## 先给计划

先读[发现、计划与单次授权](references/day0-launch-playbook.md)。先查公开来源和本地非敏感状态，首份实质答复给完整计划、工作量、风险、验收和本次待授权事项。等待明确答复后才执行未授权操作。把同一任务中已批准的项目、限制和总预算传给各专项技能及子任务，不传密钥，不逐阶段重问。

| 口令 | 路径 |
| --- | --- |
| 添加 `<ID>` | 识别未开放、新增、部分完成或已上线。提前准备可独立完成的工作，开放后复核。对已发布部分只补实证缺口，已全部验收则无操作。 |
| 预检 `<ID>`、只检查 | 只读报告现状、差距、预计工作量和下一次检查条件。无写入、安装、付费、调度或发布授权请求。 |
| 修复 `<ID>` | 对照发布证据与当前线上版本限定修复范围。找不到原集合时报告，不自动发新包。 |

显式限制优先。仅上游时跳过全部 `tcgp`、文章和 IndexNow。只在本地核对时仅读现有文件，不联网、查凭据、写入、启动服务或浏览器。本地开发与联调获准后才准备隔离预览，清楚标明未执行的生产步骤。

## 获准后自主推进

1. 主任务管理版本、授权、证据和合入顺序。按工作量用 T3 并行调查官方事实、数据、图片、概率和下游现状。按文件分配唯一写入者，统一卡号、术语、来源和图库顺序。委派独立复核关键裁决与反例，主任务核实并整合。
2. 依[上游门禁](references/end-to-end-playbook.md)、[数据契约](references/data-contract.md)和[审定导入](references/manifest.md)处理 metadata、原生图与包装。调用 `$merge-pocket-card-sources`、`$add-pocket-translations` 做逐字段裁决和审计。图片只新增，核对 R2 源站及 CDN 全量字节。
3. 按[下游交付](references/tcgp-downstream.md)并行准备网站。调用 `tcgp` 的 `$add-set-pack-metadata`、`$optimize-tcgp-post`。正式扩充包必须有十语发售攻略，已有预告沿用原 URL 和首次发布日期。通过 `$ego-browser` 验收玩家操作。
4. 两仓本地联调、跨版本检查和 `$check` 深审通过后，按[发布与恢复](references/day0-launch-playbook.md#发布顺序)先合 API 并验收生产，再绑定真实版本、合网站、线上回测、对账 IndexNow。卡片、图片、抽卡归属或正式包概率缺证据时继续调查，不带缺口发布。
5. 报告本次识别的集合、各语言名称/规则/原图覆盖、卡池及例外、OCR 消耗、R2 新增与复用、攻略与玩家验收、测试、PR、CI、合并版本、部署、索引受理和遗留限制。分别标明本次实测、历史回放和未执行项。

调整触发语义时核对 [路由用例](evals/trigger_cases.json)。流程回归运行 `node --test .agents/skills/sync-pocket-set/scripts/*.test.mjs`，再用新集合、部分授权及已发布集合做独立试跑。
