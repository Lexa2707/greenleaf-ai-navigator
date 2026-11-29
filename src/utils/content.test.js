import { describe, it, expect } from 'vitest';
import { buildContent } from './content';
import { analyzeAudience } from './analyzer';

const profile = {
  type: 'Коллектив',
  age: '36–50',
  gender: 'Женский',
  region: 'Екатеринбург',
  name: 'Алексей',
  pains: ['sedentary', 'stress'],
};

// REQ-3 · FR-CONTENT-002/003 · FE-013
describe('buildContent — генерация текстового контента', () => {
  const strategy = analyzeAudience(profile)[0];

  it('TC-GEN-01: скрипт содержит выбранную боль и имя партнёра', () => {
    const text = buildContent('script', profile, strategy);

    expect(text.toLowerCase()).toContain('сидячая работа');
    expect(text).toContain('Алексей');
    expect(text).toContain('[Призыв к действию]');
  });

  it('TC-GEN-02: три типа контента дают структурно разный текст', () => {
    const script = buildContent('script', profile, strategy);
    const avatar = buildContent('avatar', profile, strategy);
    const post = buildContent('post', profile, strategy);

    expect(script).not.toBe(avatar);
    expect(avatar).not.toBe(post);
    expect(script).not.toBe(post);

    expect(avatar).toContain('[Раскадровка]');
    expect(post).toContain('#Greenleaf');
    expect(script).not.toContain('#Greenleaf');
  });
});