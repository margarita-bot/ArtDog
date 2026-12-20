import "./ShoppingBlock.css"
import ShoppingDetail from "../ShoppingDetail/ShoppingDetail"
import { useState, useEffect } from "react"

function ShoppingBlock(){
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:8081/core/api/cart/cart.php",
            {
                method: "GET", credentials: "include"
            })
            .then(response => {
            if (!response.ok) {
                return response.json().then(data => {
                    throw new Error(data.message || "Ошибка загрузки покупок");
                })
            }
            return response.json();
        })
        .then(data => {
            setProducts(data);
        })
        .catch(error => {
            setError(error.message);
        })
    }, [])

    if (error) {
        return <p>{error}</p>;
    }

    return(
        <div className="shopping-block">
            {products.map(product => (
                <ShoppingDetail
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
    )
}

export default ShoppingBlock