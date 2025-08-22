import axios from "axios";

// Base URL desde variables de entorno
const baseUrl = import.meta.env.VITE_BASE_URL;

// Obtener TODOS los héroes
export const fetchSuperHeroes = async () => {
  const url = `${baseUrl}/api/superheroes`;
  const response = await axios.get(url);
  return response.data;
};

// Obtener héroe por nombre
export const fetchSuperHero = async (nombre) => {
  const url = `${baseUrl}/api/superheroe/nombre/${nombre}`;
  const response = await axios.get(url);
  return response.data;
};

// Crear un nuevo héroe
export const createSuperHeroAPI = async (heroData) => {
  const url = `${baseUrl}/api/superheroe/agregar`;
  const response = await axios.post(url, heroData);
  return response.data;
};

// Actualizar héroe
export const updateSuperHeroAPI = async (id, heroData) => {
  const url = `${baseUrl}/api/superheroe/editar/${id}`;
  const response = await axios.put(url, heroData);
  return response.data;
};

// Eliminar héroe
export const deleteSuperHeroAPI = async (id) => {
  const url = `${baseUrl}/api/superheroe/${id}`;
  const response = await axios.delete(url);
  return response.data;
};
