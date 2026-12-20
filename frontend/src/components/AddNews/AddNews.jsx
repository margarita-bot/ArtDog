import "./AddNews.css";
import AddDetail from "./AddDetail";

function AddNews() {
    return (
        <div className="add-news">
            <div className="add-news__header">
                <h1 className="add-news__title">Добавить новость</h1>
                <p className="add-news__subtitle">
                    Поделись вдохновением и новостями магазина.
                </p>
            </div>

            <AddDetail />
        </div>
    );
}

export default AddNews;