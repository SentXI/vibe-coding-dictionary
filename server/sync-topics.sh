#!/bin/bash
# =========================================================
# 宝塔计划任务：定时同步 GitHub Topics / Trending 数据到网站目录
# 用法：bash /www/scripts/sync-topics.sh
# 建议：宝塔计划任务每 30 分钟执行一次（*/30 * * * *）
#       GitHub Actions 的 schedule 触发常有数小时延迟，单次 07:00 同步会漏掉当天更新；
#       高频轮询 + 内容不变不覆盖，可做到 Actions 完成后半小时内自动上线。
# 前置条件：GitHub 仓库为公开仓库，且 .github/workflows/topics-daily.yml 已生效
# =========================================================

WEBROOT="/www/wwwroot/vibe_dictionary"
BACKUP_DIR="/www/backup/vibe_dictionary_data"   # 备份放在网站目录之外，避免被公网访问
REPO="SentXI/vibe-coding-dictionary"   # 与 GitHub 仓库保持一致
BRANCH="main"

# 提取文件里的「更新时间：YYYY-MM-DD HH:MM」用于比较新旧（格式固定，可直接字符串比较）
extract_ts() {
  grep -m1 "更新时间" "$1" 2>/dev/null | sed 's/.*更新时间：//; s/（.*//' | tr -d '\r'
}

sync_one() {
  local FILE="$1" MARK="$2"
  local TARGET="$WEBROOT/data/$FILE"
  local TMP="/tmp/vc-${FILE}-$$.js"
  local TARGET_TS=""
  [ -f "$TARGET" ] && TARGET_TS="$(extract_ts "$TARGET")"

  # 源按可信度排序：raw 实时、API 实时、jsDelivr 有 12h CDN 缓存（仅作兜底）
  local OK=0
  for SRC in raw api jsdelivr; do
    rm -f "$TMP"
    case "$SRC" in
      raw)
        URL="https://raw.githubusercontent.com/$REPO/$BRANCH/data/$FILE"
        curl -fsSL --connect-timeout 12 --max-time 45 "$URL" -o "$TMP" || true
        ;;
      api)
        URL="https://api.github.com/repos/$REPO/contents/data/$FILE?ref=$BRANCH"
        curl -fsSL --connect-timeout 12 --max-time 45 \
          -H "Accept: application/vnd.github.raw" -H "User-Agent: sentxi-sync" \
          "$URL" -o "$TMP" || true
        ;;
      jsdelivr)
        URL="https://cdn.jsdelivr.net/gh/$REPO@$BRANCH/data/$FILE"
        # 先请求 purge 让 CDN 主动回源，失败也不影响后续下载
        curl -fsS --connect-timeout 10 --max-time 20 "https://purge.jsdelivr.net/gh/$REPO@$BRANCH/data/$FILE" >/dev/null 2>&1 || true
        curl -fsSL --connect-timeout 12 --max-time 45 "$URL" -o "$TMP" || true
        ;;
    esac

    if [ ! -s "$TMP" ] || ! grep -q "$MARK" "$TMP"; then
      echo "[$FILE] $SRC 源不可用，尝试下一个源"
      continue
    fi

    # 新鲜度校验：CDN 可能返回旧缓存，禁止用旧数据覆盖线上新数据
    local NEW_TS; NEW_TS="$(extract_ts "$TMP")"
    if [ -n "$TARGET_TS" ] && [ -n "$NEW_TS" ] && [ "$NEW_TS" \< "$TARGET_TS" ]; then
      echo "[$FILE] $SRC 源内容偏旧（$NEW_TS < 线上 $TARGET_TS），丢弃该源"
      continue
    fi

    OK=1
    echo "[$FILE] 下载成功：$URL（更新时间 $NEW_TS）"
    break
  done

  if [ "$OK" -ne 1 ]; then
    echo "[$FILE] ERROR: 所有源均失败或内容偏旧，保留线上旧数据不动"
    rm -f "$TMP"
    return 1
  fi
  if [ -f "$TARGET" ] && cmp -s "$TMP" "$TARGET"; then
    echo "[$FILE] 内容无变化，跳过覆盖"
    rm -f "$TMP"
    return 0
  fi
  if [ -f "$TARGET" ]; then
    mkdir -p "$BACKUP_DIR"
    cp -f "$TARGET" "$BACKUP_DIR/$FILE.bak"
  fi
  mv -f "$TMP" "$TARGET"
  echo "[$FILE] 已同步到 $TARGET ($(wc -c < "$TARGET") bytes)"
}

FAIL=0
sync_one "topics.js" '"topics"' || FAIL=1
sync_one "trending.js" '"periods"' || FAIL=1
exit "$FAIL"
