import { PAIN_POINTS } from './analyzer';

const painLabel = (id) => {
  const pain = PAIN_POINTS.find((item) => item.id === id);
  return pain ? pain.label.toLowerCase() : '';
};

export function buildContent(type, profile, strategy) {
  const pains = (profile.pains || []).map(painLabel).filter(Boolean);
  const painList = pains.length ? pains.join(', ') : 'повседневная усталость';
  const firstPain = pains[0] || 'повседневная усталость';
  const who = profile.type === 'Коллектив' ? 'коллеги' : 'друзья';
  const name = profile.name || 'Партнёр';

  const solution =
    strategy.id === 'product'
      ? 'Линейка Wellness и уход: Carich для кожи рук при работе за столом, Sealuxe — вечерний ритуал снятия напряжения.'
      : strategy.id === 'hybrid'
        ? 'Корпоративный эко-набор: MIAOROU — эко-салфетки для поверхностей, YUIZKUE — гигиена для общего пользования.'
        : 'Партнёрская программа Greenleaf: гибкий график, доход зависит от активности, наставник ведёт первые 30 дней.';

  if (type === 'avatar') {
    return [
      '[Настройка аватара]',
      'Сервис: HeyGen / D-ID. Деловой стиль, нейтральный фон, спокойный темп. 45–60 секунд, субтитры включить.',
      '',
      '[Текст для озвучки]',
      `Здравствуйте, ${who}! Меня зовут ${name}, я партнёр Greenleaf.`,
      `Знаю, что такое ${firstPain} — особенно когда день проходит за одним столом.`,
      solution,
      'Если это про вас — напишите «+» в ответ на это видео.',
      '',
      '[Раскадровка]',
      `00:00–00:05 — аватар в кадре, титр «${profile.region} · ${profile.age}»`,
      '00:05–00:20 — крупный план, титр с болью',
      '00:20–00:40 — врезка продукта',
      '00:40–00:55 — призыв к действию',
    ].join('\n');
  }

  if (type === 'post') {
    const caption = firstPain.charAt(0).toUpperCase() + firstPain.slice(1);
    return [
      'Вариант 1 — короткий',
      '',
      `${caption} — это не «само пройдёт».`,
      `${profile.region}, ${profile.age}. Начните с одного шага.`,
      `Автор: ${name}.`,
      'Напишите «+» — пришлю состав.',
      '',
      `#Greenleaf #${profile.region}`,
      '',
      '---',
      '',
      'Вариант 2 — сторителлинг',
      '',
      `У нас было так же: ${painList}.`,
      'Пробовали «просто потерпеть» — не работает.',
      solution,
      'Если узнали себя — напишите мне, разберём вашу ситуацию.',
    ].join('\n');
  }

  // type === 'script'
  return [
    '[Приветствие]',
    `Здравствуйте, ${who}! Меня зовут ${name}, я партнёр Greenleaf.`,
    '',
    '[Проблема / Боль]',
    `${profile.region}, ${profile.age}. Вы отметили: ${painList}.`,
    'Восемь часов за столом — это накопленная нагрузка, которую тело запоминает.',
    '',
    '[Решение Greenleaf]',
    `Стратегия «${strategy.name}». ${solution}`,
    strategy.justification || '',
    '',
    '[Призыв к действию]',
    'Напишите «+» в ответ — подберу вариант под ваш график.',
  ].join('\n');
}