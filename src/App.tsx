import { useState } from 'react';
import type { Registry } from './core/registry';

export function App({ registry }: { registry: Registry }) {
  const [activeId, setActiveId] = useState(registry.modules[0]?.id);
  const active = activeId ? registry.get(activeId) : undefined;

  return (
    <div className="min-h-dvh bg-white text-neutral-900">
      <header className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
        <h1 className="text-xl font-semibold tracking-tight">Kivumi</h1>
        <nav aria-label="Modules">
          <ul className="flex gap-2">
            {registry.modules.map((module) => (
              <li key={module.id}>
                <button
                  type="button"
                  aria-current={module.id === activeId ? 'page' : undefined}
                  onClick={() => setActiveId(module.id)}
                  className="rounded-md px-3 py-1.5 text-sm aria-[current=page]:bg-neutral-900 aria-[current=page]:text-white"
                >
                  {module.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main>{active ? <active.View /> : null}</main>
    </div>
  );
}
