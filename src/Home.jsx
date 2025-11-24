import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container mt-5 text-center">
      <div className="p-5 bg-light rounded-3 shadow">
        <h1 className="display-4 fw-bold">Bienvenido</h1>
        <p className="fs-4">
          Sitio web desarrollado con React y Bootstrap. 
          Hecho por Andrea
        </p>
        <hr className="my-4" />
        <p>Explora nuestra mision o conoce mas informacion sobre el proyecto.</p>
        <Link className="btn btn-primary btn-lg" to="/info" role="button">
          Ver informacion
        </Link>
      </div>
    </div>
  );
}

export default Home;