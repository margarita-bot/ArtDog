import Card from "../../ProductCard/Card";
import "./RelatedProducts.css"
import { useState, useEffect } from "react";

function RelatedProduct( {category, id} ){
    const [products, setProducts] = useState([]);

    useEffect(() => {

        if (!category) return;

        fetch(`http://localhost:8081/RelatedProduct.php?category=${encodeURIComponent(category)}&id=${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Ошибка получения похожих товаров");
                }
                return response.json();
            })
            .then(data => {
                setProducts(data);
            })
            .catch(error => {
                console.error(error);
            });

    }, [category, id]);

    return(
        <div className="related-product">
            <h2 className="related-product__title">Похожие товары</h2>
            <div className="related-product__card-block">
                {products.map(product => (
                    <Card product={product} key={product.id} />
                ))}
            </div>
        </div>
    )
}
export default RelatedProduct