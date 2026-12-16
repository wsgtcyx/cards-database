# Pocket API 全量验收

从 `cards-database` 根目录执行。使用与 `server/` 编译相同的 Bun。先完成[审定导入](manifest.md)和 `bun run compile`，确保 `server/generated/` 来自本次候选。工具直接读取编译产物和搜索、关系实现，不会启动服务。默认读取 `meta/pocket-source-reviews/$ID/$ID.{source-config,reviewed-raw}.json`，也可用 `--set-config`、`--reviewed-cards` 指定同格式的本次输入。旧归档缺少完整原生规则、图片或分包资料时先核实缺口。

## 本地与切换前

`$LOCAL_API` 是已启动的本地 API 原点，例如 `http://127.0.0.1:3000`。`$SITE` 指向 `tcgp` 工作树，`$OLD_SITE_SHA` 是已核实正在服务的旧站完整提交，必须能在该仓库读取。`$CANDIDATE_SHA` 取自包含审定数据的本地候选提交。修改数据或编译逻辑后重建并重新验收。输出路径使用本次独立目录下的新文件。

```sh
verify=.agents/skills/sync-pocket-set/scripts/verify-pocket-api.mjs
API_ROOT=$PWD
CANDIDATE_SHA=$(git rev-parse HEAD)
bun "$verify" --set-id "$ID" --source-head "$CANDIDATE_SHA" --local-api "$LOCAL_API" --output "$RUN/api-local.json"
bun "$verify" --set-id "$ID" --source-head "$CANDIDATE_SHA" --offline --site "$SITE" --old-site-head "$OLD_SITE_SHA" \
  --output "$RUN/api-cutover.json"
```

第二条命令以候选 API 全目录和旧版 `locales/card/*.json` 做静态对照，保留 A1 短编号，检查每种语言的详情入口。`cutover.missingByLocale` 包含全部缺口，另列目录中首个缺口和能复现的旧卡同名关联样例。可把 `--offline` 换为 `--local-api "$LOCAL_API"` 同时实测本地 HTTP。只有上游在范围内时省略站点步骤。

退出码 `2` 表示旧版卡表缺路由，报告保留 `passed: false`。先按[发布顺序](day0-launch-playbook.md#发布顺序)检查兼容保护和实际旧站目录翻页、筛选与关联链接，未排除坏链风险前不要切换。静态对照无法判断运行时过滤、缓存或 SSR 结果。其他非零退出表示输入或接口校验失败，修复后另存报告。

若确有坏链，在本次授权范围内优先复用现有版本隔离，或让旧客户端仅展示有详情路由的结果。校验分页数量、总数、筛选、详情关联和缓存，避免简单丢弃结果造成空页。单独验收兼容部署并保留实测报告，随后仍按 API 数据先上线、验收通过再发布新站的顺序执行。

## 生产与下游绑定

`$API_SHA` 取自已核实的上游合入和部署记录。核对本地编译内容与该提交一致，保持本地 API 可用。生产地址仅传 HTTPS 原点，不带 `/v2`、查询串或凭据。

```sh
PRODUCTION_API=https://api.pokemontcgpocket.app
bun "$verify" --set-id "$ID" --local-api "$LOCAL_API" --production-api "$PRODUCTION_API" \
  --source-head "$API_SHA" --output "$RUN/api-production.json"
```

涉及网站时先按下游 `$add-set-pack-metadata` 使用本地报告和候选 SHA 同步。生产验收通过后仅用同一同步脚本绑定真实响应，复算 `dataSha256`。省略 `--write` 预览并核实变更范围，再按授权写入、复验网站卡表、分包和索引。

```sh
(cd "$SITE" && node scripts/sync-pocket-set.mjs --set-id "$ID" --upstream "$API_ROOT" \
  --source-head "$API_SHA" --api-audit "$RUN/api-production.json" --production --write)
bun "$verify" --set-id "$ID" --offline --site "$SITE" --source-head "$API_SHA" \
  --output "$RUN/api-binding.json"
```

绑定时对照生产报告的 `sourceHead`、`configSha256`、`reviewedCardsSha256`、`dataSha256` 和各语 `responsesSha256`。首次生产验收省略 `--site`，等待下游完成版本绑定再检查网站。输入或编译产物已变时重新跑生产验收。API 本身没有返回部署 SHA，工具核对提供的 SHA 与索引，不能独立证明部署身份。

## 证据边界

- 各语言核对编译 ID 集、目录总数、首卡原名检索、Set 和每包精确分页成员、共享及不可抽印次、卡图与包装 URL、规则、每张详情及关系。英语另读全目录分页，按网站筛选索引的字段和顺序复算 `dataSha256`。图片字节另走 [R2 验收](r2.md)。
- HTTP 模式只发 GET，拒绝重定向和非 200。每个响应与本地编译或实际查询函数的 JSON 比较，详情只排除受 Git 历史影响的顶层 `updated` 并单列差异数。各语响应摘要取按路由排序的 `[路由, 内容 SHA-256]` 列表的 JSON 摘要，内容按编译端键顺序序列化。
- `--offline` 仅回放编译数据。只有 `mode=production`、`passed=true` 且 `localHttpVerified` 与 `productionHttpVerified` 都为真才是生产 API 验收。`siteBindingVerified` 仅覆盖本地网站数据绑定。
