import axios from "axios";

const API_URL = "https://localhost:7075/api/Usuarios"; // Cambiá el puerto si tu API es distinto

export const login = async (correo, contrasena) => {
  const res = await axios.post(`${API_URL}/login`, { correo, contrasena });
  return res.data; // Debería incluir token y rol
};

export const register = async (datos) => {
  const res = await axios.post(`${API_URL}`, datos);
  return res.data;
};
