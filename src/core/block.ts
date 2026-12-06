/**
 * A block of time in a space: "Development time", "Cooking", "Laundry".
 * A block without start and end is an inbox task, waiting to be planned.
 * More fields (assignees, private, template, repeat rule, reminders) arrive with their stories.
 */
export interface Block {
  id: string;
  /** The space the block belongs to; "personal" until spaces arrive in Phase 2. */
  spaceId: string;
  title: string;
  /** UTC ISO time, e.g. "2027-03-30T07:00:00.000Z". */
  start?: string;
  /** UTC ISO time. */
  end?: string;
  /** IANA time zone the block was planned in, e.g. "Europe/Brussels". */
  timeZone: string;
}

export type NewBlock = Omit<Block, 'id'>;
