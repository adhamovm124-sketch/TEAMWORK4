import { memo } from 'react';
import './Section3.css'

import user1 from "../assets/user1.png"
import user2 from "../assets/user2.png"
import user3 from "../assets/user3.png"
import user4 from "../assets/user4.png"
import user5 from "../assets/user5.png"
import user6 from "../assets/user6.png"

const Section3 = () => {
  return (
    <>
    <div className="Review">
        <h1>Сообщество и отзывы</h1>
        <span>Поддержка, обновления и отзывы о сервисе в Telegram чате</span>
        <div className="re-container">
            <div className="re-card">
                <div className="user">
                    <img src={user1} alt="" />
                    <div className="name">
                        <h3>Вита</h3>
                        <p>@wintervi</p>
                    </div>
                </div>
                <p>Спасибо за бот! Использовала для <br /> копирайта в соцсетях, подкинул <br /> классные идеи для рубрик) <br /> Работает быстрее, чем обычный и <br /> не тупит, так как не нужен VPN</p>
            </div>
            <div className="re-card">
                <div className="user">
                    <img src={user2} alt="" />
                    <div className="name">
                        <h3>Данил</h3>
                        <p>@stllgeekin</p>
                    </div>
                </div>
                <p>Реально крутой бот!!! Парился с <br /> научкой пол года, покупал <br /> турецкую карту, для регистрации, <br /> потом переводил с английского... <br /> А тут, быстро, без очередии без <br /> всяких заморочек!</p>
            </div>
            <div className="re-card">
                <div className="user">
                    <img src={user3} alt="" />
                    <div className="name">
                        <h3>Денис</h3>
                        <p>@denisshvts</p>
                    </div>
                </div>
                <p>Пользовался для проги в универе <br /> на python все работает четко, <br /> спасибо</p>
            </div>
            <div className="re-card">
                <div className="user">
                    <img src={user4} alt="" />
                    <div className="name">
                        <h3>Миша</h3>
                        <p>@dancerflexerr</p>
                    </div>
                </div>
                <p>Крутяк! Юзаю, чтобы писать код, <br /> для вуза функционала хватает. <br /> Поддерживает разные языки <br /> программирования. Нет проблем <br /> с регистрацией, не нужна фейк <br /> симка</p>
            </div>
            <div className="re-card">
                <div className="user">
                    <img src={user5} alt="" />
                    <div className="name">
                        <h3>Маша</h3>
                        <p>@solo_maa</p>
                    </div>
                </div>
                <p>Суперский продукт. Упрощает <br /> множество задач. Это станет <br /> максимально комфортным <br /> механизмом для тех, кто все <br /> время откладывал мороку с <br /> регистрацией на оригинале</p>
            </div>
            <div className="re-card">
                <div className="user">
                    <img src={user6} alt="" />
                    <div className="name">
                        <h3>Саша</h3>
                        <p>@orthdxbully</p>
                    </div>
                </div>
                <p>Очень быстро и удобно все <br /> работает, рад что теперь не нужно <br /> париться с VPN)! Работает <br /> быстрее чем оригинальный и на <br /> русском ответы получаются на <br /> много лучше!</p>
            </div>
        </div>
    </div>
    </>
  );
};

export default memo(Section3);