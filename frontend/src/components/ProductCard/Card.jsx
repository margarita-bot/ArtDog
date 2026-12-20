import { Link } from "react-router-dom";
import "./Card.css"
import BayCard from "../BayCard/BayCard";
import { useState } from 'react';
import BayErrorCard from "../BayError/BayErrorCard";

const images = import.meta.glob(
    "../../assets/database-foto/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
)

function Card({ product, isAuth }){
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isErrorOpen, setIsErrorOpen] = useState(false)

    const photoUrl = images[
        `../../assets/database-foto/${product.photo}`
    ] || images["../../assets/database-foto/default.png"]

    const handleConfirm = () => {
        fetch("http://localhost:8081/insertBay.php", {
            method: "POST",
            credentials: "include",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({product_id: product.id})
        })
        .then(response => response.json().then(data => {
            if (!response.ok) {
                throw new Error(data.message || "Ошибка покупки");
            }
            return data;
        }))
        .then(data => {
            console.log(data.message);
            setIsModalOpen(false);
        })
        .catch(error => {
            console.log(error.message);
        });
    }

    return(<div className="card">
        <div className="card__foto">
            <img className="card__foto__img" src={photoUrl}/>
        </div>
        <div className="card__info">
            <Link to={`product/${product.id}`} className="card__link">
            <h3 className="card__name">{product.name}</h3>
            </Link>
            <p className="card__manufacturer">{product.manufacturer}</p> 
            <p className="card__text">{product.short_description}</p>
        </div>
        
        <div className="card__box">
            <p className="card__price">{Number(product.price).toLocaleString("ru-RU")}{" "}<span>₽</span></p>
            <button className="card__bay" onClick={() => {
                if (isAuth){
                    setIsModalOpen(true)
                }else{
                    setIsErrorOpen(true)
                }
            }} >Купить</button>
        </div>
        <BayCard isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onConfirm={handleConfirm}
                product={product} />
        <BayErrorCard isOpen={isErrorOpen}
                onClose={() => setIsErrorOpen(false)} />
        
    </div>)
}
export default Card