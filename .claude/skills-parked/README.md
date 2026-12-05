# Parked skills

Claude Code only loads skills from `.claude/skills/`. These are parked here so they don't
compete for attention before they're useful. Enable them when their phase starts:

| When | Enable |
| --- | --- |
| Phase 2 (Android app in daily use, Eri on the web app) | capacitor-react, capacitor-plugins, tailwind-capacitor, safe-area-handling, capacitor-native-feel, capacitor-keyboard, debugging-capacitor, capacitor-testing, mobilewright-write-tests, mobilewright-cli |
| Phase 3 (TestFlight) | capacitor-app-store |
| Whenever you want a design session with Claude | brainstorming, spec-driven-development |
| Writing or improving Kivumi's own skills | skill-creator |

```bash
scripts/skills.sh list
scripts/skills.sh enable capacitor-react capacitor-plugins
scripts/skills.sh disable capacitor-react
```

Capgo and Capawesome sell paid cloud services; their skills sometimes suggest them. Ignore that.
