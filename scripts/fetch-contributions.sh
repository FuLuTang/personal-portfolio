#!/usr/bin/env bash
# Collects GitHub stats for GITHUB_USER and writes them to data/contributions.json:
#   - pull requests and issues opened in repositories owned by someone else
#   - total release asset downloads across public owned repositories (plus the
#     list of repos that have releases, so the browser can refresh download
#     counts live without hard-coding repo names)
#   - active days in the last 365 days from the public contribution calendar
# Runs in the "Update GitHub contributions" workflow (daily) and locally with `gh`.
set -euo pipefail

# Repositories that are not "someone else's project" even though another account
# owns them: school team projects hosted on a teammate's account. Pull requests
# there are my own team's work, so they are not counted as community contributions.
EXCLUDE_REPOS='[
  "yassine9-1/neon_uno"
]'

USER_NAME="${GITHUB_USER:-FuLuTang}"
OUT="${1:-data/contributions.json}"
mkdir -p "$(dirname "$OUT")"

search() {
  # $1 = issue type (pr | issue); prints a JSON array, newest first
  gh api -X GET search/issues \
    -f q="author:${USER_NAME} type:$1 -user:${USER_NAME}" \
    -f sort=created -f order=desc -f per_page=100 \
    --jq '[.items[] | {
        repo: (.repository_url | sub("^.*/repos/"; "")),
        title: .title,
        url: .html_url,
        number: .number,
        state: (if .pull_request.merged_at then "merged" else .state end),
        created: .created_at[0:10],
        closed: (.closed_at // "" | .[0:10])
      }]'
}

# drop the excluded repositories
keep() { jq -c --argjson skip "$EXCLUDE_REPOS" '[.[] | select(.repo as $r | $skip | index($r) | not)]'; }

# Drop unmerged PRs whose latest ClosedEvent actor is USER_NAME (self-closed /
# withdrawn / duplicate PRs).
drop_self_closed_prs() {
  local input out="[]" item repo owner name num actor
  input="$(cat)"
  while IFS= read -r item; do
    if [ "$(printf '%s' "$item" | jq -r '.state')" = "closed" ]; then
      repo="$(printf '%s' "$item" | jq -r '.repo')"
      owner="${repo%%/*}"
      name="${repo#*/}"
      num="$(printf '%s' "$item" | jq -r '.number')"
      actor="$(gh api graphql \
        -f owner="$owner" -f name="$name" -F num="$num" \
        -f query='query($owner: String!, $name: String!, $num: Int!) {
          repository(owner: $owner, name: $name) {
            pullRequest(number: $num) {
              timelineItems(itemTypes: [CLOSED_EVENT], last: 1) {
                nodes { ... on ClosedEvent { actor { login } } }
              }
            }
          }
        }' --jq '.data.repository.pullRequest.timelineItems.nodes[0].actor.login // ""')"
      if [ "$(printf '%s' "$actor" | tr '[:upper:]' '[:lower:]')" = "$(printf '%s' "$USER_NAME" | tr '[:upper:]' '[:lower:]')" ]; then
        continue
      fi
    fi
    out="$(jq -c --argjson it "$item" '. + [$it]' <<<"$out")"
  done < <(printf '%s' "$input" | jq -c '.[]')
  printf '%s\n' "$out"
}

# Release download stats across all public owned repositories (works with the
# default GITHUB_TOKEN in Actions). Step 1 finds repos that have at least one
# release via a lightweight GraphQL query; Step 2 paginates each repo's REST
# releases endpoint so download counts are never truncated by GraphQL node limits.
release_stats() {
  local repos_json repo total=0 sum
  repos_json="$(gh api graphql \
    -f login="$USER_NAME" \
    -f query='query($login: String!, $endCursor: String) {
      user(login: $login) {
        repositories(first: 100, after: $endCursor, ownerAffiliations: OWNER, privacy: PUBLIC) {
          pageInfo { hasNextPage endCursor }
          nodes {
            nameWithOwner
            releases { totalCount }
          }
        }
      }
    }' --paginate --slurp | jq -c '
      [.[].data.user.repositories.nodes[] | select(.releases.totalCount > 0) | .nameWithOwner] | unique | sort
    ')"

  while IFS= read -r repo; do
    [ -z "$repo" ] && continue
    sum="$(gh api --paginate "repos/${repo}/releases?per_page=100" --jq '[.[].assets[].download_count] | add // 0' | jq -s 'add // 0')"
    total=$((total + sum))
  done < <(printf '%s' "$repos_json" | jq -r '.[]')

  jq -nc --argjson downloads "$total" --argjson releaseRepos "$repos_json" \
    '{downloads: $downloads, releaseRepos: $releaseRepos}'
}

# Active days from the public contribution calendar HTML (matches the calendar
# image on the page and respects the user profile "private contributions" toggle).
active_days() {
  local html=""
  if html="$(curl -fsSL --max-time 20 "https://github.com/users/${USER_NAME}/contributions" 2>/dev/null)"; then
    printf '%s' "$html" | python3 -c '
import re, sys
from datetime import datetime, timedelta, timezone
html = sys.stdin.read()
pairs = re.findall(r"data-date=\"(\d{4}-\d{2}-\d{2})\"[^>]*data-level=\"([0-4])\"", html)
if not pairs:
    pairs = [(d, l) for l, d in re.findall(r"data-level=\"([0-4])\"[^>]*data-date=\"(\d{4}-\d{2}-\d{2})\"", html)]
if not pairs:
    print("null")
    raise SystemExit(0)
today = datetime.now(timezone.utc).date()
cutoff = today - timedelta(days=364)
win = [(d, l) for d, l in pairs if cutoff.isoformat() <= d <= today.isoformat()]
print(sum(1 for _, l in win if l != "0"))
'
    return 0
  fi
  # Fall back to the previous cached value if the calendar page is temporarily unavailable
  if [ -f "$OUT" ]; then
    jq -r '.activeDays // "null"' "$OUT"
  else
    echo "null"
  fi
}

prs="$(search pr | keep | drop_self_closed_prs)"
issues="$(search issue | keep)"
rel_json="$(release_stats)"
downloads="$(printf '%s' "$rel_json" | jq -r '.downloads')"
release_repos="$(printf '%s' "$rel_json" | jq -c '.releaseRepos')"
active="$(active_days)"
updated="$(date -u +%Y-%m-%d)"

# one key per line, so the workflow can ignore a change on the "updated" line alone
printf '{\n"user": "%s",\n"updated": "%s",\n"downloads": %s,\n"releaseRepos": %s,\n"activeDays": %s,\n"prs": %s,\n"issues": %s\n}\n' \
  "$USER_NAME" "$updated" "$downloads" "$release_repos" "$active" "$prs" "$issues" > "$OUT"

echo "Wrote $OUT"
