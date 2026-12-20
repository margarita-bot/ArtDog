import "./ProductDetail.css"
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ProductDetailCard from "./ProductDetailCard/ProductDetailCard";
import RelatedProduct from "./RelatedProducts/RelatedProducts";
import ProductReviews from "./ProductReviewsBlock/ProductReviews";

function ProductDetail(){
    const { id } = useParams();
    const [product, setProduct] = useState(null);    
    const [error, setError] = useState("");

    useEffect(()=>{
        fetch(`http://localhost:8081/product.php?id=${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Ошибка получения товара");
                }
                return response.json();
            })
            .then(data => {
                if (data.error) {
                    throw new Error(data.error);
                }
                setProduct(data);
            })
    }, [id])

    if (error) {
        return <p>{error}</p>;
    }

    if (!product) {
        return <p>Товар не найден</p>;
    }
    return(
        <div>
            <ProductDetailCard product={product}/>
            <h2>Отзывы покупателей</h2>
            <ProductReviews id={product.id} />
            <RelatedProduct 
                category={product.category}
                id={product.id}
            />
        </div>
    )
}

export default ProductDetail;