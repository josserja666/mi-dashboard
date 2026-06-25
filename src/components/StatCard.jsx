import React from 'react';
import './StatCard.css'; // Importamos el archivo de estilos independiente

function StatCard({ title, value, isStatusActivo }) {
  return (
    <div className="stat-card">
      <h3>{title}</h3>
      {/* Si es la tarjeta de estado, le aplicamos una clase extra de color verde nativo */}
      <p className={`stat-number ${isStatusActivo ? 'status-activo' : ''}`}>
        {value}
      </p>
    </div>
  );
}

export default StatCard;