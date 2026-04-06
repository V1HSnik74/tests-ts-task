import {validateDate} from './validateDate';

describe('Валидация даты', () => {
  it('пропускает дату в виде ДД.ММ.ГГГГ.', () => {
    const result = validateDate('24.01.2077');
    expect(result.isValid).toBe(true);
  });

  it('не пропускает спецсимволы', () => {
    const result = validateDate('24-01-2026');
    expect(result.message).toBe('Date must be in the format DD.MM.YYYY.');
  });

  it('не пропускает буквенные значения', () => {
    const result = validateDate('24.январь.2026');
    expect(result.message).toBe('Date must be in the format DD.MM.YYYY.');
  });

  it('выдаёт предупреждение, если дата раньше текущей', () => {
    const result = validateDate('24.01.2025');
    expect(result.message).toBe('Date cannot be in the past.');
  });
})