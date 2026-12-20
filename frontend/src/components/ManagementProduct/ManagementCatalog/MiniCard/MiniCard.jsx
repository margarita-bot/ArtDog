
import "./MiniCard.css"

function MiniCard({product, onClick, selected}){
    return(
        <div className={`mini-card ${selected ? "mini-card--active" : ""}`}onClick={onClick}>
            <img className="mini-card__foto" src={`/src/assets/database-foto/${product.photo || "default.png"}`}/>
            <div className="mini-card__name">{product.name}</div>
            <div className="mini-card__manufacturer">{product.manufacturer}</div>
            <div className="mini-card__prise">{product.price} ₽</div>
            <div className="mini-card__yars">{product.release_year}</div>
            <div className="mini-card__edit"><img src="../../src/assets/edit.svg" alt="Редактировать"/></div>
            <div className="mini-card__trash"><img src="../../src/assets/trash.svg" alt="Удалить"/></div>
        </div>
    )
}

export default MiniCard
