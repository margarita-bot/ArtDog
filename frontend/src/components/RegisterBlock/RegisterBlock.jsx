import "./RegisterBlock.css"
import { Link } from 'react-router-dom';
import { useState } from "react";

function RegisterBlock({ onLogin }){
    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function handleLogin(event){
        event.preventDefault()
        setMessage("")

        fetch("http://localhost:8081/core/api/users/index.php?mode=login",
            {
                method: "POST", headers: {"Content-Type": "application/json"},
                credentials: "include",
                body: JSON.stringify({login: login, password: password})
            })
            .then(response => {
            if (!response.ok) {
                return response.json().then(data => {
                    throw new Error(data.message || data.error || "Ошибка авторизации");
                });
            }
            return response.json();
        })
        .then(data => {
            setMessage(data.message || "Вход выполнен успешно!");
            onLogin(data);
        })
        .catch(error => {
            setMessage(error.message || "Не удалось подключиться к серверу");
        });
    }

    return(
        <div className="register">
            <h3 className="register__title">ArtDog</h3>
            <h2 className="register__hello-text">Рады видеть вас снова!</h2>
            <p className="register__text">Твои идеи уже ждут</p>

            <form onSubmit={handleLogin}>
                <div className="register__login">
                    <p className="register__login__title">Логин</p>
                    <input id="login" name="login" type="login" value={login} onChange={(e) => setLogin(e.target.value)} />
                    <p className="register__login__pass">Пароль</p>
                    <input id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <Link to="/"><button className="register__button-otm">Отмена</button></Link> 
                <button type="submit" className="register__button-ok">Войти</button> 
            </form>
            {message && <p>{message}</p>}
        </div>
    )
}
export default RegisterBlock