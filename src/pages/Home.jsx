import React from 'react';
import './Home.css';

const Home = () => {
  const categorias = [
    { nombre: ' Hogar', img: 'https://actual.cl/wp-content/uploads/2020/06/Decoracion-ecologica-para-el-hogar.jpg' },
    { nombre: 'Moda', img: 'https://i.pinimg.com/736x/cf/19/94/cf1994d4af813e66d17f58766852d081.jpg' },
    { nombre: 'Accesorios', img: 'https://tabizu.com/wp-content/uploads/2022/04/Accesorios-que-no-pueden-faltar-en-tu-joyero.jpg' },
    { nombre: 'Mascotas', img: 'https://st3.depositphotos.com/1593759/37151/i/450/depositphotos_371514964-stock-photo-pet-accessories-concept-dry-food.jpg', activa: true },
    { nombre: 'Deportes', img: 'https://s.france24.com/media/display/6aca8d1a-7783-11ea-9cf2-005056bf87d6/w:1280/p:4x3/WEB%2005ABR%20DEPORTES%20PORTADA%20FOTO.jpg' },
  ];

  return (
    <>
      {/* SECCIÓN PRINCIPAL */}
       <div className="panel">
        <h1>¡Grandes marcas, grandes ahorros!</h1>
        <p>¡Descubre una selección perfecta para la ocasión!</p>
        <h6>Estos pequeños negocios están aquí para ayudarte a ahorrar.</h6>
      </div>

      {/* SECCIÓN DE TENDENCIAS */}
      <div className="tendencias-container">
        <h2>Tendencias</h2>
        <div className="categorias">
          {categorias.map((cat, index) => (
            <div
              key={index}
              className={`categoria ${cat.activa ? 'activa' : ''}`}
            >
              <img src={cat.img} alt={cat.nombre} />
              <span>{cat.nombre}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
