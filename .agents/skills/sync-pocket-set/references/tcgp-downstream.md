# tcgp 下游交付契约

完整添加默认规划两仓。获准后在已核实的 `wsgtcyx/tcgp` 隔离工作树读 `AGENTS.md`、`doc/agent-guides/new-set-day0-launch-sop.md` 和相关专项技能。下面的路径相对 `tcgp`。执行顺序与授权统一遵循[主流程](day0-launch-playbook.md)。

## 1. 两次绑定

- 先用本地候选 API 完成整站联调，记录两仓 base/head、逐语言卡号和规范化响应摘要。上游生产验收后，用真实合入 SHA 和生产 API 重算 `data/decks/card-filter-index.json`，对照候选结果。核对仓库、来源、实际响应和摘要，拒绝重复 ID、缺页、错集合、直接回填预期 hash、持久化 localhost 或签名 URL。
- 复现旧站读取新 API 的目录前几页、筛选和关联卡，确保每个新链接在当前提供服务的版本可用。复用旧缓存测试新站的 options、search、relations、详情和预热。修复缓存版本或兼容问题后重跑。

## 2. 数据、配置与攻略

按 `$add-set-pack-metadata` 和 `doc/agent-guides/pack-availability.md` 逐项核对 `data/`、`lib/config/`、`locales/` 和实际调用方。

- 九份卡表、逐卡 rarity、实体/再版、筛选索引、统计指纹、Set/Pack、收藏、包装映射及本地化分享图。卡表、合并稀有度、实体和筛选键集一致，旧卡与无关字段保持不变。QR 只按实际使用的实体子集摘要决定是否重生成。保留竞技快照，不改其他物种攻略或定时任务。
- 逐印次对照官方卡池。单包有例外时不可一律共享。核对 `PACK_ODDS_PROFILE_IDS`、规划器审核状态和卡池指纹。正式可抽扩充包必须确认完整概率、卡槽、额外卡与互斥规则才能发布。非抽取及特殊 Promo 按真实模式处理。兑换或收益未核实则关闭相关计算，保留已证实的自然概率。
- 调用 `$optimize-tcgp-post`。正式扩充包无预告则新建十语攻略，有预告则保留 URL 和首次发布日期。Promo 按实际内容价值决定。统一术语、事实和图库顺序，按语言分工。要求真实卡面、实战算例、能量/进化时机、收藏与获取证据。主图库只用本集原生图，文字可引用其他卡集的搭配卡。核对每语内链、十语并集反链、发布清单、`llms.txt` 和渲染结果。不套用历史卡数、图库规模和文章长度。

## 3. 素材

使用可追溯的一手横幅、图标和包装。横幅优先原生 16:9、至少 1280×720。可从经核验的官方主视觉或视频提取真实标志或包装，留原帧、尺寸、裁切和哈希证据。禁止放大低清图、生成式重绘、翻译覆盖或语言冒充。核对 WebP 格式、尺寸、字节、图片语言和实际加载。检查桌面与移动端主体、标题和操作区，避免裁切或白边。截图放本次证据目录。

## 4. 本地与线上验收

1. 运行 `node scripts/check-set-species.mjs <set-id>`，复核已有物种对应关系，再执行 `node scripts/check-set-species.mjs <set-id> <review.json> <preview-origin>`。核对 Pack Picker 准入，Meta 页按真实赛事数据与既有规则点亮。
2. 执行 `pnpm test`、`pnpm run lint`、`pnpm run type-check`、`pnpm run build` 和差异检查。隔离运行 `pnpm run start`，用真实 SSR 页面验证，不以预热列表代替结果。
3. 依 `docs/migrations/player-qa.md` 用隔离 `$ego-browser` 验证十语选包、抽卡、卡面和攻略跳转。桌面及移动端覆盖触摸、翻页、恢复历史选择、再抽、收藏增减与刷新、Tracker、搜索、组牌同名限制、保存、分享、QR 与 PNG。首页 All Packs 后按发布日期倒序，同日保留配置顺序。其他入口和 Pack Picker 依各自排序。按实际普通模拟与 Pro 模型分别验证卡数、卡槽、卡池和展示。
4. 合入部署后按网站 SOP 核对生产 SHA、全语言全部页面、原生名称、图址、反链、筛选与搜索、发布和修改日期、canonical、hreflang、sitemap 及真人操作路径。HTTP 被拦时用隔离浏览器进行等价断言，记录实际状态，不绕过人工挑战。最后核对 IndexNow 的目标集合、批次顺序和回执。接口受理不等于搜索收录。

## 5. 韩语下游契约

`ko` 与 API `ko` 精确对应，`ja` 同样独立。`pt` 映射 `pt-br`，`zh-TW` 映射 `zh-tw`，`yue` 复用繁中卡表和图，独立撰写粤语文案。读 `doc/agent-guides/korean-localization.md` 与 `doc/agent-guides/japanese-localization.md`。逐卡核对顶层名称、规则、图片与包装，保留合法专名、占位符和稳定英文关联键。只对本次正式攻略强制十语，不改其他未译文章的真实 404 或语言清单。
