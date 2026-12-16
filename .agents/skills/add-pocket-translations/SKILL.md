---
name: add-pocket-translations
description: Add multilingual (fr/es/it/de/pt-br/zh-tw/ja/ko) localizations for new Pokemon TCG Pocket sets and card data under `data/Pokémon TCG Pocket/**`, using PokeOS or RaenonX localized candidates with provenance and cross-validation. Use when scanning for missing language keys, collecting official translations, updating `scripts/tmp/pocket-translations.json`, running the localization codemod, verifying coverage, or fixing zh-tw name/evolveFrom consistency.
---

# Add Pocket Translations

## Overview

为新集合卡片与 set 元信息补齐 fr/es/it/de/pt-br/zh-tw/ja/ko，多语言仅增补缺失键并保持 en 不变。

继承[同一任务的已获授权和限制](../sync-pocket-set/references/day0-launch-playbook.md#1-单次授权)，包括后续明确答复。沿用主任务目录、模型范围和整次费用上限，不重复询问，不传递密钥。仅预检时保持只读，未获准的动作先跳过并报告缺口。单独调用本技能也不自动获得浏览器、凭据、付费或发布权限。

## Workflow (Batch-based)

1) 选择本次批次目录（例如 `data/Pokémon TCG Pocket/<Set Name>/**/*.ts`）。
2) 扫描缺口并生成待翻译清单。新 set 不能只检查缺失键，还要审计已有候选中的英文
   fallback、CJK 名称拉丁占位、截断/括号不平衡，以及同 canonical 名称的不同 printing
   翻译不一致。
3) 收集官方译名并更新全局映射 `scripts/tmp/pocket-translations.json`；不确定的条目标注 TODO，不要强行机翻落地。
   优先使用游戏原生字典和可靠结构化数据，逐语检查路由和内容。RaenonX 可提供 `fr/es/pt/zh/ja/ko` 候选，`de/it` 等缺口另取原生来源。不同站点共享的同一份字典只算一个来源。按[原图比对与裁切复核](../merge-pocket-card-sources/references/ocr-review.md)独立核对全量卡面，仅对缺失、低置信或冲突字段追加复核。转录与机翻均不得自动定稿。
4) 先 dry-run 注入缺失语言，再执行写入；保持语言顺序：`en` 在前，追加 `fr/es/it/de/pt-br/zh-tw/ja/ko`。
5) 复扫确认缺口为 0，并运行语义审计。英文 fallback、TODO/markup、token multiset
   不一致、分隔符错误或同名卡翻译不一致都必须为 0；有逐卡卡面证据的真实 token 排版
   差异只能写入带理由的 reviewed exception。
6) 抽查卡片与 set 元信息文件（`data/Pokémon TCG Pocket/<batch>.ts`），然后运行 lint/tsc 检查。

涉及韩语时，完整读取 [韩语契约](references/korean.md)，按卡片身份和字段绑定官方游戏文本，不能把机器翻译当作官方译文。

涉及日语时，完整读取 [日语契约](references/japanese.md)，使用日语来源、审定写入和真实两仓联调门禁。

详细命令与约束见 `references/workflow.md`。
修改触发描述或与全链路 set 同步的边界后，用 `evals/trigger_cases.json` 回归路由。

## zh-tw 名称修复 (可选)

当发现 `name`/`evolveFrom` 的 zh-tw 不一致或未对齐官方译名时，执行 Python 修复流程。
具体步骤见 `references/zh-tw-name-fix.md`。

## Notes

- 默认只补齐缺失语言键；若语义审计发现已有翻译错误，只有显式 correction scope、固定证据
  和 review overlay 齐全时才可定点修正，不能借批处理静默改写历史集合。
- 翻译映射跨批次复用；新增映射后可对已处理批次增量重跑。
- 需要联网检索官方译名时优先官方来源，避免不确定翻译进入仓库。
- 分别报告 name locales、full-rule locales 和 image locales；存在九语卡名不等于九语规则或九语卡图。
