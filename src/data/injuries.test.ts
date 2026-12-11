import { describe, expect, it } from 'vitest';
import { INJURIES, PAIN_GUIDE_SOURCES, RED_FLAG_SOURCES } from './injuries';

// App Store guideline 1.4.1: health guidance needs easy-to-find citations.
describe('rehab sources', () => {
  it('every injury protocol cites at least two sources', () => {
    for (const i of INJURIES) expect(i.sources.length, i.id).toBeGreaterThanOrEqual(2);
  });
  it('every source has a title, publisher and https link', () => {
    for (const s of [...PAIN_GUIDE_SOURCES, ...RED_FLAG_SOURCES, ...INJURIES.flatMap(i => i.sources)]) {
      expect(s.title.length).toBeGreaterThan(5);
      expect(s.publisher.length).toBeGreaterThan(2);
      expect(s.url).toMatch(/^https:\/\/[^ ]+\/$|^https:\/\/www\.nice\.org\.uk\/guidance\/ng59$/);
    }
  });
});
