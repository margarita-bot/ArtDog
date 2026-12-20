import "./MainInfoProduct.css"

function MainInfoProduct({product, updateProduct, manufacturers, categories}){
    return(
        <div className="main-info">
            <div className="main-info__title">
                <h3 className="main-info__title">Основные характеристики</h3>
            </div>
            <div className="main-info__name">
                <p className="main-info__name__base">Название товара*</p>
                <input value={product.name} onChange={e => updateProduct("name", e.target.value)}/>
            </div>
            <div className="main-info__manufacturer">
                <p className="main-info__name__base">Производитель*</p>
                <select
                    className="main-info__select"
                    value={product.manufacturer_id}
                    onChange={e => updateProduct("manufacturer_id", e.target.value)}>
                    <option value="">Выберите производителя</option>
                    {manufacturers.map(item => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="main-info__price">
                <p className="main-info__name__base">Цена*</p>
                <input
                    type="number"
                    value={product.price}
                    onChange={e => updateProduct("price", e.target.value)}/>
            </div>
            <div className="main-info__categoria">
                <p className="main-info__name__base">Категория*</p>
                <select
                    className="main-info__select"
                    value={product.category_id}
                    onChange={e => updateProduct("category_id", e.target.value)}>
                    <option value="">Выберите категорию</option>
                    {categories.map(item => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    )
}
export default MainInfoProduct