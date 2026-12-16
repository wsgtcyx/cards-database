# Pocket set manifest

## 正式发布路径

新卡集统一走审定导入。以 `meta/pocket-source-reviews/<ID>/` 存放脱敏证据。`<ID>.source-config.json` 定义 `setId`、`setFile`、`slug`、`officialCount`、`total`、`releaseDate`、`setNames`、语言矩阵、逐包 `slug/sku/names`、`nonPackIds` 和图片策略。核对 `<ID>.manifest.json` 中 `set`、`metadata`、`images`、`r2`、`research` 与实际审定结果。归档引用使用仓库相对路径，不提交工作目录、浮动版本、密钥或凭据文件。可参考 `C2` 的字段形状，不复制其卡号、时间和来源结论。

用 `$merge-pocket-card-sources` 合并并裁决，`$add-pocket-translations` 核对原文、卡面和语言证据。对每个编号在 `reviewed-raw.json` 的完整卡号下显式声明审核过的 `boosters`。单包例外在配置及清单中同时登记。导入器只在写出时省略单包中可抽卡的 `boosters`。从上游根目录执行：

```sh
review="meta/pocket-source-reviews/$ID/$ID"
node .agents/skills/merge-pocket-card-sources/scripts/audit-pocket-localizations.mjs \
  --canonical "$review.canonical.json" --localizations "$review.localizations.json" \
  --config "$review.source-config.json" --reviewed-cards "$review.reviewed-raw.json" \
  --output "$RUN/localization-audit.json"
node scripts/import-reviewed-pocket-set.mjs --config "$review.source-config.json" \
  --cards "$review.reviewed-raw.json" --audit "$RUN/localization-audit.json" \
  --output "data/Pokémon TCG Pocket"
node .agents/skills/sync-pocket-set/scripts/audit-pocket-set.mjs \
  --manifest "$review.manifest.json" --set-config "$review.source-config.json"
```

导入命令只用于全新集合。修复和 Promo 增量在独立输出目录生成并比较，按批准范围合入差异，保留其他卡号。经核实沿用历史整组模拟器的 `P-<大写字母>` 系列可在 `source-config` 标明 `sitePromoSimulator: true`。仅站点模拟器使用整组 `slug`，上游 `boosters`、`nonPackIds` 及 API 验收仍按官方实际分包处理。

## 发布前归档

在 `meta/pocket-source-reviews/$ID/` 仅放可公开的脱敏材料。以下文件均以 `$ID.` 开头并以 `.json` 结尾。

- `index`、`review`、`sources` 与合并工具输入逐字节相同。保留 `audit`、`details`、`provenance` 和 `canonical`。本地化复核保留 `localizations`、`reviewed-raw`、`localization-audit`。
- `review-bindings` 供下游建立实体。使用经过独立核对的游戏 ID，不根据编号猜测。每个印次一项 `{"id":"T1-001","gameId":"PK_10_000010_00"}`，或按[双图绑定](../../merge-pocket-card-sources/references/source-contract.md#image-evidence-config)每个印次每种语言一项。旧字段 `cardId` 可代替 `id`，若同时出现则必须相同。仅部分语言使用独立图源时，另存 OCR 子集映射，不缩减实体表。
- `image-evidence` 及其引用的 `ocr/<locale>/<NNN>.json` 来自[原图复核](../../merge-pocket-card-sources/references/ocr-review.md)。`r2-objects` 是对象数组。保留[四份 R2 台账](r2.md)和对应的 `manifest`，保持原始字节。
- 在包含审定数据的候选提交上执行[本地 HTTP 全量核验](api-verification.md)，保存该次报告为 `api-audit`。后续仅补交审计证据时保留候选 SHA。生产报告另存并使用实际合入 SHA。

先预览，确认完整后才写入。`archive` 校验来源、卡表、实体、OCR、图片、R2 及本地 API 报告，绑定该目录所有本集 JSON 和引用的 OCR 字节。写入只创建新的 `final-audit.json`，未完成或重复执行不能覆盖。已有归档用 `replay`，修复时在独立候选中保留原版证据再重新审定。网站实测、独立审查和生产验收另存 `$RUN`。

```sh
node "$skill/scripts/pocket-run.mjs" archive --set-id "$ID"
node "$skill/scripts/pocket-run.mjs" archive --set-id "$ID" --write
node "$skill/scripts/pocket-run.mjs" replay --set-id "$ID"
```

## 兼容旧素材索引

`discover-pocket-set.mjs --set-id "$ID" --source-root "$ASSETS" --output "$RUN/discovery.json"` 可从固定版本的
[`shelken/ptcgp-assets`](https://github.com/shelken/ptcgp-assets) checkout
生成临时发现清单。以下绝对路径和旧数组格式仅适用于该工作文件。`import-metadata.mjs` 仅用于兼容历史输入，不能导入含 `nonPackIds` 的新清单。

## 状态门禁

- `needs-research`：自动发现已完成，但事实来源尚未补齐；禁止写 metadata。
- `ready`：所有研究字段都有 URL 证据，详细卡牌数据源已固定到完整 commit，可运行 importer。

不要仅修改 `status`。先完成 `research.required`，再改为 `ready`。

## 自动发现字段

```json
{
  "schemaVersion": 1,
  "status": "needs-research",
  "source": {
    "repo": "https://github.com/shelken/ptcgp-assets",
    "commit": "<40-char commit>",
    "checkout": "/tmp/...",
    "rawImagesBase": "https://raw.githubusercontent.com/.../<commit>/images"
  },
  "set": {
    "id": "B4",
    "sourceId": "B4",
    "file": "English Set Name",
    "total": 100,
    "official": null,
    "releaseDate": null,
    "names": {},
    "boosters": [
      {
        "id": "english-pack-slug",
        "sku": "B4_1",
        "names": {}
      }
    ]
  },
  "metadata": {
    "detailsFile": null,
    "detailsSetId": "B4",
    "detailsSource": {
      "repo": null,
      "commit": null,
      "license": null,
      "url": null
    },
    "zhTermsFile": "/absolute/path/scripts/tmp/pocket-zh-source-terms.json"
  },
  "images": {
    "cardLanguages": {
      "en-US": "en",
      "zh-TW": "zh-tw"
    },
    "cardSourceFormats": {
      "en-US": "png",
      "zh-TW": "png"
    },
    "packLanguages": {},
    "expectedObjects": {
      "cards": 400,
      "boosters": 18,
      "total": 418
    }
  },
  "r2": {
    "bucket": "game",
    "origin": "https://game.pokemontcgpocket.app"
  },
  "research": {
    "required": [],
    "evidence": [],
    "verifiedAt": null
  }
}
```

Promo source ID 使用 `PROMO-B`，项目 ID 使用 `P-B`；发现脚本会自动转换。

## 必须研究的字段

| 字段 | 要求 |
| --- | --- |
| `set.releaseDate` | `YYYY-MM-DD`；优先 Pokémon 官方公告或游戏内一手数据 |
| `set.official` | 正式编号数量，不含 secret cards；至少与可靠完整卡表交叉核对 |
| `metadata.detailsFile` | 本机绝对路径；内容必须覆盖 `001..total` 的英文机制数据 |
| `metadata.detailsSource.repo` | 详细卡牌数据来源仓库 URL |
| `metadata.detailsSource.commit` | 来源的完整 40 位 commit |
| `metadata.detailsSource.license` | 已核对的许可证标识 |
| `metadata.detailsSource.url` | 固定到 commit 的原始文件 URL |

详细数据源必须包含生成 `Card` 所需的英文规则文本、招式、伤害、能量、
illustrator、flavor text 等。不要拿只有名称/稀有度的索引冒充完整来源。

当前 importer 接受一个 card object 数组。每项至少使用以下兼容字段：

```text
ID, Name, Card-Type, Illustrator
Pokemon:
  Flavor-Text, Ability, Ability-Effect, Moves, Move-Energy,
  Move-Damage, Effects
Trainer:
  Description
```

`Card-Type` 的 Trainer 值可为 `Item`、`Tool`、`Supporter`、`Stadium` 等。
数组字段必须保持相同索引对应；空 Ability 可以是 `null`。若新来源字段不同，
先写一个显式、可验证的转换步骤生成该格式，不在 importer 里堆来源特判。

复合来源转换器还必须接受 `--set-config`，由配置提供 set ID、总数、slug、booster、locale、
形态名称和 reviewed exceptions。既有 B4 默认常量只能作为向后兼容与回归基线，不得修改后
冒充新 set adapter；B4a 或后续 set 都必须走配置，且不得增加按卡号特判。

若来源来自 GitHub release，`detailsSource` 的审计旁证还要记录实际 asset 名、最终 URL、
HTTP metadata、字节数和 SHA-256；必须先枚举 release assets，不能猜测归档文件名。

每个 `research.required` 字段都要有 URL 证据：

```json
{
  "field": "set.releaseDate",
  "url": "https://www.pokemon.com/...",
  "note": "Official announcement states the release date"
}
```

同一 URL 可为多个字段各写一条证据。完成后写入 UTC 时间：

```json
{
  "status": "ready",
  "research": {
    "verifiedAt": "2026-07-24T08:00:00.000Z"
  }
}
```

## 数量公式

```text
card objects = total × card image languages × 2 sizes
booster objects = boosters × pack image languages × 2 files
total objects = card objects + booster objects
```

按[图片与 R2](end-to-end-playbook.md#3-图片语言与-r2)检查本地输出、源站碰撞及源站与 CDN 读回。任何一个数量不一致都不能上传或宣称完成。
验收报告中的期望值必须由该公式和当前 manifest 动态生成，禁止复制上一集合的对象总数。

## 韩语新卡集

`metadata.ruleLocales` 声明完整规则语言，使用 API locale（`pt-br`、`zh-tw`、`ja`、`ko`）；通用 importer 默认要求当前九语规则齐全。历史批次如明确只交付部分语言，必须显式声明，不能因名称或卡图中出现 `ko` 就宣称完整韩语。

新卡集的 source config 使用 `nameLocales/ruleLocales`，两者均含 `ko`；RaenonX `dictionaryLocales` 使用 `"ko":"ko"`。`sync-raenonx-b4.mjs --dictionary-only --dictionary-config <source-config.json>` 按 `ruleLocales` 获取支持的字典；`de/it` 必须从独立原生来源补齐。旧 B4 无配置调用仅作回归兼容。新 `--set-config` 必须提供完整目标语言的 `setNames`；不得从 B4 继承集合/卡包事实。

韩语具体来源、审定导入、图片和 HTTP 门禁见 [韩语契约](../../add-pocket-translations/references/korean.md)。
