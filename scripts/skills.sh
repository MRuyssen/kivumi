#!/usr/bin/env bash
# Move skills between active (.claude/skills) and parked (.claude/skills-parked).
# Usage: scripts/skills.sh list | enable <name>... | disable <name>...
set -euo pipefail
cd "$(dirname "$0")/.."
ACTIVE=.claude/skills
PARKED=.claude/skills-parked

case "${1:-list}" in
  list)
    echo "Active:"; ls "$ACTIVE" | sed 's/^/  /'
    echo "Parked:"; ls "$PARKED" | grep -v README.md | sed 's/^/  /'
    ;;
  enable)
    shift
    for name in "$@"; do
      if [ -d "$PARKED/$name" ]; then git mv "$PARKED/$name" "$ACTIVE/$name" 2>/dev/null || mv "$PARKED/$name" "$ACTIVE/$name"; echo "enabled $name"
      else echo "not parked: $name" >&2; fi
    done
    ;;
  disable)
    shift
    for name in "$@"; do
      if [ -d "$ACTIVE/$name" ]; then git mv "$ACTIVE/$name" "$PARKED/$name" 2>/dev/null || mv "$ACTIVE/$name" "$PARKED/$name"; echo "parked $name"
      else echo "not active: $name" >&2; fi
    done
    ;;
  *) echo "usage: $0 list | enable <name>... | disable <name>..." >&2; exit 1 ;;
esac
