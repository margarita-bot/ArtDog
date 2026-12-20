import "./CharacterProduct.css"

function CharacterProduct({product, updateProduct}){
    return(
        <div className="character">
            <h3 className="character__title">Характеристики</h3>
            <div className="character__block">
                <div className="character__block__weight">
                    <p className="character__block__param">Вес, г*</p>
                    <input
                        className="character__input"
                        value={product.weight}
                        onChange={e => updateProduct("weight", e.target.value)}/>
                </div>
                <div className="character__block__size">
                    <p className="character__block__param">Размер*</p>
                    <input
                        className="character__input"
                        value={product.dimensions}
                        onChange={e => updateProduct("dimensions", e.target.value)}/>
                </div>
                <div className="character__block__yers">
                    <p className="character__block__param">Год выпуска*</p>
                    <input
                        type="number"
                        className="character__input"
                        value={product.release_year}
                        onChange={e => updateProduct("release_year", e.target.value)}/>
                </div>
                <div className="character__block__colors">
                    <p className="character__block__param">Количество цветов</p>
                    <input
                        type="number"
                        className="character__input"
                        value={product.colors_count}
                        onChange={e => updateProduct("colors_count", e.target.value)}/>
                </div>
            </div>
        </div>
    )
}
export default CharacterProduct