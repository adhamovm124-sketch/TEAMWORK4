import "./Footer.css"
import logo from "../assets/logo.png"
import twitter from "../assets/twitter.png"
import tg from "../assets/tg.png"

function Footer(){
    return(
        <footer>
            <div className="footertext">
                <img src={logo} alt="" />
                <h2>Что может</h2>
                <h2>Как работает</h2>
                <h2>Отзывы</h2>
                <h2>Тарифы</h2>
                <h2>Для бизнеса</h2>
                <h2>Вопросы</h2>
                <h2>Блог</h2>
                <h2>hello@chadgpt.ru</h2>
                <img src={twitter} alt="" />
                <img src={tg} alt="" />
            </div>
            <div className="text">
                <p>При использовании сервиса вы соглашаетесь c правилами <br /> использования. Мы не имеем отношения к OpenAI, не <br /> распространяем их ПО. Условия использования Chad.</p>
                <div className="end">
                    <h2>© 2022 — 2023 «Chad»</h2>
                    <h3>Политика конфиденциальности</h3>
                </div>
            </div>
        </footer>
    )
}
export default Footer