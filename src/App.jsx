import React, { useState, useEffect } from 'react';
// Importamos nuestros nuevos componentes modulares
import StatCard from './components/StatCard';
import UserTable from './components/UserTable';

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsuarios(data);
        setCargando(false);
      })
      .catch((error) => {
        console.error("Error trayendo datos:", error);
        setCargando(false);
      });
  }, []);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Dashboard de Control 📊</h1>
        <p style={styles.subtitle}>Panel modular de administración conectado a API externa</p>
      </header>

      {/* Usamos el componente StatCard reutilizándolo con diferentes datos */}
      <section style={styles.statsGrid}>
        <StatCard 
          title="Total Usuarios" 
          value={cargando ? '...' : usuarios.length} 
        />
        <StatCard 
          title="Estado del Servidor" 
          value="Activo" 
          customNumberStyle={{ color: '#10b981' }} 
        />
      </section>

      <main style={styles.mainContent}>
        <h2>Usuarios Registrados</h2>
        
        {cargando ? (
          <p style={{ color: '#94a3b8', textAlign: 'center', marginTop: '20px' }}>Cargando información...</p>
        ) : (
          /* Renderizamos la tabla pasando los usuarios como prop */
          <UserTable usuarios={usuarios} />
        )}
      </main>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: '#0f172a',
    minHeight: '100vh',
    color: '#cbd5e1',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '2rem 10%',
  },
  header: {
    marginBottom: '2.5rem',
    borderBottom: '1px solid #334155',
    paddingBottom: '1rem',
  },
  title: {
    color: '#38bdf8',
    fontSize: '2.2rem',
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: '#64748b',
    fontSize: '1rem',
  },
  statsGrid: {
    display: 'flex',
    gap: '1.5rem',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
  },
  mainContent: {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '2rem',
  },
};

export default App;