import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashboard";
import CreateForm from "./pages/CreateForm";
import FillForm from "./pages/FillForm";
import Responses from "./pages/Responses";

function App() {
    const [isAdmin, setIsAdmin] = useState(false);

    return (
        <BrowserRouter>
            {/* Global Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <Link className="navbar-brand fw-semibold" to="/">
                        FormCraft
                    </Link>

                    <div className="collapse navbar-collapse">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link" to="/dashboard-login">
                                    Dashboard
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/create">
                                    Create Form
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Page Content */}
            <Routes>
                <Route path="/" element={<CreateForm />} />
                <Route path="/create" element={<CreateForm />} />
                <Route path="/form/:id" element={<FillForm />} />
                <Route path="/responses/:id" element={<Responses />} />

                {/* Admin login route */}
                <Route
                    path="/dashboard-login"
                    element={<AdminLogin setIsAdmin={setIsAdmin} />}
                />

                {/* Protected Admin Dashboard */}
                <Route
                    path="/dashboard"
                    element={isAdmin ? <AdminDashboard /> : <AdminLogin setIsAdmin={setIsAdmin} />}
                />
            </Routes>
        </BrowserRouter>
    );
}

// Admin Login Component
function AdminLogin({ setIsAdmin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (email === "admin@gmail.com" && password === "1234") {
            setIsAdmin(true);
            navigate("/dashboard");
        } else {
            alert("Invalid credentials!");
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <div className="card shadow-sm p-4" style={{ maxWidth: "400px", width: "100%" }}>
                <h4 className="fw-bold mb-3 text-center">Admin Login</h4>
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@gmail.com"
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="1234"
                            required
                        />
                    </div>
                    <div className="text-center">
                        <button type="submit" className="btn btn-primary w-100">
                            Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default App;
