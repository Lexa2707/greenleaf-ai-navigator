// Чистая бизнес-логика: без React и без DOM — удобно тестировать.

export const CRITERIA = [
  { id: 'rel', label: 'Релевантность болям', weight: 0.4 },
  { id: 'price', label: 'Доступность сегмента', weight: 0.3 },
  { id: 'viral', label: 'Виральность в регионе', weight: 0.2 },
  { id: 'simple', label: 'Простота для новичка', weight: 0.1 },
];

export const PAIN_POINTS = [
  { id: 'stress', label: 'Стресс', tags: ['calm', 'wellness'] },
  { id: 'sedentary', label: 'Сидячая работа', tags: ['body', 'wellness'] },
  { id: 'time', label: 'Нехватка времени', tags: ['convenience', 'home'] },
  { id: 'income', label: 'Хочу подработку', tags: ['business'] },
  { id: 'skin', label: 'Кожа и уход', tags: ['beauty'] },
  { id: 'eco', label: 'Экология и безопасность', tags: ['eco', 'home'] },
  { id: 'kids', label: 'Дети и семья', tags: ['kids', 'eco'] },
  { id: 'energy', label: 'Усталость и тонус', tags: ['energy', 'wellness'] },
];

export const STRATEGIES = [
  {
    id: 'product',
    name: 'Продуктовый фокус',
    affinity: { calm: 0.92, wellness: 0.9, body: 0.95, energy: 0.88, beauty: 0.8, eco: 0.6, home: 0.5, kids: 0.62, convenience: 0.58, business: 0.12 },
    price: 0.82,
    virality: 0.62,
    simplicity: 0.9,
  },
  {
    id: 'hybrid',
    name: 'Гибридный «Эко-офис»',
    affinity: { eco: 0.9, home: 0.84, convenience: 0.78, business: 0.56, wellness: 0.52, kids: 0.54, calm: 0.5, body: 0.46, energy: 0.48, beauty: 0.44 },
    price: 0.74,
    virality: 0.72,
    simplicity: 0.74,
  },
  {
    id: 'business',
    name: 'Бизнес-фокус',
    affinity: { business: 0.96, convenience: 0.44, wellness: 0.32, calm: 0.28, body: 0.26, energy: 0.3, beauty: 0.36, eco: 0.3, home: 0.28, kids: 0.24 },
    price: 0.58,
    virality: 0.84,
    simplicity: 0.52,
  },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function validateAudience(profile) {
  const errors = [];
  if (!profile || !Array.isArray(profile.pains) || profile.pains.length === 0) {
    errors.push('Выберите хотя бы одну боль аудитории');
  }
  return { valid: errors.length === 0, errors };
}

export function analyzeAudience(profile) {
  const pains = Array.isArray(profile?.pains) ? profile.pains : [];
  const tags = pains.flatMap((id) => {
    const pain = PAIN_POINTS.find((item) => item.id === id);
    return pain ? pain.tags : [];
  });

  const rows = STRATEGIES.map((strategy) => {
    const rel = tags.length
      ? tags.reduce((sum, tag) => sum + (strategy.affinity[tag] || 0.3), 0) / tags.length
      : 0.4;

    const price = clamp(
      strategy.price +
        (profile?.age === '50+' && strategy.id === 'business' ? -0.1 : 0) +
        (profile?.type === 'Коллектив' && strategy.id === 'hybrid' ? 0.06 : 0),
      0,
      1,
    );

    const viral = clamp(strategy.virality + (profile?.gender === 'Женский' ? 0.04 : 0), 0, 1);
    const simple = clamp(strategy.simplicity - (pains.length > 2 ? 0.06 : 0), 0, 1);

    const criteria = { rel: clamp(rel, 0, 1), price, viral, simple };

    const score =
      Math.round(CRITERIA.reduce((sum, c) => sum + criteria[c.id] * c.weight, 0) * 100) / 100;

    const topPain = pains
      .map((id) => PAIN_POINTS.find((item) => item.id === id))
      .filter(Boolean)
      .sort(
        (a, b) =>
          Math.max(...b.tags.map((t) => strategy.affinity[t] || 0)) -
          Math.max(...a.tags.map((t) => strategy.affinity[t] || 0)),
      )[0];

    const justification = topPain
      ? `Для аудитории с болью «${topPain.label.toLowerCase()}» релевантность ${Math.round(criteria.rel * 100)}%.`
      : 'Боли не выбраны — показана базовая стратегия.';

    return { id: strategy.id, name: strategy.name, criteria, score, justification };
  });

  return rows.sort((a, b) => b.score - a.score);
}