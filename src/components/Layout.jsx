import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import SearchBar from './SearchBar/SearchBar';
import { FaList } from 'react-icons/fa'; // ✅ Ícono de lista

const categorias = ['Hogar', 'Moda', 'Accesorios', 'Mascotas', 'Deportes'];

const Layout = () => {
  const [categoriaActiva, setCategoriaActiva] = useState('');
  const [mostrarMenu, setMostrarMenu] = useState(false);

  const toggleMenu = () => setMostrarMenu(prev => !prev);
  const seleccionarCategoria = (categoria) => {
    setCategoriaActiva(categoria);
    setMostrarMenu(false);
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          backgroundColor: 'white',
          padding: '10px 20px',
          boxShadow: '0 2px 4px rgb(238, 233, 233)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', position: 'relative' }}>
          <SearchBar />

          <div style={{ position: 'relative' }}>
            <button
              onClick={toggleMenu}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 16px',
                backgroundColor: '#28a745', // ✅ Nuevo color (verde)
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              <FaList /> Categorías
            </button>

            {mostrarMenu && (
              <div
                style={{
                  position: 'absolute',
                  top: '44px',
                  left: 0,
                  backgroundColor: 'white',
                  border: '1px solid #ddd',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                  borderRadius: '5px',
                  zIndex: 1000,
                  padding: '10px',
                }}
              >
                {categorias.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => seleccionarCategoria(cat)}
                    style={{
                      display: 'block',
                      padding: '6px 10px',
                      width: '100%',
                      background: cat === categoriaActiva ? '#28a745' : 'white',
                      color: cat === categoriaActiva ? 'white' : 'black',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: '3px',
                      marginBottom: '4px',
                    }}
                  >
                    {cat}
                  </button>
                ))}
                <button
                  onClick={() => seleccionarCategoria('')}
                  style={{
                    marginTop: '6px',
                    display: 'block',
                    width: '100%',
                    padding: '6px 10px',
                    border: 'none',
                    textAlign: 'left',
                    backgroundColor: '#eee',
                    borderRadius: '3px',
                    cursor: 'pointer',
                  }}
                >
                  Ver todas
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div style={{ display: 'flex', marginTop: '50px' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '1rem' }}>
          <Outlet context={{ categoriaActiva }} />
        </main>
      </div>
    </>
  );
};

export default Layout;
