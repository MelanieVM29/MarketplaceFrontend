// src/components/SearchBar/searchBarLogic.js
import { useState } from 'react';

export const useSearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      console.log('Buscar:', searchTerm);
      // Aquí podrías redirigir o hacer una búsqueda real
    }
  };

  return {
    searchTerm,
    handleChange,
    handleSubmit
  };
};
