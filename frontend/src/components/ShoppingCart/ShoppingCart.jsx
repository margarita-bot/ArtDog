import ShoppingBlock from "./ShoppingBlock/ShoppingBlock"
import "./ShoppingCart.css"
import { Link } from "react-router-dom"

function ShoppingCart({ isAuth, user }){
    console.log("Авторизация:", isAuth);
    console.log("Пользователь:", user);
    return(
        <div className="shopping-cart">
            <Link to="/"><button className="shopping-cart__button">← На главную</button></Link> 
            <h2 className="shopping-cart__title">Корзина</h2>
            <p className="shopping-cart__text">Твои идеи на шаг ближе к воплощению</p>
            {isAuth ? (
                <div className="shopping-cart__detail">
                    <ShoppingBlock user={user} />
                    <div className="shopping-cart__detail__order">
                        {/* <OrderBlock /> */}
                    </div>
                </div>
            ) : (
                <div>
                    <p className="shopping-cart__empty">
                        Кажется, тут пусто... Войдите в аккаунт,
                        чтобы посмотреть свои покупки.
                    </p>
                    <img className="shopping-cart__foto" src="../src/assets/dogcard.png" />
                </div>
            )}
        </div>
    )
}
export default ShoppingCart