import "./OpisProduct.css"

function OpisProduct({product, updateProduct}){
    return(
        <div className="opis-block">
            <h3 className="opis-block__title">Описание товара</h3>
            <div className="opis-block__opis">
                <p className="opis-block__opis-text">Краткое описание*</p>
                <input
                    className="opis-block__input"
                    value={product.short_description}
                    onChange={e => updateProduct("short_description", e.target.value)}/>
            </div>
            <div className="opis-block__full-opis">
                <p className="opis-block__full-opis__text">Полное описание*</p>
                <textarea
                    className="opis-block__textarea"
                    rows={4}
                    value={product.full_description}
                    onChange={e => updateProduct("full_description", e.target.value)}/>
            </div>
        </div>
    )
}
export default OpisProduct