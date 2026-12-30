#!/bin/bash
# =========================================================
# 宝塔计划任务：每日同步 GitHub Topics / Trending 数据到网站目录
# 用法：bash /www/wwwroot/vibe-dictionary/server/sync-topics.sh
# 前置条件：GitHub 仓库为公开仓库，且 .github/workflows/topics-daily.yml 已生效
# =========================================================

WEBROOT="/www/wwwroot/vibe-dictionary"
REPO="YOUR_GITHUB_USER/YOUR_REPO"   # ← 改成你的 GitHub 仓库，例如 sentxi/vibe-coding-dictionary
BRANCH="main"

sync_one() {
  local FILE="$1" MARK="$2"
  local TARGET="$WEBROOT/data/$FILE"
  local TMP="/tmp/vc-${FILE}-$$.js"
  local URLS=(
    "https://raw.githubusercontent.com/$REPO/$BRANCH/data/$FILE"
    "https://cdn.jsdelivr.net/gh/$REPO@$BRANCH/data/$FILE"
  )
  local OK=0
  for URL in "${URLS[@]}"; do
    if curl -fsSL --connect-timeout 12 --max-time 45 "$URL" -o "$TMP"; then
      if grep -q "$MARK" "$TMP"; then
        OK=1
        echo "[$FILE] 下载成功：$URL"
        break
      fi
    fi
    echo "[$FILE] 失败，尝试下一个源：$URL"
  done
  if [ "$OK" -ne 1 ]; then
    echo "[$FILE] ERROR: 所有源均失败，保留线上旧数据不动"
    rm -f "$TMP"
    return 1
  fi
  if [ -f "$TARGET" ]; then cp -f "$TARGET" "$TARGET.bak"; fi
  mv -f "$TMP" "$TARGET"
  echo "[$FILE] 已同步到 $TARGET ($(wc -c < "$TARGET") bytes)"
}

FAIL=0
sync_one "topics.js" '"topics"' || FAIL=1
sync_one "trending.js" '"periods"' || FAIL=1
exit "$FAIL"
