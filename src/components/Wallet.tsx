import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDataThunk, selectCurrencies, selectAllRates, selectStatus } from '../redux/exchangeSlice';
import { AppDispatch } from '../redux/store';
import { BASE_CURRENCY, buy, sell, Balance } from '../utils/rates';
import { WalletContainer, BuySellButton, AmountInput, CurrencySelect } from '../assets/styles/WalletOperationsStyled';

function WalletOperations() {
    const rates = useSelector(selectAllRates);
    const currenciesList = useSelector(selectCurrencies);
    const status = useSelector(selectStatus);
    const currencies = Object.keys(currenciesList || {}).filter(key => key !== BASE_CURRENCY);
    const dispatch: AppDispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchDataThunk({ type: 'currencies' }));
        dispatch(fetchDataThunk({ type: 'allRates' }));
    }, [dispatch]);

    const [balance, setBalance] = useState<Balance>({
        [BASE_CURRENCY]: 10000
    });

    const [selectedCurrency, setSelectedCurrency] = useState<string>("");

    useEffect(() => {
        if (currencies.length > 0 && !selectedCurrency) {
            setSelectedCurrency(currencies[0]);
        }
    }, [currencies, selectedCurrency]);

    const [amount, setAmount] = useState<number>(0);

    const handleBuy = () => {
        const next = rates && buy(balance, selectedCurrency, amount, rates);
        if (next) {
            setBalance(next);
        } else {
            alert(`Insufficient funds in ${BASE_CURRENCY}.`);
        }
    };

    const handleSell = () => {
        const next = rates && sell(balance, selectedCurrency, amount, rates);
        if (next) {
            setBalance(next);
        } else {
            alert(`Insufficient funds in ${selectedCurrency}.`);
        }
    };

    if (status === 'failed') {
        return <div>Ошибка загрузки валют</div>;
    }

    if (!rates || !currenciesList) {
        return <div>Loading...</div>;
    }

    return (
        <WalletContainer>
            <p>Balance: {balance[BASE_CURRENCY].toFixed(2)} {BASE_CURRENCY}, {(balance[selectedCurrency] || 0).toFixed(2)} {selectedCurrency}</p>
            <label>Выбранная валюта: {currenciesList[selectedCurrency]}</label>
            <CurrencySelect value={selectedCurrency} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCurrency(e.target.value)}>
                {currencies.map(currency => (
                    <option key={currency} value={currency}>{currency}</option>
                ))}
            </CurrencySelect>
            <label>Количество: </label>
            <AmountInput
                type="number"
                value={amount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAmount(Number(e.target.value))}
                placeholder="Amount"
                min="0"
                step="1"
            />
            <BuySellButton onClick={handleBuy}>Buy</BuySellButton>
            <BuySellButton onClick={handleSell}>Sell</BuySellButton>
        </WalletContainer>
    );
}

export default WalletOperations;
