import { expect, it } from 'vitest';
import { localRange } from '@/lib/history/data';
it('rejects an end time before the start time', () => expect(() => localRange(new Date(2026, 10, 11), '12:00', '08:00')).toThrow());
it('end of day selects the next local midnight', () => { const r = localRange(new Date(2026, 10, 11), '00:00', '24:00'); expect(Date.parse(r.end) - Date.parse(r.start)).toBe(new Date(2026,10,12).getTime()-new Date(2026,10,11).getTime()); });
