import { buy, convert, sell } from './rates';

// Синтетические курсы за 1 EUR.
const rates = { EUR: 1, USD: 2, GBP: 0.5 };

test('пересчитывает сумму через базовую валюту', () => {
    expect(convert(10, 'USD', 'GBP', rates)).toBe(2.5);
    expect(convert(10, 'EUR', 'USD', rates)).toBe(20);
});

test('возвращает null, если курс неизвестен', () => {
    expect(convert(10, 'USD', 'RUB', rates)).toBeNull();
});

test('покупка списывает евро по курсу', () => {
    expect(buy({ EUR: 100 }, 'USD', 50, rates)).toEqual({ EUR: 75, USD: 50 });
});

test('покупка невозможна без средств, без курса или с отрицательным количеством', () => {
    expect(buy({ EUR: 10 }, 'USD', 50, rates)).toBeNull();
    expect(buy({ EUR: 10 }, 'RUB', 1, rates)).toBeNull();
    expect(buy({ EUR: 10 }, 'USD', -5, rates)).toBeNull();
});

test('продажа возвращает евро и не даёт продать больше остатка', () => {
    expect(sell({ EUR: 0, GBP: 10 }, 'GBP', 5, rates)).toEqual({ EUR: 10, GBP: 5 });
    expect(sell({ EUR: 0, GBP: 1 }, 'GBP', 5, rates)).toBeNull();
});
