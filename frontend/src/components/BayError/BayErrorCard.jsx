import "./BayErrorCard.css";

function BayErrorCard({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <h3 className="modal__title">
                    Покупка недоступна
                </h3>

                <p className="modal__text">
                    Зайдите в аккаунт, чтобы совершать покупки.
                </p>

                <div className="modal__actions">
                    <button 
                        className="modal__btn modal__btn--confirm"
                        onClick={onClose}>Понятно</button>
                </div>
            </div>
        </div>
    );
}

export default BayErrorCard;
