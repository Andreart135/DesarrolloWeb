// src/Info.jsx

function Info() {
    return (
      <div className="container mt-5">
        <h2 className="mb-4 border-bottom pb-2">Informacion General</h2>
        <div className="row">
          <div className="col-md-6">
            <div className="card border-info mb-3">
              <div className="card-header bg-info text-white">Sobre el estudiante</div>
              <div className="card-body">
                <h5 className="card-title">Licenciatura en Informatica</h5>
                <p className="card-text">
                  Este proyecto forma parte de la materia programación del lado del servidor
                  El objetivo es usar react con route react
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card border-secondary mb-3">
              <div className="card-header bg-secondary text-white">Tecnologias usadas</div>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">React 22 + Vite</li>
                <li className="list-group-item">React Router</li>
                <li className="list-group-item">Bootstrap </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }
 
  export default Info;