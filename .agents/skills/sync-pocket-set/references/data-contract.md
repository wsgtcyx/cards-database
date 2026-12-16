# Pokémon TCG Pocket 数据约定

## 路径

```text
data/Pokémon TCG Pocket/<Set Name>.ts
data/Pokémon TCG Pocket/<Set Name>/<NNN>.ts
data-asia/Pokémon TCG Pocket/<Set Name>/<NNN>.ts
```

Set 文件定义 `id`、多语言 `name`、`cardCount.official`、`boosters` 和 `releaseDate`。Card 文件通过 `set: Set` 关联集合。

## Card image

源数据保存不带尺寸和扩展名的多语言基址：

```ts
image?: Languages
```

API 输出 `image?: string`。`ja/ko` 必须使用对应语言的精确卡图基址，缺失即失败，禁止回退英文。其他历史语言的 compiler 解析顺序：

1. `card.image[requestedLanguage]`；
2. `card.image.en`；
3. TCGdex 远端图片索引；
4. `undefined`。

消费方在基址后追加 `/high.webp` 或 `/low.webp`。

R2 object key：

```text
<language>/tcgp/<set-id>/<NNN>/<size>.webp
```

Booster 图片固定为：

```text
<language>/tcgp/<set-id>/boosters/<booster-id>/logo.webp
<language>/tcgp/<set-id>/boosters/<booster-id>/artwork_front.webp
```

已有 R2 key 的内容不同时禁止覆盖；可使用带内容哈希的 `logo-<hash>.webp` / `artwork_front-<hash>.webp` 新路径，并把实际 URL 传到 metadata。不要假定所有 booster URL 必然是无哈希文件名。

Set 的 `logo` / `symbol` 为不带扩展名的基址；Booster 图片为完整 WebP URL。语言独有的可选资产允许其他语言保持缺省；不能让韩语指向英文图。

Set metadata 中保存 booster 图片的完整 WebP URL；Card metadata 中只保存
不含 `/high.webp`、`/low.webp` 的图片基址。

## Booster

`Set.boosters` 表示集合有哪些可开卡包：

```ts
boosters: {
    paldea: {
        name: { en: "Paldea", ... }
    }
}
```

Set API 将其编译为：

```json
{
  "id": "boo_B2a-paldea",
  "name": "Paldea"
}
```

`Card.boosters` 区分可抽取来源，也可标明集合中没有普通卡包来源的印次。

```ts
boosters: ["mewtwo"]
boosters: ["charizard", "mewtwo", "pikachu"]
boosters: [] // 不从该 set 的普通 booster 掉落
```

仓库既有规则：

- 单包中可抽取的卡片省略 `boosters`。未列入该包的卡片显式写 `boosters: []`，例如 C2-099 和 C2-116。
- 多包：Genetic Apex、Space-Time Smackdown、Celestial Guardians 等每张卡显式写 `boosters`，但不从普通包掉落的奖励卡可以为空数组。

因此 `Card.boosters === undefined` 在单包集合中表示“属于该 set 的唯一 booster”，不是数据缺失。

在审定配置的 `nonPackIds` 和发布清单的 `set.nonPackIds` 列出全部无普通卡包来源的印次，填写本集合内不重复的完整卡号。审计可单独读取任一名单，两个来源都声明时必须一致。`imagesPolicy.boosterImageLocales` 列出已验证的原生包装语言，Set 标志和 booster 图址应与对应语言的 R2 对象一致。

## 下游 gacha rarity

上游每张 Card 的 `rarity` 是 gacha 的必需数据，不只是卡片详情展示字段。用户明确
要求同步下游时，必须同时把目标 set 的全部 rarity 写入下游
`lib/config/cardRarity.additions.json`。运行时合并历史基础索引与该增量索引。

固定映射：

```text
One/Two/Three/Four Diamond -> d1/d2/d3/d4
One/Two/Three Star         -> s1/s2/s3
One/Two Shiny              -> h1/h2
Crown                      -> cr
None (Promo)               -> pr
```

`P-*` 是 set ID 命名，不是逐卡 rarity。Promo set 内也可能存在 Diamond、Star 等正常
rarity；必须逐卡使用 canonical rarity，不能按 set 前缀统一写成 `pr`。

下游全卡覆盖测试必须证明：卡片 key 与合并后的 rarity key 完全一致，且每个 value
属于上述 code 集。不能仅为当前 set 写一个 set-specific 断言，因为那无法阻止下一
个 set 再次漏配。

## 数量

- `cardCount.official`：正式编号范围，不含 secret cards；
- total：目录中实际卡牌数，包括 secret cards；
- 图片与逐卡 metadata 必须按 total 覆盖。
- 图片对象总数还要包含每个 booster、每个可用语言的 logo 与 artwork。

例如集合有 93 张正式卡和 38 张 secret cards 时：

```text
official = 93
total = 131
card files = 001..131
image bases = 131
WebP objects for 2 languages × 2 sizes = 524
```
