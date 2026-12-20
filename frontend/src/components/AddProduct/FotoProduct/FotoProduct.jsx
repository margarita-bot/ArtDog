import "./FotoProduct.css"
import { useRef, useState } from "react"

function FotoProduct({setPhoto}){
    const fileInputRef = useRef(null)
    const [preview, setPreview] = useState(null)
    const handleFileChange = (e) => {
        const file = e.target.files?.[0]
        if(file){
            setPhoto(file.name)
            setPreview(URL.createObjectURL(file))
        }
    }

    return(
        <div className="foto">
            <h3 className="foto">Фотография товара</h3>
            <div className="foto__add" onClick={() => fileInputRef.current?.click()}>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="foto__input"
                    onChange={handleFileChange}/>

                {preview ? (
                    <img src={preview} className="foto__preview" />
                ) : (
                    <div className="foto__placeholder">
                        <p className="foto__add_path">Нажмите, чтобы выбрать файл</p>
                    </div>
                )}
            </div>
            <button
                className="foto__default"
                type="button"
                onClick={() => {
                    setPhoto(null)
                    setPreview(null)
                    if(fileInputRef.current){
                        fileInputRef.current.value = ""
                    }
                }}>По умолчанию</button>
        </div>
    )
}
export default FotoProduct