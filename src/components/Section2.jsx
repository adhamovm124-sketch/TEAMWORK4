import { memo } from 'react';
import './Section2.css'
import ru from "../assets/ru.png"
import hourglass from "../assets/hourglass.png"
import shield from "../assets/shield.png"
import plasticcard from  "../assets/plasticcard.png"

import pallete from "../assets/pallete.png"
import correct from "../assets/correct.png"
import book from '../assets/book.png'
import chain from "../assets/chain.png"
import message from "../assets/message.png"


const Section2 = () => {
  return (
    <>
    <div className="Chad">
        <h1>Как работает Chad?</h1>
        <div className="chad-wrapper1">
            <div className="card">
                <img src={ru} alt="" />
                <p>Поддерживает русский <br /> язык и интерфейс</p>
            </div>
            
            <div className="card">
                <img src={hourglass} alt="" />
                <p>Быстрые ответы без очереди <br /> и остановок на час</p>
            </div>
            
            <div className="card">
                <img src={shield} alt="" />
                <p>Доступ без VPN</p>
            </div>
            
            <div className="card">
                <img src={plasticcard} alt="" />
                <p>Не нужен номер телефона <br /> и иностранная карта</p>
            </div>

        </div>
        
        <div className="chad-wrapper2">

            <div className="card card1">
                <img src={pallete} alt="" />
                <div className="chad-text">
                    <h3>Создавайте <br /> контент</h3>
                    <p>Создавайте <br /> уникальные <br /> изображения и <br /> текст для любых <br /> социальных сетей</p>
                </div>
            </div>
            <div className="card card2">
                <img src={correct} alt="" />
                <div className="chad-text">
                    <h3>Экономьте <br /> время</h3>
                    <p>Экономьте ваше <br /> время для <br /> решения <br /> рутинных задач с <br /> помощью готовых <br /> шаблонов</p>
                </div>
            </div>
                
            <div className="card card3">
                <img src={book} alt="" />
                <div className="chad-text">
                    <h3>Используйте <br /> в учебе</h3>
                    <p>Ищите любую <br /> информацию, <br /> решайте тесты,<br /> создавайте <br /> рефераты в один <br /> клик</p>
                </div>
            </div>
            <div className="card card4">
                <img src={chain} alt="" />
                    <div className="chad-text"><h3>Создавайте <br /> код</h3>
                    <p>Редактируйте <br /> и создавайте <br /> любой <br /> код, учитесь <br /> новому <br /> и исправляйте <br /> ошибки</p>
                </div>
            </div>
            <div className="card card5">
                <img src={message} alt="" />
                <div className="chad-text">
                    <h3>Улучшайте <br /> текст</h3>
                    <p>Редактируйте <br /> любой <br /> текст, <br /> увеличивайте<br /> оригинальность, <br /> создавайте <br /> лучший <br /> текст под любые <br /> задачи</p>
                </div>
            </div>
        </div>

    </div>
    </>
  );
};

export default memo(Section2);