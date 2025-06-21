// src/components/SearchBar/SearchBar.jsx
import React from 'react';
import { useSearchBar } from './searchBarLogic';

const SearchBar = () => {
  const { searchTerm, handleChange, handleSubmit } = useSearchBar();

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',       // ocupa todo el ancho del header
      }}
    >
      <input
        type="text"
        placeholder="Buscar productos..."
        value={searchTerm}
        onChange={handleChange}
        style={{
          padding: '8px 16px',
          width: '100%',       // que tome el 100% del form
          maxWidth: '600px',   // pero no más de 600px
          borderRadius: '5px',
          border: '1px solid #ccc',
          fontSize: '16px',
          boxSizing: 'border-box',  // para que padding no aumente el ancho total
          backgroundColor: 'white',// correcto (camelCase)
          color: '#333',  
        }}
      />
    </form>
  );
};


export default SearchBar;
