import type { Block, NewBlock } from '../../core/block';
import type { KivumiDatabase } from '../db';

/** The only way features read and write blocks. */
export interface BlocksRepository {
  create(block: NewBlock): Promise<Block>;
  get(id: string): Promise<Block | undefined>;
  /** Changes some fields of a block and returns the new version. */
  update(id: string, changes: Partial<NewBlock>): Promise<Block>;
  remove(id: string): Promise<void>;
}

export function createBlocksRepository(db: KivumiDatabase): BlocksRepository {
  return {
    async create(block) {
      const created: Block = { id: crypto.randomUUID(), ...block };
      await db.blocks.add(created);
      return created;
    },

    get: (id) => db.blocks.get(id),

    async update(id, changes) {
      return db.transaction('rw', db.blocks, async () => {
        const current = await db.blocks.get(id);
        if (!current) throw new Error(`Block "${id}" does not exist`);
        const updated: Block = { ...current, ...changes, id };
        await db.blocks.put(updated);
        return updated;
      });
    },

    remove: (id) => db.blocks.delete(id),
  };
}
