import "./Catalog.css"
import Card from "../ProductCard/Card";

function Catalog({ isAuth, products }) {

    return (
        <div className="catalog">
            <h2 className="catalog__title">Каталог</h2>

            <div className="catalog__grid">
                {products.map(product => (
                    <Card
                        key={product.id}
                        product={product}
                        isAuth={isAuth}
                    />
                ))}
            </div>
        </div>
    );
}
export default Catalog;