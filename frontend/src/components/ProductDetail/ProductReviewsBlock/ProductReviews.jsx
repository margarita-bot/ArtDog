import "./ProductReviews.css"
import { useState, useEffect } from "react";

function ProductReviews({ id }){
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:8081/ProductReviews.php?id=${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Ошибка получения отзывов");
                }
                return response.json();
            })
             .then(data => {
                setReviews(Array.isArray(data) ? data : [data]);
            })
    }, [id]);
    if (reviews.length === 0) {
        return <p>Пока нет отзывов об этом товаре.</p>;
    }

    return(
        <div className="product-reviews">
            {reviews.map((review, index) => (
                <div className="product-reviews__item" key={index}>
                    <h4>{review.user_login}</h4>
                    <p>{review.text}</p>
                </div>
            ))}
        </div>
    )
}
export default ProductReviews