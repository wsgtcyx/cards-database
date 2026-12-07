# 新扩充包及 Promo Pack Day-0 发布与 T−24h 预检

本参考用于从 `wsgtcyx/cards-database` 主 session 发起新 Pokémon TCG Pocket 扩充包或 Promo Pack 的 **Day-0 全链路发布**，以及发售前 **T−24h 只读战前预检**。具体集合事实、卡表字段、多源冲突裁决、R2 契约与本地化细节仍由 [端到端门禁](end-to-end-playbook.md)、[manifest](manifest.md)、[数据契约](data-contract.md) 与 [tcgp 下游交付契约](tcgp-downstream.md) 约束。

## 1. 单次授权与 Fail-Closed 边界

**本文件与所属 Skill 本身不授予任何外部写入、凭据使用、R2 上传、自动合入或 IndexNow 提交权限。**

- 所有受限动作仅在用户**当次启动 prompt** 显式声明预授权时激活，且**仅对该次发布生效**；未明确授权的项一律止步于只读检查、本地验证或创建等待审批的 PR。
- 严禁将 API key、S3/R2 密钥、Cookie、Bearer token 或私有运营数据写入 prompt、日志、提交说明、PR 正文或任何持久化产物。
- 即使获预授权，凡遇到核心事实未定、9 语存在缺译/英文 fallback、来源冲突未裁决、R2 同 key 异内容碰撞、测试/构建失败或 GitHub 保护规则拒绝，必须立即阻断并报告精确证据，不得跳过门禁或降级验收。

## 2. 极简点火指令约定

在 `wsgtcyx/cards-database` 开启主 session 时，只需提供最少启动参数与本次授权清单（3–4 行即可启动全链路）：

### 启动所需参数

- **集合身份**：官方英文扩充包名称、`set ID`、`set slug`（以及是否有特殊分包说明）。
- **T0 基准**：官方开放的绝对时间与时区（用于核对发布时间与协作检查点）。
- **范围开关**：是否包含下游 `wsgtcyx/tcgp` 同步；若已有同 slug 预告文章（例如 `locales/post/<set-slug>/`），显式写明需要原地升级该文章。
- **单次预授权清单**：按需勾选 `ego-browser` 实时抓源、复用现有 OpenAI API key 做视觉转录、R2 碰撞预检与真实新增上传、双仓门禁通过后正常 `squash` 合入、生产验收与 IndexNow 分批提交。

### 标准 Day-0 极简点火示例

```text
按 $sync-pocket-set 执行 <扩充包名称>（<set ID>，<set slug>）Day-0 发布，T0 为 <YYYY-MM-DD HH:mm 时区>。
范围含 wsgtcyx/cards-database + wsgtcyx/tcgp（目标 R2 配置与本地化规则按仓库最新契约），并原地升级已有同 slug 预告文章 <post slug>（如无预告可省略）。
本次单次预授权：ego-browser 实时抓源、复用现有 OpenAI API key 视觉转录、R2 碰撞预检与新增上传、双仓门禁通过后自动 squash 合入、生产验收并分层提交 IndexNow。
```

### T−24h 只读预检口令示例

```text
按 $sync-pocket-set（day0-launch-playbook.md）执行 <扩充包名称>（<set ID>，<set slug>）T−24h 只读战前预检，不写入 R2、不修改代码或提交 PR。
```

## 3. T−24h 战前只读预检模式（可选）

正式开服前 24 小时可先以只读模式跑通一次预检：

1. **双仓基线干净对齐**：检查 `wsgtcyx/cards-database`（`master`）与 `wsgtcyx/tcgp`（`main`）当前分支、状态和远端同步情况；若存在未提交改动或并行工作树，保留原状并规划隔离 worktree。
2. **官方事实与素材预核**：复核官方 T0、上游 9 语（`en`、`de`、`es`、`fr`、`it`、`pt-br`、`ja`、`zh-tw`、`ko`）+ 下游 10 语（含 `yue` 独立配置与文案）矩阵、单包/多包结构、数据源可达性，以及官方高清 16:9 横幅（≥1280×720）与图标来源。
3. **凭据与 R2 只读预检**：检查 R2 目标 bucket、前缀、凭据有效性与 S3 API 只读访问，以及现有视觉转录凭据可用性（仅验证连通与权限，不落盘密钥或写入对象）。
4. **每日 `deck-meta` 写窗口协调**：核对 `tcgp` 当日每日 `deck-meta` 调度窗口，确认错峰策略（先完成新包双仓合入与生产验收，再从最新 `main` 运行当日 Meta，避免两套任务基于不一致的卡表修改共享数据）。
5. **隔离环境就位**：确认隔离工作树、证据输出目录、本地生产预览端口以及两仓健康信号（上游 API 与 `tcgp` `/healthz`）可用；若发现关键事实未定、必需权限缺失或保护规则阻塞，记录具体阻塞与证据并提前通知发布负责人。

## 4. Day-0 四阶段时间检查点与执行闭环

总体目标为 **T+2 至 T+3 小时**完成双仓发布、生产验收与 IndexNow 首轮提交。时间窗用于节奏协作；任何事实、语言、资源或发布门禁未通过时，如实记录耗时与阻塞，绝不放宽门禁。

### T0 至 T+30 分钟｜锁源取证与预检

- 确认 PokeOS、RaenonX、Centro、官方公告/游戏内卡面等数据源就位；若直接请求遇 403 或 Cloudflare 拦截且已获单次预授权，立即切换 `ego-browser` 抓取实时源，并固定抓取时间、最终 URL、字节数与响应体 SHA-256（不保存 Cookie 或授权头）。
- 固定 Set ID、canonical Set 名、`official`/`total`、发布日期、稀有度、单包或多包归属及卡图/booster 素材出处。
- 启动 9 语（`en`、`de`、`es`、`fr`、`it`、`pt-br`、`ja`、`zh-tw`、`ko`）原生原图与游戏字典抽取，并对照既有 R2 对象启动碰撞预检。

### T+30 至 T+90 分钟｜9 语零缺口、R2 上传与 S3 全量校验

- **本地化优先策略**：字典优先（RaenonX / Centro / 官方表）；若遇到缺失语种、字典路由错乱（如历史 `de`/`it` 异常）或 PaddleOCR 遇到沙箱限制/空输出/限流，且已获本次复用现有 OpenAI API key 预授权，直接切换多模态图像模型视觉转录，并结合官方卡面与独立来源交叉核验（仍须全套审定与 `persist-ocr-directory.mjs` 绑定，零未审定机翻）。
- 跑通 `merge-pocket-card-sources` 与 `audit-pocket-localizations`，确保 9 语全部原生、**零英文 fallback、零 TODO、零 unresolved**，且名称/规则/图片分别满足对应语种契约（含 `ja`/`ko` 专属检查）。
- **R2 预检与 S3 `GetObject` 全量读回校验**：执行碰撞预检，同 hash 对象复用，内容不同的碰撞立即停止并保全证据；仅上传本次真实新增对象。使用 **S3 API `GetObject` 逐对象读回全部字节流式计算真实 SHA-256**，核对字节数、`Content-Type`、WebP magic 与 `Cache-Control` 并保存不含凭据的台账（**绝不把 `ETag` 直接当作内容 hash**）；随后再对少量代表卡与 booster 做公网 CDN / 浏览器抽检，彻底绕开数千并发公网 `curl` 触发 Cloudflare Challenge。

### T+90 至 T+120 分钟｜上游 API 合入验收 + 下游并行起草

- 运行 `cards-database` 全套 `validate`、`test`、`audit` 与本地 9 语 API 冒烟验证。
- 创建并（在已获预授权且 CI/检查全部通过前提下）正常 `squash` 合入 `cards-database` API PR。
- **并行利用等待窗口**：在 `cards-database` API CI 与 Docker 构建部署的等待时间内，可提前在 `tcgp` 基于最新 `origin/main` 的隔离 worktree 预起草十语 `sets.ts`/`packs.ts`/`pack-odds.ts` 配置及同 slug 预告文章升级稿（避让每日 `deck-meta` 活跃合入窗口：先合新包、再跑当日 Meta）。
- 上游生产 API 部署就绪后，执行 9 语生产验收（Set、总卡数、首/中/末代表卡、双属性/特殊机制卡、原生名称与完整规则、booster 与卡图 URL/hash），全部通过后再执行 `tcgp` 真实同步。

### T+120 至 T+180 分钟｜`tcgp` 同步、门禁、合入与 IndexNow

- 在 `tcgp` 最新 `origin/main` 隔离 worktree 同步 9 语卡表，应用 `tcgp` 侧 `$add-set-pack-metadata`：补齐十语 `sets.ts`/`packs.ts`（`yue` 独立自然文案，卡表复用 `zh-TW`）、必填 `lib/config/pack-odds.ts`（`PACK_ODDS_PROFILE_IDS`）、`cardRarity.additions.json`、`card-entities`/`card-filter-index`（绑定真实 API SHA）、本地 3 类图片与内链。
- 运行 `scripts/check-set-species.mjs` 两阶段物种反链核验，确认 `/{lang}/tools/pack-picker` 联动及真实五卡抽包合同。
- **同 slug 预告文章原地升级（如有）**：若 `tcgp` 已发布 `locales/post/<set-slug>/` 发售前预告，按 `$optimize-tcgp-post` 原地升级为发售日攻略，**保留原已发布 URL**，基于已核实数据更新十语正文、`data/posts/*.json`、`public/llms.txt` 与 Set/Pack/Card 双向内链。
- 完成 `tcgp` 专项测试、全量 `pnpm test`、`pnpm run lint`、`pnpm run type-check`、`git diff --check`、隔离 `pnpm run build` 与桌面（1440×1000）/移动（390×844）渲染实测后，创建中文 PR；仅当获本次自动合入授权时，在复核最新 `origin/main`、完整写集、门禁与审核线程后正常 `squash` 合入（GitHub 保护或门禁阻止时停止并报告具体原因，禁止绕过）。
- 以 `tcgp` 合并 SHA 和本次独立 `--out-dir` 运行 `tcgp` 仓库 `scripts/verify-set-release-production.mjs verify`（含 `--wait-healthz`）验收十语 Set、Pack、Post（如有）、Pack Picker、Home 与代表性或全部单卡；通过后以同一目录、同一 SHA 和同一目标运行 `submit`，依次提交 Priority 1（枢纽/配置页）和 Priority 2（单卡）批次，遇到 `429` 按 `Retry-After` 等待，遇到拒绝、连接中断或 `UNKNOWN` 立刻停止后续批次并核对收据。

## 5. 交付报告清单

每次 Day-0 发布收尾时分别报告：

- `wsgtcyx/cards-database` 与 `wsgtcyx/tcgp` 各自的 PR 链接、分支与合并 SHA（或未合入原因）；
- 上游生产 API 9 语验收结果（`nameLocales`/`ruleLocales`/`imageLocales`、总数与代表卡）；
- R2 对象总量、碰撞预检结果与 S3 `GetObject` 全量读回 SHA-256 台账路径；
- `tcgp` 本地门禁、构建、预览实测与生产验收报告路径；
- IndexNow 实际提交批次、HTTP 状态（`200`/`202`）与 `indexnow-receipt.json` 路径；
- 双仓最终 worktree/分支状态及任何剩余待办（如 Day+1 Meta 追踪或后续物种页门槛观察）。
