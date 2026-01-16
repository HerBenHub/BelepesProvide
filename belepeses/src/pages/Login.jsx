import { useAuth } from "../context/AuthContext";   
import { useNavigate } from "react-router-dom";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        login('Koaxk Ábel', 'koaxk@abel.com', 'user');
        navigate('/cart');
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <h2 className="card-title text-center mb-4">Login Oldal</h2>
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="email" className="form-label">Email cím</label>
                                    <input type="email" className="form-control" id="email" placeholder="email@example.com" />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">Jelszó</label>
                                    <input type="password" className="form-control" id="password" placeholder="Jelszó" />
                                </div>
                                <div className="d-grid">
                                    <button type="button" onClick={handleLogin} className="btn btn-primary btn-lg">
                                        Bejelentkezés
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Login;