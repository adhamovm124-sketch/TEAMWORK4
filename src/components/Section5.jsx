import "./Section5.css"
import yes from "../assets/yes.png"
import close from "../assets/close.png"
import err from "../assets/err.png"

function Section5(){
    return(
        <section className="sec5">
            <h2>Выберите тарифный план</h2>
            <div className="tarifwr">
                <div className="tarif1">
                    <h1>Тариф PRO за 1 ₽ <br />1 месяц</h1>
                    <div className="vpn"><img src={yes} alt="" /> <p>Доступ без VPN</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>Не нужен номер телефона<br /> и иностранная карта</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>Безлимит GPT 3,5 Turbo</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>25 запросов в день к Midjourney</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>25 запросов в день к GPT4</p></div>
                    <div className="vpn"><img src={close} alt="" /> <p>Доступ к Api GPT и Midjourney</p></div>
                    <button className="choose">Выбрать тариф</button>
                </div>
                <div className="tarif2">
                    <span>Чаще всего выбирают</span>
                    <h1>Тариф PRO за 1 ₽ <br />1 месяц</h1>
                    <div className="vpn"><img src={yes} alt="" /> <p>Доступ без VPN</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>Не нужен номер телефона<br /> и иностранная карта</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>Безлимит GPT 3,5 Turbo</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>25 запросов в день к Midjourney</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>25 запросов в день к GPT4</p></div>
                    <div className="vpn"><img src={close} alt="" /> <p>Доступ к Api GPT и Midjourney</p></div>
                    <button className="choose2">Выбрать тариф</button>
                    <div className="err"><img src={err} alt="" /><p>Первый месяц за 1 рубль далее по 599₽ в месяц</p></div>
                </div>
                <div className="tarif1">
                    <h1>Тариф PRO за 1 ₽ <br />1 месяц</h1>
                    <div className="vpn"><img src={yes} alt="" /> <p>Доступ без VPN</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>Не нужен номер телефона<br /> и иностранная карта</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>Безлимит GPT 3,5 Turbo</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>25 запросов в день к Midjourney</p></div>
                    <div className="vpn"><img src={yes} alt="" /> <p>25 запросов в день к GPT4</p></div>
                    <div className="vpn"><img src={close} alt="" /> <p>Доступ к Api GPT и Midjourney</p></div>
                    <button className="choose">Выбрать тариф</button>
                </div>
            </div>
            <h3>Часто задаваемые вопросы</h3>
        </section>
    )
}

export default Section5