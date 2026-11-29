import { describe, it, expect } from 'vitest';
import { validateAudience, analyzeAudience, CRITERIA } from './analyzer';

const profile = {
  type: 'Коллектив',
  age: '36–50',
  gender: 'Женский',
  region: 'Екатеринбург',
  name: 'Алексей',
  pains: ['sedentary', 'stress'],
};

// REQ-1 · FR-INPUT-002 · FE-008
describe('validateAudience — валидация формы аудитории', () => {
  it('TC-VAL-01: отклоняет профиль без выбранных болей', () => {
    const result = validateAudience({ ...profile, pains: [] });

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.errors[0]).toMatch(/боль/i);
  });
});

// REQ-2 · FR-DECISION-002/003 · FE-009, FE-010
describe('analyzeAudience — ранжирование стратегий', () => {
  it('TC-DEC-01: возвращает ровно три стратегии', () => {
    expect(analyzeAudience(profile)).toHaveLength(3);
  });

  it('TC-DEC-02: сортирует стратегии по убыванию score', () => {
    const rows = analyzeAudience(profile);
    for (let i = 1; i < rows.length; i += 1) {
      expect(rows[i - 1].score).toBeGreaterThanOrEqual(rows[i].score);
    }
  });

  it('TC-DEC-03: даёт детерминированный результат для одного профиля', () => {
    expect(analyzeAudience(profile)).toEqual(analyzeAudience(profile));
  });

  it('TC-DEC-04: обоснование содержит боль, score в диапазоне [0, 1]', () => {
    const rows = analyzeAudience(profile);

    expect(rows[0].justification.toLowerCase()).toContain('сидячая работа');

    rows.forEach((row) => {
      expect(row.score).toBeGreaterThanOrEqual(0);
      expect(row.score).toBeLessThanOrEqual(1);
    });

    const weightSum = CRITERIA.reduce((sum, c) => sum + c.weight, 0);
    expect(Number(weightSum.toFixed(2))).toBe(1);
  });
});