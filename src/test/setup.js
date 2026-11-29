// Подключаем DOM-матчеры (toBeInTheDocument и др.)
import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom не реализует прокрутку — подменяем метод заглушкой,
// чтобы компоненты, вызывающие scrollIntoView, не падали в тестах.
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn();
}