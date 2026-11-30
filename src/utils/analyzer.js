// src/utils/analyzer.js

import { CRITERIA, PAIN_POINTS, STRATEGIES } from '../data/painPoints';

/**
 * Ограничивает значение в диапазоне [min, max]
 */
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Валидирует профиль аудитории
 * @param {Object} profile - Объект с полями pains, age, gender, type
 * @returns {Object} { valid: boolean, errors: string[] }
 */
export function validateAudience(profile) {
  const errors = [];
  if (!profile || !Array.isArray(profile.pains) || profile.pains.length === 0) {
    errors.push('Выберите хотя бы одну боль аудитории');
  }
  return { valid: errors.length === 0, errors };
}

/**
 * Анализирует боли аудитории и возвращает подходящую стратегию
 * 
 * Логика:
 * - Собирает теги из выбранных болей
 * - Для каждой стратегии считает релевантность по аффинити к тегам
 * - Учитывает дополнительные факторы (возраст, пол, тип аудитории)
 * - Возвращает лучшую стратегию с обоснованием
 *
 * @param {Array<string>} painIds - Массив идентификаторов болей
 * @param {Object} profile - Дополнительные параметры (age, gender, type)
 * @returns {Object} Объект с данными стратегии и обоснованием
 */
export function analyzeAudience(painIds, profile = {}) {
  // Защита от некорректных входных данных
  if (!Array.isArray(painIds) || painIds.length === 0) {
    return {
      id: 'hybrid',
      name: 'Гибридный «Эко-офис»',
      score: 0,
      criteria: { rel: 0, price: 0, viral: 0, simple: 0 },
      reasoning: 'Недостаточно данных для анализа. По умолчанию выбрана гибридная стратегия.'
    };
  }

  // 1. Собираем все теги из выбранных болей
  const tags = painIds.flatMap((id) => {
    const pain = PAIN_POINTS.find((item) => item.id === id);
    return pain ? pain.tags : [];
  });

  // 2. Для каждой стратегии считаем оценку по критериям
  const scoredStrategies = STRATEGIES.map((strategy) => {
    // Релевантность: среднее аффинити ко всем тегам
    const rel = tags.length
      ? tags.reduce((sum, tag) => sum + (strategy.affinity[tag] || 0.3), 0) / tags.length
      : 0.4;

    // Доступность сегмента с учетом возраста и типа аудитории
    const price = clamp(
      strategy.price +
        (profile?.age === '50+' && strategy.id === 'business' ? -0.1 : 0) +
        (profile?.type === 'Коллектив' && strategy.id === 'hybrid' ? 0.06 : 0),
      0,
      1,
    );

    // Виральность с учетом пола
    const viral = clamp(strategy.virality + (profile?.gender === 'Женский' ? 0.04 : 0), 0, 1);
    
    // Простота уменьшается, если выбрано много болей
    const simple = clamp(strategy.simplicity - (painIds.length > 2 ? 0.06 : 0), 0, 1);

    const criteria = { rel: clamp(rel, 0, 1), price, viral, simple };

    // Итоговый score по взвешенным критериям
    const score = Math.round(
      CRITERIA.reduce((sum, c) => sum + criteria[c.id] * c.weight, 0) * 100
    ) / 100;

    // Находим самую релевантную боль для этой стратегии
    const topPain = painIds
      .map((id) => PAIN_POINTS.find((item) => item.id === id))
      .filter(Boolean)
      .sort(
        (a, b) =>
          Math.max(...b.tags.map((t) => strategy.affinity[t] || 0)) -
          Math.max(...a.tags.map((t) => strategy.affinity[t] || 0)),
      )[0];

    return {
      id: strategy.id,
      name: strategy.name,
      criteria,
      score,
      topPain,
    };
  });

  // 3. Сортируем по score и берем лучшую стратегию
  const sorted = scoredStrategies.sort((a, b) => b.score - a.score);
  const bestStrategy = sorted[0];

  // 4. Формируем обоснование
  let reasoning = '';
  if (bestStrategy.topPain) {
    const relPercent = Math.round(bestStrategy.criteria.rel * 100);
    reasoning = `Для аудитории с болью «${bestStrategy.topPain.label.toLowerCase()}» релевантность ${relPercent}%. `;
    
    if (bestStrategy.criteria.rel > 0.8) {
      reasoning += 'Высокая релевантность позволяет точно попасть в потребности ЦА.';
    } else if (bestStrategy.criteria.rel > 0.6) {
      reasoning += 'Хорошая релевантность, но стоит усилить акцент на ключевых болях.';
    } else {
      reasoning += 'Релевантность средняя — рекомендуется уточнить позиционирование.';
    }
  } else {
    reasoning = 'Боли не распознаны — показана базовая стратегия.';
  }

  // 5. Возвращаем объект стратегии с обоснованием
  return {
    ...bestStrategy,
    reasoning,
    allScores: sorted.map(s => ({ id: s.id, name: s.name, score: s.score })),
  };
}