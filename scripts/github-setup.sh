#!/usr/bin/env bash
# One-time GitHub setup for Kivumi: phase milestones and the "Kivumi" Projects board with its fields.
# Usage: scripts/github-setup.sh <owner>/<repo>
# Needs gh 2.94+ logged in with the project scope:  gh auth refresh -s project
# Steps GitHub only offers in the web UI are listed at the end (and in docs/SETUP.md).
set -euo pipefail

REPO="${1:?usage: scripts/github-setup.sh <owner>/<repo>}"
OWNER="${REPO%%/*}"

echo "Milestones (one per phase)"
for title in \
  "Phase 0 · Foundation" \
  "Phase 1 · Core planner" \
  "Phase 2 · Shared planner" \
  "Phase 3 · Native reminders and alarm" \
  "Phase 4 · Extensions"; do
  if gh api "repos/$REPO/milestones" -f title="$title" --silent 2>/dev/null; then
    echo "  created: $title"
  else
    echo "  skipped (exists?): $title"
  fi
done

echo "Projects board"
NUMBER=$(gh project create --owner "$OWNER" --title "Kivumi" --format json --jq .number)
echo "  created project #$NUMBER"
gh project link "$NUMBER" --owner "$OWNER" --repo "$REPO" \
  || echo "  could not link automatically: link it under the project's Settings > Manage access"

field() {
  gh project field-create "$NUMBER" --owner "$OWNER" --name "$1" \
    --data-type SINGLE_SELECT --single-select-options "$2" >/dev/null
  echo "  field: $1 ($2)"
}
field "Phase" "0,1,2,3,4"
field "Module" "calendar,routines,reminders,clock,focus,sync,platform,board"
field "Platform" "web,Android,iOS,all"
field "Size" "S,M,L"

cat <<EOF

Done. Finish these in the GitHub web UI:
  1. Account settings > Planning > Issue types: add "Story" (Feature, Task, Bug exist already).
  2. Project #$NUMBER > Settings > Status field: set options to Backlog, Ready, In progress, In review, Done.
  3. Project #$NUMBER > Workflows: turn on "Auto-add to project" (this repo), "Item closed" -> Done,
     "Pull request merged" -> Done, and set new items to Backlog.
  4. Repo settings > Branches: protect main, require a pull request and the "build" check.
     Don't require approvals: Claude merges its own PRs when the merge checklist passes.
EOF
