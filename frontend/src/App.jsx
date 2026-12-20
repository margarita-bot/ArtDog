import './App.css'
import Banner from './components/Banner/Banner'
import Catalog from './components/Catalog/Catalog'
import Filters from './components/Filters/Filters'
import Futter from './components/Futter/Futter'
import Hedder from './components/Hedder/Hedder'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductDetail from './components/ProductDetail/ProductDetail'
import ShoppingCart from './components/ShoppingCart/ShoppingCart'
import RegisterBlock from './components/RegisterBlock/RegisterBlock'
import { useState, useEffect } from 'react';
import AddProduct from './components/AddProduct/AddProduct'
import ManagementProduct from './components/ManagementProduct/ManagementProduct'
import News from './components/News/News'
import DetailNews from './components/DetailNews/DetailNews'
import AddNews from './components/AddNews/AddNews'

function App() {
    const [isAuth, setIsAuth] = useState(false);
    const [user, setUser] = useState(null);
    const [products, setProducts] = useState([]);
    const [filters, setFilters] = useState({
        category: "",
        manufacturer: "",
        priceFrom: "",
        priceTo: ""
    });

   useEffect(() => {
        fetch(
            "http://localhost:8081/core/api/users/index.php?mode=checkToken",
            {
                method: "GET", credentials: "include"
            }
        )
        .then(response => response.json())
        .then(data => {
            if (data.message === "OK") {
                setIsAuth(true);
                setUser(data);
            }
        })
        .catch(error => {
            console.log("Пользователь не авторизован", error);
        })
    }, [])

    useEffect(() => {
        const params = new URLSearchParams();

        if (filters.manufacturer)
            params.append("manufacturer", filters.manufacturer);

        if (filters.category)
            params.append("category", filters.category);

        if (filters.priceFrom)
            params.append("price_min", filters.priceFrom);

        if (filters.priceTo)
            params.append("price_max", filters.priceTo);

        fetch(`http://localhost:8081/filterProducts.php?${params}`)
            .then(response => response.json())
            .then(data => {
                setProducts(data);
                console.log("Отфильтрованные товары:", data);
            })
            .catch(error => console.log(error));

    }, [filters]);
  
    function handleLogout() {
        fetch(
            "http://localhost:8081/core/api/users/index.php?mode=logout",
            {
                method: "POST", credentials: "include"
            }
        )
        .then(response => {
            setIsAuth(false);
            setUser(null);
        })
        .catch(error => {
            console.log(error.message);
        })
    }

  return (
    <BrowserRouter>
    <div className='block'>
        <Hedder isAuth={isAuth} user={user} onLogout={handleLogout}/>
        <div className="block__container">
            
            <div className='block__container__catalog'>
                <Routes>
                    <Route path='/' element={
                        <div className="block__container__catalog__content">
                            <Filters onFilterChange={setFilters} />
                            <Catalog isAuth={isAuth}  products={products}/>
                        </div>
                    } />
                    <Route path='/product/:id' element={<ProductDetail />}/>
                    <Route path='/register' element={<RegisterBlock onLogin={(userData) => {
                                            setIsAuth(true);
                                            setUser(userData);}}/>} />
                    <Route path='/cart' element={<ShoppingCart isAuth={isAuth} user={user}/>} />
                    <Route path='/add-product' element={<AddProduct />} />
                    <Route path='/management-product' element={<ManagementProduct />} />
                    <Route path='/news' element={<News />}/>
                    <Route path='/news-detail/:id' element={<DetailNews />}/>
                    <Route path='/add-news' element={<AddNews />} />
            </Routes>
            </div>
        </div>
        <Futter />
    </div>
    </BrowserRouter>
  )
}
export default App