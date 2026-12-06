import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { openDatabase, type KivumiDatabase } from '../db';
import { createBlocksRepository, type BlocksRepository } from './blocks';

let db: KivumiDatabase;
let blocks: BlocksRepository;

beforeEach(() => {
  db = openDatabase({ blocks: 'id, spaceId, start' }, `test-${crypto.randomUUID()}`);
  blocks = createBlocksRepository(db);
});
afterEach(async () => {
  await db.delete();
});

const developmentTime = {
  spaceId: 'personal',
  title: 'Development time',
  start: '2027-03-30T07:00:00.000Z',
  end: '2027-03-30T08:30:00.000Z',
  timeZone: 'Europe/Brussels',
};

describe('blocks repository', () => {
  it('creates a block with a new id and reads it back', async () => {
    const created = await blocks.create(developmentTime);

    expect(created.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(created).toMatchObject(developmentTime);
    expect(await blocks.get(created.id)).toEqual(created);
  });

  it('gives every block its own id', async () => {
    const first = await blocks.create(developmentTime);
    const second = await blocks.create(developmentTime);
    expect(first.id).not.toBe(second.id);
  });

  it('stores an inbox task: a block without start and end', async () => {
    const task = await blocks.create({ spaceId: 'personal', title: 'Renew passport photos', timeZone: 'Europe/Brussels' });
    expect(await blocks.get(task.id)).toEqual(task);
    expect(task.start).toBeUndefined();
  });

  it('updates a block and returns the new version', async () => {
    const created = await blocks.create(developmentTime);
    const moved = await blocks.update(created.id, { start: '2027-03-30T12:00:00.000Z', end: '2027-03-30T13:30:00.000Z' });

    expect(moved).toEqual({ ...created, start: '2027-03-30T12:00:00.000Z', end: '2027-03-30T13:30:00.000Z' });
    expect(await blocks.get(created.id)).toEqual(moved);
  });

  it('refuses to update a block that does not exist', async () => {
    await expect(blocks.update('missing', { title: 'x' })).rejects.toThrow('Block "missing" does not exist');
  });

  it('deletes a block', async () => {
    const created = await blocks.create(developmentTime);
    await blocks.remove(created.id);
    expect(await blocks.get(created.id)).toBeUndefined();
  });

  it('returns nothing for an unknown id', async () => {
    expect(await blocks.get('missing')).toBeUndefined();
  });
});
