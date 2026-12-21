import DeleteProduct from "../DeleteProduct/DeleteProduct";
import "./UpdateProduct.css"
import { useEffect, useState, useRef } from "react";


function UpdateProduct({product, onUpdated, onDeleted}){
    const [manufacturers, setManufacturers] = useState([])
    const [categories, setCategories] = useState([])
    const [form, setForm] = useState({})
    const fileInputRef = useRef(null)
    const [preview, setPreview] = useState(null)
    const [showDeleteModal, setShowDeleteModal] = useState(false)

    useEffect(() => {
        if(product){
            setForm({...product})
            setPreview(null)
        } else {
            setForm({})
            setPreview(null)
        }
    }, [product])
    useEffect(() => {
        fetch("http://localhost:8081/addProduct.php")
            .then(response => response.json())
            .then(data => {
                setManufacturers(data.manufacturers)
                setCategories(data.categories)
            })
            .catch(error => console.log(error))
        }, [])

    function updateField(field, value){
        setForm(prev => ({
            ...prev,
            [field]: value
        }))
    }
    function handleFileChange(e){
        const file = e.target.files[0]

        if(file){
            updateField("photo", file.name)
            setPreview(URL.createObjectURL(file))
        }
    }

    function handleUpdate(){
        if(!product){
            alert("Сначала выберите товар")
            return
        }

        fetch("http://localhost:8081/updateProduct.php", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...form,
                id: product.id
            })
        })
        .then(response => response.json())
        .then(data => {
            if(!data.success){
                throw new Error(data.error || "Не удалось обновить товар")
            }
            setForm({})
            setPreview(null)

            if(fileInputRef.current){
                fileInputRef.current.value = ""
            }
            onUpdated()
        })
        .catch(error => {
            console.log(error)
        })
    }

    function handleDelete(){
        fetch("http://localhost:8081/deleteProduct.php", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                id: product.id
            })
        })
        .then(response => response.json())
        .then(data => {
            if(!data.success){
                throw new Error(data.error || "Не удалось удалить товар")
            }
            setShowDeleteModal(false)
            onDeleted()
        })
        .catch(error => {
            console.log(error)
            alert(error.message)
        })
    }

    function handleCancelDelete(){
        setShowDeleteModal(false)
    }
    
    return(
        <div className="update">
            <div className="update__title"><h2 className="update__title__label"> Редактирование товара</h2></div>
            <div className="update__name">
                <p>Название товара*</p>
                <input value={form.name || ""}onChange={e => updateField("name", e.target.value)}/>
            </div>
            <div className="update__manufacturer">
                <p>Производитель*</p>
                <select value={form.manufacturer_id || ""}
                    onChange={e => updateField("manufacturer_id", e.target.value)}>
                    <option value="">Выберите производителя</option>
                    {manufacturers.map(item => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="update__prise">
                <p>Цена*</p>
                <input type="number" value={form.price || ""} onChange={e => updateField("price", e.target.value)}/>
            </div>
            <div className="update__categori">
                <p>Категория*</p>
                <select value={form.category_id || ""} onChange={e => updateField("category_id", e.target.value)}>
                    <option value="">Выберите категорию</option>
                    {categories.map(item => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="update__opis">
                <p>Краткое описание</p>
                <input value={form.short_description || ""} onChange={e => updateField("short_description", e.target.value)}/>
            </div>
            <div className="update__full-opis">
                <p>Полное описание</p>
                <textarea value={form.full_description || ""} onChange={e => updateField("full_description", e.target.value)}/>
            </div>
            <div className="update__box">
                <div className="update__box__weight">
                    <p>Вес, г</p>
                    <input value={form.weight || ""} onChange={e => updateField("weight", e.target.value)}/>
                </div>
                <div className="update__box__size">
                    <p>Размер</p>
                    <input value={form.dimensions || ""} onChange={e => updateField("dimensions", e.target.value)}/>
                </div>
                <div className="update__box__yers">
                    <p>Год выпуска</p>
                    <input type="number" value={form.release_year || ""} onChange={e => updateField("release_year", e.target.value)}/>
                </div>
                <div className="update__box__color">
                    <p>Количество цветов</p>
                    <input type="number" value={form.colors_count || ""} onChange={e => updateField("colors_count", e.target.value)}/>
                </div>
            </div>
        <div className="update__foto">
            <p>Фотография товара</p>
            <img className="update__foto__img" src={ preview ||`/src/assets/database-foto/${form.photo || "default.png"}`}/>
            <div className="update__foto__add"
                onClick={() => fileInputRef.current?.click()}>
                <input ref={fileInputRef} type="file" accept="image/*" className="foto__input" onChange={handleFileChange}/>
                <button type="button" onClick={() => fileInputRef.current?.click()}>Загрузить фото</button>
            </div> 
        </div>
        <div className="update__button">
            <button className="update__button__update" onClick={handleUpdate} disabled={!product}> Обновить </button>
            <button className="update__button__delete" onClick={() => setShowDeleteModal(true)}disabled={!product}>Удалить</button>
        </div>
        <DeleteProduct
            product={showDeleteModal ? product : null}
            onCancel={handleCancelDelete}
            onConfirm={handleDelete}/>
        </div>
    )
}
export default UpdateProduct