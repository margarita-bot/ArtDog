import "./BayCard.css";

function BayCard({ isOpen, onClose, onConfirm, product }) {
    if (!isOpen) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h3 className="modal__title">Подтверждение покупки</h3>
                <p className="modal__text">
                    Хотите купить товар <br/> 
                    <strong>«{product?.name}»</strong>?
                </p>
                <div className="modal__actions">
                    <button className="modal__btn modal__btn--cancel" onClick={onClose}>Отмена</button>
                    <button className="modal__btn modal__btn--confirm" onClick={onConfirm}>Да</button>
                </div>
            </div>
        </div>
    );
}
export default BayCard;