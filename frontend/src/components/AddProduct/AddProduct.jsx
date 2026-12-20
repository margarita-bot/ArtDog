import "./AddProduct.css"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import MainInfoProduct from "./MainInfoProduct/MainInfoProduct"
import OpisProduct from "./OpisProduct/OpisProduct"
import CharacterProduct from "./CharacterProduct/CharacterProduct"
import FotoProduct from "./FotoProduct/FotoProduct"

function AddProduct(){
    const [product, setProduct] = useState({
        name: "",
        manufacturer_id: "",
        price: "",
        category_id: "",
        short_description: "",
        full_description: "",
        weight: "",
        dimensions: "",
        release_year: "",
        colors_count: ""
    })

    const [photo, setPhoto] = useState("default.png")
    const [manufacturers, setManufacturers] = useState([])
    const [categories, setCategories] = useState([])
    const [setMessage] = useState("")

    useEffect(() => {
        fetch("http://localhost:8081/addProduct.php")
            .then(response => response.json())
            .then(data => {
                setManufacturers(data.manufacturers)
                setCategories(data.categories)
            })
            .catch(error => console.log(error))
    }, [])

    function updateProduct(field, value){
        setProduct(prev => ({
            ...prev,
            [field]: value
        }))
    }

    function createProduct(){
        fetch("http://localhost:8081/addProduct.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...product,
                photo: photo
            })
        })
        .then(response => response.json())
        .then(data => {
            if(data.success){
                setProduct({
                    name: "",
                    manufacturer_id: "",
                    price: "",
                    category_id: "",
                    short_description: "",
                    full_description: "",
                    weight: "",
                    dimensions: "",
                    release_year: "",
                    colors_count: ""
                })
                setPhoto("default.png")
            } else {
                setMessage(data.error)
            }
        })
        .catch(error => {
            console.log(error)
        })
    }

    return(
        <div className="add">
            <div className="add__block">
                <Link to="/">
                    <button className="add__block__button">
                        ← На главную
                    </button>
                </Link>
                <h3 className="add__block__title">
                    Добавить товар
                </h3>
                <p className="add__block__subtitle">
                    Добавь новый материал в каталог магазина.
                    Обязательные поля отмечены звёздочкой.
                </p>
            </div>

            <div className="add__create">
                <MainInfoProduct
                    product={product}
                    updateProduct={updateProduct}
                    manufacturers={manufacturers}
                    categories={categories}/>
                <OpisProduct
                    product={product}
                    updateProduct={updateProduct}/>
                <CharacterProduct
                    product={product}
                    updateProduct={updateProduct}/>
                <FotoProduct
                    setPhoto={setPhoto}/>
            </div>
            <div className="add__create-button">
                <button className="add__create-button__close" onClick={createProduct}>Создать</button>
            </div>
        </div>
    )
}
export default AddProduct