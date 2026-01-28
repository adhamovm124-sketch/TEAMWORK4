import "./Section6.css"
import scrol from "../assets/scrol.png"

function Section6(){
    return(
        <section className="sec6">
            <div className="sec6wr">
            <div className="one"><h2>Как и на какой версии работает Chad?</h2> <img src={scrol} alt="" /></div> 
            <div className="one"><h2>Что будет, если израсходуются лимит слов раньше  окончания месяца? </h2> <img src={scrol} alt="" /></div>
            <div className="one"><h2>Как считается количество слов, указанное в тарифах? </h2> <img src={scrol} alt="" /></div>
            <div className="one"><h2>Почему сервис платный? </h2> <img src={scrol} alt="" /></div>
            <div className="one"><h2>Если у меня возникнут вопросы или сложности, мне помогут? </h2> <img src={scrol} alt="" /></div>
            </div>
        </section>
    )
}
export default Section6