import "./DeleteProduct.css"

function DeleteProduct({product, onCancel, onConfirm}) {
    if (!product) {
        return null
    }
    return (
        <div className="delete-modal">
            <div className="delete-modal__content">
                <h2>Удаление товара</h2>
                <p>Вы действительно хотите удалить товар
                    <strong> «{product.name}» </strong>?</p>
                <p>Это действие нельзя отменить.</p>
                <div className="delete-modal__buttons">
                    <button className="delete-modal__cancel"onClick={onCancel}>Отмена</button>
                    <button className="delete-modal__confirm"onClick={onConfirm}>Удалить</button>
                </div>
            </div>
        </div>
    )
}
export default DeleteProduct