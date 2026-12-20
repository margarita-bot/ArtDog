import { Link } from "react-router-dom"
import "./NewsCart.css"

const images = import.meta.glob(
    "../../../assets/database-foto/*",
    {
        eager: true,
        query: "?url",
        import: "default"
    }
)

function NewsCart({ news }){
    const photoUrl = images[
        `../../../assets/database-foto/${news.photo}`
    ] || images["../../../assets/database-foto/default_news.jpg"]

    return(
        <div className="news__cart">
            <img
                className="news__cart__img"
                src={photoUrl}
                alt={news.title}/>
            <p className="news__cart__date">{news.date}</p>
            <h3 className="news__cart__title">{news.title}</h3>
            <p className="news__cart__text">{news.short_text}</p>
            <Link to={`/news-detail/${news.id}`}><button className="news__cart__button">Читать</button></Link>
        </div>
    )
}
export default NewsCart