# 新扩充包及 Promo Pack Day-0 发布与 T−24h 预检

本参考用于从 `wsgtcyx/cards-database` 主 session 发起新 Pokémon TCG Pocket 扩充包或 Promo Pack 的 **Day-0 全链路发布**，以及发售前 **T−24h 只读战前预检**。具体集合事实、卡表字段、多源冲突裁决、R2 契约与本地化细节仍由 [端到端门禁](end-to-end-playbook.md)、[manifest](manifest.md)、[数据契约](data-contract.md) 与 [tcgp 下游交付契约](tcgp-downstream.md) 约束。

## 1. 单次授权

**本文件与所属 Skill 本身不授予任何外部写入、凭据使用、R2 上传、自动合入或 IndexNow 提交权限。**

- 先按第 2 节只读识别任务，再核对本次已获授权。用户启动时或随后明确批准均有效，只对本次集合、仓库、目标和动作生效。其他文档里的长口令是可选示例。仅指定 ID、发现密钥、上次发布获准或用户未回复都不构成授权。
- 只列本次需要且尚未授权的项目，合并成一次提问。下例按实际删减，替换尖括号中的内容。需要付费时先说明模型、预计处理量与预算上限。暂时无法估量时先完成免费取证，待缺口明确再单独问。明确拒绝或只批准部分时，继续独立可做的工作，不把受阻步骤记为完成。

> 已确认 <ID、名称、T0、现有发布状态>。是否同意仅本次执行以下项目？可回复“同意以上全部”或只选编号。
>
> 1. 使用 ego-browser 访问允许获取的公开来源，在 cards-database 和 tcgp 的隔离工作树本地准备数据、素材和同址文章。
> 2. 复用现有 Cloudflare 或 S3 凭据，只读核对 <目标桶和前缀> 及读回能力。
> 3. 仅对 <缺失语言和卡数> 使用现有 OpenAI 凭据做付费视觉转录，最多 <金额与币种>。下一批可能超限时停止。
> 4. 在 <目标桶和前缀> 碰撞检查通过后仅新增缺失资源，逐对象读回验收。
> 5. 分别提交、推送 cards-database 和 tcgp 的改动并创建 PR。
> 6. 双仓分别通过检查和审查后按先后顺序 squash 合入，触发正常部署并验收。
> 7. 生产验收通过后向 IndexNow 分批提交本次新增或更新的 URL。

- 收到答复后重新核对 T0、远端版本和目标，再继续。只对实际列出的项目应用答复，选择部分时不自动补齐前置授权。授权涵盖的动作无需按阶段重问。新增收费、超预算、扩大仓库或对象范围须另行确认。改定时任务、升级全局 Bun、删改既有对象、调整生产开关均不在上述清单内。
- “只做本地和公开来源”只允许第 1 项。可做免费取证、试跑、本地审计和下游草稿，保留生产 API 验收门禁。不得使用私有凭据、上传、提交、推送或触发部署。预检发现资料缺口时也不用请求无关的发布权限。
- 严禁将 API key、S3/R2 密钥、Cookie、Bearer token 或私有运营数据写入 prompt、日志、提交说明、PR 正文或任何持久化产物。
- 即使获预授权，凡遇到核心事实未定、9 语存在缺译/英文 fallback、来源冲突未裁决、R2 同 key 异内容碰撞、测试/构建失败或 GitHub 保护规则拒绝，必须立即阻断并报告精确证据，不得跳过门禁或降级验收。

## 2. 从 Set ID 确定本次范围

1. 按 `SKILL.md` 选择模式。记录当前绝对时间，读取范围内的仓库规则、真实远端默认分支、工作树、待合 PR 和历史回执。先从 `git worktree list --porcelain` 定位原仓和同级 `tcgp`，用 remote 确认仓库身份。不要假设临时目录包含原仓忽略文件。
2. 按 ID 查官方公告正文、素材索引和现有配置，交叉确认官方名称、T0（当地时间、上海时间和 UTC）、slug、Promo 别名与分包。查 `tcgp/locales/post/` 和已发布文章清单，确认同一集合后沿用原 URL。缺来源索引时继续查官方公告，不把 `discover-pocket-set.mjs` 的 `Unknown set` 当作未开放证据。不可推断的关键冲突才问用户。
3. 在执行范围内逐项核对上游卡表、R2 回执、生产 API、下游页面与 IndexNow 回执。已完成的步骤验证后复用。缺少证据时保留未知，先查证，不能重传或重提。只有预告时仍属新包。显式预检、未到 T0、开放时间不明或正式资料不足时只走第 3 节，报告缺口和下一次检查条件，不自行安排写任务。已正式上线的历史集合修复可用既有正式发布证据确认已开放。
4. 正式执行前检查并行任务。`deck-meta` 若已开始写入，先协调共用文件的写入顺序，再基于最新默认分支复核，不能强行停止其他任务。只做上游时省略下游准备、文章、Meta、下游发布和 IndexNow。

### 环境与凭据

- 只读阶段检查工具版本、锁文件和可用配置来源。获准使用凭据后，优先使用已有进程环境。必要时从已核实的原仓 `.env.local` 定向读取 `OPENAI_API_KEY`，从本机受信任的环境配置（如 `~/.zshrc`）定向加载 `CLOUDFLARE_ACCOUNT_ID`、`CLOUDFLARE_API_TOKEN`。只向需要的子进程传递对应变量，不执行整份配置、不用 `eval`、不复制密钥文件。只输出可用性和脱敏错误。模型列表可读不代表视觉调用成功，读桶不证明有写权限。
- 仅在进入实现后，从最新远端基线建立隔离工作树，保留原工作树与已有审计产物。按仓库锁文件恢复依赖。根目录执行 `pnpm install --frozen-lockfile`，在 `server/` 执行 `bun install --frozen-lockfile` 和 `bun run compile` 后再跑根目录 `pnpm run validate`、`pnpm test` 及 `server/` 的 `bun run validate`。若 Bun 无法读取锁文件，按 Dockerfile 与锁文件选择兼容的临时版本，仅为本次进程设置 PATH 并复核版本，不改全局工具或重写锁文件。`tcgp` 按其依赖指南单独恢复。

## 3. T−24h 战前只读预检模式（可选）

显式预检可随时运行。只报告现状，使用只读命令，不运行会落盘的导入、构建或发布脚本。仅上游时跳过下游条目。

1. **双仓基线干净对齐**：检查 `wsgtcyx/cards-database`（`master`）与 `wsgtcyx/tcgp`（`main`）当前分支、状态和远端同步情况；若存在未提交改动或并行工作树，保留原状并规划隔离 worktree。
2. **官方事实与素材预核**：复核官方 T0、上游 9 语（`en`、`de`、`es`、`fr`、`it`、`pt-br`、`ja`、`zh-tw`、`ko`）+ 下游 10 语（含 `yue` 独立配置与文案）矩阵、单包/多包结构、数据源可达性，以及官方高清 16:9 横幅（≥1280×720）与图标来源。
3. **凭据与 R2 只读预检**：在授权范围内按[图片语言与 R2](end-to-end-playbook.md#3-图片语言与-r2)分别报告 S3、Cloudflare 读回能力以及视觉凭据验证范围。无对象清单时不能宣布无碰撞。不得写入探测对象或发付费请求。
4. **每日 `deck-meta` 写窗口协调**：核对 `tcgp` 当日每日 `deck-meta` 调度窗口，确认错峰策略（先完成新包双仓合入与生产验收，再从最新 `main` 运行当日 Meta，避免两套任务基于不一致的卡表修改共享数据）。
5. **隔离环境就位**：确认隔离工作树、证据输出目录、本地生产预览端口以及两仓健康信号（上游 API 与 `tcgp` `/healthz`）可用；若发现关键事实未定、必需权限缺失或保护规则阻塞，记录具体阻塞与证据并提前通知发布负责人。

## 4. Day-0 四阶段时间检查点与执行闭环

总体目标为 **T+2 至 T+3 小时**完成双仓发布、生产验收与 IndexNow 首轮提交。时间窗用于节奏协作；任何事实、语言、资源或发布门禁未通过时，如实记录耗时与阻塞，绝不放宽门禁。

### T0 至 T+30 分钟｜锁源取证与预检

- 确认 PokeOS、RaenonX、Centro、官方公告和游戏内卡面等来源，按端到端门禁固定取证信息。
- 固定 Set ID、canonical Set 名、`official`/`total`、发布日期、稀有度、单包或多包归属及卡图/booster 素材出处。
- 启动 9 语（`en`、`de`、`es`、`fr`、`it`、`pt-br`、`ja`、`zh-tw`、`ko`）原生原图与游戏字典抽取，并对照既有 R2 对象启动碰撞预检。

### T+30 至 T+90 分钟｜9 语零缺口、R2 上传与全量校验

- **本地化优先策略**：字典优先（RaenonX / Centro / 官方表）；若遇到缺失语种、字典路由错乱（如历史 `de`/`it` 异常）或 PaddleOCR 遇到沙箱限制/空输出/限流，且已获本次复用现有 OpenAI API key 预授权，直接切换多模态图像模型视觉转录，并结合官方卡面与独立来源交叉核验（仍须全套审定与 `persist-ocr-directory.mjs` 绑定，零未审定机翻）。
- 跑通 `merge-pocket-card-sources` 与 `audit-pocket-localizations`，确保 9 语全部原生、**零英文 fallback、零 TODO、零 unresolved**，且名称/规则/图片分别满足对应语种契约（含 `ja`/`ko` 专属检查）。
- 按[图片语言与 R2](end-to-end-playbook.md#3-图片语言与-r2)完成新增上传、全量读回及公网抽检，记录实际使用的通道。

### T+90 至 T+120 分钟｜上游 API 合入验收 + 下游并行起草

- 运行 `cards-database` 全套 `validate`、`test`、`audit` 与本地 9 语 API 冒烟验证。
- 按本次授权创建 `cards-database` API PR。两仓各自在合入前执行 `$check`，修复问题后复验，核对最新 HEAD、必需检查与未解决的审查意见。获准后正常 `squash` 合入。没有 CI 记录时明确说明。
- **并行利用等待窗口**：在 `cards-database` API CI 与 Docker 构建部署的等待时间内，可提前在 `tcgp` 基于最新 `origin/main` 的隔离 worktree 预起草十语 `sets.ts`/`packs.ts`/`pack-odds.ts` 配置及同 slug 预告文章升级稿（避让每日 `deck-meta` 活跃合入窗口：先合新包、再跑当日 Meta）。
- 上游生产 API 部署就绪后，执行 9 语生产验收（Set、总卡数、首/中/末代表卡、双属性/特殊机制卡、原生名称与完整规则、booster 与卡图 URL/hash），全部通过后再执行 `tcgp` 真实同步。

### T+120 至 T+180 分钟｜`tcgp` 同步、门禁、合入与 IndexNow

- 在 `tcgp` 最新 `origin/main` 隔离 worktree 同步 9 语卡表，应用 `tcgp` 侧 `$add-set-pack-metadata`：补齐十语 `sets.ts`/`packs.ts`（`yue` 独立自然文案，卡表复用 `zh-TW`）、必填 `lib/config/pack-odds.ts`（`PACK_ODDS_PROFILE_IDS`）、`cardRarity.additions.json`、`card-entities`/`card-filter-index`（绑定真实 API SHA）、本地 3 类图片与内链。
- 运行 `scripts/check-set-species.mjs` 两阶段物种反链核验，确认 `/{lang}/tools/pack-picker` 联动及真实五卡抽包合同。
- **同 slug 预告文章原地升级（如有）**：若 `tcgp` 已发布 `locales/post/<set-slug>/` 发售前预告，按 `$optimize-tcgp-post` 原地升级为发售日攻略，**保留原已发布 URL**，基于已核实数据更新十语正文、`data/posts/*.json`、`public/llms.txt` 与 Set/Pack/Card 双向内链。
- 完成 `tcgp` 专项测试、全量 `pnpm test`、`pnpm run lint`、`pnpm run type-check`、`git diff --check`、隔离 `pnpm run build` 与桌面（1440×1000）/移动（390×844）渲染实测后，创建中文 PR；仅当获本次自动合入授权时，在复核最新 `origin/main`、完整写集、门禁与审核线程后正常 `squash` 合入（GitHub 保护或门禁阻止时停止并报告具体原因，禁止绕过）。
- 以 `tcgp` 合并 SHA 和本次独立 `--out-dir` 运行 `scripts/verify-set-release-production.mjs verify`（含 `--wait-healthz`）验收十语 Set、Pack、Post（如有）、Pack Picker、Home 与代表性或全部单卡。若运行 `check-pro-release.mjs`，按已批准的部署配置确定是否带 `--expect-pilot`，核对实况，不能为通过检查改开关。
- 仅在生产验收通过且获得 IndexNow 授权后，以同一目录、同一 SHA 和同一目标运行 `submit`，依次提交 Priority 1（枢纽/配置页）和 Priority 2（单卡）批次。遇到 `429` 按 `Retry-After` 等待，遇到拒绝、连接中断或 `UNKNOWN` 立刻停止后续批次并核对收据。

## 5. 交付报告清单

每次 Day-0 发布收尾时分别报告：

- `wsgtcyx/cards-database` 与 `wsgtcyx/tcgp` 各自的 PR 链接、分支与合并 SHA（或未合入原因）；
- 上游生产 API 9 语验收结果（`nameLocales`/`ruleLocales`/`imageLocales`、总数与代表卡）；
- R2 对象总量、碰撞预检结果、实际读回通道与全量 SHA-256 台账路径；
- `tcgp` 本地门禁、构建、预览实测与生产验收报告路径；
- IndexNow 实际提交批次、HTTP 状态（`200`/`202`）与 `indexnow-receipt.json` 路径；
- 双仓最终 worktree/分支状态及任何剩余待办（如 Day+1 Meta 追踪或后续物种页门槛观察）。
