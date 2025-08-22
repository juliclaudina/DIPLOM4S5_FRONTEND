import { createContext, useContext } from "react";
import useSuperHeroes from "../hooks/useSuperHeroes";

// 1. Define el contexto
const SuperHeroesContext = createContext();

// 2. Crea el provider
export const SuperHeroesProvider = ({ children }) => {
  const superHeroes = useSuperHeroes();
  console.log("superHeroesData ->", superHeroes.superHeroesData); // Para depuración

  return (
    <SuperHeroesContext.Provider value={superHeroes}>
      {children}
    </SuperHeroesContext.Provider>
  );
};

// 3. Custom hook para consumir el contexto
export const useSuperHeroesContext = () => useContext(SuperHeroesContext);
