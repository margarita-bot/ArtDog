import "./ShoppingDetail.css"
const images = import.meta.glob(
    "../../../assets/database-foto/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
);
function ShoppingDetail({ product }){
    const photoUrl =
        images[`../../../assets/database-foto/${product.photo}`] ||
        images["../../../assets/database-foto/default.png"];

    return(
        <div className="shopping-detail">
            <div className="shopping-detail__image-wrapper">
                <img
                    className="shopping-detail__image"
                    src={photoUrl}
                    alt={product.name}
                />
            </div>
            <div className="shopping-detail__info">
                <h3 className="shopping-detail__name">
                    {product.name}
                </h3>
                <p className="shopping-detail__price">
                    {product.price} ₽
                </p>
                <p className="shopping-detail__status">
                    Статус: {product.status}
                </p>
            </div>
        </div>
    )
}

export default ShoppingDetail
