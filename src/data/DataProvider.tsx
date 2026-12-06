import { createContext, use, useMemo, type ReactNode } from 'react';
import type { KivumiDatabase } from './db';
import { createBlocksRepository, type BlocksRepository } from './repositories/blocks';

export interface Repositories {
  blocks: BlocksRepository;
}

const DataContext = createContext<Repositories | null>(null);

/** Gives every feature the repositories of one database. Tests pass a fake-indexeddb database. */
export function DataProvider({ db, children }: { db: KivumiDatabase; children: ReactNode }) {
  const repositories = useMemo<Repositories>(() => ({ blocks: createBlocksRepository(db) }), [db]);
  return <DataContext value={repositories}>{children}</DataContext>;
}

/** The repositories: the only way features read and write data. */
export function useRepositories(): Repositories {
  const repositories = use(DataContext);
  if (!repositories) throw new Error('useRepositories needs a <DataProvider> around the app');
  return repositories;
}
