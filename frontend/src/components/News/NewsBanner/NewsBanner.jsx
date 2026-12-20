import "./NewsBanner.css";

function NewsBanner() {
    return (
        <section className="news-banner">
            <div className="news-banner__info">
                <p className="news-banner__label">ЖУРНАЛ «ArtDog»</p>
                <h2 className="news-banner__title">Новости и вдохновение</h2>
                <p className="news-banner__desc">
                    Истории о материалах, художниках и творческих открытиях.<br />
                    Свежие идеи — чтобы захотелось достать кисти и начать.
                </p>
            </div>

            <p className="news-banner__button" type="button">
                Творить каждый день
            </p>
        </section>
    );
}

export default NewsBanner;