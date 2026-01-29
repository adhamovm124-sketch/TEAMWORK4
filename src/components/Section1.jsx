import { memo } from 'react';
import './Section1.css'
import Zion from "../assets/Zion.png"

const Section1 = () => {
  return (
    <>
    <div className="Zion">
        <div className="zion-text">
            <h1>ZlonGPT - нейросети <br /> онлайн бесплатно</h1>
            <p>Сервис ZionGPT разработан профессионалами, для профессионалов. <br />ChatGPT. Midjourney, и другие нейросети в одном сервисе на Русском <br /> языке, без VPN с поддержкой Русских банковских карт!</p>
            <div className="free">
                <button>Начать бесплатно</button> 
                <span>Попробуй бесплатно!</span>
            </div>
        </div>
        <img src={Zion} alt="" />
    </div>
    </>
  );
};

export default memo(Section1);