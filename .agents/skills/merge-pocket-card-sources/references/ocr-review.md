# 原图比对与裁切复核

先核对本次初始指令和后续答复，继承主任务的授权、限制和同一 `$RUN`。不重复请求，不传密钥。预检阶段不运行本页写入命令。

## 1. 用原图独立核对结构化候选

按游戏 ID、卡号、版本和语言对齐原生字典、官方表与独立来源。保留候选和来源，优先补齐结构化字段。每一印次都要独立核对原图，不能把代表卡的识别结果复制给同名卡。先跑十张分层样本，通过后跑全部 `001..total`。识别时不给模型看已有候选值。

在仓库根目录执行。`$RUN` 为本次任务独立目录，`$SOURCE` 为下载根目录，`$CONFIG` 含 `setId/total/ruleLocales/imageEvidence`，`$CANONICAL` 为连续英文卡表，`$CANDIDATES` 含 `setId` 和 `cards[id].locales[locale]`。将缺失值留空，保留 canonical 字段形状。`$RUN/downloads.json` 使用 `sync-localized-card-images` 的 `records` 数组，每项含 `id`、`locale`、相对 `path`、`sourceUrl`、`bytes`、`sha256`。这里的文件是实际识别原图。

```sh
ID=$(jq -r .setId "$CONFIG")
TOTAL=$(jq -r .total "$CONFIG")
LOCALES=$(jq -r '.ruleLocales | join(",")' "$CONFIG")
node scripts/ocr-localized-card-images.mjs \
  --downloads "$RUN/downloads.json" --source-root "$SOURCE" \
  --work-dir "$RUN/originals" --output-dir "$RUN/local" \
  --locales "$LOCALES" --skip-tesseract

review_cards() {
  node scripts/ocr-localized-card-images-review.mjs \
    --run "$RUN" --input-dir "$RUN/local" --work-dir "$RUN/originals" \
    --config "$CONFIG" --canonical "$CANONICAL" --localizations "$CANDIDATES" "$@"
}
review_cards
```

- 样本阶段在两条命令中都追加 `--cards "$PILOT_IDS"`，使用逗号分隔的完整 ID。全量去掉该参数。比对脚本按 `ruleLocales` 验证覆盖。切换批次保持 `$RUN` 不变。
- 默认使用 macOS Apple Vision，先复算本地原图。PaddleOCR 可按其专项技能独立提供旁证，未经确认其费用和数据边界时不启用外部调用。若本地无法识别、结果为空或明显不足，已获准的范围内可给第一条命令加 `--prepare-only`，只固定原图，转下一步做整图视觉转录。缺少有效整图结果时比对脚本仍输出队列并以 `2` 退出。
- `$RUN/ocr-review/gaps.json` 为自动初筛，`review.json` 对照结构化值与视觉候选。脚本仅按文字比对，数值要求整行相符。逐卡复核低置信、错误分区、同名卡、能量图标、伤害后缀、对象、条件、插画师、图鉴小字及其他来源冲突。文本命中不能单独放行。无须二次识别的字段直接保存人工裁决。

## 2. 只对缺口追加复核

从 `gaps.json` 选出需要且获准处理的条目到 `$RUN/jobs.json`，保留完整 `id/locale/sourceImageSha256`。`fields` 仅选本次所需路径。自动命中但仍有冲突或低置信的字段另列任务，注明 `"reason": "conflict"` 或 `"reason": "low-confidence"`，另存理由及证据。整图任务不带 `crop`，没有本地整图结果时必须覆盖全部待核字段。小字复核按实际像素添加 `crop`，原点为左上角，三倍放大仅供识别。不同印次只有在逐字段确认等价且已各自检查原图后，才可仅追加一个代表印次的裁切，并保留引用与理由。

```json
[
  {
    "id": "T1-001", "locale": "de", "sourceImageSha256": "<原图 SHA-256>",
    "fields": ["attacks[0].effect", "description"],
    "crop": { "left": 0, "top": 219, "width": 367, "height": 293 }
  }
]
```

`review_cards --jobs "$RUN/jobs.json"` 仅生成本地预览。复用已安装的 `sharp`（同级 `tcgp` 或 `SHARP_ENTRY`），检查 `$RUN/ocr-review/*.png` 的卡号、语种和裁切边缘。整体或局部均使用固定原图，不能用局部结果填补整图缺失。

## 3. 付费前锁定整次预算

核对当次模型、公开计价、账户适用费率与请求上限。仅在标准文本和图像输入可按同一保守上界计费、计数接口可用且能确认费用时运行。下例数字仅演示单位，**不是报价或授权**。`limitMicros` 为本次总美元数乘 `1,000,000`。每百万 token 的美元价乘 `1,000` 并向上取整，分别填入每 token 纳美元价。取能覆盖图像、未缓存输入和推理输出的上界。

```json
{
  "model": "replace-with-approved-model",
  "limitMicros": 1000000,
  "inputNanoUsd": 2000, "outputNanoUsd": 10000,
  "maxInputTokens": 4000, "maxOutputTokens": 1200,
  "concurrency": 2, "retries": 1
}
```

将核实后的配置放入 `$RUN/budget.json`。先离线查看 `pending`、`cached`、`reserveMicros`、`chargedMicros` 和 `limitMicros`。整批剩余最坏费用按 `pending × (1 + retries) × reserveMicros` 估算。只有本次明确批准的模型、图像范围、费用和凭据使用均已覆盖时，才定向注入环境变量 `OPENAI_API_KEY` 并运行第二条。不得把密钥放在命令行、文件或日志中。

```sh
review_cards --jobs "$RUN/jobs.json" --budget "$RUN/budget.json"
review_cards --jobs "$RUN/jobs.json" --budget "$RUN/budget.json" --execute
```

所有语言、样本、整图、裁切、并发工作者和重试共用 `$RUN/ocr-budget.jsonl`。离线预览和实际执行都先取 `$RUN/ocr-budget.jsonl.lock`，再写缺口、裁图、台账和汇总。遇到已有锁立即退出，保留原文件。意外退出留下锁时先核对进程、账单和未结算请求。

- 凭据只允许非空、无空格的可见 ASCII 字符。控制字符和换行会在预留前被拒绝。传输失败只记录类别或 HTTP 状态，禁止记录原始异常、请求头和响应体。
- 每次尝试在计数前按输入、输出上限预留。计数超限或其他任务已触发停止时不再发起生成。已经发出的请求仍会等待结果。有效结果按用量结算，失败、超时、取消和未知用量保留全额。
- 首次预留绑定模型、总额、单价、输入输出上限、并发和重试设置。恢复时逐行校验摘要链并按用量重算费用。配置变化、旧版缺少校验信息或账目不符时拒绝继续。摘要链用于发现误改，无法证明整份台账从未被替换或截短。保留原始台账与独立账单。
- 只有明确记录 HTTP 429 或 500–599 的任务，才可在剩余预算和重试次数内重试。401、计数超限和取消均不自动重试。请求结果未知、响应无效或只有预留记录时，整个批次暂停新增付费，先核对服务方账单和原始记录。脚本不自动冲销或解除这些限制。不得清空台账、另建目录或绕过脚本分摊支出。

恢复时使用同一台账与累积任务表，保留此前整图和裁切条目。只有卡号、语种、原图、裁切坐标、实际请求图片摘要、模型、字段和请求都匹配，才复用缓存。可只运行不含 `--execute` 的命令重新汇集已完成项。切勿把局部重跑的输入目录当成完整归档。

## 4. 审定与归档

逐项检查 `review.json`、原图和独立旁证，保留差异、理由、确切值及引用。`null`、空输出、疑似乱码和未裁决冲突都不能直接采用。OCR 是唯一旁证的语言须全量转录并逐卡逐字段复查。`missingFullImages` 必须为零。比对、持久化和生成图片证据都要求整图有非空文字。仅标注 `pass: "native"`、整图全空或只有裁片有字均不能通过。候选生成成功不表示审定通过。

保持初始候选不变，把审定结果另存为 `$CHOSEN`。在完整输入和全部人工裁决就绪后执行。`$ARCHIVE` 为本次独立归档目录，`$R2_MANIFEST` 为含 `objects` 的准备清单。

```sh
merge_scripts=.agents/skills/merge-pocket-card-sources/scripts
(
set -e
for locale in $(jq -r '.ruleLocales[]' "$CONFIG"); do
  node "$merge_scripts/persist-ocr-directory.mjs" \
    --input "$RUN/ocr-review/input/$locale" --source-images "$RUN/originals/$locale" \
    --set-id "$ID" --locale "$locale" --chosen "$CHOSEN" \
    --output "$ARCHIVE/ocr/$locale"
done
node "$merge_scripts/build-localized-image-evidence.mjs" \
  --set-id "$ID" --total "$TOTAL" --config "$CONFIG" \
  --source-root "$SOURCE" --ocr-root "$ARCHIVE/ocr" \
  --r2-manifest "$R2_MANIFEST" --output "$ARCHIVE/$ID.image-evidence.json"
)
```

按[双图绑定契约](source-contract.md#image-evidence-config)固定原图、交付图和产物摘要。所有规则语言列入 `ocrLocales`，逐卡比对 `chosen` 与最终本地化值，重跑带 `--reviewed-cards` 的语义审计。只归档脱敏证据、裁决及摘要，原始调用、账单和本机路径留在隔离目录。
