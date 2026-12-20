import "./Filters.css"
import { useState, useEffect } from 'react';

function Filters({ onFilterChange }) {
    const [categories, setCategories] = useState([]);
    const [manufacturers, setManufacturers] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedManufacturer, setSelectedManufacturer] = useState("");
    const [priceFrom, setPriceFrom] = useState("");
    const [priceTo, setPriceTo] = useState("");
    const [appliedFilters, setAppliedFilters] = useState({
        category: "",
        manufacturer: "",
        priceFrom: "",
        priceTo: ""
    });

    // Загрузка категорий и производителей
    useEffect(() => {
        fetch("http://localhost:8081/addProduct.php")
            .then(response => response.json())
            .then(data => {
                setCategories(data.categories);
                setManufacturers(data.manufacturers);
            })
            .catch(error => console.log("Ошибка загрузки фильтров:", error));
    }, []);

    // Передача выбранных фильтров родительскому компоненту
    useEffect(() => {
        if (onFilterChange) {
            onFilterChange(appliedFilters);
        }
    }, [appliedFilters]);
    const applyFilters = () => {
        setAppliedFilters({
            category: selectedCategory,
            manufacturer: selectedManufacturer,
            priceFrom: priceFrom,
            priceTo: priceTo
        });
    };

    const resetFilters = () => {
        setSelectedCategory("");
        setSelectedManufacturer("");
        setPriceFrom("");
        setPriceTo("");

        setAppliedFilters({
            category: "",
            manufacturer: "",
            priceFrom: "",
            priceTo: ""
        });
    };

    return (
        <aside className="filter-sidebar">

            <h2 className="filter-sidebar__title">Фильтры</h2>

            <div className="filter-section">
                <label className="filter-section__title">
                    Категория
                </label>

               <select
                    className="filter-section__select"
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                >
                    <option value="">Все категории</option>

                    {categories.map(item => (
                        <option key={item.id} value={item.name}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-section">
                <label className="filter-section__title">
                    Производитель
                </label>

                <select
                    className="filter-section__select"
                    value={selectedManufacturer}
                    onChange={e => setSelectedManufacturer(e.target.value)}
                >
                    <option value="">Все производители</option>

                    {manufacturers.map(item => (
                        <option key={item.id} value={item.name}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-section">
                <h3 className="filter-section__title">Цена</h3>

                <div className="filter-price">
                    <input
                        type="number"
                        min="0"
                        placeholder="От"
                        value={priceFrom}
                        onChange={e => setPriceFrom(e.target.value)}
                    />

                    <span>—</span>

                    <input
                        type="number"
                        min="0"
                        placeholder="До"
                        value={priceTo}
                        onChange={e => setPriceTo(e.target.value)}
                    />
                </div>
            </div>
            <button
                className="filter-apply"
                onClick={applyFilters}
            >Применить
            </button>
            <button
                className="filter-reset"
                onClick={resetFilters}
            >Сбросить
            </button>
        </aside>
    );
}

export default Filters