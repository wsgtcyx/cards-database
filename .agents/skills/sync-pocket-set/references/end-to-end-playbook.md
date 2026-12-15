# 新卡集端到端门禁

本页记录一次新 Pokémon TCG Pocket 卡集从发现到 API、R2 和下游应用可用的稳定
完成条件。它是跨 set 规则，不保存某个 set 的卡号、来源 commit 或人工裁决值。如需 Day-0 极简启动参数或 T−24h 只读预检操作清单，请配合读取 [Day-0 发布与 T−24h 预检](day0-launch-playbook.md)。

## 0. T−24h 战前只读预检（可选）

开服前 24 小时可执行一次只读预检，提前暴露凭据或基线冲突（详情见 [Day-0 发布与 T−24h 预检](day0-launch-playbook.md#3-t24h-战前只读预检模式可选)）：

- 确认 `wsgtcyx/cards-database`（`master`）与 `wsgtcyx/tcgp`（`main`）各自干净对齐最新远端默认分支，必要时预留隔离 worktree 与证据目录；
- 复核官方 T0、语言矩阵、单/多包结构、数据源可达性与官方高清 16:9 横幅/图标素材；
- 按本次授权只读验证 R2 目标 bucket、前缀、第 3 节的读回通道与视觉转录凭据可用性；
- 核对 `tcgp` 当日每日 `deck-meta` 调度窗口，确认错峰合入顺序（先合新包双仓并完成生产验收，再从最新 `main` 跑当日 Meta）。

## 1. 来源矩阵，而不是单一上游

每个 set 至少区分以下角色，并固定 commit、release checksum 或抓取时间：

| 角色 | 可提供的数据 | 使用边界 |
| --- | --- | --- |
| Pokémon 官方公告/游戏内数据 | set 名、发布日期、official count | 集合事实真源，不代替逐卡机制数据 |
| 固定素材索引 | 连续编号、九语名称、rarity、pack、卡图 | 必须核对许可证与完整 commit |
| 两个独立机制候选源 | HP、招式、Ability、弱点、撤退、Trainer effect | 不一致时进入逐字段 conflict queue |
| 卡面/OCR | illustrator、flavor、疑难规则文本 | OCR 只是候选；纠错值和原文都留证据 |
| validation-only 来源 | 冲突复核 | 禁止复制其受限内容或绕过禁止 scraper 的条款 |

PokeOS、搜索摘要或单一社区站点不能独占整套数据。每个 canonical 字段都要能回答
“值来自哪里、为什么选它、冲突如何裁决”。

**实时抓源**。需要浏览器时按[本次授权](day0-launch-playbook.md#1-单次授权)使用 `ego-browser` 访问允许获取的页面。固定抓取时间、最终 URL、字节数与响应体 SHA-256，剥离 Cookie 与授权头。遵守来源许可证、访问限制与 validation-only 边界。

GitHub release 或下载归档还要固定真实 asset 名、最终 URL、字节数和 SHA-256，并用 HEAD/GET
验证。不要从旧版本猜 `release.zip`、`dist.zip` 等名字；tag 可访问不代表猜测路径存在。
同一来源内部字段冲突也必须裁决，例如逐卡 pack membership 与 sets index 不一致时，明确
记录采用/拒绝哪一个字段，不能把来源整体标为“可信”后静默选值。

## 2. 十张 pilot 门禁

首次使用新来源、新 schema 或新转换器时，先用 10 张分层样本跑完整链路，再扩大到
全 set。样本至少覆盖首/中/末编号、Basic/进化/ex/Ability、Trainer、secret 和多种
rarity。pilot 必须验证：

- 候选字段、chosen 值和 evidence 可追溯；
- 图片 hash、格式和编号对应；
- 地区形态或 Mega 前缀只出现一次；
- importer 输出可被现有 `Card` schema 编译；
- 下游 locale、rarity 和一次五张 gacha draw 可用。

用户已明确要求直接全量，或相同来源/schema 已通过近期 pilot 时，不重复人为停顿；仍
保留同样的抽样审查和全量自动门禁。

## 3. 图片语言与 R2

- 逐语言按 `001..total` 检查完整性；只有完整语言才能进入 manifest。
- 发现其他合法来源的本地化卡图时，分别固定版本、校验 hash、转 WebP 并上传对应
  `<language>/tcgp/<set>/<number>/`，不能把英文图伪装成本地化图。
- 缺少某语言图片时显式记录 fallback 和缺口；若用户要求本地化图片，该 set 在缺口
  解决前不得宣称完整。
- **先验证读回能力。** 优先 S3 `GetObject`。如果目标仓库或用户明确要求 S3，必须满足该要求。在允许等价校验时，可用已授权的 Cloudflare R2 API 或 Wrangler 读取源对象。先用既有对象验证能取得原始完整字节和同一版本的对象元数据。若 Wrangler 只返回字节，必须另行取得可绑定同一对象版本的存储元数据。缺少任何证据时停在上传前，说明所缺能力。不能用公网响应头代替存储元数据。
- **碰撞预检。** 用 manifest 推导完整 key 集，与准备清单逐一对齐。核对目标桶、前缀和全部对象，已有 receipt 也要复核。只有确认不存在的 key 可新增。已有对象要有可靠回执且内容和元数据一致才复用。冲突、鉴权失败、读超时或存在性不明时停止。`scripts/preflight-r2.mjs` 仅检查公网 HEAD，不能单独证明源对象不存在。`scripts/upload-r2-object.zsh` 只接收已确认可新增的文件，传入核实过的桶与本次独立目录，避免并发写同一前缀。
- **验收。** 上传后按清单对每个 key 读回全部字节，流式计算 SHA-256，与本地文件核对字节数、摘要、RIFF/WEBP 签名、`Content-Type` 和 `Cache-Control`。保存不含凭据的逐对象回执、读回通道和对照结果，核对集合与数量。`ETag`、`.ok`、列举成功或代表卡抽样均不能代替全量验收。最后用 `scripts/verify-r2.mjs` 和浏览器抽检每语种代表卡及 booster 的公网 CDN。

## 4. metadata 与本地化

- 所有卡必须覆盖 category、rarity、illustrator；Pokémon 还需 HP、types、stage、
  attacks、weaknesses、retreat，以及适用的 Ability/flavor；Trainer 需 subtype/effect。
- `official` 不含 secret，`total` 包含 secret；文件、canonical、图片和下游数量都按
  `total` 连续。
- 名称优先游戏内九语资源；地区形态、Mega 和 `ex` 使用显式规则，并扫描重复前缀。
- 单 booster set 不逐卡重复 boosters；多 booster set 必须逐卡声明，非普通包卡可为
  `[]`。
- 所有 card ID 必须连续且与数组/文件位置逐项相等；数量正确不能替代 ID 对齐检查。
- Set booster 的 `logo` 与 `artwork_front` 必须进入同一 R2/manifest/API 真源，不能只在
  下游另存一张本地包图。
- 生成本地化内容所用的 checkout、CSV、HTML、人工映射也要固定版本和 SHA-256，并纳入
  audit input hashes。
- `todoStrings > 0` 时 importer 必须在任何 metadata 写入前失败；todo 清零后才原子落盘。
- 对外可搜索名称语言与完整规则语言分开声明。历史非严格语言的名称 locale 可以比规则 locale 多，但必须明确
  机制/图片 fallback；不能把九语名称写成九语完整规则。
- 本地化审计不仅检查键存在：还要检查同 canonical 名称跨 printing 一致、CJK 拉丁 fallback、
  英文规则 fallback、TODO/源标签、括号/分隔符和结构化 token multiset。
- 若 OCR 是 de/it 等语言唯一的第二证据，pilot 通过后仍要逐卡转录和人工复核；pilot 不能替代
  全量 evidence。每份 OCR 必须绑定 card ID、locale、源图 hash 和 chosen value。
- **OCR 快速降级策略**。字典优先（RaenonX / Centro / 官方表）。若 PaddleOCR 受限、空输出、限流或某语种字典错误，在本次明确批准的模型、范围及费用内使用视觉转录并跨源复核。用户后续批准同样有效。
- PokeOS illustrator 等字段遇到 placeholder、乱码或与卡图/OCR/corpus 不一致时失败；只有带
  卡面证据的 reviewed override 能放行。

## 5. API 与语言编译

- 本仓库宣布支持的每个语言都必须实际编译目标 set，不能只检查英语。
- 如果 `data-asia/` 不存在，compiler 不得把 ja/ko/zh-cn/id/th 静默路由到空目录；
  语言目录策略必须与当前仓库布局一致并有回归测试。
- 部署后至少读取 set、首张、中间张、末张，确认 count、name、rarity、image、机制字段
  和 locale fallback。
- 本地 smoke 还要分页读取 `cards/search?set=<ID>`，总数必须等于 total 且 ID 唯一；生产 API
  未部署时不能用下游 fallback 的构建成功代替 API 验证。

## 6. 下游原子同步

用户明确把下游纳入范围时，一次同步必须同时覆盖：

- 目标语言 `locales/card/*.json`（日语为 `ja`，韩语为 `ko`）与真实图片语言；
- set/pack 配置（含 `lib/config/pack-odds.ts` 中 `PACK_ODDS_PROFILE_IDS` 概率档位）、单包 `isSharePack` 或多包归属；
- `cardRarity.additions.json` 与 runtime loader；
- 卡片详情 metadata、catalog filter、collection 排序、gacha 卡池、`scripts/check-set-species.mjs` 新卡对已有物种页反链核验，以及 `/{lang}/tools/pack-picker` / `/{lang}/meta/{setSlug}` 联动；
- **Day-0 并行窗口与 Deck Meta 避让**：在 `cards-database` API CI 与 Docker 部署等待窗口内，可预先在 `tcgp` 隔离 worktree 起草十语 `sets.ts`/`packs.ts`/`pack-odds.ts` 与文章升级稿（若已存在同 slug 预告文章，须原地升级并保留原已发布 URL）；合入顺序须避开每日 `deck-meta` 活跃合入窗口（先合新卡包 PR，再跑当日 Meta），并在上线后通过 `tcgp` 侧 `scripts/verify-set-release-production.mjs`（见 `doc/agent-guides/new-set-day0-launch-sop.md` 与 [tcgp 下游交付契约](tcgp-downstream.md#4-强制断言)）完成生产核验与分层 IndexNow 推送。
- card entity 与 filter index 三方 key contract，以及 filter 数据对 cards-database HEAD/响应
  SHA-256 的真实绑定；expected hash 不匹配必须失败。
- home hero、set icon、pack image；hero 必须使用不放大的清晰横向素材，并做桌面/移动页面实测。

强制断言卡片 key 与合并 rarity key 完全相等，并实际抽出五张。不能以 locale 数量、
build 成功或某一张卡详情正常替代 gacha 验证。

QR provenance 绑定其实际使用的 entity mapping 子集。完整实体表新增但该子集 digest 未变化时，
不重生成或上传 QR；digest 变化时才按 QR 流程更新。竞技 Deck 快照不因新 set 目录数据而手工刷新。

替换已有 set 时，基线 commit 只能作为比较依据：目标 worktree 与基线任一字节不同就
停止；删除旧 set keys 后再原子写入，保持所有无关顶层 key 的原顺序，并禁止追加出
重复 JSON keys。Promo set 不能整体映射为 `pr`，只有 canonical rarity 为
`None/Promo` 的卡使用 `pr`。

## 7. 证据与提交卫生

- 持久化前删除 `/tmp`、用户目录、浮动 URL、cookie、Bearer token、签名 query、OCR
  临时 capability 和第三方返回的 credential 字段。
- 原始 OCR JSON 只保留复核所需文本/结构；图片签名 URL 不是证据。
- 提交前扫描 `authorization=`, `x-amz-signature`, `token=`, `Bearer ` 等形态；命中即
  停止。若秘密已经进入公开历史，删除 HEAD 不等于处置完成，必须单独评估失效/轮换
  与历史清理。
- API 与下游分别核对目标分支、staged paths、测试和远端状态；只有用户明确要求才
  commit 或 push。
- 使用仓库既定的包管理器和 lockfile；不得为方便本地运行再引入第二套依赖真源。
- 前置报告保持不可变；生成独立 final audit，绑定 canonical/localization/image/R2/downstream
  证据 hash。已有 R2 对象只有在 receipt、公开字节 hash 和 headers 全部一致时才能复用。

日语新增/修正的来源、审计、原图尺寸和真实联调遵循 [日语契约](../../add-pocket-translations/references/japanese.md)。语言数量从本批次配置和已发布下游配置读取，不把七语/八语旧数字作为上限。

韩语新增/修正遵循 [韩语契约](../../add-pocket-translations/references/korean.md)。韩语和日语新导入必须同时具备名称与完整规则，不能使用名称专属 fallback 路径。API/下游语言分别从实际配置读取；未要求 tcgp 时，所有下游步骤均不适用。

明确授权的 TCGP 韩语交付按[下游韩语契约](tcgp-downstream.md#5-韩语下游契约)核对卡表、文案、图片和实际五张抽包。`tcgp` Post 已按构建期真实 MDX 自动生成 `data/posts/publication.json` 发布清单（支持原生 `ja`/`ko` 高意图攻略，未译旧文保持真实 404 且不生成 `hreflang`），`data/pokemon-decks/` 下各已发布物种（数量随仓库动态读取）的完整韩语 species guides 要求不能借此豁免；本流程仍不授权擅自改写既有攻略或扩展每日 Deck 数据。
