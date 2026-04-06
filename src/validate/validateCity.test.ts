import {validateCityName} from './validateCity';

describe('валидация названия города', () => {
  it('выдаёт предупреждение, если есть экранирование', () => {
    const result = validateCityName('Some city\\');
    expect(result.message).toBe('City name contains invalid characters.');
  });

  it('пропускает название с восклицательным знаком или дефисами', () => {
    expect(validateCityName('Saint-Louis-du-Ha! Ha!').isValid).toBe(true);
  });

  it('пропускает название со спецсимволами', () => {
    expect(validateCityName('Ağrı').isValid).toBe(true);
  });

  it('пропускает название из одной буквы', () => {
    expect(validateCityName('A').isValid).toBe(true);
  });
})