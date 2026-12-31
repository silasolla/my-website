#!/bin/bash
input=$(cat)
jq -r '.tool_input.command' <<<"$input" | grep -qE 'git[^|;&]* commit' || exit 0

cd "$CLAUDE_PROJECT_DIR" || exit 0
files=('*.astro' '*.ts' '*.js' '*.mjs' '*.css')

# 編集とコミットを 1 コマンドで行うと直前の検査では見えないため，直後にも見る
if [ "$(jq -r .hook_event_name <<<"$input")" = PreToolUse ]; then
  diff=$(git diff -U0 HEAD -- "${files[@]}")
else
  diff=$(git show --format= -U0 HEAD -- "${files[@]}")
fi

seen="$(git rev-parse --absolute-git-dir)/claude-seen-comments"
touch "$seen"
new=$(awk '/^\+\+\+ /{f=substr($0,7);next} /^\+/{print f ": " substr($0,2)}' <<<"$diff" |
  grep -E ': [[:space:]]*(//|/\*|<!--)|[^:](//|/\*|<!--)' | grep -vxFf "$seen")
[ -z "$new" ] && exit 0

# 一度見せた行は通す．残すと判断したコメントでコミットできなくなるのを防ぐ
echo "$new" >>"$seen"
{
  echo "コミットに次のコメントの追加が含まれます．CLAUDE.md の「コメント・docs を書くとき」に照らし，経緯や what の説明なら消してください．残すなら，そのままもう一度コミットできます (コミット済みなら対応不要)．"
  echo "$new"
} >&2
exit 2
