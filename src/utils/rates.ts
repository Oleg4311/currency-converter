// Все курсы заданы относительно базовой валюты (EUR): rates[X] = сколько X за 1 EUR.
export type Rates = Record<string, number>;
export type Balance = Record<string, number>;

export const BASE_CURRENCY = 'EUR';

export const convert = (amount: number, from: string, to: string, rates: Rates): number | null => {
    const rateFrom = rates[from];
    const rateTo = rates[to];
    if (!Number.isFinite(amount) || !rateFrom || !rateTo) {
        return null;
    }
    return (amount * rateTo) / rateFrom;
};

// Покупка и продажа валюты за базовую. null означает, что сделка невозможна.
export const buy = (balance: Balance, currency: string, amount: number, rates: Rates): Balance | null => {
    const cost = convert(amount, currency, BASE_CURRENCY, rates);
    if (!(amount > 0) || cost === null || (balance[BASE_CURRENCY] || 0) < cost) {
        return null;
    }
    return {
        ...balance,
        [BASE_CURRENCY]: balance[BASE_CURRENCY] - cost,
        [currency]: (balance[currency] || 0) + amount,
    };
};

export const sell = (balance: Balance, currency: string, amount: number, rates: Rates): Balance | null => {
    const gain = convert(amount, currency, BASE_CURRENCY, rates);
    if (!(amount > 0) || gain === null || (balance[currency] || 0) < amount) {
        return null;
    }
    return {
        ...balance,
        [BASE_CURRENCY]: (balance[BASE_CURRENCY] || 0) + gain,
        [currency]: balance[currency] - amount,
    };
};
