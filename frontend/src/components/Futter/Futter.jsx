import "./Futter.css"

function Futter(){
    return(<footer className="footer">
        <div className="footer__container">
            <div className="footer__title">
                <h2 className="footer__title__logo">ArtDog</h2>
                <p className="footer__title__text">
                Всё начинается с вдохновения.<br />
                А продолжается здесь.
                </p>
            </div>
            <div className="footer__img">
                <img src="../src/assets/dog.svg" className="footer__image"/>
            </div>
            <div className="footer__info">
            <p className="footer__info__contacts">ОСТАНЕМСЯ НА СВЯЗИ</p>
            <a href="mailto:hello@mazok.art" className="footer__contact-link">hello@ArtDog.art</a>
            <a href="tel:88005552424" className="footer__contact-link">8 800 555-24-24</a>
            </div>
        </div>
    </footer>)
}
export default Futter