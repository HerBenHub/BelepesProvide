import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import Products from '../pages/Products.jsx'
import Cart from '../pages/Cart.jsx'
import Login from '../pages/Login.jsx'
import Contact from '../pages/Contact.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const Main = () => {
    const { user} = useAuth();
    return (
        <main>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/products" element={<Products />} />
                {user ? (
                    <>
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/logout" element={<Home />} />
                    </>
                ) : (
                    <Route path="/login" element={<Login />} />
                )}
                <Route path="*" element={<h1>404 Nem Található</h1>} />
            </Routes>
        </main>
    )
}

export default Main