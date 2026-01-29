import { memo } from 'react';
import './Header.css'
import Logo from "../assets/Logo.png"

const Header = () => {
  return (
    <>
    <header>
        <nav>
            <img src={Logo} alt="" />
            <ul>
                <li><a href="">Главная</a></li>
                <li><a href="">ChatGPT</a></li>
                <li><a href="">Midjourney</a></li>
                <li><a href="">Отзывы</a></li>
                <li><a href="">Тарифы</a></li>
                <li><a href="">API</a></li>
                <li><a href="">Вопросы</a></li>
                <li><a href="">Блог</a></li>
            </ul>
            <button>Авторизация</button>
        </nav>
    </header>
    </>
  );
};

export default memo(Header);