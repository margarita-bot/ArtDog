import "./ProductDetailCard.css"
import { Link } from "react-router-dom";
import BayCard from "../../BayCard/BayCard";
import { useState } from 'react';

const images = import.meta.glob(
    "../../../assets/database-foto/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);

function ProductDetailCard({ product }){
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleConfirm = () => {
            setIsModalOpen(false); 
    };
    const characteristics = [
        { title: "Категория", value: product.category },
        { title: "Производитель", value: product.manufacturer },
        { title: "Год производства", value: product.release_year },
        { title: "Размер", value: product.dimensions },
        { title: "Вес", value: product.weight },
        { title: "Количество цветов", value: product.colors_count }
    ];
    return(
        <div className="product">
            <div className="product__left-block">
                <Link to="/"><button className="product__left-block__button">← На главную</button></Link> 
                <img
                    className="product__left-block__foto"
                    src={
                        images[`../../../assets/database-foto/${product.photo}`]
                        || images["../../../assets/database-foto/default.png"]
                    }
                />
            </div>
           
            <div className="product_right-block">
                    <p>{product.manufacturer}</p>
                    <h3>{product.name}</h3>
                    <h2>{product.price} ₽</h2>
                    <p>{product.full_description}</p>
                    <button className="product__left-block__button" onClick={() => setIsModalOpen(true)}>
                        заказать </button>

                    <div className="product_right-block__characteristics">
                        <h2 className="product-detail__char-title">Характеристики</h2>
                        <div className="product-detail__char-list">
                            {characteristics.map((item, index) => (
                                <div className="product-detail__char-item" key={index}>
                                    <span>{item.title}</span>
                                    <span>{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
            </div>
            <BayCard 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                onConfirm={handleConfirm}
                product={product} 
            />
        </div>
    )
}
export default ProductDetailCard