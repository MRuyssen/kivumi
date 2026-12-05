# platform/

Platform adapters: notifier, alarm and device services, each with a web and a native
(Capacitor) implementation chosen at startup. Features call these interfaces, never
Capacitor plugins directly. See docs/SPEC.md, "Architecture and modules".
