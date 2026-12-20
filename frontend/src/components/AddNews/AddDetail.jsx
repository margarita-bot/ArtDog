
import "./AddDetail.css";
import { useRef, useState } from "react";

function AddDetail() {
    const fileInputRef = useRef(null);

    const [title, setTitle] = useState("");
    const [photo, setPhoto] = useState(null);
    const [preview, setPreview] = useState(null);
    const [shortText, setShortText] = useState("");
    const [fullText, setFullText] = useState("");
    const [date, setDate] = useState("");

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            setPhoto(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handlePublish = () => {
        if (!title.trim() || !photo || !shortText.trim() ||
            !fullText.trim() || !date) {
            alert("Заполните все обязательные поля");
            return;
        }

        const formData = new FormData();

        formData.append("title", title);
        formData.append("photo", photo.name);
        formData.append("short_text", shortText);
        formData.append("full_text", fullText);
        formData.append("date", date);

        fetch("http://localhost:8081/addNews.php", {
            method: "POST",
            body: formData
        })
            .then(response => response.text())
            .then(text => {
                console.log("Ответ PHP:", text);
                return JSON.parse(text);
            })
            .then(data => {
                if (data.success) {
                    alert("Новость успешно опубликована");

                    setTitle("");
                    setPhoto(null);
                    setPreview(null);
                    setShortText("");
                    setFullText("");
                    setDate("");

                    if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                    }
                } else {
                    alert(data.error || "Ошибка публикации новости");
                }
            })
            .catch(error => {
                console.error("Ошибка:", error);
                alert("Не удалось добавить новость")
            })
    }

    return (
        <div className="add-detail">
            <h2 className="add-detail__title">Материал публикации</h2>

            <div className="add-detail__field">
                <label className="add-detail__label">
                    Заголовок новости *
                </label>
                <input
                    className="add-detail__input"
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                <p className="add-detail__hint">
                    Заголовок будет показан в списке и на странице новости.
                </p>
            </div>

            <div className="add-detail__field">
                <label className="add-detail__label">
                    Фотография новости *
                </label>
                <p className="add-detail__hint add-detail__hint--top">
                    Главное изображение публикации. Горизонтальный кадр выглядит лучше всего.
                </p>

                <div
                    className="add-detail__upload"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="add-detail__file"
                        onChange={handleFileChange}
                    />

                    {preview ? (
                        <img
                            src={preview}
                            className="add-detail__preview"
                        />
                    ) : (
                        <div className="add-detail__upload-content">
                            <p className="add-detail__upload-text">
                                Выберите файл
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <div className="add-detail__field">
                <label className="add-detail__label">
                    Короткий текст *
                </label>
                <input
                    className="add-detail__input"
                    type="text"
                    value={shortText}
                    onChange={e => setShortText(e.target.value)}
                />
            </div>

            <div className="add-detail__field">
                <label className="add-detail__label">
                    Текст новости *
                </label>
                <textarea
                    className="add-detail__textarea"
                    rows={9}
                    value={fullText}
                    onChange={e => setFullText(e.target.value)}
                />
            </div>

            <div className="add-detail__field add-detail__field--date">
                <label className="add-detail__label">
                    Дата публикации *
                </label>
                <input
                    className="add-detail__input"
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                />
            </div>

            <div className="add-detail__actions">
                <button
                    className="add-detail__btn add-detail__btn--publish"
                    type="button"
                    onClick={handlePublish}
                >
                    Опубликовать
                </button>
            </div>
        </div>
    );
}
export default AddDetail;