import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import Info from './Info';
import Mision from './Mision';

function App() {
  return (
    <div>
      {/* --- INICIO DEL MENÚ DE NAVEGACIÓN --- */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link className="navbar-brand" to="/">MiSitioWeb</Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Inicio</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/mision">Misión</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/info">Información</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      {/* --- FIN DEL MENÚ --- */}

      {/* --- RUTAS --- */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/info" element={<Info />} />
        <Route path="/mision" element={<Mision />} />
      </Routes>
    </div>
  );
}

export default App;