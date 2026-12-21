import "./DetailNews.css";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const images = import.meta.glob(
    "../../assets/database-foto/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
)

function DetailNews() {
    const { id } = useParams()
    const [news, setNews] = useState(null)

    useEffect(() => {
        fetch(`http://localhost:8081/newsDetail.php?id=${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Ошибка получения новости")
                }
                return response.json();
            })
            .then(data => {
                setNews(data)
            })
            .catch(error => {
                console.error("Ошибка:", error)
            })
    }, [id])

    if (!news) {
        return <p>Загрузка новости...</p>
    }

    const photoUrl = images[
        `../../assets/database-foto/${news.photo}`
    ] || images["../../assets/database-foto/default_news.jpg"]

    return (
        <article className="news-detail">
            <header className="news-detail__header">
                <h1 className="news-detail__title">{news.title}</h1>
                <p className="news-detail__date">{news.date}</p>
            </header>
            <div className="news-detail__hero">
                <img className="news-detail__img" src={photoUrl} alt={news.title}/>
            </div>
            <div className="news-detail__content">
                <div className="news-detail__main">
                    <p className="news-detail__text">{news.short_text}</p>
                    <p className="news-detail__text">{news.full_text}</p>
                </div>
            </div>
        </article>
    )
}
export default DetailNews