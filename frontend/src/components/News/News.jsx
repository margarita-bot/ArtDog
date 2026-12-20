
import "./News.css"
import { useState, useEffect } from "react";
import NewsBanner from "./NewsBanner/NewsBanner"
import NewsCart from "./NewsCart/NewsCart"

function News(){
    const [news, setNews] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8081/news.php")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Ошибка получения новостей");
                }
                return response.json();
            })
            .then(data => {
                setNews(data);
            })
            .catch(error => {
                console.error("Ошибка:", error);
            });
    }, []);

    return(
        <div className="news">
            <NewsBanner />

            <div className="news__list">
                {news.map(item => (
                    <NewsCart
                        key={item.id}
                        news={item}
                    />
                ))}
            </div>
        </div>
    )
}
export default News