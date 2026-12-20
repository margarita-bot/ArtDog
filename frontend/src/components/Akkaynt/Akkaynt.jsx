import "./Akkaynt.css"

function Akkaynt({ user, onLogout, onClose }) {
    return(
        <div className="akkaynt-overlay" onClick={onClose}>
            <div className="akkaynt" onClick={(e) => e.stopPropagation()}>
                <button className="akkaynt__close"onClick={onClose}>×</button>
                <h2>Мой аккаунт</h2>
                <div className="akkaynt__info">
                    <p>Логин: {user.login}</p>
                    <p>Почта: {user.email}</p>
                </div>
                <button className="akkaynt__logout"onClick={onLogout}>Выйти из аккаунта</button>
            </div>
        </div>
    )
}
export default Akkaynt