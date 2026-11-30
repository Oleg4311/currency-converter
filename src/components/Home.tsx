import React from 'react';
import { Link } from 'react-router-dom';
import { HomeContainer } from '../assets/styles/HomeStyled'; // Путь к вашим стилям

interface HomeProps {
  isLight: boolean;
}

const Home: React.FC<HomeProps> = ({ isLight }) => {
    return (
        <HomeContainer isLight={isLight}>
            <h1>Добро пожаловать в приложение Курсы валют!</h1>
            <p>Выберите интересующий вас раздел:</p>
            <ul>
                <li><Link to="/currency-list">Список валют</Link></li>
                <li><Link to="/wallet-operations">Операции с кошельком</Link></li>
                <li><Link to="/currency-chart">График валют</Link></li>
                <li><Link to="/currency-converter">Конвертер валют</Link></li>
            </ul>
        </HomeContainer>
    );
}

export default Home;
