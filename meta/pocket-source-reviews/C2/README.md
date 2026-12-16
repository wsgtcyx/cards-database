# C2 銀海傳說

Legend of the Silver Ocean 于 2026-12-16 开放。88 张正式编号和 44 张隐藏卡共 132 张，含 122 张 Pokémon 和 10 张 Trainer，对应 91 个机制实体。

`C2.source-config.json` 定义九种卡面语言及唯一卡包 `CN002_0010_00_000`。
韩国官方概率表列出 130 张。`C2-099` 和 `C2-116` 的 `boosters` 显式为空，仍列在集合和详情中。其余卡片按单包约定继承集合的 booster。此差集不说明其他获取条件。

## 来源与裁决

- `C2.sources.json` 保存日文、繁中、韩国公告与 [韩国官方概率表](https://pokemonkorea.co.kr/pokemon_tcg_pocket_pby/docs/list.html) 等来源和快照哈希。`C2.index.json` 逐编号记录稀有度、游戏 ID 和包归属。未列入概率表的两张由[固定版本繁中卡图](https://github.com/mianfeipiao123/PTCG-Pocket-cards/tree/e4e929c9275336dbb625ef72c9e71f6ae0d310f6/C2_web)、英文插画和 TCG Pocket Trades 游戏 ID 交叉识别。
- `C2.mechanics-audit.json` 记录 26 个已裁决冲突。`C2.review.json`、`C2.mechanics-provenance.json`、`C2.mechanics-details.json` 和 `C2.mechanics-canonical.json` 保留合并阶段的输入和结果。独立核查使用 [DeckGym 固定版本](https://github.com/bcollazo/deckgym-core/blob/4ca6a864610b5defec1eaeee55ce7f5700f0fbc6/database.json) 及 `C2.pokemon-meta.json`。DeckGym 的 AGPL-3.0 许可见 `DeckGym-LICENSE.txt`。其他来源的权利归原权利人。
- `C2.manifest.json` 记录发布清单，详情文件路径相对于仓库根目录。`C2.serebii-details.json` 绑定 132 个画师旁证页面的地址、采集时间和摘要。095 的画师按卡面采用 Yoichi Takahashi。
- `C2.review-bindings.json` 区分 OCR 输入和交付图片。英文 OCR 输入为 `C2.faces.json` 中 Serebii 的 JPEG。另八语 OCR 输入和九语交付原图均来自 `C2.native-images.json` 中的 TCG Pocket Trades WebP。`ocr/` 中 1,188 份记录保留原图 SHA-256、识别候选和最终取值，含 728 次独立裁切复核。`C2.ocr-hashes.json` 绑定逐文件哈希。
- `C2.text-evidence.json`、`C2.flavor-review.json`、`C2.checked.json` 和 `C2.source-supplements.json` 记录印刷文本、同版本图鉴和人工裁决。`C2-076` 繁中末句按同文卡核实为「拍打翅膀潑灑沙子」。
- `C2.canonical.json`、`C2.localizations.json` 和 `C2.reviewed-raw.json` 是最终导入依据。九语均有名称、规则和原生卡图。`C2.localization-audit.json` 记录 846 项能量标记核对。`C2-014`、`C2-100`、`C2-109` 保留火和超能力双属性。

### 发售后追加复核

2026-12-16 03:51 UTC 再次读取 [Pokémon Meta 清单](https://www.pokemonmeta.com/api/v1/cards?obtain.source=6b21d24a71d16bce25df4998&limit=200)，得到 132 个不同卡号，响应 SHA-256 为 `863b8bd250580c2fa9213109975d67a474886436f703eda246e89557ae66e876`。逐卡对照合并时的快照，仅 127 的 `popRank` 和 `deckTypes` 有变化。重新对照原图后维持以下卡面取值。

| 卡号 | 核对结果 |
| --- | --- |
| 044、126 | Powerjack 基础伤害 10，满足条件时增加 40 |
| 056 | Spinning Attack 为 40，无额外增伤条件 |
| 057 | 二菱 |
| 059、066 | 费用分别为四个和三个能量 |
| 076、077、078 | 对方数据缺伤害值，卡面分别为 10+、30+、70 |

006 的英文规则以卡面 `each heads` 为准。上游集合归类不能代替官方抽取表。繁中 076 的描述另对照[同文的波波卡面](https://tcgpocket.centropkmn.com/zh_TW/a3a/095-pidgey)，保留「潑灑沙子」。

## 图片与验收

`C2.boosters.json` 记录九语包图及标志的来源、尺寸和提取方式。日韩繁中标志取自各地区官方主视觉。韩语竖包取自韩国官方影片 78.5 秒画面，原尺寸裁切为 302×568。`C2.ui-assets.json` 记录网站本地素材。

`C2.r2-objects.json` 列出 1,188 张 367×512 原图、1,188 张 245×342 缩略图及 18 个包装对象。`C2.r2-preflight.json`、`C2.r2-upload.json`、`C2.r2-readback.json` 和 `C2.r2-public.json` 分别记录新增前检查、写入回执、源站和 CDN 全量检查。`C2.r2-verification.json` 记录独立脚本的公网复验。

`C2.api-audit.json` 和 `C2.downstream-audit.json` 仅覆盖本地 HTTP 和下游数据。`C2.final-audit.json` 绑定本次证据文件。下游粤语共用繁中卡表与图片，葡语使用 `pt-br`。网站的真实生产验收须在发布后另行执行。

## 本地复核

在仓库根目录运行以下只读核对，保留原始审计文件。

```sh
review=meta/pocket-source-reviews/C2
node .agents/skills/sync-pocket-set/scripts/audit-pocket-set.mjs --manifest "$review/C2.manifest.json"
languages=en,fr,es,it,de,pt-br,zh-tw,ja,ko
node .agents/skills/merge-pocket-card-sources/scripts/audit-pocket-localizations.mjs \
  --canonical "$review/C2.canonical.json" --localizations "$review/C2.localizations.json" \
  --config "$review/C2.source-config.json" --reviewed-cards "$review/C2.reviewed-raw.json" \
  --output "$(mktemp -d)/audit.json"
node .agents/skills/sync-pocket-set/scripts/audit-pocket-set.mjs \
  --set-dir 'data/Pokémon TCG Pocket/Legend of the Silver Ocean' \
  --set-id C2 --set-config "$review/C2.source-config.json" --expected-count 132 \
  --name-languages "$languages" --image-languages "$languages" --pack-image-languages "$languages" \
  --image-origin https://game.pokemontcgpocket.app --booster-ids legend-of-the-silver-ocean
```
