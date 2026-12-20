import "./ManagementCatalog.css"
import MiniCard from "./MiniCard/MiniCard"
import { useEffect, useState } from "react"

function ManagementCatalog({onSelectProduct, selectedId}){
    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch("http://localhost:8081/products.php")
            .then(response => response.json())
            .then(data => setProducts(data))
            .catch(error => console.log(error))
    }, [])

    return(
        <div className="management-catalog">
            <div className="management-catalog__title">
                <h2 className="management-catalog__title__text">Товары каталога</h2>
                <p>Товаров на сайте: {products.length}</p>
            </div>
            <div className="management-catalog__product">
                {products.map(product => (
                    <MiniCard
                        key={product.id}
                        product={product}
                        onClick={() => onSelectProduct(product)}
                        selected={selectedId === product.id}/>))}
            </div>
        </div>
    )
}
export default ManagementCatalog