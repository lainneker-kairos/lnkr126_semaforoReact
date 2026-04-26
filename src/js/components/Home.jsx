import React from 'react';
import Semaforo from './Semaforo';

const Home = () => {
  return (
    <div className="home-container">
      <h1>¡Mi Semáforo Interactivo!</h1>
      <Semaforo />
      <p className="instruction">Haz clic en las luces para encenderlas
         o usa el botón para alternar.</p>
      <div className="footer">
        <span className="status-indicator"><span className="dot"></span> SISTEMA ACTIVO</span>
        <p className="credits">Desarrollado en <strong>4Geeks Academy</strong></p>
      </div>
    </div>
  );
};

export default Home;
