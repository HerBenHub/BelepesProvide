import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
    const { user, logout } = useAuth();
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <NavLink to="/" className="navbar-brand">MyShop</NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Kezdőlap</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Kapcsolat</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/products" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Termékek</NavLink>
                        </li>
                        {user ? (
                            <>
                                <li className="nav-item">
                                    <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                        <i className="bi bi-cart"></i> Kosár
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <button onClick={logout} className="btn btn-outline-light ms-2">
                                        Kilépés
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li className="nav-item">
                                <NavLink to="/login" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Belépés</NavLink>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    )
}
export default Navbar;