import { Link } from "react-router-dom"
import "./Hedder.css"
import { useState } from 'react';
import Akkaynt from "../Akkaynt/Akkaynt";

function Hedder({ isAuth, user, onLogout }){
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return(
        <header className="header">
            <div className="header__title">
                <p className="header__title__heading">Материалы для творчества</p>
                <p className="header__title__slogan">Все для творчества и ваших идей</p>   
            </div>
            <nav className="header__nav">
                <Link to="/" className="header__catolog">Каталог</Link>
                <Link to="/news" className="header__news">Новости</Link>
                {isAuth && user.is_admin && (
                    <div className="header__admin-buttons">
                        <Link to="/add-product" className="header__admin-button">Добавить товар</Link>
                        <Link to="/management-product" className="header__admin-button">Управление товаром</Link>
                        <Link to="/add-news" className="header__admin-button">Добавить новость</Link>
                    </div>
                )}
                {isAuth ? (
                    <div className="header__profile">
                        <div className="header__profile__akk">
                        <p className="header__welcome">
                        Рады видеть вас снова, {user.login}!
                        </p>

                        <a 
                        type="button" 
                        className="header__akk" 
                        onClick={() => setIsProfileOpen(true)}>
                        <img src="../src/assets/user.svg" />
                        </a>
                        </div>
                    {isProfileOpen && (
                        <Akkaynt
                            user={user}
                            onLogout={() => {
                                onLogout();
                                setIsProfileOpen(false);
                            }}
                            onClose={() => setIsProfileOpen(false)}
                        />
                    )}
                </div>
                ) : (
                <div className="header__guest">
                    <p className="header__welcome">Уже были у нас? Войдите в аккаунт!</p>
                    <Link to="/register" className="header__login-button"> Войти </Link>
                </div>)}
                <Link to="/cart" className="header__karzina"> <img src="../src/assets/cart.svg"/></Link>
        </nav>
    </header>
    )
}

export default Hedder