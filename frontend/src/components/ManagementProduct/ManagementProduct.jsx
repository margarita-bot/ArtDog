import "./ManagementProduct.css"
import { Link } from "react-router-dom"
import UpdateProduct from "./UpdateProduct/UpdateProduct"
import ManagementCatalog from "./ManagementCatalog/ManagementCatalog"
import { useState } from "react"

function ManagementProduct(){
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [refreshKey, setRefreshKey] = useState(0)
    function handleProductDeleted(){
        setSelectedProduct(null)
        setRefreshKey(prev => prev + 1)
    }
    return(
        <div className="management-product">
            <div className="management-product__header">
                <Link to="/"> <button className="add__block__button">← На главную</button></Link>
                <h3 className="add__block__title">Управление товарами</h3>
                <p className="management-product__subtitle">Выбери товар в таблице, чтобы изменить его данные.</p>
            </div>
            <ManagementCatalog onSelectProduct={setSelectedProduct} selectedId={selectedProduct?.id}/>
            <UpdateProduct product={selectedProduct} onUpdated={() => setRefreshKey(prev => prev + 1)}
    onDeleted={handleProductDeleted}/>
        </div>
    )

}
export default ManagementProduct