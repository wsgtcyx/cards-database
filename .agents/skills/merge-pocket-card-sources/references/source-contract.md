# Composite source contract

## Source registry

`--sources` 是一个 JSON object。每个 key 是稳定 source ID，值至少包含 `role`，并按类型提供：

```json
{
  "cardImage": {
    "role": "primary visual evidence",
    "repo": "https://github.com/example/cards",
    "commit": "40-character commit",
    "release": "https://github.com/example/cards/releases/tag/x",
    "releaseSha256": "64-character sha256",
    "license": "MIT"
  },
  "validatorA": {
    "role": "mechanics validation only; content is not copied",
    "repo": "https://github.com/example/validator",
    "commit": "40-character commit",
    "license": "AGPL-3.0"
  }
}
```

角色必须如实描述。`validation only` 不能伪装成直接 metadata 来源。

release 归档来源还必须保存真实 asset 名、最终下载 URL、抓取时间、HTTP status/headers、
字节数和 body SHA-256。先枚举 release assets 再选择文件；猜测出来但返回 404 的 URL 不能
进入 registry。若同一来源的 card 数据与 set 索引在 pack、数量或名称上冲突，registry/audit
必须同时保存两份响应 hash 和明确的 adopted/rejected 裁决。若因 403/Cloudflare 在本次授权内改用 `ego-browser` 抓取，同样须记录抓取时间、最终 URL、status/headers、字节数和响应体 SHA-256，绝不保存 Cookie 或授权头。

## Review overlay

```json
{
  "schemaVersion": 1,
  "setId": "B4",
  "cards": {
    "B4-001": {
      "fields": {
        "illustrator": {
          "value": "Artist Name",
          "raw": "OCR raw spelling",
          "evidence": ["paddleocr:/absolute/result.json#page=1"],
          "note": "Corrected against the repository artist corpus."
        },
        "description": {
          "value": "Exact English flavor text.",
          "raw": "OCR raw flavor text.",
          "evidence": ["paddleocr:/absolute/result.json#page=1"]
        },
        "attacks": {
          "value": [{"name":"Attack","cost":["Grass"],"damage":"30+"}],
          "evidence": ["https://example.com/fixed-card-page"],
          "note": "Damage suffix verified on card."
        }
      }
    }
  }
}
```

字段名使用 canonical 名称：`name`、`rarity`、`hp`、`types`、`stage`、`evolveFrom`、`abilities`、`attacks`、`weaknesses`、`retreat`、`illustrator`、`description`、`trainerType`、`effect`。

review 值必须带至少一个证据。纯备注不能消解冲突。

OCR 或本次获准的多模态视觉转录按[原图比对与裁切复核](ocr-review.md)执行。持久化前必须绑定 `cardId`、`locale`、源图 SHA-256/字节数、原始 blocks 与
chosen value，并移除 provider URL、job ID、API key、签名 query、token/cookie、用户目录和临时路径。

## Output invariants

- `001..total` 数量严格连续；
- 每张卡都同时存在于索引和两个候选源，除非 review 明确说明缺源并给出卡面证据；
- Pokémon 必须有 illustrator、flavor、对齐的 Ability/Effect 与 Moves/Energy/Damage/Effects；
- Trainer 必须有 trainer type、effect 和 illustrator；
- provenance 每个 canonical 字段保存 `chosen`、`status`、`candidates`，review 字段额外保存 `evidence`；
- audit 中 `passed` 只有在连续、无缺口、无 unresolved 时才为 true。
- 使用 `import-reviewed-pocket-set.mjs` 时，localization audit 还必须通过 `--reviewed-cards`
  核对审定 raw 与 canonical/各语言值，并绑定 `reviewedCardsSha256`；旧报告不能放行修改后的 raw。
- illustrator placeholder/mojibake、TODO、英文规则 fallback、未绑定 token、同名 printing
  翻译不一致和 CJK 名称拉丁占位均视为 unresolved；
- preflight 审计不可覆写；final audit 另建文件，并记录 canonical、localizations、图片 manifest、
  R2 receipts/verify 与下游输入的 SHA-256。

## Image evidence config

`build-localized-image-evidence.mjs --config` 读取 set config 中的 `imageEvidence`。所有会随
set 改变的值都必须显式配置，不能写进脚本：

```json
{
  "setId": "B4a",
  "total": 110,
  "imageEvidence": {
    "sourceSetId": 588,
    "sourceCardUrlTemplate": "https://example.test/{sourceSetId}/{number}_{sourceLocale}.png",
    "locales": {
      "en": { "dir": "images-en", "sourceLocale": "en" },
      "pt-br": { "dir": "images-ptbr", "sourceLocale": "ptbr" }
    },
    "ocrLocales": ["en"],
    "sources": {
      "localizedImages": { "attribution": "https://example.test/", "license": "reviewed" }
    },
    "boosters": [{
      "slug": "stable-pack-slug",
      "logoRoot": "../../../temporary-assets/logos",
      "logoFilePattern": "{sourceLocale}.webp",
      "logoEvidenceUrl": "https://example.test/fixed-set-response",
      "artworkFile": "../../../temporary-assets/artwork.webp",
      "artworkEvidenceUrl": "https://example.test/fixed-artwork",
      "artworkLanguageNeutral": true
    }]
  }
}
```

`locales.*.dir` 和 `locales.*.ocrDir` 相对 `--source-root`，`ocrBindings`、包装及 HD 配置路径相对 config 文件。生产证据不保存临时路径。对象数由 cards、locales、boosters 和 OCR locales 动态计算。

### 包装来源与非抽卡 Promo

原生包装按目标语言填写 `imageEvidence.boosters[]` 的三个字段。键与 `imageEvidence.locales` 一致。`logoFilePattern` 仍可用 `{sourceLocale}` 匹配本地文件名。下例为一个卡包的配置。

```json
{
  "slug": "stable-pack-slug",
  "logoRoot": "assets/logos",
  "logoFilePattern": "{sourceLocale}.webp",
  "logoEvidenceUrl": {
    "en": "https://example.test/en/logo",
    "pt-br": "https://example.test/ptbr/logo"
  },
  "artworkFile": {
    "en": "assets/en/pack.webp",
    "pt-br": "assets/ptbr/pack.webp"
  },
  "artworkEvidenceUrl": {
    "en": "https://example.test/en/pack",
    "pt-br": "https://example.test/ptbr/pack"
  }
}
```

逐语言配置缺项即停止，不回退其他语言。确实共用无语言信息的包装图时，才可使用原来的单个 `artworkFile` 和 `artworkEvidenceUrl` 字符串，并显式设 `artworkLanguageNeutral: true`。同一固定响应包含多语言标志时，`logoEvidenceUrl` 可用该响应的单个地址。每个标志仍单独核对本地文件。已选用 HD 原图的对象沿用 HD 清单逐项核对。

无卡包的 `P-*` Promo 显式填 `imageEvidence.boosters: []`，顶层 `boosters` 如有也须为空，且不设 `boosterId`。此时 `boosterObjects` 为零，卡图和 OCR 仍逐项校验。含卡包的 Promo 按实际卡包配置。

### 卡图版本与 OCR 绑定

顶层 `imageBaseOverrides[cardId][locale]` 如指定内容版本，须严格等于 `<r2Origin>/<locale>/tcgp/<setId>/<三位编号>/<版本>`。`r2Origin` 只含 HTTPS 协议与原域名。版本是准备清单中该目录 `high.webp` 完整 SHA-256 的前 16 位小写十六进制字符。`low.webp` 必须位于同一目录。内容版本沿用本地交付原图，无须 HD 清单。`hd-<12 位小写十六进制字符>` 路径仍须提供匹配的 HD 原图证据。不得添加查询参数、片段、路径别名或替换域名。

默认 OCR 与交付原图必须同一摘要。两者不同时，在 `imageEvidence` 中设 `"ocrBindings": "review-bindings.json"`，并在相应语言设 `"ocrDir": "independent-en"`。绑定表沿用 C2 的逐卡格式，每个 `ocrLocales` 语言、每一编号恰好一项。`ocrSource` 是固定的无签名 HTTPS 原图地址。另用来源登记表和独立卡号索引核对两张图的游戏 ID、编号、语言和版本。交付地址模板可用 `{gameId}` 和交付原图摘要前 16 位 `{sha256Prefix}`。

```json
[
  {
    "id": "T1-001", "locale": "en", "gameId": "PK_11_010",
    "ocr": "ocr/en/001.json", "ocrSource": "https://images.example/en/1.jpg",
    "ocrSha256": "<OCR 原图 SHA-256>", "sourceSha256": "<交付原图 SHA-256>",
    "highSha256": "<R2 清单内 high.webp SHA-256>"
  }
]
```

`sourceSha256` 仅在交付原图字节与 `high.webp` 相同时可省略。脚本读取并复算本地两份原图，对照 OCR 归档、逐卡绑定表与已准备的 R2 清单。`cards[].ocr.sha256` 是转录文件摘要，`cards[].ocr.source.sha256` 是识别原图摘要。交付图的 high/low 对象仍须在上传前和存储读回时分别验真。

## 韩语

新卡集必须读取 [韩语契约](../../add-pocket-translations/references/korean.md)。`nameLocales/ruleLocales` 同时包含 `ko`，审计按 canonical 字段和攻击/特性数组形状检查完整性，不能只遍历候选已有键。人工覆盖与字典渲染使用相同的数值、对象、助词检查；次来源与人工覆盖一致仍不能替代实际卡面。

韩语专名按原文保留空格、形态、所有者及 `ex`。同名实体卡牌或机器翻译不能作为 Pocket 规则。没有官方等级名的机器分类使用明确标记的说明性标签，不能声称官方名称。
