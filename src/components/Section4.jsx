import "./Section4.css"
import yes from "../assets/yes.png"
import hero from "../assets/hero.png"

function Section4(){
    return(
        <section className="sec4">
            <h1>API Midjourney и ChatGPT</h1>
            <div className="sec4wr">
                <div className="sec4text">
                    <h2>Интегрируйте ChatGPT и Midjourney в ваши <br />проекты, пишите плагины!</h2>
                  <div className="yes">
                      <img src={yes} alt="" /> <p>Настоящий Midjourney 5.3 <br />- 0.2 копейки за каждый запрос</p>
                  </div>
                  <div className="yes">
                    <img src={yes} alt="" /> <p>Настоящий ChatGPT <br />- 0.2 копейки за каждый запрос</p>
                  </div>
                  <a href="">Смотреть документацию</a>
                </div>
                <img className="sec4img" src={hero} alt="" />
            </div>
        </section>
    )
}
export default Section4