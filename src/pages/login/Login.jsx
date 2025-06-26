import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { login, register } from "../../services/loginService";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate(); // <- importante

  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    celular: "",
    contrasena: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    if (isLogin) {
      const res = await login(form.correo, form.contrasena);
      localStorage.setItem("token", res.token);
      localStorage.setItem("rol", res.rol);
      alert(`¡Bienvenido, ${res.usuario}!`);
      navigate("/Home"); // o la ruta que decidas como página principal
    } else {
      const res = await register(form);
      alert("Registro exitoso.");
      setIsLogin(true); // Cambiar a login después de registrar
    }
  } catch (error) {
    alert("Error: " + error.response?.data?.message || "Algo salió mal");
  }
};

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? "Iniciar Sesión" : "Registrarse"}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                type="text"
                name="nombre"
                placeholder="Nombre completo"
                value={form.nombre}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="celular"
                placeholder="Celular"
                value={form.celular}
                onChange={handleChange}
                required
              />
            </>
          )}

          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            value={form.correo}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="contrasena"
            placeholder="Contraseña"
            value={form.contrasena}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {isLogin ? "Iniciar sesión" : "Registrarse"}
          </button>
        </form>

        <p className="toggle">
          {isLogin ? "¿No tenés cuenta?" : "¿Ya tenés cuenta?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Registrate" : " Iniciar sesión"}
          </span>
        </p>
      </div>
    </div>
  );
}
